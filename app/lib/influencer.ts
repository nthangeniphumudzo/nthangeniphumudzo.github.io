import { useEffect } from "react";
import { API_URL, SITE_URL } from "../constants";
import { asksNotToBeTracked, visitorId } from "./competition";

/**
 * Influencers' links: https://qwilo.co.za/?ref=<code> (made in the admin dashboard, Competition > Influencers;
 * qwilo-api/server/modules/influencers). The API counts each person once per link, and once more when they tap through
 * to an app store in the same visit. Which codes are influencers' is known only to the API: it ignores any other `ref`.
 * Nothing is sent from local development or previews, or from browsers that ask not to be tracked.
 */

const ENDPOINT = `${API_URL}/influencers/visits`;
const CODE = /^[a-z0-9][a-z0-9-]{0,28}[a-z0-9]$/;
/** Lives in sessionStorage: the code stays with the visit as the person opens other pages. */
const VISIT_KEY = "qwilo-influencer";
/** The phone app's own share link, not an influencer. */
const NOT_INFLUENCERS = ["screenshot"];
const GET_APP = /^(app-store|google-play|web-app):/;

function codeOnArrival(): string | null {
  const code = new URLSearchParams(window.location.search).get("ref")?.trim().toLowerCase();
  return code && CODE.test(code) && !NOT_INFLUENCERS.includes(code) ? code : null;
}

/** Plain text, so the browser sends it without asking the API first and still delivers it while a store opens. */
function send(code: string, tap: boolean): void {
  const id = visitorId();
  if (!id) return;
  const body = JSON.stringify({ code, visitorId: id, tap });
  try {
    if (navigator.sendBeacon?.(ENDPOINT, body)) return;
  } catch {
    /* fall through */
  }
  fetch(ENDPOINT, { method: "POST", body, keepalive: true, credentials: "omit", headers: { "Content-Type": "text/plain" } }).catch(() => undefined);
}

export function useInfluencerReferral(): void {
  useEffect(() => {
    if (window.location.origin !== SITE_URL || asksNotToBeTracked()) return;
    const arrived = codeOnArrival();
    let code = arrived;
    try {
      if (arrived) sessionStorage.setItem(VISIT_KEY, arrived);
      else code = sessionStorage.getItem(VISIT_KEY);
    } catch {
      /* storage is blocked: this page only */
    }
    if (!code || !CODE.test(code)) return;
    const from = code;

    // Apps such as Instagram load links before anyone taps them: count the visit once the page is on screen.
    const count = () => {
      if (document.visibilityState !== "visible") return;
      document.removeEventListener("visibilitychange", count);
      send(from, false);
    };
    if (arrived) {
      document.addEventListener("visibilitychange", count);
      count();
    }

    const onClick = (e: MouseEvent) => {
      const track = (e.target as Element | null)?.closest?.("[data-track]")?.getAttribute("data-track") ?? "";
      if (GET_APP.test(track)) send(from, true);
    };
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("visibilitychange", count);
      document.removeEventListener("click", onClick, true);
    };
  }, []);
}
