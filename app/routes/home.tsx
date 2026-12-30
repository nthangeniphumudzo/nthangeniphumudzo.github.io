import type { Route } from "./+types/home";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import LessonDemo from "../components/LessonDemo";
import NotesShowcase from "../components/NotesShowcase";
import GetAppLink from "../components/GetAppLink";
import PhoneShot from "../components/PhoneShot";
import InAppBrowserHint from "../components/InAppBrowserHint";
import Reveal from "../components/Reveal";
import Board from "../components/Board";
import { APP_STORE_URL, PLAY_STORE_URL, WEB_APP_URL } from "../constants";
import { pageMeta } from "../lib/seo";
import { FAQS, GET_THE_APP, HOME, STORY } from "../content";
import curriculum from "../data/curriculum.json";
import { sortSubjects, topicAnchor } from "../components/TopicList";
import { trackSlug } from "../lib/behaviour";

export function meta(_: Route.MetaArgs) {
  return pageMeta({
    title: "CAPS lessons that work without data",
    description:
      "QWILO: animated CAPS lessons for Grades 10 to 12 Mathematics, Mathematical Literacy, Physical Sciences, Life Sciences and Geography, and Grade 10 English First Additional Language, with quizzes that show the working, past papers and memos, notes and a study planner. Download a term on Wi-Fi and study offline. Free on the App Store and Google Play.",
    path: "/",
  });
}

/*
 * The home page tells one story: what the app does, then the six steps a learner takes through a topic (each with the
 * real screen), then what else is in the app, why it exists and where to get it. The screenshots are real ones from the app (public/screens/app); the lessons and the notes
 * walkthrough are drawn live. Copy lives in content.ts (HOME).
 */

/**
 * "CAPS" wearing a cap: a blue graduation cap sits on the C of the first "CAPS" in the text. The cap is drawn in em
 * units, so it scales with the heading on every screen; it is decoration only, and the heading reads as plain text.
 */
function CapsWithCap({ text }: { text: string }) {
  const at = text.indexOf("CAPS");
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <span className="relative inline-block">
        C
        <svg
          aria-hidden="true"
          viewBox="0 0 100 72"
          className="pointer-events-none absolute left-[-0.14em] top-[-0.3em] w-[0.9em] -rotate-[14deg] text-[#2563eb] dark:text-[#3b82f6]"
        >
          {/* The band that sits on the head */}
          <path d="M26 30 V47 C26 56 74 56 74 47 V30 Z" fill="currentColor" style={{ filter: "brightness(0.7)" }} />
          {/* The flat square board, seen at an angle */}
          <path d="M50 4 L97 23 L50 42 L3 23 Z" fill="currentColor" />
          <path d="M50 4 L97 23 L50 42 L3 23 Z" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Button and tassel */}
          <circle cx="50" cy="23" r="3.2" fill="#facc15" />
          <path d="M50 23 L83 31 V54" fill="none" stroke="#facc15" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M79.5 52 H86.5 L88 66 H78 Z" fill="#facc15" />
        </svg>
      </span>
      {text.slice(at + 1)}
    </>
  );
}

/** A section's heading block: a small teal label, a large headline and one or two lines under it. */
function Heading({ eyebrow, title, body, align = "center", dark = false }: { eyebrow: string; title: string; body: string; align?: "center" | "left"; dark?: boolean }) {
  const centred = align === "center";
  return (
    <Reveal className={centred ? "mx-auto max-w-3xl text-center" : "max-w-xl"}>
      <p className={`text-sm font-semibold sm:text-base ${dark ? "text-teal-on-dark" : "text-[var(--accent)]"}`}>{eyebrow}</p>
      <h2 className="mt-3 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">{title}</h2>
      {body && <p className={`mt-5 text-lg sm:text-xl ${centred ? "mx-auto max-w-2xl" : ""} ${dark ? "text-white/70" : "text-[var(--text-muted)]"}`}>{body}</p>}
    </Reveal>
  );
}

export default function Home() {
  const h = HOME;
  return (
    <>
      <Navbar />
      <main>
        {/* Hero: the headline, then the app on a tablet with the phone in front of it */}
        <section data-track-section="hero" className="relative isolate overflow-hidden pb-16 pt-16 sm:pt-24">
          <Board spots={[{ sketch: "parabola", at: "lt" }, { sketch: "atom", at: "rt" }]} />
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="mx-auto mt-4 max-w-4xl text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              <CapsWithCap text={h.hero.title} />
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-[var(--text-muted)] sm:text-xl">{h.hero.body}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              <a href="#how-it-works" data-track="hero:how-it-works" className="inline-flex min-h-12 items-center font-semibold text-[var(--accent)] hover:underline">
                See how it works ›
              </a>
            </div>

            {/* People tap the picture, so it goes straight to the device's store. */}
            <GetAppLink where="hero-picture" direct label="Get the Qwilo app" className="relative mx-auto mt-14 block max-w-5xl rounded-[2rem] transition-transform duration-200 active:scale-[0.99] motion-reduce:transition-none sm:mt-20">
              <div className="rounded-[2rem] bg-ink p-2.5 shadow-[0_40px_80px_-40px_rgba(17,17,17,0.5)] sm:p-3.5 dark:ring-1 dark:ring-white/15">
                <img
                  src="/screens/app/tablet10-heart-1600.webp"
                  srcSet="/screens/app/tablet10-heart-800.webp 800w, /screens/app/tablet10-heart-1600.webp 1600w"
                  sizes="(min-width: 1024px) 64rem, 92vw"
                  fetchPriority="high"
                  decoding="async"
                  alt="The QWILO lesson on the structure of the heart, on a tablet: a labelled diagram above, the narration below"
                  width={1600}
                  height={1000}
                  className="block h-auto w-full rounded-[1.5rem]"
                />
              </div>
              <div className="absolute -bottom-10 right-2 w-[28%] max-w-[15rem] sm:-bottom-14 sm:right-6">
                <PhoneShot src="/screens/app/parabola.jpg" alt="A QWILO Mathematics lesson on a phone: sketching a parabola" className="!max-w-none" sizes="(min-width: 640px) 15rem, 28vw" priority />
              </div>
            </GetAppLink>
          </div>
        </section>

        {/* How it works: the opener for the six steps below */}
        <section data-track-section="how-it-works" id="how-it-works" className="relative isolate scroll-mt-16 pb-4 pt-24 sm:pt-32">
          <Board spots={[{ sketch: "contours", at: "lm" }, { sketch: "cell", at: "rm" }]} />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Heading eyebrow={h.how.eyebrow} title={h.how.title} body={h.how.body} />
          </div>
        </section>

        {/* Lessons: the live demo, three subjects */}
        <section data-track-section="lessons" id="lessons" className="relative isolate scroll-mt-16 bg-[var(--surface)]/70 py-24 sm:py-32">
          <Board spots={[{ sketch: "wave", at: "lt" }, { sketch: "dna", at: "rb" }]} />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Heading eyebrow={h.lessons.eyebrow} title={h.lessons.title} body={h.lessons.body} />
            <Reveal className="mt-16">
              <LessonDemo />
            </Reveal>
          </div>
        </section>

        {/* Ask Qwilo */}
        <section data-track-section="ask" className="relative isolate bg-ink py-24 text-white sm:py-32 dark:border-y dark:border-[var(--border)] dark:bg-[var(--surface)]">
          <Board dark spots={[{ sketch: "mathsFormulas", at: "lb" }, { sketch: "unitCircle", at: "rt" }]} />
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <Heading eyebrow={h.ask.eyebrow} title={h.ask.title} body={h.ask.body} align="left" dark />
              <Reveal>
                <p className="mt-6 text-sm text-white/50">{h.ask.note}</p>
              </Reveal>
            </div>
            <Reveal>
              <PhoneShot src="/screens/app/ask.jpg" alt="Ask Qwilo answering why the left ventricle has a thicker wall, with a labelled diagram of the double circulation" />
            </Reveal>
          </div>
        </section>

        {/* Notes */}
        <section data-track-section="notes" className="relative isolate py-24 sm:py-32">
          <Board spots={[{ sketch: "synoptic", at: "rt" }, { sketch: "freeBody", at: "lb" }]} />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Heading eyebrow={h.notes.eyebrow} title={h.notes.title} body={h.notes.body} />
            <Reveal className="mt-16">
              <NotesShowcase />
            </Reveal>
          </div>
        </section>

        {/* Quizzes */}
        <section data-track-section="quiz" className="relative isolate bg-[var(--surface)]/70 py-24 sm:py-32">
          <Board spots={[{ sketch: "punnett", at: "lt" }, { sketch: "velocityTime", at: "rb" }]} />
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <Reveal className="order-2 lg:order-1">
              <PhoneShot src="/screens/app/quiz.jpg" alt="A topic quiz: the wrong choice marked, the right answer ticked and the working shown" />
            </Reveal>
            <div className="order-1 lg:order-2">
              <Heading eyebrow={h.quiz.eyebrow} title={h.quiz.title} body={h.quiz.body} align="left" />
            </div>
          </div>
        </section>

        {/* Planner */}
        <section data-track-section="planner" className="relative isolate py-24 sm:py-32">
          <Board spots={[{ sketch: "climate", at: "lb" }, { sketch: "hyperbola", at: "rt" }]} />
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <Heading eyebrow={h.planner.eyebrow} title={h.planner.title} body={h.planner.body} align="left" />
            <Reveal>
              <PhoneShot src="/screens/app/planner.jpg" alt="The planner: three upcoming plans and the month's calendar, with today and planned days marked" width={1080} height={2341} />
            </Reveal>
          </div>
        </section>

        {/* Past papers */}
        <section data-track-section="papers" className="relative isolate bg-[var(--surface)]/70 py-24 sm:py-32">
          <Board spots={[{ sketch: "boxPlot", at: "rt" }, { sketch: "mitosis", at: "lb" }]} />
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            {/* The question paper open in the app, with its memorandum one tap away behind it. */}
            <Reveal className="order-2 lg:order-1">
              <div className="mx-auto flex max-w-[30rem] items-start">
                <div className="relative z-10 w-[58%]">
                  <PhoneShot
                    src="/screens/app/paper-questions.jpg"
                    alt="A Grade 10 Mathematics question paper open in QWILO, with a Go to memorandum button"
                    width={1080}
                    height={2341}
                    className="!max-w-none"
                  />
                </div>
                <div className="-ml-[16%] mt-[22%] w-[58%]">
                  <PhoneShot
                    src="/screens/app/paper-memo.jpg"
                    alt="The memorandum for the same paper, with the marks for each step and a Go to questions button"
                    width={1080}
                    height={2341}
                    className="!max-w-none"
                  />
                </div>
              </div>
            </Reveal>
            <div className="order-1 lg:order-2">
              <Heading eyebrow={h.papers.eyebrow} title={h.papers.title} body={h.papers.body} align="left" />
            </div>
          </div>
        </section>

        {/* Offline and community: two tiles side by side */}
        <section data-track-section="also" className="relative isolate py-24 sm:py-32">
          <Board spots={[{ sketch: "compass", at: "lt" }, { sketch: "circuit", at: "rb" }]} />
          <Reveal className="mx-auto mb-10 max-w-6xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-sm font-semibold text-[var(--accent)] sm:text-base">{h.also.eyebrow}</p>
          </Reveal>
          <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
            {[h.offline, h.community].map((tile, i) => (
              <Reveal key={tile.title} delay={i * 120}>
                <div className="flex h-full flex-col rounded-[2rem] bg-[var(--surface)] shadow-[0_1px_2px_rgba(17,17,17,0.04),0_12px_32px_-16px_rgba(17,17,17,0.18)] ring-1 ring-black/5 dark:ring-white/10 p-10 sm:p-12">
                  <p className="text-sm font-semibold text-[var(--accent)]">{tile.eyebrow}</p>
                  <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{tile.title}</h2>
                  <p className="mt-4 text-lg text-[var(--text-muted)]">{tile.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Is your topic covered? Grade and subject links into the full topic list on /curriculum */}
        <section data-track-section="covered" className="relative isolate bg-[var(--surface)]/70 py-24 sm:py-32">
          <Board spots={[{ sketch: "periodic", at: "lt" }, { sketch: "cosGraph", at: "rb" }]} />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Heading eyebrow={h.covered.eyebrow} title={h.covered.title} body={h.covered.body} />
            <Reveal className="mx-auto mt-12 max-w-3xl space-y-5">
              {curriculum.grades.map((g) => (
                <div key={g.grade} className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                  <p className="w-24 shrink-0 font-heading font-bold sm:text-right">{g.label}</p>
                  <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
                    {sortSubjects(g.subjects).map((s) => (
                      <a
                        key={s.code}
                        href={`/curriculum#${topicAnchor(g.grade, s.code)}`}
                        data-track={`topics:${topicAnchor(g.grade, s.code)}`}
                        className="inline-flex min-h-11 items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-semibold hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        {s.name}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* For parents and guardians: how learners are kept safe */}
        <section data-track-section="parents" className="relative isolate py-24 sm:py-32">
          <Board spots={[{ sketch: "field", at: "rt" }]} />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Heading eyebrow={h.parents.eyebrow} title={h.parents.title} body={h.parents.body} />
            <Reveal className="mt-8 text-center">
              <a href="/child-safety" data-track="parents:child-safety" className="inline-flex min-h-11 items-center text-lg font-semibold text-[var(--accent)] hover:underline">
                {h.parents.link} ›
              </a>
            </Reveal>
          </div>
        </section>

        {/* Why it exists: the short version of the founder's story, under a heart, leading to /our-story */}
        <section data-track-section="story" className="relative isolate bg-[var(--surface)]/70 py-24 sm:py-32">
          <Board spots={[{ sketch: "foodWeb", at: "lm" }, { sketch: "refraction", at: "rm" }]} />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mb-8 flex justify-center">
              <span className="flex h-28 w-28 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)] ring-1 ring-[var(--accent)]/20 sm:h-32 sm:w-32">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-1/2 w-1/2"><path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.9 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.9 1.2-1.8 2.8-2.9 4.8-2.9 3.3 0 5.6 3.1 4.4 6.6-1.7 4.8-9.2 9.4-9.2 9.4z" /></svg>
              </span>
            </Reveal>
            <Heading eyebrow={STORY.teaser.eyebrow} title={STORY.teaser.title} body={STORY.teaser.body} />
            <Reveal className="mt-8 text-center">
              <a href="/our-story" data-track="story:our-story" className="inline-flex min-h-11 items-center text-lg font-semibold text-[var(--accent)] hover:underline">
                {STORY.teaser.link} ›
              </a>
            </Reveal>
          </div>
        </section>

        {/* Four common questions, then the full FAQ */}
        <section data-track-section="faq" className="relative isolate py-24 sm:py-32">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Heading eyebrow={h.faqs.eyebrow} title={h.faqs.title} body="" />
            <Reveal className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {h.faqs.picks.map((q) => {
                const item = FAQS.find((f) => f.q === q);
                return item ? (
                  <details key={q} className="group">
                    <summary data-track={`faq:${trackSlug(item.q)}`} className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <span aria-hidden="true" className="text-2xl leading-none text-[var(--text-muted)] transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="pb-5 text-lg text-[var(--text-muted)]">{item.a}</p>
                  </details>
                ) : null;
              })}
            </Reveal>
            <Reveal className="mt-8 text-center">
              <a href="/faq" data-track="faq:all-questions" className="inline-flex min-h-11 items-center text-lg font-semibold text-[var(--accent)] hover:underline">
                {h.faqs.link} ›
              </a>
            </Reveal>
          </div>
        </section>

        {/* Get the app: the App Store and Google Play, side by side */}
        <section data-track-section="get-the-app" id="get-the-app" className="scroll-mt-24 px-4 pb-24 pt-24 sm:px-6 sm:pt-32 lg:px-8">
          {/* Older links to the waiting list still land here. */}
          <span id="waitlist" className="block scroll-mt-24" aria-hidden="true" />
          <Reveal>
            <div className="relative isolate mx-auto overflow-hidden max-w-6xl rounded-[2rem] bg-ink dark:bg-[var(--surface)] dark:ring-1 dark:ring-[var(--border)] px-6 py-16 text-center text-white sm:px-16 sm:py-24">
              <Board dark spots={[{ sketch: "river", at: "lb" }, { sketch: "water", at: "rt" }]} />
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">{GET_THE_APP.title}</h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-white/75">{GET_THE_APP.intro}</p>
              <InAppBrowserHint />
              {/* The stores' own badges (public/badges/), at the same height. Both have a grey outline, so they read on the dark card. */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <a href={APP_STORE_URL} rel="noopener" data-track="app-store:get-the-app" className="inline-block transition-opacity hover:opacity-85">
                  <img src="/badges/app-store.svg" alt="Download on the App Store" width={120} height={40} loading="lazy" className="block h-14 w-auto" />
                </a>
                <a href={PLAY_STORE_URL} rel="noopener" data-track="google-play:get-the-app" className="inline-block transition-opacity hover:opacity-85">
                  <img src="/badges/google-play.png" alt="Get it on Google Play" width={134} height={40} loading="lazy" className="block h-14 w-auto" />
                </a>
              </div>
              {/* Or no download at all: the web app, signed in with the same Google or Apple account. Hidden while WEB_APP_URL is empty. */}
              {WEB_APP_URL && (
                <>
                  <p className="mt-8 text-white/75">Rather use a browser? It also runs on the web.</p>
                  {/* Styled as a third badge next to the stores': black, grey hairline, the same height. */}
                  <a
                    href={WEB_APP_URL}
                    rel="noopener"
                    data-track="web-app:get-the-app"
                    aria-label="Try Qwilo on the web"
                    className="mt-4 inline-flex h-14 items-center gap-3 rounded-[10px] border border-[#A6A6A6] bg-black pl-3.5 pr-5 text-left text-white transition-opacity hover:opacity-85"
                  >
                    {/* A computer between two phones: the same account on every screen. */}
                    <svg width="46" height="30" viewBox="0 0 46 30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
                      <rect x="8" y="1.5" width="30" height="20" rx="2" />
                      <path d="M23 21.5v5M17.5 27.5h11" strokeLinecap="round" />
                      <path d="M20.5 7.5v8l6.5-4z" fill="var(--color-teal-on-dark)" stroke="none" />
                      <rect x="1" y="9" width="10" height="19" rx="2" fill="#000" />
                      <path d="M4.5 25h3" strokeLinecap="round" />
                      <rect x="35" y="9" width="10" height="19" rx="2" fill="#000" />
                      <path d="M38.5 25h3" strokeLinecap="round" />
                    </svg>
                    <span className="flex flex-col leading-none">
                      <span className="text-[11px] font-medium tracking-[0.2px]">Try it on the</span>
                      <span className="mt-1 text-[22px] font-semibold tracking-[-0.3px]">Web</span>
                    </span>
                  </a>
                </>
              )}
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
