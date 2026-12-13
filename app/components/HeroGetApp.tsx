import { useEffect, useState } from "react";
import { APP_STORE_URL, PLAY_STORE_URL } from "../constants";
import { detectInAppBrowser, isAndroid, isIOS, openInPhoneBrowser } from "../lib/inApp";

/* The hero's main button. Most visitors arrive on a phone from TikTok or Instagram, so it does the most useful
   thing for where they are:
   - inside TikTok, Instagram or Facebook (which won't open the stores): "Open in Safari / Chrome", landing on the
     store buttons;
   - on an iPhone or Android phone: straight to its store;
   - anywhere else (and before the page has loaded in the browser): "Get the app", down to the store buttons. */
type Mode = { kind: "default" } | { kind: "inapp"; app: string; browser: "Safari" | "Chrome" } | { kind: "store"; store: "app-store" | "google-play" };

const base =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-7 font-semibold text-white hover:opacity-90 dark:bg-white dark:text-ink";

export default function HeroGetApp() {
  const [mode, setMode] = useState<Mode>({ kind: "default" });
  const [refused, setRefused] = useState(false);

  useEffect(() => {
    const app = detectInAppBrowser();
    if (app) setMode({ kind: "inapp", app, browser: isIOS() ? "Safari" : "Chrome" });
    else if (isIOS() && APP_STORE_URL) setMode({ kind: "store", store: "app-store" });
    else if (isAndroid() && PLAY_STORE_URL) setMode({ kind: "store", store: "google-play" });
  }, []);

  if (mode.kind === "inapp") {
    return (
      <div className="flex w-full flex-col items-center gap-2 sm:w-auto">
        <button
          type="button"
          data-track={mode.browser === "Safari" ? "inapp:open-safari" : "inapp:open-chrome"}
          onClick={() => {
            setRefused(false);
            openInPhoneBrowser(mode.app, () => setRefused(true));
          }}
          className={base}
        >
          Get the app: open in {mode.browser}
        </button>
        {refused ? (
          <a href="#get-the-app" data-track="hero:get-the-app" role="status" className="max-w-xs text-sm font-medium text-[var(--accent)] underline">
            {mode.app} blocked it. Tap here for the steps.
          </a>
        ) : (
          <p className="max-w-xs text-sm text-[var(--text-muted)]">{mode.app} can't open the app stores, so this opens the page in {mode.browser}.</p>
        )}
      </div>
    );
  }

  if (mode.kind === "store") {
    const ios = mode.store === "app-store";
    return (
      <a href={ios ? APP_STORE_URL : PLAY_STORE_URL} rel="noopener" data-track={`${mode.store}:hero`} className={base}>
        Get the app: {ios ? "App Store" : "Google Play"}
      </a>
    );
  }

  return (
    <a href="#get-the-app" data-track="hero:get-the-app" className={base}>
      Get the app
    </a>
  );
}
