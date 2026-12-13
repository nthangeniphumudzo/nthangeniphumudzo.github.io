import type { Route } from "./+types/our-story";
import PageShell from "../components/PageShell";
import { pageMeta } from "../lib/seo";
import { STORY } from "../content";
import GetAppLink from "../components/GetAppLink";

export function meta(_: Route.MetaArgs) {
  return pageMeta({
    title: "Our story",
    description:
      "Why QWILO exists: a founder from rural Limpopo built it to be there for his little sister in high school, and for every learner who has had to make do with less.",
    path: "/our-story",
  });
}

/* The founder's story. Copy lives in content.ts (STORY). */
export default function OurStory() {
  return (
    <PageShell title={STORY.title} intro={STORY.intro}>
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)] ring-1 ring-[var(--accent)]/20 sm:h-24 sm:w-24">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-1/2 w-1/2"><path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.9 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.9 1.2-1.8 2.8-2.9 4.8-2.9 3.3 0 5.6 3.1 4.4 6.6-1.7 4.8-9.2 9.4-9.2 9.4z" /></svg>
      </div>
      {STORY.sections.map(section => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          <div className="space-y-4 text-lg">
            {section.paragraphs.map(text => (
              <p key={text.slice(0, 32)}>{text}</p>
            ))}
          </div>
        </section>
      ))}
      <p className="pt-2">
        <GetAppLink where="our-story" className="inline-flex min-h-12 items-center rounded-full bg-ink px-7 font-semibold text-white hover:opacity-90 dark:bg-white dark:text-ink" />
      </p>
    </PageShell>
  );
}
