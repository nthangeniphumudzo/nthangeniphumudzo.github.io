import { useEffect } from "react";
import { useLocation } from "react-router";
import { API_URL, SITE_URL } from "../constants";

/**
 * What visitors do on qwilo.co.za, for the "Website behaviour" page in the admin dashboard: which sections they read
 * and for how long, how far they scroll, what they tap, where they get stuck and where they leave.
 *
 * What it reads from the markup:
 *  - `data-track-section="name"`: a part of the page. The section crossing the middle of the screen is the one being
 *    read; time there is its reading time.
 *  - `data-track="label"`: a name for something tappable, so a tap reads as "app-store:get-the-app" rather than "a".
 *    Untagged buttons and links fall back to their aria-label or short text.
 *  - `data-track-private`: nothing inside is ever named by its text. Form fields are never read at all.
 *
 * Anonymous: no cookies, no IP address kept, no account. The visit id is random, lives in sessionStorage and ends with
 * the tab. Browsers that ask not to be tracked (Global Privacy Control or Do Not Track) send nothing, and nothing is
 * sent from local development or previews. The API keeps events for 30 days
 * (qwilo-api/server/modules/websiteBehaviour).
 *
 * Batches go every 10 seconds and when the page is hidden, with sendBeacon as text/plain: no CORS preflight, and the
 * browser still delivers it while the page closes.
 */

type EventType = "pageview" | "section_view" | "scroll_depth" | "click" | "rage_click" | "exit";

interface BehaviourEvent {
  type: EventType;
  section?: string;
  target?: string;
  /** Tap position within its section (or the page), 0–1. */
  x?: number;
  y?: number;
  /** The section's width / height, so the admin's click map has the right shape. */
  aspect?: number;
  depth?: number;
  durationMs?: number;
  /** A tap on something that does nothing. */
  dead?: boolean;
}

const ENDPOINT = `${API_URL}/website-behaviour/events`;
const FLUSH_MS = 10_000;
const MAX_BATCH = 50;
const DEPTHS = [25, 50, 75, 90, 100];
/** Three taps this close together, in time and space, read as frustration. */
const RAGE_TAPS = 3;
const RAGE_WINDOW_MS = 700;
const RAGE_RADIUS_PX = 30;
/** Less than this in a section is scrolling past, not reading. */
const MIN_DWELL_MS = 500;
const SECTION = /^[a-z0-9][a-z0-9_-]{0,39}$/;
const GET_APP = /^(app-store|google-play|web-app):/;

const INTERACTIVE =
  'a,button,input,select,textarea,label,summary,details,[role="button"],[role="link"],[role="tab"],[role="radio"],[tabindex],[data-track]';

let started = false;
let sessionId = "";
let ctx: Record<string, unknown> = {};
let queue: BehaviourEvent[] = [];

// Per page view.
let path = "";
/**
 * Whether this page view has been on screen. Apps such as Instagram load links in the background before anyone
 * taps them; nothing is recorded until the page is actually shown, so those loads are not counted as visits.
 */
let shown = false;
/** Still the page the tab opened on (later pages open without a reload). */
let firstLoad = true;
/** The tab's first page was on screen from the moment it opened. */
let openedVisible = typeof document !== "undefined" && document.visibilityState === "visible";
/** Time the page was on screen; time away (in a store, another app) doesn't count. */
let activeMs = 0;
let visibleSince = 0;
let maxDepth = 0;
let depthsHit = new Set<number>();
let current: { name: string; since: number } | null = null;
let observer: IntersectionObserver | null = null;
let recent: { t: number; x: number; y: number }[] = [];
let rageFired = 0;

function randomId(): string {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => (b % 36).toString(36)).join("");
}

function getSessionId(): string {
  try {
    let id = sessionStorage.getItem("qwilo-behaviour-id");
    if (!id || !/^[a-z0-9]{8,32}$/.test(id)) {
      id = randomId();
      sessionStorage.setItem("qwilo-behaviour-id", id);
    }
    return id;
  } catch {
    return randomId();
  }
}

function device(): "mobile" | "tablet" | "desktop" {
  const w = window.innerWidth;
  return w < 768 ? "mobile" : w < 1024 ? "tablet" : "desktop";
}

/** iPhone and iPad (an iPad calls itself a Mac, but has a touch screen), Android, or anything else. */
function system(ua: string): "ios" | "android" | "other" {
  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua)) return "ios";
  if (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1 && window.matchMedia?.("(any-pointer: coarse)").matches) return "ios";
  return "other";
}

/** The app whose built-in browser opened the site, from its user agent. */
function inAppBrowser(ua: string): string | null {
  if (/tiktok|musical_ly|bytedancewebview/i.test(ua)) return "tiktok";
  if (/instagram/i.test(ua)) return "instagram";
  if (/fban|fbav|fb_iab/i.test(ua)) return "facebook";
  if (/snapchat/i.test(ua)) return "snapchat";
  if (/linkedinapp/i.test(ua)) return "linkedin";
  if (/twitter/i.test(ua)) return "x";
  return null;
}

/** `?ref=` or `?utm_source=` on arrival, kept for the visit: which post or campaign brought the visitor. */
function campaign(): string | null {
  try {
    const params = new URLSearchParams(location.search);
    const raw = params.get("ref") || params.get("utm_source") || sessionStorage.getItem("qwilo-behaviour-ref");
    const ref = raw?.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40) || null;
    if (ref) sessionStorage.setItem("qwilo-behaviour-ref", ref);
    return ref;
  } catch {
    return null;
  }
}

/** Websites and apps known by name. Anything else is shown by its domain. */
const KNOWN_SOURCES: [RegExp, string][] = [
  [/(^|\.)google\.[a-z.]+$|^com\.google\.android\.googlequicksearchbox$/, "google"],
  [/(^|\.)bing\.com$/, "bing"],
  [/(^|\.)yahoo\.[a-z.]+$/, "yahoo"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo"],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$|^com\.facebook\.katana$/, "facebook"],
  [/(^|\.)instagram\.com$|^com\.instagram\.android$/, "instagram"],
  [/(^|\.)tiktok\.com$|^com\.zhiliaoapp\.musically$/, "tiktok"],
  [/(^|\.)(youtube\.com|youtu\.be)$|^com\.google\.android\.youtube$/, "youtube"],
  [/(^|\.)(x\.com|twitter\.com|t\.co)$/, "x"],
  [/(^|\.)(linkedin\.com|lnkd\.in)$/, "linkedin"],
  [/(^|\.)(whatsapp\.com|wa\.me)$|^com\.whatsapp$/, "whatsapp"],
  [/^com\.google\.android\.gm$|(^|\.)mail\.google\.com$/, "gmail"],
  [/(^|\.)pinterest\.[a-z.]+$/, "pinterest"],
  [/(^|\.)reddit\.com$/, "reddit"],
  [/(^|\.)snapchat\.com$/, "snapchat"],
  [/^learn\.qwilo\.co\.za$/, "web-app"],
];

/**
 * Where this visit came from, worked out once when the tab arrives and kept for the visit: the app whose built-in
 * browser opened the site, else the website (or Android app) the link was on, by name or by domain only, never the full
 * address. "direct" when nothing says: a typed address, a bookmark, a QR code, or an app that hides it (WhatsApp, SMS).
 */
function visitSource(inApp: string | null): string {
  try {
    const kept = sessionStorage.getItem("qwilo-behaviour-source");
    if (kept && /^[a-z0-9][a-z0-9.-]{0,59}$/.test(kept)) return kept;
  } catch {
    /* ignore */
  }
  let source = inApp ?? "direct";
  if (!inApp && document.referrer) {
    try {
      const from = new URL(document.referrer);
      const host = (from.protocol === "android-app:" ? from.hostname : from.hostname.replace(/^(www|m|l|lm|mobile)\./, "")).toLowerCase();
      const known = KNOWN_SOURCES.find(([test]) => test.test(host));
      source = known ? known[1] : host.replace(/[^a-z0-9.-]/g, "").replace(/^[^a-z0-9]+/, "").slice(0, 60) || "direct";
    } catch {
      source = "direct";
    }
  }
  try {
    sessionStorage.setItem("qwilo-behaviour-source", source);
  } catch {
    /* ignore */
  }
  return source;
}

/** `/Curriculum/` → `/curriculum`. Only the characters the API accepts. */
function cleanPath(pathname: string): string {
  const p = pathname.toLowerCase().replace(/[^a-z0-9/_-]/g, "").replace(/\/+$/, "").slice(0, 100);
  return p.startsWith("/") ? p : `/${p}`;
}

function push(e: BehaviourEvent) {
  queue.push(e);
  if (queue.length >= MAX_BATCH) flush();
}

function flush() {
  while (queue.length) {
    const events = queue.splice(0, MAX_BATCH);
    const body = JSON.stringify({ sessionId, path, ctx, events });
    try {
      if (navigator.sendBeacon?.(ENDPOINT, body)) continue;
    } catch {
      /* fall through */
    }
    fetch(ENDPOINT, { method: "POST", body, keepalive: true, credentials: "omit", headers: { "Content-Type": "text/plain" } }).catch(() => undefined);
  }
}

const round = (n: number) => Math.round(Math.min(1, Math.max(0, n)) * 1000) / 1000;

function sectionOf(el: Element | null): HTMLElement | null {
  const found = (el?.closest("[data-track-section]") as HTMLElement | null) ?? null;
  return found && SECTION.test(found.dataset.trackSection ?? "") ? found : null;
}

/** A readable name for what was tapped, never reading what anyone typed. */
function labelOf(el: Element): string {
  const tagged = el.closest("[data-track]") as HTMLElement | null;
  if (tagged?.dataset.track) return tagged.dataset.track.slice(0, 80);

  const interactive = el.closest(INTERACTIVE) as HTMLElement | null;
  const node = interactive ?? (el as HTMLElement);
  const tag = node.tagName.toLowerCase();
  if (/^(input|textarea|select)$/.test(tag) || node.closest("[data-track-private],[contenteditable]")) return tag;

  const name = node.getAttribute("aria-label") || (interactive ? node.textContent?.trim() : "");
  return name ? `${tag}:${name.replace(/\s+/g, " ").slice(0, 40)}` : tag;
}

function isInteractive(el: Element): boolean {
  if (el.closest(INTERACTIVE)) return true;
  // React handlers leave no attribute behind; a pointer cursor is the tell.
  try {
    return getComputedStyle(el).cursor === "pointer";
  } catch {
    return false;
  }
}

function onClick(e: MouseEvent) {
  if (!shown) return;
  const el = e.target;
  if (!(el instanceof Element)) return;

  const section = sectionOf(el);
  const box = section?.getBoundingClientRect();
  const x = box && box.width ? (e.clientX - box.left) / box.width : e.clientX / window.innerWidth;
  const y = box && box.height ? (e.clientY - box.top) / box.height : (e.clientY + window.scrollY) / document.documentElement.scrollHeight;
  const aspect = box && box.height ? Math.round(Math.min(20, Math.max(0.05, box.width / box.height)) * 100) / 100 : undefined;
  const target = labelOf(el);
  const name = section?.dataset.trackSection;

  push({ type: "click", section: name, target, x: round(x), y: round(y), aspect, dead: !isInteractive(el) || undefined });
  // A tap that leaves for a store or the web app is the one that matters most: send it now, before the page goes.
  if (GET_APP.test(target)) flush();

  const now = Date.now();
  recent = recent.filter((c) => now - c.t < RAGE_WINDOW_MS && Math.hypot(c.x - e.clientX, c.y - e.clientY) < RAGE_RADIUS_PX);
  recent.push({ t: now, x: e.clientX, y: e.clientY });
  if (recent.length >= RAGE_TAPS && now - rageFired > RAGE_WINDOW_MS) {
    rageFired = now;
    push({ type: "rage_click", section: name, target, x: round(x), y: round(y), aspect });
  }
}

function onScroll() {
  if (!shown) return;
  const doc = document.documentElement;
  const depth = Math.min(100, Math.round(((window.scrollY + window.innerHeight) / doc.scrollHeight) * 100));
  if (depth <= maxDepth) return;
  maxDepth = depth;
  for (const d of DEPTHS) {
    if (depth >= d && !depthsHit.has(d)) {
      depthsHit.add(d);
      push({ type: "scroll_depth", depth: d });
    }
  }
}

/** Close the reading time of the section on screen. */
function endDwell() {
  if (!current) return;
  const durationMs = Date.now() - current.since;
  if (durationMs >= MIN_DWELL_MS) push({ type: "section_view", section: current.name, durationMs });
  current = null;
}

function observeSections() {
  observer?.disconnect();
  current = null;
  if (!("IntersectionObserver" in window)) return;
  // A one-pixel line across the middle of the screen: whichever section crosses it is the one being read, so exactly
  // one counts at a time, even a section taller than the screen.
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const name = (entry.target as HTMLElement).dataset.trackSection!;
        if (entry.isIntersecting) {
          if (current?.name === name) continue;
          endDwell();
          if (document.visibilityState === "visible") current = { name, since: Date.now() };
        } else if (current?.name === name) {
          endDwell();
        }
      }
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );
  document.querySelectorAll<HTMLElement>("[data-track-section]").forEach((el) => {
    if (SECTION.test(el.dataset.trackSection ?? "")) observer!.observe(el);
  });
}

/** The section in the middle of the screen now, for the end-of-visit record. */
function sectionInView(): string | undefined {
  return sectionOf(document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2))?.dataset.trackSection;
}

function endPage() {
  if (!shown) return;
  endDwell();
  if (visibleSince) activeMs += Date.now() - visibleSince;
  visibleSince = 0;
  push({ type: "exit", section: sectionInView(), depth: maxDepth, durationMs: activeMs });
  flush();
}

/** The page is on screen for the first time: now it counts as a page view. */
function showPage() {
  shown = true;
  visibleSince = Date.now();
  // The tab's first page, on screen from the start: how long it took to load (from the tap on the link until the
  // site's code ran). Later pages open without a reload, and a page first loaded in the background has no fair time.
  const loadMs = firstLoad && openedVisible ? Math.round(performance.now()) : undefined;
  firstLoad = false;
  push({ type: "pageview", durationMs: loadMs });
  onScroll();
  // After React has drawn the new page.
  requestAnimationFrame(observeSections);
}

function beginPage(newPath: string) {
  path = newPath;
  shown = false;
  activeMs = 0;
  visibleSince = 0;
  maxDepth = 0;
  depthsHit = new Set();
  recent = [];
  if (document.visibilityState === "visible") showPage();
}

function onVisibility() {
  if (document.visibilityState === "hidden") {
    // Switched away: maybe to a store, maybe for good. Record where they were; if they come back it carries on as the
    // same page view (the API keeps the last end-of-visit record of each visit).
    endPage();
  } else if (!shown) {
    showPage();
  } else {
    visibleSince = Date.now();
    observeSections();
  }
}

function allowed(): boolean {
  if (typeof window === "undefined" || window.location.origin !== SITE_URL) return false;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return !nav.webdriver && !nav.globalPrivacyControl && nav.doNotTrack !== "1";
}

/** Starts for this tab, or moves to a new page. Browser only. */
export function trackPage(pathname: string) {
  if (!allowed()) return;
  const next = cleanPath(pathname);

  if (!started) {
    started = true;
    sessionId = getSessionId();
    const ua = navigator.userAgent;
    const inApp = inAppBrowser(ua);
    ctx = {
      device: device(),
      os: system(ua),
      inApp,
      ref: campaign(),
      source: visitSource(inApp),
      theme: document.documentElement.dataset.theme === "light" ? "light" : "dark",
    };
    document.addEventListener("click", onClick, { capture: true, passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", () => {
      if (document.visibilityState !== "hidden") endPage();
    });
    window.setInterval(flush, FLUSH_MS);
    beginPage(next);
    return;
  }

  if (next === path) return;
  endPage();
  beginPage(next);
}

/** A short label from text: "How much data does it use?" → "how-much-data-does-it-use". */
export function trackSlug(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70);
}

/** Tracks each page the visitor opens. */
export function useBehaviourTracking(): void {
  const { pathname } = useLocation();
  useEffect(() => trackPage(pathname), [pathname]);
}
