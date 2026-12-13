import { useEffect, useState } from "react";
import { detectInAppBrowser, escapeUrl, isIOS, openInPhoneBrowser } from "../lib/inApp";

/* TikTok, Instagram and Facebook open links in their own built-in browser,
   which won't open the App Store or Google Play: tapping a badge there does
   nothing, or shows an error. When the page is in one of those browsers, this
   offers a button that opens the same page in the phone's own browser (Safari
   on iPhone and iPad, Chrome on Android), with the manual steps and a copy-link
   button underneath for when the app refuses the handoff.

   The address is stamped with ?via=<app>, so a visit that made it out arrives
   marked, and lands on the store buttons.

   The pages are prerendered, so the check runs in the visitor's browser after
   the page loads; everywhere else this shows nothing. */
export default function InAppBrowserHint() {
  const [app, setApp] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [refused, setRefused] = useState(false);

  useEffect(() => {
    const found = detectInAppBrowser();
    setApp(found);
    // Arrived in the real browser from the button (or the ••• menu): go straight to the store buttons.
    if (!found && new URLSearchParams(window.location.search).get("via") && !window.location.hash) {
      document.getElementById("get-the-app")?.scrollIntoView();
    }
  }, []);

  if (!app) return null;

  const ios = isIOS();
  const browser = ios ? "Safari" : "Chrome";

  function openInBrowser() {
    if (!app) return;
    setRefused(false);
    openInPhoneBrowser(app, () => setRefused(true));
  }

  async function copyLink() {
    if (!app) return;
    const link = `${escapeUrl(app).href}#get-the-app`;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      window.prompt("Copy this link, then paste it in your browser:", link);
    }
  }

  return (
    <div role="note" data-track-section="inapp-hint" className="mx-auto mt-8 max-w-md rounded-2xl bg-white px-5 py-5 text-left text-ink">
      <p className="font-heading text-lg font-bold">Opened from {app}?</p>
      <p className="mt-1 text-[15px] leading-relaxed text-ink/80">
        {app} doesn't let its built-in browser open the app stores, so the buttons below may not work here. Open this page in {browser} first:
      </p>
      <button
        type="button"
        data-track={ios ? "inapp:open-safari" : "inapp:open-chrome"}
        onClick={openInBrowser}
        className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#0F766E] px-5 text-base font-semibold text-white hover:bg-[#115E59]"
      >
        Open in {browser}
      </button>
      {refused && (
        <p role="status" className="mt-3 rounded-xl bg-[#FFEDD5] px-3 py-2 text-sm text-[#9A3412]">
          {app} didn't let {browser} open. Use the steps below instead.
        </p>
      )}
      <p className="mt-4 text-sm font-semibold text-ink/70">If nothing happens:</p>
      <ol className="mt-1 list-decimal space-y-1 pl-5 text-[15px] leading-relaxed">
        <li>
          Tap the <strong>three dots (•••)</strong> at the top right of the screen.
        </li>
        <li>
          Tap <strong>Open in browser</strong>.
        </li>
        <li>Tap the store button again to download QWILO.</li>
      </ol>
      <button
        type="button"
        data-track="inapp:copy-link"
        onClick={copyLink}
        className="mt-4 inline-flex min-h-11 items-center rounded-full border border-ink/20 px-5 text-sm font-semibold hover:bg-ink/5"
      >
        {copied ? `Link copied: paste it in ${browser}` : "Or copy the link"}
      </button>
    </div>
  );
}
