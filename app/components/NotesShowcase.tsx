import { useEffect, useRef, useState, type ReactNode } from "react";
import useReducedMotion from "./useReducedMotion";

/*
 * The notes feature, in three steps, drawn the way the QWILO app shows it today: the "Edit note" sheet over the
 * slide, the notes tab standing on the slide's top edge, and the topic page's row of sticky notes with their darker
 * top edge, tag and folded corner. Pick a step, or let it move on by itself while it is on screen (it stays still
 * for reduced motion).
 */

/* Note colours as they appear in the app screenshots: a fill and a darker top edge. */
const NOTE = {
  blue: { fill: "#7C9CE8", edge: "#5068A8" },
  red: { fill: "#E27D78", edge: "#A4524E" },
  yellow: { fill: "#FBEE9C", edge: "#B3A65E" },
} as const;
type NoteColour = keyof typeof NOTE;

const STEPS = [
  {
    title: "Write it in your own words",
    body: "Add a note to the slide you are on. Pick a colour and tag it: your own words, an exam point, or something you need cleared up.",
  },
  {
    title: "It stays on the slide",
    body: "A tab on top of the slide shows its notes. Next time you get there, they are waiting for you.",
  },
  {
    title: "See them all on the topic",
    body: "Every note on a topic sits on its page as a sticky note, so revising starts with your own words.",
  },
];

const STEP_MS = 6500;

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[20rem] rounded-[2.75rem] bg-ink p-2.5 shadow-[0_30px_60px_-24px_rgba(17,17,17,0.45)] dark:ring-1 dark:ring-white/15">
      <div className="relative flex aspect-[1290/2796] flex-col overflow-hidden rounded-[2.2rem] bg-[#FAFAFA] text-[#111]">
        <div className="relative flex h-10 flex-none items-center justify-between px-6 text-[11px] font-semibold" aria-hidden="true">
          <span>9:41</span>
          <span className="absolute left-1/2 top-2 h-[1.35rem] w-[6.5rem] -translate-x-1/2 rounded-full bg-black" />
          <span className="h-2.5 w-5 rounded-[3px] border border-[#111] p-px"><span className="block h-full w-3/4 rounded-[1px] bg-[#111]" /></span>
        </div>
        {children}
      </div>
    </div>
  );
}

/** The bottom tab bar, Learn selected. */
function TabBar() {
  return (
    <div className="mx-2.5 mb-2 mt-auto flex flex-none items-center justify-around rounded-full bg-[#B8B8B8] px-1 py-1 text-[7px] font-semibold text-white" aria-hidden="true">
      {["Community", "Planner", "Exams", "Learn", "Me"].map((t) => (
        <span key={t} className={`flex flex-col items-center gap-0.5 rounded-full px-2 py-1 ${t === "Learn" ? "bg-[#8E8E8E] text-[#99F6E4]" : ""}`}>
          <span className={`h-2.5 w-3.5 rounded-sm ${t === "Learn" ? "bg-[#99F6E4]" : "bg-white/90"}`} />
          {t}
        </span>
      ))}
    </div>
  );
}

/** The back button and a small title, as at the top of each lesson screen. */
function Back({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5">
      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E7EB] text-[13px] text-[var(--accent)]">‹</span>
      <span className="text-[11px] text-slate-500">{title}</span>
    </div>
  );
}

/** A sticky note on the topic page: darker top edge, tag, text and a folded bottom-right corner. */
function Sticky({ colour, tag, text }: { colour: NoteColour; tag: string; text: string }) {
  const c = NOTE[colour];
  return (
    <div className="relative h-[6.6rem] w-[7.6rem] flex-none p-2 text-left" style={{ background: c.fill, borderTop: `2px solid ${c.edge}` }}>
      <span className="inline-block rounded-md bg-white/75 px-1.5 py-0.5 text-[8px] font-semibold text-[#111]">{tag}</span>
      <p className="mt-1 line-clamp-4 text-[10px] leading-snug text-[#111]">{text}</p>
      {/* The folded corner: a pale flap over a cut-out. */}
      <span
        className="absolute bottom-0 right-0 h-4 w-4"
        style={{ background: "linear-gradient(315deg, #FAFAFA 50%, rgba(255,255,255,0.55) 50%)", boxShadow: "-1px -1px 1px rgba(15,23,42,0.12)" }}
        aria-hidden="true"
      />
    </div>
  );
}

/** The slide "Base and exponent", drawn as the app draws it. */
function ExponentSlide({ noteTab }: { noteTab: boolean }) {
  return (
    <div className="relative mx-2.5 mt-3">
      {noteTab ? (
        /* The notes tab stands on the slide's top edge: one band per note colour. */
        <div className="absolute -top-[0.95rem] right-4 z-10 h-4 w-[3.4rem] overflow-hidden rounded-t-md" aria-hidden="true">
          <span className="absolute inset-y-0 left-0 w-1/2" style={{ background: NOTE.blue.fill, borderTop: `1.5px solid ${NOTE.blue.edge}` }} />
          <span className="absolute inset-y-0 right-0 w-1/2" style={{ background: NOTE.red.fill, borderTop: `1.5px solid ${NOTE.red.edge}` }} />
          <span className="relative block text-center text-[9px] font-semibold leading-4 text-[#1E293B]">2 notes</span>
        </div>
      ) : null}
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-2.5">
        <p className="border-l-2 border-[#E8A443] pl-1.5 text-[12px] font-medium">Base and exponent</p>
        <div className="mt-1.5 flex items-start gap-2 pl-2">
          <span className="text-[30px] leading-none">2<sup className="text-[13px]">5</sup></span>
          <span className="text-[8px] leading-tight">
            <b className="font-medium">Exponent: 5</b>
            <br />
            <span className="text-slate-500">the number of factors</span>
            <br />
            <b className="font-medium">Base: 2</b>
            <br />
            <span className="text-slate-500">the number being multiplied</span>
          </span>
        </div>
        <div className="mt-2 flex items-center gap-[3px] text-[10px]">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="flex items-center gap-[3px]">
              {i ? <span className="text-[8px]">×</span> : null}
              <span className="flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#E8A443]">2</span>
            </span>
          ))}
          <span className="ml-1">= 32</span>
        </div>
        <div className="mt-2 flex items-center gap-[2px] text-[8px]">
          {[2, 4, 8, 16, 32].map((n, i) => (
            <span key={n} className="flex items-center gap-[2px]">
              {i ? <span className="text-slate-500">→</span> : null}
              <span className="flex h-3.5 min-w-[1.3rem] items-center justify-center rounded-[3px] bg-[#9BC85A] px-0.5">{n}</span>
            </span>
          ))}
        </div>
        <div className="mt-2 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] py-1 text-center text-[9px]">
          a<sup>n</sup> = a × a × a × … × a
          <span className="block text-[7px] text-slate-500">n factors of a multiplied together</span>
        </div>
      </div>
    </div>
  );
}

/** Step 1: the "Edit note" sheet over the dimmed slide. */
function EditorScreen() {
  return (
    <div className="relative flex flex-1 flex-col">
      <Back title="Laws of exponents" />
      <ExponentSlide noteTab />
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 rounded-t-[1.6rem] bg-[#FAFAFA] px-4 pb-8 pt-2">
        <span className="mx-auto block h-1 w-10 rounded-full bg-slate-300" aria-hidden="true" />
        <div className="mt-2 flex items-center gap-2">
          <span className="flex-1 text-[15px] font-medium">Edit note</span>
          <span className="rounded-full bg-[#2F7368] px-3.5 py-1.5 text-[11px] font-bold text-white">✓ Save</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#F1F1F1] text-[13px]">✕</span>
        </div>
        <div className="mt-3 flex items-center gap-3">
          {["#FDF08A", "#BFD5FB", "#BBF2CE"].map((c) => (
            <span key={c} className="h-6 w-6 rounded-full border border-black/10" style={{ background: c }} />
          ))}
          <span className="rounded-full p-[2px] ring-2 ring-[#2F7368]">
            <span className="block h-5 w-5 rounded-full" style={{ background: "conic-gradient(#BFD5FB 0 25%, #BBF2CE 0 50%, #FDF08A 0 75%, #F9C6E0 0)" }} />
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] font-semibold">
          <span className="rounded-full border border-[#2F7368] bg-[#F0FDFA] px-2.5 py-1 text-[#2F7368]">Own words</span>
          <span className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1">Exam</span>
          <span className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1">Need clarity</span>
        </div>
        <div className="mt-3 h-24 rounded-xl border border-[#5068A8] p-2.5 text-[11px] leading-snug" style={{ background: NOTE.blue.fill }}>
          When approaching any multiplication I should align with a certain law.
          <span className="ml-0.5 inline-block h-3 w-px translate-y-0.5 animate-pulse bg-[#111]" />
        </div>
      </div>
    </div>
  );
}

/** Step 2: the lesson player, with the notes tab on the slide. */
function SlideScreen() {
  return (
    <div className="flex flex-1 flex-col">
      <Back title="Laws of exponents" />
      <ExponentSlide noteTab />
      <div className="mx-3 mt-2 rounded-xl bg-[#F1F1F1] p-2.5">
        <p className="text-[11px] font-medium leading-snug">Exponents are a short way to write repeated multiplication.</p>
        <p className="mt-1 text-[9px] leading-snug">
          In <b>2</b> to the power <b>5</b>, the base is <b>2</b>, the number being multiplied, and the exponent is <b>5</b>, the number of factors. So <b>2</b> to the power <b>5</b> equals <b>2</b> times <b>2</b> times{" "}
          <b>2</b> times <b>2</b> times <b>2</b>, which is <b>32</b>. In general, a to the power n means n factors of a multiplied together,
          where n is a natural number.
        </p>
      </div>
      <div className="mx-3 mt-2 flex items-center gap-1.5">
        <span className="rounded-full border-[1.5px] border-[#2F7368] px-2.5 py-1 text-[10px] font-semibold text-[#2F7368]">✦ Ask Qwilo</span>
        <span className="flex h-6 w-7 items-center justify-center rounded-lg border-[1.5px] border-[#E8D27A] bg-[#FEF9C3] text-[10px] text-[#B45309]">+</span>
        <span className="flex-1" />
        <span className="flex items-center gap-1.5 rounded-full bg-[#F1F1F1] pl-2 text-[11px] font-semibold">
          1 / 5
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2F7368] text-white">›</span>
        </span>
      </div>
      <TabBar />
    </div>
  );
}

/** Step 3: the topic page, with the topic's notes as a row of sticky notes. */
function TopicScreen() {
  return (
    <div className="flex flex-1 flex-col">
      <Back title="Numbers and exponents" />
      <div className="px-4">
        <p className="mt-1 text-[16px] font-medium">Laws of exponents</p>
        <p className="mt-3 text-[8px] font-semibold tracking-wider text-slate-500">WHAT YOU WILL LEARN</p>
        <div className="mt-1.5 space-y-1.5 rounded-xl border border-[#E5E7EB] bg-white p-2.5 text-[10px] leading-snug">
          {["The exponent laws for multiplying, dividing and power of a power", "Zero and negative exponents", "When the exponent laws can be used"].map((t) => (
            <p key={t} className="flex gap-1.5">
              <span className="flex h-3.5 w-3.5 flex-none items-center justify-center rounded-full bg-[#F0FDFA] text-[7px] text-[#2F7368]">✓</span>
              {t}
            </p>
          ))}
        </div>
        <div className="mt-2 rounded-xl bg-[#2F7368] py-2 text-center text-[11px] font-semibold text-white">Start the adventure</div>
        <div className="mt-2 flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-2.5 py-2">
          <span className="flex h-6 w-6 items-end justify-center gap-[2px] rounded-full bg-[#F1F1F1] pb-1.5" aria-hidden="true">
            <span className="h-1 w-[2px] bg-[#2F7368]" />
            <span className="h-1.5 w-[2px] bg-[#B45309]" />
            <span className="h-2 w-[2px] bg-[#9A3412]" />
          </span>
          <span className="flex-1 text-[10px] font-semibold leading-tight">
            Challenge yourself
            <span className="block text-[8px] font-normal text-slate-500">Easy · Advanced</span>
          </span>
          <span className="text-slate-400">›</span>
        </div>
      </div>
      {/* The topic's notes, in a row that scrolls sideways. */}
      <div className="mt-3 flex gap-2 overflow-hidden pl-4">
        <Sticky colour="blue" tag="Own words" text="When approaching any multiplication I should align with a certain law." />
        <Sticky colour="red" tag="Need clarity" text="Ask my teacher about the second slide: why is a⁰ equal to 1?" />
        <Sticky colour="yellow" tag="Exam" text="This will come up in the second paper." />
      </div>
      <div className="mt-2 flex justify-center gap-1" aria-hidden="true">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2F7368]" />
        <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
        <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
      </div>
      <TabBar />
    </div>
  );
}

export default function NotesShowcase() {
  const [step, setStep] = useState(0);
  const [touched, setTouched] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry!.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (touched || reduceMotion || !visible) return;
    const id = window.setTimeout(() => setStep((s) => (s + 1) % STEPS.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [touched, reduceMotion, visible, step]);

  const screens = [<EditorScreen key="editor" />, <SlideScreen key="slide" />, <TopicScreen key="topic" />];

  return (
    <div ref={root} className="grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-20">
      <ol className="order-2 space-y-3 lg:order-1" aria-label="How notes work">
        {STEPS.map((s, i) => {
          const on = i === step;
          return (
            <li key={s.title}>
              <button
                type="button"
                onClick={() => {
                  setTouched(true);
                  setStep(i);
                }}
                aria-current={on ? "step" : undefined}
                className={`w-full rounded-3xl p-6 text-left transition-colors ${on ? "bg-[var(--surface)] shadow-[0_10px_30px_-18px_rgba(17,17,17,0.35)]" : "hover:bg-[var(--surface)]/60"}`}
              >
                <span className={`font-heading text-xl font-bold sm:text-2xl ${on ? "" : "text-[var(--text-muted)]"}`}>{s.title}</span>
                {on ? <p className="mt-2 text-[var(--text-muted)]">{s.body}</p> : null}
              </button>
            </li>
          );
        })}
      </ol>
      <div className="order-1 w-full lg:order-2 lg:w-[20rem]" aria-live="polite">
        <Frame>{screens[step]}</Frame>
        <p className="sr-only">{STEPS[step]!.title}</p>
      </div>
    </div>
  );
}
