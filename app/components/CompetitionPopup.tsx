import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { COMPETITION_API, savedEntries } from "../lib/competition";

/*
 * A one-time pop-up about the share-and-win competition. It opens once a visitor has had the website on screen for a
 * minute (counted across pages, only while the tab is visible), and never again on that browser after it has shown.
 * Not on the competition pages, not for someone who has entered, and not while the competition is closed.
 * Close it with the × in the top-right corner, Escape, or a tap outside; or go to the competition page.
 */

const SHOWN_KEY = "qwilo-competition-popup-shown";
const SECONDS_KEY = "qwilo-seconds-on-site";
const AFTER_SECONDS = 60;
const SKIP_PATHS = ["/competition", "/win"];

function read(store: Storage | undefined, key: string): string | null {
  try {
    return store?.getItem(key) ?? null;
  } catch {
    return null;
  }
}
function write(store: Storage | undefined, key: string, value: string): void {
  try {
    store?.setItem(key, value);
  } catch {
    // Private mode or storage off: the pop-up may show again, which is harmless.
  }
}

const onSkippedPage = (pathname: string) => SKIP_PATHS.includes(pathname.replace(/\/$/, ""));

export default function CompetitionPopup() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const pathRef = useRef(pathname);
  pathRef.current = pathname;

  // Count the seconds the website is on screen; at a minute, check the competition is open and show the pop-up once.
  useEffect(() => {
    if (read(window.localStorage, SHOWN_KEY) || savedEntries().length > 0) return;
    let seconds = Number(read(window.sessionStorage, SECONDS_KEY)) || 0;
    let checking = false;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible" || checking) return;
      seconds += 1;
      write(window.sessionStorage, SECONDS_KEY, String(seconds));
      if (seconds < AFTER_SECONDS || onSkippedPage(pathRef.current)) return;
      checking = true;
      fetch(COMPETITION_API, { credentials: "omit" })
        .then(res => (res.ok ? (res.json() as Promise<{ data?: { open?: boolean } }>) : null))
        .then(body => {
          window.clearInterval(timer);
          if (!body?.data?.open || onSkippedPage(pathRef.current) || read(window.localStorage, SHOWN_KEY)) return;
          write(window.localStorage, SHOWN_KEY, new Date().toISOString());
          setOpen(true);
        })
        .catch(() => {
          checking = false; // Try again on a later second.
        });
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const el = dialog.current;
    if (open && el && !el.open) el.showModal();
  }, [open]);

  if (!open) return null;

  const close = () => {
    dialog.current?.close();
    setOpen(false);
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="competition-popup-title"
      data-track-section="competition-popup"
      onClose={() => setOpen(false)}
      onClick={e => {
        if (e.target === dialog.current) close(); // a tap on the backdrop
      }}
      className="competition-popup m-auto w-[min(92vw,30rem)] overflow-hidden rounded-3xl bg-[#ECE7DF] p-0 text-[#14161C] shadow-2xl backdrop:bg-black/60"
    >
      <div className="relative">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          data-track="competition-popup:close"
          className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-[#14161C] hover:bg-white"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <img
          src="/prizes/collection-760.webp"
          width={760}
          height={570}
          alt="The Qwilo collection: a Qwilo tee, thermal bottle and pencil pouch"
          className="h-auto w-full px-6 pt-12"
        />
        <div className="px-6 pb-7 pt-4 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5A524C]">Qwilo competition</p>
          <h2 id="competition-popup-title" className="mt-2 font-heading text-3xl font-bold leading-tight">Sharing is caring.</h2>
          <p className="mt-3 text-[#3D3833]">
            Share your own Qwilo link. <strong className="text-[#14161C]">Every Friday, someone wins the full Qwilo collection:</strong> a tee, a thermal bottle and a pencil pouch.
          </p>
          <a
            href="/competition"
            onClick={close}
            data-track="competition-popup:go"
            className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#14161C] px-6 text-sm font-semibold text-white hover:opacity-90"
          >
            See the competition
          </a>
        </div>
      </div>
    </dialog>
  );
}
