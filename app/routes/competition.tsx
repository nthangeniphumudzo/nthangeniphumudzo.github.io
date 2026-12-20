import { useEffect, useState, type FormEvent } from "react";
import type { Route } from "./+types/competition";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Board from "../components/Board";
import { pageMeta } from "../lib/seo";
import { COMPANY_NAME, SUPPORT_EMAIL } from "../constants";
import { COMPETITION_API, saveEntry, savedEntries, visitorId, type CompetitionLink } from "../lib/competition";

export function meta(_: Route.MetaArgs) {
  return pageMeta({
    title: "Share and win",
    description: "Share your Qwilo link with friends and classmates. Every Friday the person whose link brought the most people wins a Qwilo tee, water bottle and pencil pouch.",
    path: "/competition",
  });
}

const PRIZES = [
  { src: "/prizes/tee-front.webp", alt: "Front of the black Qwilo T-shirt with the small chest logo", label: "Tee (front)" },
  { src: "/prizes/tee-back.webp", alt: "Back of the black Qwilo T-shirt with the large logo print", label: "Tee (back)" },
  { src: "/prizes/water-bottle.webp", alt: "White and mocha Qwilo water bottle with the engraved logo", label: "Water bottle" },
  { src: "/prizes/pencil-pouch.webp", alt: "Denim Qwilo pencil pouch with a red zip", label: "Pencil pouch" },
];

const SHARE_TEXT = "I'm learning with Qwilo: short CAPS lessons, quizzes and past papers for high school, on your phone. Have a look:";

const button =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition hover:opacity-90 disabled:opacity-60";
const primary = `${button} bg-ink text-white dark:bg-white dark:text-ink`;
const secondary = `${button} border border-[var(--border)] bg-[var(--surface)]`;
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
          <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">Qwilo competition</p>
              <h1 className="mt-3 text-5xl font-bold leading-[1.02] sm:text-6xl">Sharing is caring.</h1>
              <p className="mt-5 max-w-xl text-lg text-[var(--text-muted)]">
                Share your own Qwilo link with friends and classmates. <strong className="text-[var(--text)]">Every Friday, the person whose link brought the most people wins the Qwilo collection:</strong> a tee, a water bottle and a pencil pouch.
              </p>
              <ol className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  ["1. Get your link", "Enter your name and cellphone number below."],
                  ["2. Share it", "Send it on WhatsApp, TikTok, Instagram, Facebook or anywhere."],
                  ["3. Win on Friday", "Everyone who opens qwilo.co.za through your link counts."],
                ].map(([title, body]) => (
                  <li key={title} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                    <p className="font-heading font-semibold">{title}</p>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">{body}</p>
                  </li>
                ))}
              </ol>
            </div>
            <ul className="grid grid-cols-2 gap-3" aria-label="The prize">
              {PRIZES.map(p => (
                <li key={p.src} className="flex flex-col items-center rounded-2xl border border-[var(--border)] bg-[#ECE7DF] p-3 dark:bg-[var(--surface-muted)]">
                  <img src={p.src} alt={p.alt} loading="lazy" decoding="async" className="h-44 w-full object-contain sm:h-56" />
                  <span className="mt-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#3d3833] dark:text-[var(--text-muted)]">{p.label}</span>
                </li>
              ))}
            </ul>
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

          <section id="rules" className="mt-16 grid gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <h2 className="text-2xl font-bold">How the winner is picked</h2>
              <ul className="mt-4 space-y-3 leading-relaxed [&_li]:ml-5 [&_li]:list-disc">
                <li>Your score is the number of different people who open qwilo.co.za through your link. Each person counts once.</li>
                <li>Scores keep adding up for the whole competition. They don't start again each week.</li>
                <li>Every Friday we pick the entrant with the highest score who hasn't won yet. Each person can win once.</li>
                <li>Opening your own link, link previews and automated visits don't count, and only a few people a day count from the same network for one link. Visits from browsers that ask not to be tracked aren't counted.</li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Rules</h2>
              <ul className="mt-4 space-y-3 leading-relaxed [&_li]:ml-5 [&_li]:list-disc">
                <li>The competition is run by {COMPANY_NAME} (Qwilo). Entry is free.</li>
                <li>One entry per cellphone number. Entering again with the same number gives you the same link.</li>
                <li>Each weekly prize is a Qwilo tee, water bottle and pencil pouch. It can't be exchanged for cash.</li>
                <li>We contact the winner by call or SMS on the number entered and arrange delivery. If we can't reach the winner within 7 days, we may pick the next entrant.</li>
                <li>Fake visits, scripts, paid traffic or any other cheating disqualifies an entry.</li>
                <li>Qwilo's directors, employees and suppliers, and their families, can't enter.</li>
                <li>The competition runs until we close it. We'll say so on this page.</li>
                <li>We don't publish winners' names.</li>
              </ul>
            </div>
          </section>

          <section id="privacy" className="mt-12 max-w-3xl text-sm leading-relaxed text-[var(--text-muted)]">
            <h2 className="text-base font-semibold text-[var(--text)]">Your name and number</h2>
            <p className="mt-2">
              We keep them encrypted and use them only for this competition: to make your link, and to contact you if you win. We don't add them to any marketing list or share them. To have them removed, email{" "}
              <a className="font-medium text-[var(--accent)] underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. More in our <a className="font-medium text-[var(--accent)] underline" href="/privacy#competition">privacy policy</a>.
            </p>
          </section>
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
        </div>
      </div>
    </form>
  );
}

function YourLink({ entry, onAnother }: { entry: CompetitionLink; onAnother: () => void }) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const message = `${SHARE_TEXT} ${entry.link}`;
  const encoded = encodeURIComponent(message);

  useEffect(() => setCanShare(typeof navigator.share === "function"), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(entry.link);
    } catch {
      const input = document.getElementById("competition-link") as HTMLInputElement | null;
      input?.select();
      document.execCommand("copy");
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  }

  const targets = [
    { name: "WhatsApp", href: `https://wa.me/?text=${encoded}` },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(entry.link)}` },
    { name: "X", href: `https://x.com/intent/post?text=${encoded}` },
    { name: "Telegram", href: `https://t.me/share/url?url=${encodeURIComponent(entry.link)}&text=${encodeURIComponent(SHARE_TEXT)}` },
    { name: "SMS", href: `sms:?&body=${encoded}` },
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold">Your link is ready</h2>
      <p className="mt-3 text-[var(--text-muted)]">
        Share it everywhere. For TikTok and Instagram, copy it into your bio, a story or a message.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="competition-link" className="sr-only">Your link</label>
        <input id="competition-link" readOnly value={entry.link} onFocus={e => e.currentTarget.select()} className={`${field} mt-0 font-medium`} data-track-private />
        <button type="button" onClick={copy} data-track="competition:copy" className={`${primary} shrink-0`}>
          {copied ? "Copied" : "Copy link"}
        </button>
      </div>
      <p aria-live="polite" className="sr-only">{copied ? "Link copied" : ""}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {canShare && (
          <button type="button" data-track="competition:share" className={secondary} onClick={() => navigator.share({ text: SHARE_TEXT, url: entry.link }).catch(() => undefined)}>
            Share…
          </button>
        )}
        {targets.map(t => (
          <a key={t.name} href={t.href} target="_blank" rel="noopener noreferrer" data-track={`competition:${t.name.toLowerCase()}`} className={secondary}>
            {t.name}
          </a>
        ))}
      </div>
      <p className="mt-8 font-heading text-2xl font-semibold">
        {entry.visitors === 1 ? "1 person has" : `${entry.visitors.toLocaleString("en-ZA")} people have`} visited through your link
      </p>
      <p className="mt-1 text-sm text-[var(--text-muted)]">This page remembers your link on this device. Come back any time to see your count.</p>
      <button type="button" onClick={onAnother} className="mt-6 inline-flex min-h-11 items-center text-sm font-medium text-[var(--accent)] underline">
        Enter with a different number
      </button>
    </div>
  );
}
