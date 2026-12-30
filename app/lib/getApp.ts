import { useEffect, useState } from "react";
import { APP_STORE_URL, PLAY_STORE_URL } from "../constants";
import { detectInAppBrowser, isAndroid, isIOS } from "./inApp";

/** The store for this device: the App Store on iPhone and iPad, Google Play on Android, null on a computer. */
export type Store = "app-store" | "google-play" | null;
export type GetAppTarget = { store: Store; href: string; track: string; external: boolean };

/* Where "Get the app" goes. Inside TikTok, Instagram or Facebook the stores can't open, so the link goes to the
   "Get the app" section, which has the "Open in Safari / Chrome" button; `store` still says which phone it is.
   The pages are prerendered, so the device is only known after the page loads. `where` names the button for the
   behaviour tracking: `nav:get-the-app`, `app-store:nav`, `google-play:floating`.

   `direct` always goes to a store, on a computer too: the App Store on a Mac, Google Play on anything else (and until
   the page has loaded, as most visitors are on Android). Only TikTok, Instagram and Facebook still get the section. */
export function useGetApp(where: string, direct = false): GetAppTarget {
  const section: GetAppTarget = { store: null, href: "/#get-the-app", track: `${where}:get-the-app`, external: false };
  const [target, setTarget] = useState<GetAppTarget>(direct ? { store: null, href: PLAY_STORE_URL, track: `google-play:${where}`, external: true } : section);

  useEffect(() => {
    const store: Store = isIOS() ? "app-store" : isAndroid() ? "google-play" : null;
    const opens = store ?? (direct ? (/Macintosh/.test(navigator.userAgent) ? "app-store" : "google-play") : null);
    if (!opens || detectInAppBrowser()) setTarget({ store, href: "/#get-the-app", track: `${where}:get-the-app`, external: false });
    else setTarget({ store, href: opens === "app-store" ? APP_STORE_URL : PLAY_STORE_URL, track: `${opens}:${where}`, external: true });
  }, [where, direct]);

  return target;
}
