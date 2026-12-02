import { useState, type FormEvent } from "react";
import { WAITLIST_ENDPOINT } from "../constants";

type Status = { kind: "idle" | "sending" | "done" } | { kind: "error"; message: string };

/*
 * The launch waiting list: a name, an email and a consent box, sent to QWILO's API.
 * The API stores both encrypted and lists an email once (qwilo-api/server/modules/waitlist).
 * "company" is a honeypot: hidden from people and from screen readers, so only bots fill it in.
 * Built for a dark section (white text on ink).
 */
export default function WaitlistForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(WAITLIST_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(form.get("name") ?? ""),
          email: String(form.get("email") ?? ""),
          consent: form.get("consent") === "on",
          company: String(form.get("company") ?? "") || undefined,
        }),
      });
      if (res.ok) return setStatus({ kind: "done" });
      if (res.status === 429) return setStatus({ kind: "error", message: "Too many sign-ups from this connection. Please try again in a few minutes." });
      if (res.status === 400) return setStatus({ kind: "error", message: "Please check your name and email address, and tick the box." });
      setStatus({ kind: "error", message: "Something went wrong on our side. Please try again later." });
    } catch {
      setStatus({ kind: "error", message: "We couldn't reach QWILO. Check your connection and try again." });
    }
  }

  if (status.kind === "done") {
    return (
      <div role="status" className="mx-auto max-w-md rounded-2xl bg-white/10 p-6 text-center">
        <p className="font-heading text-xl font-bold">You're on the list.</p>
        <p className="mt-2 text-white/75">We'll email you when QWILO is ready to download.</p>
      </div>
    );
  }

  const sending = status.kind === "sending";
  const field =
    "mt-1.5 block min-h-12 w-full rounded-xl border border-white/20 bg-white px-4 text-ink placeholder:text-zinc-500 focus:outline-none focus:ring-[3px] focus:ring-teal-on-dark";

  return (
    <form onSubmit={submit} className="mx-auto max-w-md text-left">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Name
          <input name="name" type="text" required maxLength={80} autoComplete="name" className={field} placeholder="Your name" />
        </label>
        <label className="block text-sm font-semibold">
          Email
          <input name="email" type="email" required maxLength={254} autoComplete="email" inputMode="email" className={field} placeholder="you@example.com" />
        </label>
      </div>

      {/* Honeypot: off screen, skipped by keyboard and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="mt-4 flex items-start gap-3 text-sm text-white/80">
        <input name="consent" type="checkbox" required className="mt-0.5 h-5 w-5 flex-none accent-teal-on-dark" />
        <span>
          Email me when QWILO is on the App Store. I can ask to be removed at any time. See the{" "}
          <a href="/privacy#waiting-list" className="font-semibold text-white underline">privacy policy</a>.
        </span>
      </label>
      <p className="mt-2 pl-8 text-xs text-white/60">If you are under 18, ask a parent or guardian to sign up for you.</p>

      <button
        type="submit"
        disabled={sending}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-white px-7 font-semibold text-ink transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {sending ? "Adding you…" : "Join the waiting list"}
      </button>

      <p role="alert" aria-live="assertive" className="mt-3 min-h-5 text-center text-sm text-orange-soft">
        {status.kind === "error" ? status.message : ""}
      </p>
    </form>
  );
}
