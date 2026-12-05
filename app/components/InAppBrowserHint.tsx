import { useEffect, useState } from "react";

/* TikTok, Instagram and Facebook open links in their own built-in browser,
   which won't open the App Store or Google Play: tapping a badge there does
   nothing, or shows an error. When the page is in one of those browsers, this
   tells the visitor how to open it in their phone's own browser.

   The pages are prerendered, so the check runs in the visitor's browser after
   the page loads; everywhere else this shows nothing. */
const IN_APP_BROWSERS: { name: string; test: RegExp }[] = [
  { name: "TikTok", test: /BytedanceWebview|musical_ly|TikTok|trill_|ByteLocale/i },
  { name: "Instagram", test: /Instagram/i },
  { name: "Facebook", test: /FBAN|FBAV|FB_IAB|FBIOS/i },
];

function detectInAppBrowser(): string | null {
  if (typeof navigator === "undefined") return null;
  // ?inapp=tiktok (or instagram, facebook) shows the hint in any browser, to preview it.
  const preview = new URLSearchParams(window.location.search).get("inapp");
  const forced = IN_APP_BROWSERS.find((b) => b.name.toLowerCase() === preview?.toLowerCase());
  if (forced) return forced.name;
  const ua = navigator.userAgent || "";
  // These apps' browsers only exist on phones and tablets; a desktop never sees the hint.
  // (An iPad can report itself as a Mac, so a touch screen counts too.)
  const mobile = /Android|iPhone|iPad|iPod/i.test(ua) || navigator.maxTouchPoints > 1;
  if (!mobile) return null;
  return IN_APP_BROWSERS.find((b) => b.test.test(ua))?.name ?? null;
}

export default function InAppBrowserHint() {
  const [app, setApp] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setApp(detectInAppBrowser());
  }, []);

  if (!app) return null;

  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  const browser = isIOS ? "Safari" : "Chrome";

  async function copyLink() {
    const link = "https://qwilo.co.za/#get-the-app";
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      window.prompt("Copy this link, then paste it in your browser:", link);
    }
  }

  return (
    <div role="note" className="mx-auto mt-8 max-w-md rounded-2xl bg-white px-5 py-5 text-left text-ink">
      <p className="font-heading text-lg font-bold">Opened from {app}?</p>
      <p className="mt-1 text-[15px] leading-relaxed text-ink/80">
        {app} doesn't let its built-in browser open the app stores, so the buttons below may not work here. Open this page in {browser} first:
      </p>
      <ol className="mt-3 list-decimal space-y-1 pl-5 text-[15px] leading-relaxed">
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
        onClick={copyLink}
        className="mt-4 inline-flex min-h-11 items-center rounded-full border border-ink/20 px-5 text-sm font-semibold hover:bg-ink/5"
      >
        {copied ? `Link copied: paste it in ${browser}` : "Or copy the link"}
      </button>
    </div>
  );
}
