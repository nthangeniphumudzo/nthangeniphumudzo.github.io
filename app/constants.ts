/* Site-wide settings. Change them here, not in the pages.

   SITE_URL and SUPPORT_EMAIL are placeholders until the domain and inbox are
   confirmed (see the handover notes). A store link left empty shows that
   store's badge dimmed, as "Coming soon". */
export const SITE_URL = "https://qwilo.co.za";
/* The Qwilo API, used only to count page views (lib/visits.ts). */
export const API_URL = "https://api.qwilo.co.za/api";
export const SUPPORT_EMAIL = "learn@qwilo.co.za";
export const APP_NAME = "Qwilo";
export const TAGLINE = "Getting smarter by the day.";
export const LAST_UPDATED = "14 November 2026";
/* The date shown on the privacy policy, terms of use and account deletion pages. */
export const POLICIES_UPDATED = "13 December 2026";
/* The company that runs Qwilo, as it appears in the policies. */
export const COMPANY_NAME = "PH Creations Software (Pty) Ltd";

export const APP_STORE_URL = "https://apps.apple.com/app/qwilo/id6835755392";
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.phcreations.qwilo";
/* The learner web app: the same account and progress as the phone app, in any browser.
   Switched off since 2026-12-30: while this is empty, the site shows no link to it. To bring it back, set it to
   "https://learn.qwilo.co.za" and add the web version back to the "Which devices" answer in content.ts. */
export const WEB_APP_URL: string = "";

/* Qwilo's own social accounts, shown in the footer and given to search engines. */
export const SOCIAL_LINKS = [
  { name: "TikTok", handle: "@qwiloapp", url: "https://www.tiktok.com/@qwiloapp" },
  { name: "Instagram", handle: "@qwilo_app", url: "https://www.instagram.com/qwilo_app/" },
  { name: "Facebook", handle: "Qwilo", url: "https://www.facebook.com/profile.php?id=61577818375642" },
] as const;
