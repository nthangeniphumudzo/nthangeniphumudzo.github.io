import { useEffect, useRef, useState } from "react";
import { DEMO_LESSONS } from "../lessonDemos";
import LessonPhone from "./LessonPhone";
import useReducedMotion from "./useReducedMotion";

/* How long a scene stays on screen when the demo plays by itself. */
const SCENE_MS = 9000;

/*
 * The home page's live demo: three real lessons from the app, one per subject.
 * Pick a subject and the phone opens that lesson; its scenes are listed beside it, and
 * tapping one (or the phone's arrows) moves the lesson there. Until the visitor touches it,
 * the demo plays by itself while it is on screen, scene by scene and then on to the next
 * subject. It stays still for visitors who ask their device to limit motion.
 */
export default function LessonDemo() {
  const [lessonIndex, setLessonIndex] = useState(0);
  const [scene, setScene] = useState(0);
  const [touched, setTouched] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const lesson = DEMO_LESSONS[lessonIndex]!;
  const total = lesson.scenes.length;

  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry!.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Plays by itself: through the scenes, then the next subject.
  useEffect(() => {
    if (touched || reduceMotion || !visible) return;
    const id = window.setTimeout(() => {
      if (scene < total - 1) setScene(scene + 1);
      else {
        setLessonIndex((lessonIndex + 1) % DEMO_LESSONS.length);
        setScene(0);
      }
    }, SCENE_MS);
    return () => window.clearTimeout(id);
  }, [touched, reduceMotion, visible, scene, total, lessonIndex]);

  function pickLesson(i: number) {
    setTouched(true);
    setLessonIndex(i);
    setScene(0);
  }
  function goTo(i: number) {
    setTouched(true);
    setScene(i);
  }

  return (
    <div ref={root} className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_auto] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-0">
      {/* Phones: subject, phone, scenes. Desktop: subject and scenes on the left, the phone on the right. */}
      <div className="lg:col-start-1 lg:row-start-1">
        {/* Subjects */}
        <div role="tablist" aria-label="Choose a subject" className="flex flex-wrap gap-2">
          {DEMO_LESSONS.map((l, i) => {
            const on = i === lessonIndex;
            return (
              <button
                key={l.key}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="lesson-demo-phone"
                onClick={() => pickLesson(i)}
                className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors ${
                  on ? "border-ink bg-ink text-white dark:border-white dark:bg-white dark:text-ink" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-ink dark:hover:border-white"
                }`}
              >
                {l.subject}
              </button>
            );
          })}
        </div>

        <p className="mt-6 text-sm font-semibold text-[var(--accent)]">
          {lesson.subject} · {lesson.chapter}
        </p>
        <h3 className="mt-1 text-2xl font-bold sm:text-3xl">{lesson.title}</h3>
      </div>

      <div id="lesson-demo-phone" role="tabpanel" aria-label={`${lesson.subject} lesson`} className="w-full lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:w-[22rem]">
        <LessonPhone
          lesson={lesson}
          scene={scene}
          onPrev={() => goTo(Math.max(0, scene - 1))}
          onNext={() => goTo(scene === total - 1 ? 0 : scene + 1)}
        />
      </div>

      <div className="lg:col-start-1 lg:row-start-2">

        {/* The scenes: the lesson's own headings, in order */}
        <ol className="mt-6 space-y-2" aria-label="Scenes in this lesson">
          {lesson.scenes.map((s, i) => {
            const on = i === scene;
            return (
              <li key={s.title}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={on ? "step" : undefined}
                  className={`flex min-h-12 w-full items-center gap-3 rounded-2xl border px-3 text-left transition-colors ${
                    on ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-transparent hover:bg-[var(--surface-muted)]"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 flex-none items-center justify-center rounded-full text-xs font-bold ${
                      on ? "bg-[var(--accent)] text-white" : i < scene ? "bg-[var(--accent-strong)] text-[var(--accent)]" : "bg-[var(--surface-muted)] text-[var(--text-muted)]"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className={on ? "font-semibold" : "text-[var(--text-muted)]"}>{s.title}</span>
                </button>
              </li>
            );
          })}
        </ol>

        <p className="mt-6 max-w-md text-sm text-[var(--text-muted)]">
          These are real lessons from the app. Each topic is a set of short animated scenes: the diagram draws itself at the
          top, and you read what it shows underneath. Use the arrows on the phone, or tap a scene.
        </p>
      </div>

    </div>
  );
}
