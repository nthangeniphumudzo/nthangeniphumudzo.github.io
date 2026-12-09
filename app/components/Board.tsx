import { Sketch, type SketchName } from "./BoardSketches";

/**
 * A section's board: two or three drawings from the app's subjects (BoardSketches.tsx) in the section's corners,
 * behind its content. Each section picks its own, mixing subjects, so scrolling the site shows the range of what is
 * inside the app. The section needs `relative isolate` so the drawings sit above its background and below its
 * content. Use `dark` on the ink bands. Hidden from screen readers; never takes a tap.
 */

const AT = {
  lt: "-left-24 top-4 sm:-left-14 lg:-left-6 lg:top-10 xl:left-[1%]",
  rt: "-right-24 top-4 sm:-right-14 lg:-right-6 lg:top-10 xl:right-[1%]",
  lb: "-left-24 bottom-4 sm:-left-14 lg:-left-6 lg:bottom-10 xl:left-[1%]",
  rb: "-right-24 bottom-4 sm:-right-14 lg:-right-6 lg:bottom-10 xl:right-[1%]",
  lm: "-left-24 top-1/2 -translate-y-1/2 sm:-left-14 lg:-left-6 xl:left-[1%]",
  rm: "-right-24 top-1/2 -translate-y-1/2 sm:-right-14 lg:-right-6 xl:right-[1%]",
} as const;

export type Spot = { sketch: SketchName; at: keyof typeof AT; className?: string };

export default function Board({ spots, dark = false }: { spots: Spot[]; dark?: boolean }) {
  return (
    <div aria-hidden="true" className={`board ${dark ? "board-dark" : ""} pointer-events-none absolute inset-0 -z-10 overflow-hidden`}>
      {spots.map((s) => (
        <div key={s.sketch} className={`board-spot absolute w-[13rem] sm:w-[16rem] lg:w-[19rem] xl:w-[21rem] ${AT[s.at]} ${s.className ?? ""}`}>
          <Sketch name={s.sketch} />
        </div>
      ))}
    </div>
  );
}
