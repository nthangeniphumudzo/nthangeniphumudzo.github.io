import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { COMPETITION_API, savedEntries } from "../lib/competition";

/*
 * A one-time pop-up about the share-and-win competition. It never shows on a visitor's first visit: it opens 30 seconds
 * into their second visit (or a later one, if they left the second before 30 seconds), counting only while the tab is
 * on screen, and never again on that browser after it has shown. A visit starts when someone comes back after
 * 30 minutes or more away. Not on the competition pages, not for someone who has entered, and not while the
 * competition is closed. Close it with the × in the top-right corner, Escape, or a tap outside; or go to the competition.
 */

const SHOWN_KEY = "qwilo-competition-popup-shown";
const VISITS_KEY = "qwilo-visits";
const FROM_VISIT = 2;
const AFTER_SECONDS = 30;
const NEW_VISIT_AFTER_MS = 30 * 60 * 1000;
const SKIP_PATHS = ["/competition", "/win"];

interface Visits {
  /** Visits so far, this one included. */
  count: number;
  /** Seconds on screen in this visit. */
  seconds: number;
  /** When the site was last on screen (ms). */
  lastSeen: number;
}

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Private mode or storage off: no visits are remembered, so the pop-up doesn't show.
  }
}

function loadVisits(): Visits {
  try {
    const v = JSON.parse(read(VISITS_KEY) ?? "null") as Partial<Visits> | null;
    if (v && Number.isFinite(v.count) && Number.isFinite(v.seconds) && Number.isFinite(v.lastSeen)) return v as Visits;
  } catch {
    // Start again.
  }
  return { count: 0, seconds: 0, lastSeen: 0 };
}

/** Records that the site is on screen now: starts a new visit after 30 minutes away, and adds `seconds`. */
function touch(seconds: number): Visits {
  const now = Date.now();
  const v = loadVisits();
  const next = now - v.lastSeen > NEW_VISIT_AFTER_MS ? { count: v.count + 1, seconds: 0, lastSeen: now } : { ...v, seconds: v.seconds + seconds, lastSeen: now };
  write(VISITS_KEY, JSON.stringify(next));
  return next;
}

const onSkippedPage = (pathname: string) => SKIP_PATHS.includes(pathname.replace(/\/$/, ""));

export default function CompetitionPopup() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const pathRef = useRef(pathname);
  pathRef.current = pathname;

  // Count visits and the seconds of this one on screen; 30 seconds into the second visit, check the competition is
  // open and show the pop-up once.
  useEffect(() => {
    touch(0);
    if (read(SHOWN_KEY)) return;
    let checking = false;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      const visits = touch(1);
      if (checking || read(SHOWN_KEY) || savedEntries().length > 0) return;
      if (visits.count < FROM_VISIT || visits.seconds < AFTER_SECONDS || onSkippedPage(pathRef.current)) return;
      checking = true;
      fetch(COMPETITION_API, { credentials: "omit" })
        .then(res => (res.ok ? (res.json() as Promise<{ data?: { open?: boolean } }>) : null))
        .then(body => {
          if (!body?.data?.open || read(SHOWN_KEY)) {
            window.clearInterval(timer); // Closed (or already shown): stop for this page load.
            return;
          }
          if (onSkippedPage(pathRef.current)) {
            checking = false; // On the competition page now: show it on the next page instead.
            return;
          }
          window.clearInterval(timer);
          write(SHOWN_KEY, new Date().toISOString());
          setOpen(true);
        })
        .catch(() => {
          window.setTimeout(() => (checking = false), 30_000); // No answer: try again in 30 seconds.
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
