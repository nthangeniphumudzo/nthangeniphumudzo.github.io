import { useEffect, useState, type ReactNode } from "react";
import { APP_STORE_URL, PLAY_STORE_URL } from "../constants";
import { detectInAppBrowser, isAndroid, isIOS } from "../lib/inApp";

/* "Get the app", wherever it appears. On an iPhone or iPad it opens the App Store and on Android Google Play,
   in one tap. Everywhere else it goes down to "Get the app" on the home page: on a computer (both stores and the
   web app are there), and inside TikTok, Instagram or Facebook, whose browsers can't open the stores, so the
   visitor first needs that section's "Open in Safari / Chrome" button.

   The prerendered link goes to the section, so it works before scripts load; the store is picked in the browser.
   `where` names the button for the behaviour tracking: `nav:get-the-app`, `app-store:nav`, `google-play:nav`. */
type Target = { href: string; track: string; external: boolean };

export default function GetAppLink({ where, className, children = "Get the app" }: { where: string; className: string; children?: ReactNode }) {
  const [target, setTarget] = useState<Target>({ href: "/#get-the-app", track: `${where}:get-the-app`, external: false });

  useEffect(() => {
    if (detectInAppBrowser()) return;
    if (isIOS() && APP_STORE_URL) setTarget({ href: APP_STORE_URL, track: `app-store:${where}`, external: true });
    else if (isAndroid() && PLAY_STORE_URL) setTarget({ href: PLAY_STORE_URL, track: `google-play:${where}`, external: true });
  }, [where]);

  return (
    <a href={target.href} data-track={target.track} rel={target.external ? "noopener" : undefined} className={className}>
      {children}
    </a>
  );
}
