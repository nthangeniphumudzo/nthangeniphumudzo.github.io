import { useEffect, useState } from "react";
import { APP_NAME, APP_STORE_URL, PLAY_STORE_URL, TAGLINE } from "../constants";
import { useGetApp } from "../lib/getApp";
import { AppStoreGlyph, AppStoreIcon, GooglePlayGlyph, GooglePlayIcon } from "./StoreIcons";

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
  // Dark in both themes, like the iPhone's own App Store banner.
  const card =
    "pointer-events-auto flex items-center gap-3 max-[359px]:gap-2 rounded-[24px] bg-[#2b2928]/95 p-2.5 text-white shadow-[0_18px_40px_-14px_rgba(0,0,0,0.6),0_4px_12px_-4px_rgba(0,0,0,0.3)] ring-1 ring-white/10 backdrop-blur-xl";
  const icon = <img src="/icons/qwilo-app.png" alt="" width={62} height={62} className="h-[62px] w-[62px] flex-none rounded-[14px] ring-1 ring-white/15 max-[359px]:h-[52px] max-[359px]:w-[52px]" />;
  const name = <span className="block text-[17px] font-medium leading-[1.3]">{APP_NAME}</span>;
  const slogan = <span className="block whitespace-nowrap text-[13px] leading-[1.35] text-[#aeaeb2] max-[374px]:text-xs max-[359px]:text-[10.5px]">{TAGLINE.replace(/\.$/, "")}</span>;

  return (
    <div
      inert={!open}
      style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-2 transition-transform duration-300 motion-reduce:transition-none ${open ? "translate-y-0" : "translate-y-[130%]"}`}
    >
      {target.store ? (
        <a
          href={target.href}
          rel={target.external ? "noopener" : undefined}
          data-track={target.track}
          aria-label={`Get the Qwilo app free on ${ios ? "the App Store" : "Google Play"}`}
          className={`${card} w-full max-w-md transition-transform duration-150 active:scale-[0.985]`}
        >
          {icon}
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-1.5 text-[13px] leading-[1.35] text-[#aeaeb2]">
              {ios ? <AppStoreGlyph className="h-4 w-4 flex-none" /> : <GooglePlayGlyph className="h-3.5 w-3.5 flex-none" />}
              {storeName}
            </span>
            {name}
            {slogan}
          </span>
          <span className="flex flex-none flex-col items-center gap-1 pr-0.5 pt-3">
            <span className="rounded-full bg-[#6e6e73] px-5 py-1 text-base font-bold leading-6 max-[359px]:px-4">Get</span>
            <span className="whitespace-nowrap text-[9.5px] max-[359px]:text-[8.5px] leading-3 text-[#aeaeb2]">In-App Purchases</span>
          </span>
        </a>
      ) : (
        <div className={`${card} pr-4`}>
          {icon}
          <p className="mr-3">
            {name}
            {slogan}
          </p>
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
  "inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-[#6e6e73] px-4 text-sm font-semibold text-white hover:bg-[#636368]";
