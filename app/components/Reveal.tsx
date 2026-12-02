import { useEffect, useRef, useState, type ReactNode } from "react";

/*
 * Fades a block up into place the first time it scrolls into view, as each part of the home page arrives.
 * The page is prerendered with everything visible: the fade only starts once the page's script runs, so the page
 * reads the same with scripts off, and visitors who ask to limit motion see no movement (app.css).
 */
export default function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "waiting" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    // Already on screen when the script starts: leave it as it is, so nothing above the fold flickers.
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight * 0.9) return;
    setState("waiting");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry!.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`qwilo-reveal ${state === "waiting" ? "qwilo-reveal-wait" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
