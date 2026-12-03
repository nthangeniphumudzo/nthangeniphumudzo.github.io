/* Site-wide settings. Change them here, not in the pages.

   SITE_URL and SUPPORT_EMAIL are placeholders until the domain and inbox are
   confirmed (see the handover notes). Store links stay empty until the apps
   are live in the stores; while empty, the site shows "Coming soon". */
export const SITE_URL = "https://qwilo.co.za";
export const SUPPORT_EMAIL = "learn@qwilo.co.za";
export const APP_NAME = "Qwilo";
export const TAGLINE = "Getting smarter by day.";
export const LAST_UPDATED = "14 November 2026";
/* The date shown on the privacy policy, terms of use and account deletion pages. */
export const POLICIES_UPDATED = "3 December 2026";
/* The company that runs Qwilo, as it appears in the policies. */
export const COMPANY_NAME = "PH Creations Software (Pty) Ltd";

export const APP_STORE_URL = "";
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.phcreations.qwilo";

/* Where the waiting-list form sends sign-ups: QWILO's API (qwilo-api, POST /api/waitlist).
   Set VITE_API_URL at build time to point the site at another API, e.g. a local one for testing. */
export const API_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? "https://api.qwilo.co.za/api";
export const WAITLIST_ENDPOINT = `${API_URL}/waitlist`;
