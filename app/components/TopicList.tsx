import { useEffect, useState } from "react";
import data from "../data/curriculum.json";

/*
 * Every published topic, by grade and subject, term by term (app/data/curriculum.json, exported read-only from the
 * live curriculum by scripts/export-curriculum.mjs). Pick a grade and a subject to see its list. All the lists are
 * in the page's HTML (search engines and screen readers get every topic); only the chosen one shows.
 * A link can open a list directly: /curriculum#g10-mathematics.
 */

type Grade = (typeof data.grades)[number];
type Subject = Grade["subjects"][number];

/** The site's subject order (Mathematics first), not alphabetical. */
const ORDER = ["mathematics", "mathematical-literacy", "physical-sciences", "life-sciences", "geography", "english-first-additional-language"];
/** A subject missing from ORDER still shows, after the others. */
const rank = (code: string) => (ORDER.includes(code) ? ORDER.indexOf(code) : ORDER.length);
export const sortSubjects = (s: Subject[]) => [...s].sort((a, b) => rank(a.code) - rank(b.code));

export const topicAnchor = (grade: number, subjectCode: string) => `g${grade}-${subjectCode}`;

const countTopics = (s: Subject) => s.terms.reduce((n, t) => n + t.chapters.reduce((m, c) => m + c.topics.length, 0), 0);

function Chip({ on, onClick, track, children }: { on: boolean; onClick: () => void; track: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      data-track={track}
      aria-pressed={on}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold transition-colors ${
        on
          ? "border-ink bg-ink text-white dark:border-white dark:bg-white dark:text-ink"
          : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--text-muted)]"
      }`}
    >
      {children}
    </button>
  );
}

export default function TopicList() {
  const grades = data.grades;
  const [grade, setGrade] = useState(grades[0]!.grade);
  const [subject, setSubject] = useState(sortSubjects(grades[0]!.subjects)[0]!.code);

  // Open the list a link points at (#g11-life-sciences), on arrival and when the hash changes.
  useEffect(() => {
    const fromHash = () => {
      const m = /^#g(\d+)-([a-z-]+)$/.exec(window.location.hash);
      if (!m) return;
      const g = grades.find((x) => x.grade === Number(m[1]));
      if (g?.subjects.some((s) => s.code === m[2])) {
        setGrade(g.grade);
        setSubject(m[2]!);
        document.getElementById("topic-list")?.scrollIntoView({ block: "start" });
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [grades]);

  /** The subject shown for a grade: the one asked for if the grade has it, otherwise the grade's first. */
  function resolve(g: number, s: string): string {
    const gradeEntry = grades.find((x) => x.grade === g)!;
    return gradeEntry.subjects.some((x) => x.code === s) ? s : sortSubjects(gradeEntry.subjects)[0]!.code;
  }

  function choose(g: number, s: string) {
    const code = resolve(g, s);
    setGrade(g);
    setSubject(code);
    window.history.replaceState(null, "", `#${topicAnchor(g, code)}`);
  }

  const current = grades.find((g) => g.grade === grade)!;
  const published = new Date(`${data.exportedAt}T12:00:00Z`).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Johannesburg" });

  return (
    <div id="topic-list" data-track-section="topic-list" className="scroll-mt-24">
      <div role="group" aria-label="Grade" className="flex flex-wrap gap-2">
        {grades.map((g) => (
          <Chip key={g.grade} on={g.grade === grade} onClick={() => choose(g.grade, subject)} track={`topics:${topicAnchor(g.grade, resolve(g.grade, subject))}`}>
            {g.label}
          </Chip>
        ))}
      </div>
      <div role="group" aria-label="Subject" className="mt-3 flex flex-wrap gap-2">
        {sortSubjects(current.subjects).map((s) => (
          <Chip key={s.code} on={s.code === subject} onClick={() => choose(grade, s.code)} track={`topics:${topicAnchor(grade, s.code)}`}>
            {s.name}
          </Chip>
        ))}
      </div>

      {grades.map((g) =>
        sortSubjects(g.subjects).map((s) => {
          const shown = g.grade === grade && s.code === subject;
          return (
            <section key={topicAnchor(g.grade, s.code)} hidden={!shown} aria-label={`${g.label} ${s.name}`} className="mt-8">
              <h3 className="font-heading text-2xl font-bold">
                {g.label} {s.name}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {countTopics(s)} topics across {s.terms.length} {s.terms.length === 1 ? "term" : "terms"}
              </p>
              <div className="mt-6 space-y-8">
                {s.terms.map((t) => (
                  <div key={t.term}>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">Term {t.term}</h4>
                    <div className="mt-3 grid gap-4 sm:grid-cols-2">
                      {t.chapters.map((c, ci) => (
                        <div key={`${ci}-${c.title}`} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                          <p className="font-semibold">{c.title}</p>
                          <ul className="mt-2 space-y-1 text-[15px] text-[var(--text-muted)]">
                            {c.topics.map((topic, ti) => (
                              <li key={`${ti}-${topic}`}>{topic}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        }),
      )}
      <p className="mt-8 text-sm text-[var(--text-muted)]">Topic list as published on {published}. New topics are added as the content is ready.</p>
    </div>
  );
}
