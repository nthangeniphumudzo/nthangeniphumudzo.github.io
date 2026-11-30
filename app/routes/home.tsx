import type { Route } from "./+types/home";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScreenGallery from "../components/ScreenGallery";
import LessonDemo from "../components/LessonDemo";
import WaitlistForm from "../components/WaitlistForm";
import { pageMeta } from "../lib/seo";
import { FAQS, FEATURES, HERO, HOW_IT_WORKS, LESSON_PARTS, TUTOR, WAITLIST } from "../content";

export function meta(_: Route.MetaArgs) {
  return pageMeta({
    title: "Understand your school subjects",
    description:
      "QWILO, a tutor in your pocket. Animated lessons, quizzes and an AI tutor help high school learners understand their school subjects, in Mathematics, Physical Sciences, Life Sciences and Geography, following the CAPS curriculum. Try real lessons from the app and join the waiting list.",
    path: "/",
  });
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero: the headline, then a real lesson running in the phone */}
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] bg-gradient-to-b from-[var(--accent-soft)] to-transparent" />
          <div className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pt-20">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">{HERO.headline}</h1>
              <p className="mt-6 max-w-2xl text-lg text-[var(--text-muted)]">{HERO.sub}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#waitlist" className="inline-flex min-h-12 items-center rounded-full bg-ink px-7 font-semibold text-white hover:opacity-90">
                  {HERO.primaryCta}
                </a>
                <a href="#try" className="inline-flex min-h-12 items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-7 font-semibold hover:border-ink">
                  {HERO.secondaryCta}
                </a>
              </div>
            </div>

            <div id="try" className="mt-14 scroll-mt-24">
              <h2 className="sr-only">Try a lesson</h2>
              <LessonDemo />
            </div>
          </div>
        </section>

        {/* What a lesson is made of */}
        <section className="border-t border-[var(--border)] bg-[var(--surface)] py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">{LESSON_PARTS.title}</h2>
            <p className="mt-4 max-w-2xl text-[var(--text-muted)]">{LESSON_PARTS.intro}</p>
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {LESSON_PARTS.parts.map((p, i) => (
                <li key={p.title} className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink font-heading font-bold text-white">{i + 1}</span>
                  <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* The AI tutor */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 rounded-[2rem] bg-ink p-8 text-white sm:p-12 lg:grid-cols-2">
              <div>
                <h2 className="text-3xl font-bold sm:text-4xl">{TUTOR.title}</h2>
                <p className="mt-4 max-w-md text-lg text-white/75">{TUTOR.intro}</p>
                <ol className="mt-8 space-y-5">
                  {TUTOR.steps.map((s, i) => (
                    <li key={s.title} className="flex gap-4">
                      <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-teal-on-dark font-heading text-sm font-bold text-ink">{i + 1}</span>
                      <div>
                        <h3 className="font-bold">{s.title}</h3>
                        <p className="mt-1 text-sm text-white/70">{s.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <img
                src="/screens/tutor.png"
                alt="The AI tutor answering a question about amplitude, with a short animation of a transverse wave"
                loading="lazy"
                className="mx-auto max-h-[36rem] w-auto rounded-3xl"
              />
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="border-t border-[var(--border)] bg-[var(--surface)] py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">How learning with QWILO works</h2>
            {/* The syllabus spine: steps run down one line, the way a term roadmap does in the app. */}
            <ol className="mt-12 max-w-3xl">
              {HOW_IT_WORKS.map((s, i) => {
                const last = i === HOW_IT_WORKS.length - 1;
                return (
                  <li key={s.step} className="relative flex gap-6 pb-12 last:pb-0">
                    {last ? null : <span aria-hidden="true" className="absolute left-5 top-10 bottom-0 w-0.5 bg-[var(--accent)]" />}
                    <span className="relative flex h-10 w-10 flex-none items-center justify-center rounded-full bg-ink font-heading font-bold text-white">{s.step}</span>
                    <div className="pt-1">
                      <h3 className="text-xl font-bold">{s.title}</h3>
                      <p className="mt-2 text-[var(--text-muted)]">{s.body}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* Screens */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">Around the lesson</h2>
            <p className="mt-4 max-w-2xl text-[var(--text-muted)]">The term roadmap, topic quizzes and exam preparation.</p>
            <div className="mt-12">
              <ScreenGallery />
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-[var(--border)] py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">Everything your term needs, in one place</h2>
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map(f => (
                <li key={f.title} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                  <h3 className="text-lg font-bold">{f.title}</h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">{f.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-10">
              <a href="/features" className="font-semibold text-[var(--accent)] underline">See all features</a>
            </p>
          </div>
        </section>

        {/* FAQ preview */}
        <section className="py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold sm:text-4xl">Questions parents and learners ask, answered</h2>
            <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {FAQS.slice(0, 4).map(f => (
                <details key={f.q} className="group py-5">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                    {f.q}
                    <span aria-hidden="true" className="text-xl text-[var(--text-muted)] group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="mt-3 text-[var(--text-muted)]">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-8">
              <a href="/faq" className="font-semibold text-[var(--accent)] underline">All questions</a>
            </p>
          </div>
        </section>

        {/* Waiting list */}
        <section id="waitlist" className="scroll-mt-24 px-4 pb-24 sm:px-6 lg:px-8">
          {/* The old "Get the app" link still lands here. */}
          <span id="get-the-app" className="block scroll-mt-24" aria-hidden="true" />
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-ink px-6 py-16 text-center text-white sm:px-16">
            <h2 className="text-3xl font-bold sm:text-4xl">{WAITLIST.title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/75">{WAITLIST.intro}</p>
            <div className="mt-10">
              <WaitlistForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
