/* TikTok, Instagram and Facebook open links in their own built-in browser, which won't open the App Store or
   Google Play. Shared by the hero button and the hint in "Get the app". Browser only: the pages are prerendered,
   so callers run these after the page loads. */

const IN_APP_BROWSERS: { name: string; test: RegExp }[] = [
  { name: "TikTok", test: /BytedanceWebview|musical_ly|TikTok|trill_|ByteLocale/i },
  { name: "Instagram", test: /Instagram/i },
  { name: "Facebook", test: /FBAN|FBAV|FB_IAB|FBIOS/i },
];

/** iPhone and iPad (an iPad can report itself as a Mac with a touch screen). */
export function isIOS(): boolean {
  const ua = navigator.userAgent || "";
  return /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
}

export function isAndroid(): boolean {
  return /Android/i.test(navigator.userAgent || "");
}

/** The app whose built-in browser this is ("TikTok"), or null. `?inapp=tiktok` previews it in any browser. */
export function detectInAppBrowser(): string | null {
  if (typeof navigator === "undefined") return null;
  const preview = new URLSearchParams(window.location.search).get("inapp");
  const forced = IN_APP_BROWSERS.find((b) => b.name.toLowerCase() === preview?.toLowerCase());
  if (forced) return forced.name;
  const ua = navigator.userAgent || "";
  // These apps' browsers only exist on phones and tablets; a desktop never sees the hint.
  const mobile = /Android|iPhone|iPad|iPod/i.test(ua) || navigator.maxTouchPoints > 1;
  if (!mobile) return null;
  return IN_APP_BROWSERS.find((b) => b.test.test(ua))?.name ?? null;
}

/** This page with ?via=<app>, so the visit in the real browser arrives marked. */
export function escapeUrl(app: string): URL {
  const url = new URL(window.location.href);
  url.searchParams.delete("inapp");
  url.searchParams.set("via", app.toLowerCase());
  url.hash = "";
  return url;
}

/**
 * Tries to open this page in Safari (iPhone, iPad) or Chrome (Android), landing on the store buttons.
 * Calls `onRefused` if the page is still on screen after a moment: the app blocked the handoff.
 */
export function openInPhoneBrowser(app: string, onRefused: () => void): () => void {
  let left = false;
  const hide = () => {
    if (document.visibilityState === "hidden") left = true;
  };
  document.addEventListener("visibilitychange", hide);
  const url = escapeUrl(app);
  if (isIOS()) {
    // Safari's own link scheme (iOS 17 and later). Some in-app browsers ignore it.
    window.location.href = `x-safari-${url.href}#get-the-app`;
  } else {
    // An Android intent for Chrome. If Chrome is missing, the fallback opens the page in the phone's default browser.
    const fallback = encodeURIComponent(`${url.href}#get-the-app`);
    window.location.href = `intent://${url.host}${url.pathname}${url.search}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${fallback};end`;
  }
  const timer = window.setTimeout(() => {
    document.removeEventListener("visibilitychange", hide);
    if (!left && document.visibilityState === "visible") onRefused();
  }, 1500);
  return () => {
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", hide);
  };
}
