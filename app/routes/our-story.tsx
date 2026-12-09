import type { Route } from "./+types/our-story";
import PageShell from "../components/PageShell";
import { pageMeta } from "../lib/seo";
import { STORY } from "../content";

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
        <a href="/#get-the-app" className="inline-flex min-h-12 items-center rounded-full bg-ink px-7 font-semibold text-white hover:opacity-90 dark:bg-white dark:text-ink">
          Get the app
        </a>
      </p>
    </PageShell>
  );
}
