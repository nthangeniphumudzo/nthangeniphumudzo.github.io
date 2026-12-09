/**
 * Line drawings from the four subjects in the app, in the style of the lessons' board: Mathematics, Physical
 * Sciences, Life Sciences and Geography. Each one is a small 300 × 220 drawing; Board.tsx places two or three behind
 * a section so every part of the site shows a different corner of what learners find inside. Colours come from the
 * board variables in app.css (--b-*), so the same drawing works on the light page and on the dark bands. Lesson
 * colour conventions (CLAUDE.md §6): protons coral, neutrons grey, electrons blue; action force coral, reaction green.
 */
import type { CSSProperties, ReactNode } from "react";

const VB = "0 0 300 220";
const MONO = "ui-monospace, Menlo, monospace";

/** Stroke and fill in a board colour (ink, line, coral, blue, grey, green, amber, bg) at an opacity. */
const st = (c: string, o: number, w = 1.5): CSSProperties => ({ stroke: `var(--b-${c})`, strokeOpacity: o, strokeWidth: w, fill: "none" });
const fl = (c: string, o: number): CSSProperties => ({ fill: `var(--b-${c})`, fillOpacity: o, stroke: "none" });

function T({ x, y, children, o = 0.6, size = 12, anchor = "start", c = "ink", heading = false }: { x: number; y: number; children: ReactNode; o?: number; size?: number; anchor?: "start" | "middle" | "end"; c?: string; heading?: boolean }) {
  return (
    <text x={x} y={y} fontSize={size} textAnchor={anchor} fontFamily={heading ? "var(--font-heading)" : MONO} fontWeight={heading ? 600 : 400} style={fl(c, o)}>
      {children}
    </text>
  );
}

/** A line with an arrowhead at its end. */
function Arrow({ x1, y1, x2, y2, c = "ink", o = 0.45, w = 1.5, head = 7 }: { x1: number; y1: number; x2: number; y2: number; c?: string; o?: number; w?: number; head?: number }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h1 = [x2 - head * Math.cos(a - 0.45), y2 - head * Math.sin(a - 0.45)];
  const h2 = [x2 - head * Math.cos(a + 0.45), y2 - head * Math.sin(a + 0.45)];
  return <path d={`M${x1} ${y1} L${x2} ${y2} M${h1[0]!.toFixed(1)} ${h1[1]!.toFixed(1)} L${x2} ${y2} L${h2[0]!.toFixed(1)} ${h2[1]!.toFixed(1)}`} style={st(c, o, w)} />;
}

/** x and y axes crossing at (ox, oy), with arrowheads and the letters x and y. */
function Axes({ ox, oy, x0 = 15, x1 = 288, y0 = 14, y1 = 208, xl = "x", yl = "y" }: { ox: number; oy: number; x0?: number; x1?: number; y0?: number; y1?: number; xl?: string; yl?: string }) {
  return (
    <g>
      <Arrow x1={x0} y1={oy} x2={x1} y2={oy} o={0.4} w={1.25} />
      <Arrow x1={ox} y1={y1} x2={ox} y2={y0} o={0.4} w={1.25} />
      <T x={x1 - 2} y={oy - 8} anchor="end" o={0.5}>{xl}</T>
      <T x={ox + 8} y={y0 + 10} o={0.5}>{yl}</T>
    </g>
  );
}

const path = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
const range = (a: number, b: number, step: number) => Array.from({ length: Math.floor((b - a) / step + 1e-9) + 1 }, (_, i) => a + i * step);

// ─── Mathematics ────────────────────────────────────────────────────────────

function Parabola() {
  const ox = 150, oy = 168, u = 32, k = 28;
  return (
    <>
      <Axes ox={ox} oy={oy} />
      <path d={path(range(-2.3, 2.3, 0.1).map((t) => [ox + u * t, oy - k * (4 - t * t)]))} style={st("line", 0.75, 2)} />
      <circle cx={ox} cy={oy - 4 * k} r="4" style={fl("line", 0.8)} />
      <circle cx={ox - 2 * u} cy={oy} r="4" style={fl("line", 0.8)} />
      <circle cx={ox + 2 * u} cy={oy} r="4" style={fl("line", 0.8)} />
      <T x={ox + 10} y={oy - 4 * k - 6}>(0 ; 4)</T>
      <T x={ox - 2 * u} y={oy + 18} anchor="middle">−2</T>
      <T x={ox + 2 * u} y={oy + 18} anchor="middle">2</T>
      <T x={18} y={30} size={14}>y = −x² + 4</T>
    </>
  );
}

function Hyperbola() {
  const ox = 150, oy = 135, u = 26;
  const branch = (from: number, to: number) => path(range(from, to, 0.05).map((t) => [ox + u * t, oy - u * (2 / t + 1)]));
  return (
    <>
      <Axes ox={ox} oy={oy} />
      <path d={`M15 ${oy - u} H285`} style={st("ink", 0.4, 1.25)} strokeDasharray="5 5" />
      <path d={branch(0.62, 5.2)} style={st("line", 0.75, 2)} />
      <path d={branch(-5.2, -0.62)} style={st("line", 0.75, 2)} />
      <T x={286} y={oy - u + 16} anchor="end">y = 1</T>
      <T x={18} y={30} size={14}>y = 2/x + 1</T>
    </>
  );
}

function UnitCircle() {
  const cx = 100, cy = 118, r = 72, a = (50 * Math.PI) / 180;
  const px = cx + r * Math.cos(a), py = cy - r * Math.sin(a);
  return (
    <>
      <Axes ox={cx} oy={cy} x0={18} x1={186} y0={30} y1={206} />
      <circle cx={cx} cy={cy} r={r} style={st("line", 0.5, 1.5)} />
      <path d={`M${cx} ${cy} L${px} ${py}`} style={st("line", 0.8, 2)} />
      <path d={`M${px} ${py} V${cy}`} style={st("ink", 0.45, 1.25)} strokeDasharray="4 4" />
      <path d={`M${cx + 22} ${cy} A22 22 0 0 0 ${cx + 22 * Math.cos(a)} ${cy - 22 * Math.sin(a)}`} style={st("coral", 0.7, 1.5)} />
      <circle cx={px} cy={py} r="4" style={fl("line", 0.85)} />
      <T x={px + 8} y={py - 6}>P(x ; y)</T>
      <T x={cx + 28} y={cy - 8} c="coral" o={0.8}>θ</T>
      <T x={(cx + px) / 2 - 14} y={(cy + py) / 2 - 2}>r</T>
      <T x={196} y={84}>sin θ = y/r</T>
      <T x={196} y={110}>cos θ = x/r</T>
      <T x={196} y={136}>tan θ = y/x</T>
    </>
  );
}

function CosGraph() {
  const ox = 34, oy = 110, sx = 245 / 360, a = 62;
  return (
    <>
      <Axes ox={ox} oy={oy} x1={290} />
      <path d={path(range(0, 360, 4).map((d) => [ox + d * sx, oy - a * Math.cos((d * Math.PI) / 180)]))} style={st("line", 0.75, 2)} />
      <path d={path(range(0, 360, 4).map((d) => [ox + d * sx, oy - a * Math.sin((d * Math.PI) / 180)]))} style={st("blue", 0.55, 1.5)} strokeDasharray="5 4" />
      {[90, 180, 270, 360].map((d) => (
        <g key={d}>
          <path d={`M${ox + d * sx} ${oy - 4} V${oy + 4}`} style={st("ink", 0.4, 1.25)} />
          <T x={ox + d * sx} y={oy + 18} anchor="middle" size={11}>{d}°</T>
        </g>
      ))}
      <T x={ox - 8} y={oy - a + 4} anchor="end" size={11}>1</T>
      <T x={ox - 8} y={oy + a + 4} anchor="end" size={11}>−1</T>
      <T x={ox + 14} y={22}>y = cos θ</T>
      <T x={180} y={22} c="blue" o={0.65}>y = sin θ</T>
    </>
  );
}

function BoxPlot() {
  const x = (v: number) => 30 + v * 2.4;
  const marks: [number, string][] = [[8, "min"], [38, "Q₁"], [55, "Q₂"], [72, "Q₃"], [96, "max"]];
  return (
    <>
      <path d={`M${x(8)} 110 H${x(38)} M${x(72)} 110 H${x(96)} M${x(8)} 98 V122 M${x(96)} 98 V122`} style={st("ink", 0.5, 1.5)} />
      <rect x={x(38)} y={88} width={x(72) - x(38)} height={44} rx="2" style={{ ...st("line", 0.75, 2), ...fl("line", 0.08) }} />
      <path d={`M${x(55)} 88 V132`} style={st("coral", 0.75, 2)} />
      {marks.map(([v, l]) => (
        <T key={l} x={x(v)} y={74} anchor="middle" size={11}>{l}</T>
      ))}
      <path d={`M${x(0)} 170 H${x(100)}`} style={st("ink", 0.4, 1.25)} />
      {range(0, 100, 10).map((v) => (
        <g key={v}>
          <path d={`M${x(v)} 166 V174`} style={st("ink", 0.4, 1.25)} />
          {v % 20 === 0 ? <T x={x(v)} y={190} anchor="middle" size={10}>{v}</T> : null}
        </g>
      ))}
      <T x={18} y={30} size={14}>Test marks (%)</T>
    </>
  );
}

function MathsFormulas() {
  return (
    <>
      <T x={14} y={40} size={15}>aᵐ × aⁿ = aᵐ⁺ⁿ</T>
      <T x={14} y={82} size={15}>x = (−b ± √(b² − 4ac)) / 2a</T>
      <T x={14} y={124} size={15}>A = P(1 + i)ⁿ</T>
      <T x={14} y={166} size={15}>m = (y₂ − y₁) / (x₂ − x₁)</T>
      <path d="M14 182 C 80 176, 150 188, 230 180" style={st("line", 0.5, 1.5)} />
      <T x={14} y={206} size={15}>sin²θ + cos²θ = 1</T>
    </>
  );
}

// ─── Physical Sciences ──────────────────────────────────────────────────────

function Atom() {
  const cx = 150, cy = 110;
  const shells = [{ r: 48, n: 2, s: 30 }, { r: 92, n: 1, s: 50 }];
  const nucleus: [number, number, string][] = [[-7, -6, "coral"], [7, -7, "grey"], [0, 3, "coral"], [-9, 8, "grey"], [9, 7, "grey"], [1, -14, "grey"], [13, -1, "coral"]];
  return (
    <>
      {shells.map((s) => (
        <circle key={s.r} cx={cx} cy={cy} r={s.r} style={st("line", 0.5, 1.5)} strokeDasharray={s.r > 60 ? "3 6" : undefined} />
      ))}
      {shells.map((s) => (
        <g key={s.r} className="qw-orbit" style={{ transformOrigin: `${cx}px ${cy}px`, animationDuration: `${s.s}s` }}>
          {range(0, s.n - 1, 1).map((i) => {
            const a = (i / s.n) * 2 * Math.PI + s.r;
            return <circle key={i} cx={cx + s.r * Math.cos(a)} cy={cy + s.r * Math.sin(a)} r="6" style={fl("blue", 0.8)} />;
          })}
        </g>
      ))}
      {nucleus.map(([dx, dy, c], i) => (
        <circle key={i} cx={cx + dx} cy={cy + dy} r="7.5" style={{ ...fl(c, 0.75), stroke: "var(--b-bg)", strokeWidth: 1.5 }} />
      ))}
      <T x={16} y={28} size={14}>Lithium</T>
      <T x={16} y={46} size={11} c="coral" o={0.75}>3 p⁺</T>
      <T x={56} y={46} size={11} c="grey" o={0.9}>4 n⁰</T>
      <T x={16} y={62} size={11} c="blue" o={0.75}>3 e⁻</T>
    </>
  );
}

function fieldLine(p: { x: number; y: number }, m: { x: number; y: number }, deg: number) {
  const a = (deg * Math.PI) / 180;
  let x = p.x + 12 * Math.cos(a);
  let y = p.y + 12 * Math.sin(a);
  const pts: [number, number][] = [[x, y]];
  for (let i = 0; i < 600; i++) {
    const r1 = Math.hypot(x - p.x, y - p.y);
    const r2 = Math.hypot(x - m.x, y - m.y);
    const ex = (x - p.x) / r1 ** 3 - (x - m.x) / r2 ** 3;
    const ey = (y - p.y) / r1 ** 3 - (y - m.y) / r2 ** 3;
    const e = Math.hypot(ex, ey);
    x += (2 * ex) / e;
    y += (2 * ey) / e;
    pts.push([x, y]);
    if (r2 < 13 || y < 0 || y > 220 || x < 0 || x > 300) break;
  }
  return path(pts.filter((_, i) => i % 2 === 0 || i === pts.length - 1));
}

function ElectricField() {
  const p = { x: 95, y: 115 }, m = { x: 205, y: 115 };
  return (
    <>
      {[0, -18, -38, -62, -95, -135, 18, 38, 62, 95, 135].map((d) => (
        <path key={d} d={fieldLine(p, m, d)} style={st("line", 0.5, 1.25)} />
      ))}
      <circle cx={p.x} cy={p.y} r="12" style={{ ...st("coral", 0.8, 1.5), fill: "var(--b-bg)" }} />
      <T x={p.x} y={p.y + 5} anchor="middle" size={16} c="coral" o={0.9} heading>+</T>
      <circle cx={m.x} cy={m.y} r="12" style={{ ...st("blue", 0.8, 1.5), fill: "var(--b-bg)" }} />
      <T x={m.x} y={m.y + 5} anchor="middle" size={18} c="blue" o={0.9} heading>−</T>
      <T x={16} y={24} size={14}>E = kQ / r²</T>
    </>
  );
}

function TransverseWave() {
  const y0 = 120, A = 44, L = 120, x0 = 15;
  const y = (x: number) => y0 - A * Math.sin(((x - x0) / L) * 2 * Math.PI);
  return (
    <>
      <path d={`M${x0} ${y0} H288`} style={st("ink", 0.3, 1.25)} strokeDasharray="4 5" />
      <path d={path(range(x0, 285, 3).map((x) => [x, y(x)]))} style={st("line", 0.75, 2)} />
      <Arrow x1={105} y1={40} x2={45} y2={40} o={0.5} w={1.25} head={6} />
      <Arrow x1={105} y1={40} x2={165} y2={40} o={0.5} w={1.25} head={6} />
      <T x={105} y={32} anchor="middle" size={13}>λ</T>
      <Arrow x1={165} y1={y0} x2={165} y2={y0 - A + 2} o={0.5} w={1.25} head={6} />
      <T x={172} y={y0 - 14} size={13}>A</T>
      <T x={45} y={y0 - A - 10} anchor="middle" size={11}>crest</T>
      <T x={105} y={y0 + A + 20} anchor="middle" size={11}>trough</T>
      {/* "Watch the orange particle. It only moves up and down." */}
      <circle cx={135} cy={y0} r="6" className="qw-bob" style={fl("amber", 0.9)} />
      <T x={16} y={208} size={12}>v = f λ</T>
    </>
  );
}

function Circuit() {
  return (
    <>
      <path d="M40 50 H138 M162 50 H260 V170 H180 M120 170 H40 V50" style={st("ink", 0.5, 1.5)} />
      {/* Cells */}
      <path d="M138 36 V64 M146 43 V57 M154 36 V64 M162 43 V57" style={st("ink", 0.6, 2)} />
      <T x={150} y={26} anchor="middle" size={11}>12 V</T>
      {/* Resistor */}
      <rect x={120} y={161} width={60} height={18} rx="2" style={{ ...st("line", 0.75, 1.75), fill: "var(--b-bg)" }} />
      <T x={150} y={198} anchor="middle" size={11}>R = 4 Ω</T>
      {/* Ammeter */}
      <circle cx={260} cy={110} r="14" style={{ ...st("line", 0.75, 1.75), fill: "var(--b-bg)" }} />
      <T x={260} y={115} anchor="middle" size={13}>A</T>
      {/* Voltmeter across the resistor */}
      <path d="M110 170 V120 H134 M166 120 H190 V170" style={st("ink", 0.4, 1.25)} />
      <circle cx={150} cy={120} r="14" style={{ ...st("line", 0.75, 1.75), fill: "var(--b-bg)" }} />
      <T x={150} y={125} anchor="middle" size={13}>V</T>
      <Arrow x1={60} y1={95} x2={60} y2={125} c="coral" o={0.7} w={1.5} head={6} />
      <T x={70} y={114} size={12} c="coral" o={0.8}>I</T>
      <T x={16} y={212} size={14}>V = IR</T>
    </>
  );
}

function FreeBody() {
  return (
    <>
      <path d="M25 170 H275" style={st("ink", 0.5, 1.5)} />
      {range(30, 270, 14).map((x) => (
        <path key={x} d={`M${x} 170 l-8 9`} style={st("ink", 0.3, 1)} />
      ))}
      <rect x={112} y={122} width={76} height={48} rx="3" style={{ ...st("ink", 0.55, 1.5), ...fl("line", 0.08) }} />
      <T x={150} y={151} anchor="middle" size={12}>5 kg</T>
      <Arrow x1={150} y1={122} x2={150} y2={58} c="green" o={0.8} w={2} />
      <T x={158} y={70} size={13} c="green" o={0.85}>N</T>
      <Arrow x1={188} y1={146} x2={270} y2={146} c="coral" o={0.8} w={2} />
      <T x={262} y={136} anchor="end" size={13} c="coral" o={0.85}>F</T>
      <Arrow x1={112} y1={162} x2={50} y2={162} o={0.55} w={2} />
      <T x={58} y={154} size={13}>f</T>
      <Arrow x1={150} y1={146} x2={150} y2={212} o={0.55} w={2} />
      <T x={158} y={206} size={13}>w = mg</T>
      <T x={16} y={28} size={14}>F_net = ma</T>
    </>
  );
}

function VelocityTime() {
  return (
    <>
      <Axes ox={40} oy={180} x0={40} y0={20} y1={180} xl="t (s)" yl="v (m·s⁻¹)" />
      <path d="M40 150 L150 70 V180 H40 Z" style={fl("line", 0.12)} />
      <path d="M40 150 L150 70 H272" style={st("line", 0.8, 2)} />
      <path d="M150 70 V180" style={st("ink", 0.35, 1.25)} strokeDasharray="4 4" />
      <T x={86} y={168} anchor="middle" size={11}>Δx = area</T>
      <T x={176} y={60} size={12}>a = Δv / Δt</T>
    </>
  );
}

function Refraction() {
  return (
    <>
      <rect x={20} y={110} width={260} height={96} style={fl("blue", 0.08)} />
      <path d="M20 110 H280" style={st("ink", 0.5, 1.5)} />
      <path d="M150 20 V206" style={st("ink", 0.4, 1.25)} strokeDasharray="5 5" />
      <Arrow x1={72} y1={32} x2={111} y2={71} c="amber" o={0.85} w={2} />
      <path d="M111 71 L150 110 L183 196" style={st("amber", 0.85, 2)} />
      <path d="M150 88 A22 22 0 0 0 134 94" style={st("ink", 0.5, 1.25)} />
      <path d="M150 136 A26 26 0 0 0 159 134" style={st("ink", 0.5, 1.25)} />
      <T x={126} y={82} size={11}>θ₁</T>
      <T x={160} y={152} size={11}>θ₂</T>
      <T x={28} y={102} size={11}>air</T>
      <T x={28} y={130} size={11}>glass</T>
      <T x={168} y={36} size={12}>n₁ sin θ₁ = n₂ sin θ₂</T>
    </>
  );
}

function Water() {
  const o = { x: 150, y: 96 };
  const h1 = { x: 92, y: 146 }, h2 = { x: 208, y: 146 };
  return (
    <>
      <path d={`M${o.x} ${o.y} L${h1.x} ${h1.y} M${o.x} ${o.y} L${h2.x} ${h2.y}`} style={st("ink", 0.5, 4)} />
      <path d="M128 115 A28 28 0 0 0 172 115" style={st("ink", 0.45, 1.25)} />
      <T x={150} y={136} anchor="middle" size={11}>104,5°</T>
      <circle cx={o.x} cy={o.y} r="28" style={{ ...fl("coral", 0.7), stroke: "var(--b-bg)", strokeWidth: 2 }} />
      <circle cx={h1.x} cy={h1.y} r="17" style={{ ...fl("grey", 0.8), stroke: "var(--b-bg)", strokeWidth: 2 }} />
      <circle cx={h2.x} cy={h2.y} r="17" style={{ ...fl("grey", 0.8), stroke: "var(--b-bg)", strokeWidth: 2 }} />
      <T x={o.x} y={o.y + 5} anchor="middle" size={14} c="bg" o={1} heading>O</T>
      <T x={h1.x} y={h1.y + 5} anchor="middle" size={13} c="bg" o={1} heading>H</T>
      <T x={h2.x} y={h2.y + 5} anchor="middle" size={13} c="bg" o={1} heading>H</T>
      <T x={16} y={28} size={14}>H₂O</T>
      <T x={16} y={206} size={12}>2H₂ + O₂ → 2H₂O</T>
    </>
  );
}

function Periodic() {
  const tiles: [number, string, string, string][] = [[1, "H", "1,008", "line"], [6, "C", "12,011", "grey"], [8, "O", "15,999", "coral"], [11, "Na", "22,990", "blue"]];
  return (
    <>
      {tiles.map(([z, sym, mass, c], i) => {
        const x = 14 + i * 70;
        return (
          <g key={sym}>
            <rect x={x} y={62} width={62} height={80} rx="4" style={{ ...st(c, 0.75, 1.5), ...fl(c, 0.1) }} />
            <T x={x + 7} y={79} size={11}>{z}</T>
            <T x={x + 31} y={114} anchor="middle" size={26} o={0.75} heading>{sym}</T>
            <T x={x + 31} y={133} anchor="middle" size={9}>{mass}</T>
          </g>
        );
      })}
      <T x={16} y={40} size={14}>Periodic table</T>
      <T x={16} y={180} size={12}>n = m / M</T>
      <T x={150} y={180} size={12}>c = n / V</T>
    </>
  );
}

// ─── Life Sciences ──────────────────────────────────────────────────────────

function Cell() {
  return (
    <>
      <ellipse cx={150} cy={112} rx={124} ry={86} style={{ ...st("line", 0.7, 2), ...fl("line", 0.06) }} />
      <circle cx={128} cy={110} r={34} style={{ ...st("blue", 0.7, 1.75), ...fl("blue", 0.1) }} />
      <circle cx={136} cy={104} r={10} style={fl("blue", 0.4)} />
      <g transform="rotate(-20 222 78)">
        <ellipse cx={222} cy={78} rx={24} ry={12} style={{ ...st("coral", 0.75, 1.5), ...fl("coral", 0.12) }} />
        <path d="M204 78 l5 -6 l5 12 l5 -12 l5 12 l5 -12 l5 12 l5 -6" style={st("coral", 0.6, 1.1)} />
      </g>
      <ellipse cx={214} cy={150} rx={18} ry={9} transform="rotate(15 214 150)" style={{ ...st("coral", 0.75, 1.5), ...fl("coral", 0.12) }} />
      <path d="M60 70 q12 -10 24 0 t24 0 M58 150 q12 -10 24 0 t24 0 M62 162 q12 -10 24 0 t24 0" style={st("green", 0.6, 1.4)} />
      {[[180, 120], [190, 104], [170, 160], [88, 128], [96, 60], [250, 112]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.5" style={fl("ink", 0.5)} />
      ))}
      <T x={128} y={160} anchor="middle" size={11}>nucleus</T>
      <T x={238} y={48} anchor="middle" size={11}>mitochondrion</T>
      <T x={150} y={214} anchor="middle" size={11}>cell membrane</T>
    </>
  );
}

function Dna() {
  const y0 = 110, A = 50, L = 136;
  const s = (x: number, ph: number) => y0 + A * Math.sin(((x - 16) / L) * 2 * Math.PI + ph);
  const pairs = ["coral", "blue", "green", "amber"];
  return (
    <>
      {range(24, 280, 12).map((x, i) => (
        <path key={x} d={`M${x} ${s(x, 0)} L${x} ${s(x, Math.PI)}`} style={st(pairs[i % 4]!, 0.65, 3)} />
      ))}
      <path d={path(range(16, 286, 3).map((x) => [x, s(x, 0)]))} style={st("ink", 0.6, 2.5)} />
      <path d={path(range(16, 286, 3).map((x) => [x, s(x, Math.PI)]))} style={st("ink", 0.6, 2.5)} />
      <T x={16} y={28} size={14}>DNA</T>
      <T x={16} y={208} size={11} c="coral" o={0.8}>A–T</T>
      <T x={56} y={208} size={11} c="blue" o={0.8}>G–C</T>
    </>
  );
}

function Punnett() {
  const x0 = 96, y0 = 62, c = 58;
  const cells = [["TT", "Tt"], ["Tt", "tt"]];
  return (
    <>
      <rect x={x0} y={y0} width={2 * c} height={2 * c} style={st("ink", 0.55, 1.5)} />
      <path d={`M${x0 + c} ${y0} V${y0 + 2 * c} M${x0} ${y0 + c} H${x0 + 2 * c}`} style={st("ink", 0.55, 1.5)} />
      {["T", "t"].map((g, i) => (
        <g key={i}>
          <T x={x0 + c / 2 + i * c} y={y0 - 10} anchor="middle" size={15} heading>{g}</T>
          <T x={x0 - 14} y={y0 + c / 2 + 5 + i * c} anchor="middle" size={15} heading>{g}</T>
        </g>
      ))}
      {cells.map((row, r) =>
        row.map((g, k) => (
          <g key={`${r}${k}`}>
            <rect x={x0 + k * c + 4} y={y0 + r * c + 4} width={c - 8} height={c - 8} rx="3" style={fl(g === "tt" ? "amber" : "line", 0.12)} />
            <T x={x0 + k * c + c / 2} y={y0 + r * c + c / 2 + 6} anchor="middle" size={16} o={0.7} heading>{g}</T>
          </g>
        )),
      )}
      <T x={16} y={28} size={14}>Tt × Tt</T>
      <T x={238} y={126} size={14}>3 : 1</T>
    </>
  );
}

function Mitosis() {
  const cx = 150, cy = 112;
  const ys = [62, 87, 112, 137, 162];
  return (
    <>
      <ellipse cx={cx} cy={cy} rx={124} ry={84} style={{ ...st("line", 0.65, 2), ...fl("line", 0.05) }} />
      {ys.map((y) => (
        <path key={y} d={`M42 ${cy} Q96 ${(cy + y) / 2 - (y - cy) * 0.15} ${cx - 8} ${y} M258 ${cy} Q204 ${(cy + y) / 2 - (y - cy) * 0.15} ${cx + 8} ${y}`} style={st("ink", 0.32, 1)} />
      ))}
      <rect x={34} y={104} width={10} height={16} rx="2" style={fl("ink", 0.5)} />
      <rect x={256} y={104} width={10} height={16} rx="2" style={fl("ink", 0.5)} />
      {ys.map((y, i) => (
        <path key={y} d={`M${cx - 9} ${y - 9} L${cx + 9} ${y + 9} M${cx + 9} ${y - 9} L${cx - 9} ${y + 9}`} style={st(i % 2 ? "blue" : "coral", 0.8, 3.5)} />
      ))}
      <path d={`M${cx} 30 V194`} style={st("ink", 0.3, 1)} strokeDasharray="3 5" />
      <T x={16} y={24} size={14}>Metaphase</T>
      <T x={cx + 16} y={206} size={11}>equator</T>
    </>
  );
}

function FoodWeb() {
  const n: Record<string, [number, number]> = {
    grass: [62, 198], seeds: [222, 198], grasshopper: [62, 136], mouse: [214, 136], frog: [86, 76], snake: [206, 70], hawk: [146, 20],
  };
  const eats: [string, string][] = [["grass", "grasshopper"], ["grass", "mouse"], ["seeds", "mouse"], ["grasshopper", "frog"], ["frog", "snake"], ["mouse", "snake"], ["mouse", "hawk"], ["snake", "hawk"], ["frog", "hawk"]];
  return (
    <>
      {eats.map(([a, b]) => {
        const [x1, y1] = n[a]!, [x2, y2] = n[b]!;
        const d = Math.hypot(x2 - x1, y2 - y1);
        const ux = (x2 - x1) / d, uy = (y2 - y1) / d;
        return <Arrow key={a + b} x1={x1 + ux * 16} y1={y1 - 4 + uy * 16} x2={x2 - ux * 18} y2={y2 - 4 - uy * 18} c="line" o={0.6} w={1.4} head={6} />;
      })}
      {Object.entries(n).map(([name, [x, y]]) => (
        <T key={name} x={x} y={y} anchor="middle" size={12} o={0.7}>{name}</T>
      ))}
    </>
  );
}

// ─── Geography ──────────────────────────────────────────────────────────────

function Contours() {
  const ring = (s: number, i: number) =>
    path(
      range(0, 2 * Math.PI, 0.08).map((t) => {
        const r = 1 + 0.13 * Math.sin(3 * t + 0.5) + 0.07 * Math.cos(5 * t + i);
        return [150 + i * 6 + 118 * s * r * Math.cos(t), 112 - i * 4 + 82 * s * r * Math.sin(t)];
      }),
    ) + " Z";
  const levels = [100, 120, 140, 160, 180];
  const at = (s: number, i: number, t: number) => {
    const r = 1 + 0.13 * Math.sin(3 * t + 0.5) + 0.07 * Math.cos(5 * t + i);
    return [150 + i * 6 + 118 * s * r * Math.cos(t), 112 - i * 4 + 82 * s * r * Math.sin(t)] as const;
  };
  return (
    <>
      {levels.map((h, i) => (
        <path key={h} d={ring(1 - i * 0.2, i)} style={st(i === 0 ? "amber" : "line", i === 0 ? 0.65 : 0.6, i === 0 ? 2 : 1.5)} />
      ))}
      {levels.slice(0, 4).map((h, i) => {
        const [x, y] = at(1 - i * 0.2, i, [0.35, 1.25, -0.6, 2.4][i]!);
        return (
          <g key={h}>
            <rect x={x - 14} y={y - 7} width="28" height="13" rx="2" style={fl("bg", 1)} />
            <T x={x} y={y + 4} anchor="middle" size={10}>{h}</T>
          </g>
        );
      })}
      <circle cx={176} cy={96} r="2.5" style={fl("ink", 0.7)} />
      <T x={182} y={92} size={10}>196</T>
      <T x={16} y={214} size={12}>contour interval 20 m</T>
    </>
  );
}

function Synoptic() {
  const L = { x: 118, y: 92 };
  const iso = [[30, 22, 996], [58, 42, 1000], [88, 64, 1004]] as const;
  const front = (a: { x: number; y: number }, b: { x: number; y: number }, kind: "cold" | "warm") => {
    const d = Math.hypot(b.x - a.x, b.y - a.y);
    const ux = (b.x - a.x) / d, uy = (b.y - a.y) / d;
    const nx = -uy, ny = ux;
    const marks = [0.3, 0.55, 0.8].map((f) => {
      const px = a.x + (b.x - a.x) * f, py = a.y + (b.y - a.y) * f;
      const p1 = `${(px - ux * 7).toFixed(1)} ${(py - uy * 7).toFixed(1)}`;
      const p2 = `${(px + ux * 7).toFixed(1)} ${(py + uy * 7).toFixed(1)}`;
      return kind === "cold"
        ? `M${p1} L${(px + nx * 11).toFixed(1)} ${(py + ny * 11).toFixed(1)} L${p2} Z`
        : `M${p1} A7 7 0 0 1 ${p2} Z`;
    });
    const c = kind === "cold" ? "blue" : "coral";
    return (
      <g>
        <path d={`M${a.x} ${a.y} L${b.x} ${b.y}`} style={st(c, 0.8, 2)} />
        {marks.map((m, i) => (
          <path key={i} d={m} style={fl(c, 0.75)} />
        ))}
      </g>
    );
  };
  return (
    <>
      {iso.map(([rx, ry, p]) => (
        <g key={p}>
          <ellipse cx={L.x} cy={L.y} rx={rx} ry={ry} style={st("ink", 0.4, 1.25)} />
          <rect x={L.x - 13} y={L.y - ry - 6} width="26" height="11" style={fl("bg", 1)} />
          <T x={L.x} y={L.y - ry + 3} anchor="middle" size={9}>{p}</T>
        </g>
      ))}
      {front(L, { x: 64, y: 206 }, "cold")}
      {front(L, { x: 236, y: 150 }, "warm")}
      <circle cx={L.x} cy={L.y} r="11" style={fl("bg", 1)} />
      <T x={L.x} y={L.y + 6} anchor="middle" size={18} c="coral" o={0.85} heading>L</T>
      <T x={250} y={50} anchor="middle" size={18} c="blue" o={0.8} heading>H</T>
      <T x={250} y={68} anchor="middle" size={10}>1024</T>
      <ellipse cx={250} cy={52} rx={32} ry={26} style={st("ink", 0.3, 1.25)} />
    </>
  );
}

function ClimateGraph() {
  const rain = [136, 75, 82, 51, 13, 7, 3, 6, 22, 71, 98, 110];
  const temp = [22, 21.5, 20, 17, 13.5, 10.5, 11, 13.5, 17.5, 19.5, 20.5, 21.5];
  const x = (i: number) => 46 + i * 19;
  return (
    <>
      <path d="M38 190 H276 M38 190 V24 M276 190 V24" style={st("ink", 0.4, 1.25)} />
      {rain.map((r, i) => (
        <rect key={i} x={x(i)} y={190 - r} width={13} height={r} style={fl("blue", 0.35)} />
      ))}
      <path d={path(temp.map((t, i) => [x(i) + 6.5, 190 - t * 6.5]))} style={st("coral", 0.8, 2)} />
      {temp.map((t, i) => (
        <circle key={i} cx={x(i) + 6.5} cy={190 - t * 6.5} r="2.5" style={fl("coral", 0.85)} />
      ))}
      {"JFMAMJJASOND".split("").map((m, i) => (
        <T key={i} x={x(i) + 6.5} y={204} anchor="middle" size={9}>{m}</T>
      ))}
      <T x={34} y={18} anchor="end" size={10} c="blue" o={0.75}>mm</T>
      <T x={280} y={18} size={10} c="coral" o={0.8}>°C</T>
      <T x={150} y={18} anchor="middle" size={12}>Pretoria</T>
    </>
  );
}

function Compass() {
  const cx = 104, cy = 112;
  const star = range(0, 15, 1)
    .map((i) => {
      const a = (i * Math.PI) / 8 - Math.PI / 2;
      const r = i % 4 === 0 ? 78 : i % 2 === 0 ? 40 : 13;
      return `${i ? "L" : "M"}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
    })
    .join(" ");
  const b = (45 * Math.PI) / 180;
  return (
    <>
      <circle cx={cx} cy={cy} r={58} style={st("ink", 0.3, 1.25)} />
      <path d={star + " Z"} style={{ ...st("ink", 0.55, 1.5), ...fl("line", 0.08) }} />
      <path d={`M${cx} ${cy} L${cx - 13 * Math.cos(Math.PI / 4)} ${cy - 13 * Math.sin(Math.PI / 4)} L${cx} ${cy - 78} Z`} style={fl("ink", 0.5)} />
      <T x={cx} y={cy - 84} anchor="middle" size={14} heading>N</T>
      <T x={cx + 88} y={cy + 5} anchor="middle" size={12}>E</T>
      <T x={cx} y={cy + 98} anchor="middle" size={12}>S</T>
      <T x={cx - 88} y={cy + 5} anchor="middle" size={12}>W</T>
      <Arrow x1={cx} y1={cy} x2={cx + 120 * Math.sin(b)} y2={cy - 120 * Math.cos(b)} c="coral" o={0.8} w={2} />
      <path d={`M${cx} ${cy - 30} A30 30 0 0 1 ${cx + 30 * Math.sin(b)} ${cy - 30 * Math.cos(b)}`} style={st("coral", 0.7, 1.5)} />
      <T x={206} y={150} size={13}>bearing</T>
      <T x={206} y={170} size={16} c="coral" o={0.85}>045°</T>
    </>
  );
}

function River() {
  const course = "M-10 70 C 50 10, 110 30, 120 90 S 170 190, 220 150 S 270 60, 310 90";
  return (
    <>
      <path d={course} style={st("blue", 0.18, 18)} />
      <path d={course} style={st("blue", 0.65, 2)} />
      <path d="M150 196 C 120 214, 80 206, 84 186 C 88 170, 116 168, 120 178" style={st("blue", 0.55, 6)} />
      <T x={64} y={214} anchor="middle" size={10}>oxbow lake</T>
      <path d="M232 160 Q 248 168 256 150" style={st("amber", 0.75, 2)} />
      <T x={262} y={176} size={10}>erosion</T>
      <circle cx={200} cy={128} r="2" style={fl("amber", 0.7)} />
      <circle cx={206} cy={122} r="2" style={fl("amber", 0.7)} />
      <circle cx={194} cy={122} r="2" style={fl("amber", 0.7)} />
      <T x={184} y={110} anchor="middle" size={10}>deposition</T>
      <T x={200} y={24} size={12}>meander</T>
    </>
  );
}

const SKETCHES = {
  parabola: Parabola,
  hyperbola: Hyperbola,
  unitCircle: UnitCircle,
  cosGraph: CosGraph,
  boxPlot: BoxPlot,
  mathsFormulas: MathsFormulas,
  atom: Atom,
  field: ElectricField,
  wave: TransverseWave,
  circuit: Circuit,
  freeBody: FreeBody,
  velocityTime: VelocityTime,
  refraction: Refraction,
  water: Water,
  periodic: Periodic,
  cell: Cell,
  dna: Dna,
  punnett: Punnett,
  mitosis: Mitosis,
  foodWeb: FoodWeb,
  contours: Contours,
  synoptic: Synoptic,
  climate: ClimateGraph,
  compass: Compass,
  river: River,
} as const;

export type SketchName = keyof typeof SKETCHES;

export function Sketch({ name }: { name: SketchName }) {
  const Drawing = SKETCHES[name];
  return (
    <svg viewBox={VB} className="block h-auto w-full overflow-visible" strokeLinecap="round" strokeLinejoin="round">
      <Drawing />
    </svg>
  );
}
