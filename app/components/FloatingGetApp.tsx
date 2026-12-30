import { useEffect, useState } from "react";
import { APP_STORE_URL, PLAY_STORE_URL } from "../constants";
import { useGetApp } from "../lib/getApp";
import { AppStoreIcon, GooglePlayIcon } from "./StoreIcons";

/*
 * A floating "get the app" card at the bottom of the screen, shaped like the stores' own install banners. It slides in
 * once the visitor has scrolled away from the top, and takes over from the header's button, which hides meanwhile
 * (<html data-floating-app>, app.css), so there is only ever one. It slides away again at the top, and where the page
 * offers the stores itself ("Get the app") or ends (the footer), so it never covers them.
 *
 * On a phone the whole card is one link to that phone's store. On a computer it offers both stores.
 */
const SHOW_AFTER_PX = 280;

export default function FloatingGetApp() {
  const [open, setOpen] = useState(false);
  const target = useGetApp("floating");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      // Looked up each time: the page changes under this component when the visitor follows a link.
      const end = document.getElementById("get-the-app") ?? document.querySelector("footer");
      const reachedEnd = !!end && end.getBoundingClientRect().top < window.innerHeight - 120;
      setOpen(window.scrollY > SHOW_AFTER_PX && !reachedEnd);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-floating-app", open);
    return () => {
      document.documentElement.removeAttribute("data-floating-app");
    };
  }, [open]);

  const ios = target.store === "app-store";
  const storeName = ios ? "App Store" : "Google Play";
  const card =
    "pointer-events-auto flex items-center gap-3 rounded-[22px] bg-white/95 p-2.5 text-ink shadow-[0_18px_40px_-14px_rgba(0,0,0,0.5),0_4px_12px_-4px_rgba(0,0,0,0.25)] ring-1 ring-black/10 backdrop-blur-xl dark:bg-[#2c2c2e]/95 dark:text-white dark:ring-white/15";
  const icon = <img src="/icons/qwilo-app.png" alt="" width={56} height={56} className="h-14 w-14 flex-none rounded-[13px] ring-1 ring-black/10" />;

  return (
    <div
      inert={!open}
      style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 transition-transform duration-300 motion-reduce:transition-none ${open ? "translate-y-0" : "translate-y-[130%]"}`}
    >
      {target.store ? (
        <a
          href={target.href}
          rel={target.external ? "noopener" : undefined}
          data-track={target.track}
          aria-label={`Get the Qwilo app free on ${ios ? "the App Store" : "Google Play"}`}
          className={`${card} w-full max-w-sm transition-transform duration-150 active:scale-[0.985]`}
        >
          {icon}
          <span className="min-w-0 flex-1">
            <span className="block truncate font-heading text-[17px] max-[359px]:text-[15px] font-bold leading-tight">Get the app free</span>
            <span className="mt-1.5 flex items-center gap-1.5 text-sm leading-tight text-ink/70 dark:text-white/75">
              {ios ? <AppStoreIcon className="h-5 w-5 flex-none" /> : <GooglePlayIcon className="h-5 w-5 flex-none" />}
              {storeName}
            </span>
          </span>
          <span className="flex-none rounded-full bg-[#0F766E] px-6 py-2 max-[359px]:px-4 text-base font-semibold text-white">Get</span>
        </a>
      ) : (
        <div className={`${card} pr-4`}>
          {icon}
          <p className="font-heading text-[17px] font-bold leading-tight">Get the app free</p>
          <a href={APP_STORE_URL} rel="noopener" data-track="app-store:floating" className={storeLink}>
            <AppStoreIcon className="h-6 w-6" /> App Store
          </a>
          <a href={PLAY_STORE_URL} rel="noopener" data-track="google-play:floating" className={storeLink}>
            <GooglePlayIcon className="h-6 w-6" /> Google Play
          </a>
        </div>
      )}
    </div>
  );
}

const storeLink =
  "inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border border-black/15 px-4 text-sm font-semibold hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10";
