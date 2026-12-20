import { useEffect, useState, type FormEvent } from "react";
import type { Route } from "./+types/competition";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Board from "../components/Board";
import { pageMeta } from "../lib/seo";
import { COMPANY_NAME, SUPPORT_EMAIL } from "../constants";
import { COMPETITION_API, COMPETITION_SHARE_IMAGE, saveEntry, savedEntries, visitorId, type CompetitionLink } from "../lib/competition";

export function meta(_: Route.MetaArgs) {
  return pageMeta({
    title: "Share and win",
    description: "Share your Qwilo link with friends and classmates. Every Friday the person whose link brought the most people wins a Qwilo tee, thermal bottle and pencil pouch.",
    path: "/competition",
    image: COMPETITION_SHARE_IMAGE,
  });
}

/* The prize, photographed together as one package (tee back and front, thermal bottle, pencil pouch). */
const COLLECTION = {
  src: "/prizes/collection.webp",
  srcSet: "/prizes/collection-760.webp 760w, /prizes/collection.webp 1439w",
  width: 1439,
  height: 1080,
  alt: "The Qwilo collection: a black Qwilo T-shirt (back with the large head logo, front with the small chest logo), a white and mocha Qwilo thermal bottle, and a denim Qwilo pencil pouch with a red zip.",
};

const STEPS = [
  ["1. Get your link", "Enter your name and cellphone number below."],
  ["2. Share it", "Send it on WhatsApp, TikTok, Instagram, Facebook or anywhere."],
  ["3. Win on Friday", "Everyone who opens qwilo.co.za through your link counts."],
];

const SHARE_TEXT = "I'm learning with Qwilo: short CAPS lessons, quizzes and past papers for high school, on your phone. Have a look:";

const button =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition hover:opacity-90 disabled:opacity-60";
const primary = `${button} bg-ink text-white dark:bg-white dark:text-ink`;
const field = "mt-1 block min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 text-base";

type Status = "loading" | "open" | "closed" | "unknown";

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${COMPETITION_API}${path}`, { credentials: "omit", ...init });
  const body = (await res.json().catch(() => null)) as { success: boolean; data?: T; error?: { message?: string } } | null;
  if (!res.ok || !body?.success) throw new Error(body?.error?.message ?? (res.status === 429 ? "Too many tries. Wait a few minutes and try again." : "Something went wrong. Please try again."));
  return body.data as T;
}

export default function Competition() {
  const [status, setStatus] = useState<Status>("loading");
  const [entry, setEntry] = useState<CompetitionLink | null>(null);

  useEffect(() => {
    api<{ open: boolean }>("").then(s => setStatus(s.open ? "open" : "closed")).catch(() => setStatus("unknown"));
    const [last] = savedEntries();
    if (last) api<CompetitionLink>(`/links/${last}`).then(setEntry).catch(() => undefined);
  }, []);

  return (
    <>
      <Navbar />
      <div className="relative isolate">
        <Board spots={[{ sketch: "atom", at: "lt" }, { sketch: "wave", at: "rt", className: "max-sm:hidden lg:top-[34rem]" }]} />
        <main data-track-section="competition" className="mx-auto max-w-6xl px-4 pb-24 pt-14 sm:px-6 lg:px-8">
          {/* The banner: the competition poster as one card, the whole prize shown as one package. */}
          <section aria-labelledby="competition-title" className="overflow-hidden rounded-[2rem] bg-[#ECE7DF] text-[#14161C] shadow-sm">
            <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-6 lg:p-12">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#5A524C]">Qwilo competition</p>
                <h1 id="competition-title" className="mt-3 text-5xl font-bold leading-[1.02] sm:text-6xl">Sharing is caring.</h1>
                <p className="mt-5 max-w-xl text-lg text-[#3D3833]">
                  Share your own Qwilo link with friends and classmates. <strong className="text-[#14161C]">Every Friday, the person whose link brought the most people wins the full Qwilo collection.</strong>
                </p>
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#5A524C]">Tee · Thermal bottle · Pencil pouch</p>
                <a href="#enter" data-track="competition:banner-enter" className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full bg-[#14161C] px-6 text-sm font-semibold text-white hover:opacity-90">
                  Get my link
                </a>
              </div>
              <figure className="relative">
                <img
                  src={COLLECTION.src}
                  srcSet={COLLECTION.srcSet}
                  sizes="(min-width: 1024px) 640px, 100vw"
                  width={COLLECTION.width}
                  height={COLLECTION.height}
                  alt={COLLECTION.alt}
                  fetchPriority="high"
                  decoding="async"
                  className="h-auto w-full"
                />
                <div aria-hidden="true" className="absolute bottom-0 left-0 flex h-28 w-28 -rotate-[8deg] flex-col items-center justify-center rounded-full bg-[#C9302C] text-white shadow-lg sm:h-36 sm:w-36">
                  <span className="font-heading text-3xl font-bold leading-none sm:text-4xl">WIN</span>
                  <span className="mt-1 text-center text-[11px] font-semibold uppercase leading-tight tracking-[0.06em] sm:text-xs">the full<br />collection</span>
                </div>
              </figure>
            </div>
            <ol className="grid gap-5 bg-[#14161C] px-6 py-7 text-[#F4F1EC] sm:grid-cols-3 sm:px-10 lg:px-12">
              {STEPS.map(([title, body]) => (
                <li key={title}>
                  <p className="font-heading text-lg font-semibold">{title}</p>
                  <p className="mt-1 text-sm text-[#C9C3BB]">{body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="enter" className="mt-16 scroll-mt-24 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
            {entry ? (
              <YourLink entry={entry} onAnother={() => setEntry(null)} />
            ) : status === "closed" ? (
              <div>
                <h2 className="text-3xl font-bold">The competition has closed</h2>
                <p className="mt-3 text-[var(--text-muted)]">Thank you to everyone who shared Qwilo. Winners are contacted on the number they entered.</p>
              </div>
            ) : (
              <EnterForm status={status} onEntered={setEntry} />
            )}
          </section>

          {/* The fine print: closed by default, small, below everything else. */}
          <details id="terms" className="group mt-14 max-w-3xl text-sm leading-relaxed text-[var(--text-muted)]">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-medium text-[var(--text)] [&::-webkit-details-marker]:hidden">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 transition group-open:rotate-90" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 6 6 6-6 6" />
              </svg>
              Terms and conditions
            </summary>
            <ul className="mt-3 space-y-2 pl-6 [&_li]:list-disc">
              <li>The competition is run by {COMPANY_NAME} (Qwilo). Entry is free.</li>
              <li>One entry per cellphone number. Entering again with the same number gives you the same link.</li>
              <li>Your score is the number of different people who open qwilo.co.za through your link. Each person counts once, and scores keep adding up for the whole competition.</li>
              <li>Every Friday we pick the entrant with the highest score who hasn't won yet. Each person can win once.</li>
              <li>Each weekly prize is a Qwilo tee, thermal bottle and pencil pouch. It can't be exchanged for cash.</li>
              <li>We contact the winner by call or SMS on the number entered and arrange delivery. If we can't reach the winner within 7 days, we may pick the next entrant.</li>
              <li>Fake visits, scripts, paid traffic or any other cheating disqualifies an entry.</li>
              <li>Qwilo's directors, employees and suppliers, and their families, can't enter.</li>
              <li>
                Your name and number are kept encrypted and used only for this competition: to make your link, and to contact you if you win. We don't add them to any marketing list or share them. To have them removed, email{" "}
                <a className="font-medium text-[var(--accent)] underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. More in our{" "}
                <a className="font-medium text-[var(--accent)] underline" href="/privacy#competition">privacy policy</a>.
              </li>
            </ul>
          </details>
        </main>
      </div>
      <Footer />
    </>
  );
}

function EnterForm({ status, onEntered }: { status: Status; onEntered: (entry: CompetitionLink) => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const result = await api<CompetitionLink & { returning: boolean }>("/entries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), phone: phone.trim(), visitorId: visitorId(), ...(company ? { company } : {}) }),
      });
      saveEntry(result.code);
      onEntered(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} data-track-private className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <h2 className="text-3xl font-bold">Get your link</h2>
        <p className="mt-3 text-[var(--text-muted)]">
          It takes a few seconds. Already entered? Use the same number and you'll get your link back.
        </p>
      </div>
      <div className="grid gap-4">
        <label className="block text-sm font-semibold">
          Your name
          <input className={field} name="name" autoComplete="given-name" required maxLength={60} value={name} onChange={e => setName(e.target.value)} />
        </label>
        <label className="block text-sm font-semibold">
          Cellphone number
          <input className={field} name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={30} placeholder="082 123 4567" value={phone} onChange={e => setPhone(e.target.value)} />
        </label>
        {/* Hidden from people; only bots fill it in. */}
        <label aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          Company
          <input tabIndex={-1} autoComplete="off" name="company" value={company} onChange={e => setCompany(e.target.value)} />
        </label>
        {error && <p role="alert" className="rounded-xl bg-orange-soft px-4 py-3 text-sm text-orange">{error}</p>}
        {status === "unknown" && !error && <p className="text-sm text-[var(--text-muted)]">We couldn't check the competition just now. You can still try.</p>}
        <div>
          <button type="submit" data-track="competition:enter" className={primary} disabled={busy || status === "loading"}>
            {busy ? "Making your link…" : "Get my link"}
          </button>
          <p className="mt-3 text-xs text-[var(--text-muted)]">
            By entering you agree to the{" "}
            <a
              href="#terms"
              className="underline"
              onClick={() => {
                const terms = document.getElementById("terms") as HTMLDetailsElement | null;
                if (terms) terms.open = true;
              }}
            >
              terms and conditions
            </a>
            .
          </p>
        </div>
      </div>
    </form>
  );
}

/* Round share buttons with a label underneath, as phones show them. */
const circle = "flex h-16 w-16 items-center justify-center rounded-full transition group-hover:opacity-90 group-active:scale-95";

function ShareIcon({ name }: { name: "share" | "link" | "whatsapp" | "instagram" | "x" }) {
  const common = { "aria-hidden": true as const, viewBox: "0 0 24 24", className: "h-7 w-7" };
  if (name === "share")
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v12M7.5 7.5 12 3l4.5 4.5" />
        <path d="M8 10.5H6.5A1.5 1.5 0 0 0 5 12v7.5A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V12a1.5 1.5 0 0 0-1.5-1.5H16" />
      </svg>
    );
  if (name === "link")
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2" />
        <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2" />
      </svg>
    );
  if (name === "whatsapp")
    return (
      <svg {...common} className="h-8 w-8" fill="currentColor">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.2-1.4A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.1.8.83-3-.2-.31a8.2 8.2 0 1 1 6.97 3.84Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-1.98-1.22 7.4 7.4 0 0 1-1.37-1.7c-.14-.25 0-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.75 2.75 0 0 0-.86 2.04 4.77 4.77 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.7c.58.25 1.04.4 1.4.51.58.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.17.2-.57.2-1.07.15-1.17-.06-.1-.22-.16-.47-.28Z" />
      </svg>
    );
  if (name === "instagram")
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    );
  return (
    <svg {...common} className="h-6 w-6" fill="currentColor">
      <path d="M17.75 3h3.07l-6.71 7.67L22 21h-6.18l-4.84-6.33L5.44 21H2.37l7.18-8.2L2 3h6.34l4.37 5.78L17.75 3Zm-1.08 16.17h1.7L7.4 4.73H5.58l11.09 14.44Z" />
    </svg>
  );
}

/** The banner as a file, for apps (Instagram) that share pictures rather than links. */
async function bannerFile(): Promise<File | null> {
  try {
    const res = await fetch(COMPETITION_SHARE_IMAGE.path);
    return new File([await res.blob()], "qwilo-competition.jpg", { type: "image/jpeg" });
  } catch {
    return null;
  }
}

function YourLink({ entry, onAnother }: { entry: CompetitionLink; onAnother: () => void }) {
  const [notice, setNotice] = useState<string | null>(null);
  const [canShare, setCanShare] = useState(false);
  const message = `${SHARE_TEXT} ${entry.link}`;
  const encoded = encodeURIComponent(message);

  useEffect(() => setCanShare(typeof navigator.share === "function"), []);

  function tell(text: string) {
    setNotice(text);
    window.setTimeout(() => setNotice(current => (current === text ? null : current)), 4000);
  }

  async function copyLink(): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(entry.link);
      return true;
    } catch {
      const input = document.getElementById("competition-link") as HTMLInputElement | null;
      input?.select();
      return document.execCommand("copy");
    }
  }

  async function copy() {
    if (await copyLink()) tell("Link copied");
  }

  async function shareVia() {
    await navigator.share({ text: SHARE_TEXT, url: entry.link }).catch(() => undefined);
  }

  /* Instagram has no web link for sharing. On a phone, share the banner picture (with the link in the text) so
     Instagram appears in the share sheet; the link is copied too, to paste as a link sticker or in a message. */
  async function instagram() {
    const copied = await copyLink();
    const file = await bannerFile();
    if (file && navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], text: message }).catch(() => undefined);
      if (copied) tell("Link copied: add it to your story with a link sticker");
      return;
    }
    tell(copied ? "Link copied: paste it in your Instagram bio, story or a message" : "Copy your link above and paste it in Instagram");
  }

  const items: { key: string; label: string; icon: Parameters<typeof ShareIcon>[0]["name"]; tone: string; href?: string; onClick?: () => void }[] = [
    ...(canShare ? [{ key: "share", label: "Share via", icon: "share" as const, tone: "bg-[#F2F1EE] text-[#3D3833] dark:bg-[var(--surface-muted)] dark:text-[var(--text)]", onClick: () => void shareVia() }] : []),
    { key: "copy", label: "Copy link", icon: "link", tone: "bg-[#F2F1EE] text-[#3D3833] dark:bg-[var(--surface-muted)] dark:text-[var(--text)]", onClick: () => void copy() },
    { key: "whatsapp", label: "WhatsApp", icon: "whatsapp", tone: "bg-[#25D366] text-white", href: `https://wa.me/?text=${encoded}` },
    { key: "instagram", label: "Instagram", icon: "instagram", tone: "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)] text-white", onClick: () => void instagram() },
    { key: "x", label: "X", icon: "x", tone: "bg-black text-white ring-1 ring-[var(--border)]", href: `https://x.com/intent/post?text=${encoded}` },
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold">Your link is ready</h2>
      <p className="mt-3 text-[var(--text-muted)]">Share it with friends and classmates, in chats, statuses and stories.</p>
      <label htmlFor="competition-link" className="sr-only">Your link</label>
      <input id="competition-link" readOnly value={entry.link} onFocus={e => e.currentTarget.select()} className={`${field} mt-6 font-medium`} data-track-private />
      <ul className="mt-6 flex flex-wrap justify-start gap-x-5 gap-y-4 sm:gap-x-8" aria-label="Share your link">
        {items.map(item => {
          const inner = (
            <>
              <span className={`${circle} ${item.tone}`}>
                <ShareIcon name={item.icon} />
              </span>
              <span className="mt-2 text-sm text-[var(--text-muted)] group-hover:text-[var(--text)]">{item.label}</span>
            </>
          );
          const cls = "group flex w-[4.5rem] flex-col items-center text-center";
          return (
            <li key={item.key}>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" data-track={`competition:${item.key}`} className={cls}>
                  {inner}
                </a>
              ) : (
                <button type="button" onClick={item.onClick} data-track={`competition:${item.key}`} className={cls}>
                  {inner}
                </button>
              )}
            </li>
          );
        })}
      </ul>
      <p aria-live="polite" className="mt-3 min-h-6 text-sm font-medium text-[var(--accent)]">{notice ?? ""}</p>
      <p className="mt-6 font-heading text-2xl font-semibold">
        {entry.visitors === 1 ? "1 person has" : `${entry.visitors.toLocaleString("en-ZA")} people have`} visited through your link
      </p>
      <p className="mt-1 text-sm text-[var(--text-muted)]">This page remembers your link on this device. Come back any time to see your count.</p>
      <button type="button" onClick={onAnother} className="mt-6 inline-flex min-h-11 items-center text-sm font-medium text-[var(--accent)] underline">
        Enter with a different number
      </button>
    </div>
  );
}
