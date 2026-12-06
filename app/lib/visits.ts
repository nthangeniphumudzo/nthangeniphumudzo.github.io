import { useEffect } from "react";
import { useLocation } from "react-router";
import { API_URL, SITE_URL } from "../constants";

/**
 * Counts each page view on qwilo.co.za, for the "Website visits" page in the admin dashboard.
 *
 * Sends one empty request per page, with no cookies and nothing about the visitor in it. The API counts unique
 * visitors by IP address per day and per month and keeps only a scrambled code of the address until the period ends
 * (qwilo-api/server/modules/siteVisits). Browsers that ask not to be tracked (Global Privacy Control or Do Not
 * Track) are not counted, and nothing is sent from local development or previews.
 */
export function useVisitCounter(): void {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.location.origin !== SITE_URL) return;
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (nav.globalPrivacyControl || nav.doNotTrack === "1") return;
    fetch(`${API_URL}/site-visits`, { method: "POST", keepalive: true, credentials: "omit" }).catch(() => undefined);
  }, [pathname]);
}
