import { useEffect, useRef } from "react";
import type { DemoLesson } from "../lessonDemos";

/*
 * A phone showing QWILO's lesson player, laid out the way the app draws it
 * (qwilo-app/src/app/(tabs)/learn/lesson/[lessonId].tsx): a back header with the chapter,
 * the scene's drawing, the narration box underneath, then Ask Qwilo and the ‹ n / 5 › pill,
 * above the app's tab bar (Community, Planner, Exams, Learn, Me).
 *
 * The drawing is the app's own lesson page (public/lessons/<id>.html), unchanged. Each page holds
 * all five scenes and shows one at a time with radio buttons, so moving on just ticks the next one,
 * which also replays that scene's animation, as in the app. The page has no scripts; the frame is
 * sandboxed so it can never run any.
 */
export default function LessonPhone({
  lesson,
  scene,
  onPrev,
  onNext,
}: {
  lesson: DemoLesson;
  scene: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const narration = useRef<HTMLDivElement>(null);
  const total = lesson.scenes.length;

  // Show the current scene in the lesson page.
  function showScene() {
    const doc = frame.current?.contentDocument;
    const input = doc?.getElementById(`s${scene}`) as HTMLInputElement | null;
    if (input) input.checked = true;
  }

  useEffect(() => {
    showScene();
    narration.current?.scrollTo({ top: 0 });
  }, [scene, lesson.src]);

  return (
    <div className="relative mx-auto w-full max-w-[22rem]">
      {/* The handset */}
      <div className="rounded-[3rem] bg-ink p-2.5 shadow-[0_30px_60px_-20px_rgba(17,17,17,0.45)] dark:ring-1 dark:ring-white/15">
        <div className="relative flex flex-col overflow-hidden rounded-[2.4rem] bg-[var(--bg)]">
          {/* Status bar and the camera island */}
          <div className="flex h-11 items-center justify-between px-7 pt-1 text-[13px] font-semibold" aria-hidden="true">
            <span>9:41</span>
            <span className="absolute left-1/2 top-2.5 h-6 w-24 -translate-x-1/2 rounded-full bg-ink" />
            <span className="flex items-center gap-1.5">
              <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="4.5" y="5" width="3" height="6" rx="1" /><rect x="9" y="2.5" width="3" height="8.5" rx="1" /><rect x="13.5" y="0" width="3" height="11" rx="1" /></svg>
              <svg width="24" height="11" viewBox="0 0 24 11" fill="none"><rect x="0.5" y="0.5" width="20" height="10" rx="3" stroke="currentColor" opacity="0.4" /><rect x="2" y="2" width="15" height="7" rx="1.6" fill="currentColor" /><rect x="21.5" y="3.5" width="1.6" height="4" rx="0.8" fill="currentColor" opacity="0.4" /></svg>
            </span>
          </div>

          {/* Back header: the chapter the lesson belongs to */}
          <div className="flex items-center gap-3 px-4 pb-2 pt-1" aria-hidden="true">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)]">
              <svg width="9" height="14" viewBox="0 0 9 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.5 1.5 2 7l5.5 5.5" /></svg>
            </span>
            <span className="truncate text-sm text-[var(--text-muted)]">{lesson.chapter}</span>
          </div>

          {/* The lesson card */}
          <div className="mx-3 flex flex-col gap-2 rounded-[1.4rem] border border-[var(--border)] bg-[var(--surface)] p-1.5">
            <iframe
              ref={frame}
              key={lesson.src}
              src={lesson.src}
              onLoad={showScene}
              title={`${lesson.title}, scene ${scene + 1} of ${total}: ${lesson.scenes[scene]!.title}`}
              sandbox="allow-same-origin"
              tabIndex={-1}
              loading="lazy"
              className="pointer-events-none block aspect-[100/96] w-full rounded-[1.2rem] border-0 bg-white"
            />
            <div
              ref={narration}
              className="h-36 overflow-y-auto rounded-2xl bg-[var(--surface-muted)] px-3.5 py-3 text-[13.5px] leading-[1.45] text-[var(--text)] shadow-[0_4px_8px_rgba(0,0,0,0.08)]"
              aria-live="polite"
            >
              {lesson.scenes[scene]!.narration}
            </div>

            {/* Ask Qwilo on the left; previous, the count and next on the right */}
            <div className="flex items-center gap-2 px-0.5 pb-0.5">
              <span className="inline-flex h-10 flex-none items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--accent-soft)] px-3.5 text-[13px] font-semibold text-[var(--accent)]" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 6.3L20.5 10.5l-6.3 2.2L12 19l-2.2-6.3L3.5 10.5l6.3-2.2z" /></svg>
                Ask Qwilo
              </span>
              <span className="flex-1" />
              <div className="flex items-center gap-1 rounded-full bg-[var(--surface-muted)] p-1">
                <button
                  type="button"
                  onClick={onPrev}
                  disabled={scene === 0}
                  aria-label="Previous scene"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--text)] disabled:opacity-40"
                >
                  <svg width="9" height="14" viewBox="0 0 9 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7.5 1.5 2 7l5.5 5.5" /></svg>
                </button>
                <span className="min-w-10 text-center text-[13px] font-semibold tabular-nums" aria-label={`Scene ${scene + 1} of ${total}`}>
                  {scene + 1} / {total}
                </span>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label={scene === total - 1 ? "Start the lesson again" : "Next scene"}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white dark:bg-white dark:text-ink"
                >
                  <svg width="9" height="14" viewBox="0 0 9 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1.5 1.5 7 7l-5.5 5.5" /></svg>
                </button>
              </div>
            </div>
          </div>

          {/* Tab bar, as in the app: Learn is open */}
          <nav className="mt-3 grid grid-cols-5 border-t border-[var(--border)] bg-[var(--surface)] px-1 pb-5 pt-2 text-[10px] font-medium text-[var(--text-muted)]" aria-hidden="true">
            {[
              ["Community", "M7 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm10 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 19c0-3 2.5-5 5-5s5 2 5 5m0 0c0-3 2.5-5 5-5s5 2 5 5"],
              ["Planner", "M4 6h16v14H4zM4 10h16M8 3v4m8-4v4"],
              ["Exams", "M2 9l10-5 10 5-10 5zM6 11v5c2 2 10 2 12 0v-5"],
              ["Learn", "M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z"],
              ["Me", "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8c0-4 3-6 7-6s7 2 7 6"],
            ].map(([label, d]) => (
              <span key={label} className={`flex flex-col items-center gap-1 ${label === "Learn" ? "text-[var(--accent)]" : ""}`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
                {label}
              </span>
            ))}
          </nav>
          <span className="absolute bottom-1.5 left-1/2 h-1 w-28 -translate-x-1/2 rounded-full bg-ink dark:bg-white" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
