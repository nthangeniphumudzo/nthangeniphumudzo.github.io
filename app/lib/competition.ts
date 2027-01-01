import { useEffect } from "react";
import { API_URL, SITE_URL } from "../constants";

/**
 * The share-and-win competition (routes/competition.tsx; qwilo-api/server/modules/competition).
 *
 * An entrant's link is https://qwilo.co.za/?r=<code>. When someone opens the website through it, the website tells the
 * API once, with a random id this browser keeps, so each person counts once for that link. The API keeps only scrambled
 * codes of the id and the IP address. Nothing is sent for the entrant's own links, from local development or previews,
 * or from browsers that ask not to be tracked.
 */

const VISITOR_KEY = "qwilo-visitor-id";
const ENTRY_KEY = "qwilo-competition";
const COUNTED_KEY = "qwilo-competition-counted";
const CODE = /^[a-hjkmnp-z2-9]{8}$/;

export const COMPETITION_API = `${API_URL}/competition`;

/** The competition banner, shown when the competition page or an entrant's link is shared (WhatsApp, Facebook, X). */
export const COMPETITION_SHARE_IMAGE = {
  path: "/share/competition-2.jpg",
  width: 1200,
  height: 630,
  alt: "Sharing is caring: win the full Qwilo collection every Friday. A Qwilo tee, thermal bottle and pencil pouch.",
};

export interface CompetitionLink {
  code: string;
  link: string;
  visitors: number;
}

function storage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function asksNotToBeTracked(): boolean {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return Boolean(nav.globalPrivacyControl) || nav.doNotTrack === "1";
}

/** This browser's random id, made the first time it is needed. */
export function visitorId(): string | undefined {
  const store = storage();
  if (!store) return undefined;
  let id = store.getItem(VISITOR_KEY);
  if (!id || !/^[0-9a-f-]{32,36}$/i.test(id)) {
    id = typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, "0")).join("");
    store.setItem(VISITOR_KEY, id);
  }
  return id;
}

/** The links entered on this browser (the last one first): visits to them from here never count. */
export function savedEntries(): string[] {
  try {
    const value = JSON.parse(storage()?.getItem(ENTRY_KEY) ?? "[]") as unknown;
    return Array.isArray(value) ? value.filter((c): c is string => typeof c === "string" && CODE.test(c)) : [];
  } catch {
    return [];
  }
}

export function saveEntry(code: string): void {
  storage()?.setItem(ENTRY_KEY, JSON.stringify([code, ...savedEntries().filter(c => c !== code)].slice(0, 10)));
}

/** Counts this visit for the entrant whose link brought the visitor here, once per link. */
export function useCompetitionReferral(): void {
  useEffect(() => {
    if (window.location.origin !== SITE_URL) return;
    // /win only carries the share picture and sends the visitor on to the home page, which counts the visit.
    if (window.location.pathname.replace(/\/$/, "") === "/win") return;
    const code = new URLSearchParams(window.location.search).get("r")?.trim().toLowerCase();
    if (!code || !CODE.test(code) || asksNotToBeTracked()) return;
    if (savedEntries().includes(code)) return;
    const store = storage();
    const counted = (store?.getItem(COUNTED_KEY) ?? "").split(",").filter(Boolean);
    if (counted.includes(code)) return;
    const id = visitorId();
    if (!id) return;
    fetch(`${COMPETITION_API}/visits`, {
      method: "POST",
      keepalive: true,
      credentials: "omit",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, visitorId: id }),
    })
      .then(res => {
        if (res.ok) store?.setItem(COUNTED_KEY, [code, ...counted].slice(0, 50).join(","));
      })
      .catch(() => undefined);
  }, []);
}
