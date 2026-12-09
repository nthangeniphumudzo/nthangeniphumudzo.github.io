/**
 * The site's far background: the same teacher's-board drawings as the web app's sign-in page (learn.qwilo.co.za),
 * fixed behind every page so the content scrolls over it. Graph paper; the electric field between a positive and a
 * negative charge; a Bohr atom (lithium: 3 protons, 4 neutrons, electrons in two shells); a right-angled triangle
 * with Pythagoras; a parabola; and y = sin x along the bottom. Colours follow the lessons (CLAUDE.md §6): protons
 * coral, neutrons grey, electrons blue. Everything is drawn faint so the text in front stays the thing you read.
 * The drawings fade down the middle of the page, where the text is, and keep their strength at the edges.
 * The electrons orbit slowly and stay still for visitors who ask to limit motion (app.css stops all animation).
 */

const W = 1440;
const H = 900;

/** The web app's light board colours (qwilo-browser globals.css --board-*). The site is light only. */
const INK = "#111111";
const LINE = "#0f766e";
const BG = "#fafafa";
const PROTON = "#e05a47";
const NEUTRON = "#9ca3af";
const ELECTRON = "#2563eb";

// Electric field: a positive charge (left) and a negative charge (right). The field lines are traced from the real
// field of the pair (E = Σ kq r̂ / r²), leaving + at the angles below, until they reach − or the edge of the board.
const PLUS = { x: 300, y: 120 };
const MINUS = { x: 560, y: 120 };
const FIELD_ANGLES = [0, -12, -25, -40, -58, -78, -100, 12, 25, 40, 58];

function traceFieldLine(deg: number) {
  const a = (deg * Math.PI) / 180;
  let x = PLUS.x + 14 * Math.cos(a);
  let y = PLUS.y + 14 * Math.sin(a);
  const points: [number, number][] = [[x, y]];
  for (let i = 0; i < 1200; i++) {
    const dx1 = x - PLUS.x;
    const dy1 = y - PLUS.y;
    const r1 = Math.hypot(dx1, dy1);
    const dx2 = x - MINUS.x;
    const dy2 = y - MINUS.y;
    const r2 = Math.hypot(dx2, dy2);
    const ex = dx1 / r1 ** 3 - dx2 / r2 ** 3;
    const ey = dy1 / r1 ** 3 - dy2 / r2 ** 3;
    const e = Math.hypot(ex, ey);
    x += (3 * ex) / e;
    y += (3 * ey) / e;
    points.push([x, y]);
    if (r2 < 16 || y < -60 || y > 420 || x < -40 || x > W + 40) break;
  }
  const mid = Math.floor(points.length / 2);
  const [mx, my] = points[mid]!;
  const [nx, ny] = points[Math.min(points.length - 1, mid + 1)]!;
  const d = points
    .filter((_, i) => i % 3 === 0 || i === points.length - 1)
    .map(([px, py], i) => `${i ? "L" : "M"}${px.toFixed(1)} ${py.toFixed(1)}`)
    .join(" ");
  return { d, arrow: { x: mx, y: my, angle: (Math.atan2(ny - my, nx - mx) * 180) / Math.PI } };
}

const FIELD_LINES = FIELD_ANGLES.map(traceFieldLine);

// The atom, out in the left margin so it never sits behind the text.
const ATOM = { x: 170, y: 470 };
const SHELLS = [
  { r: 92, electrons: 2, seconds: 36 },
  { r: 168, electrons: 1, seconds: 60 },
];
const NUCLEUS = [
  { dx: -9, dy: -7, kind: "p" },
  { dx: 8, dy: -9, kind: "n" },
  { dx: 0, dy: 3, kind: "p" },
  { dx: -11, dy: 9, kind: "n" },
  { dx: 11, dy: 8, kind: "n" },
  { dx: 2, dy: -16, kind: "n" },
  { dx: 15, dy: -2, kind: "p" },
] as const;

// Pythagoras, top right.
const TRI = { x: 900, y: 125, a: 140, b: 72 };

// A parabola, y = x², right of centre (Mathematics next to the science).
const PARA = { x: 1180, y: 600, unit: 40, k: 14 };
function parabolaPath(): string {
  const points: string[] = [];
  for (let u = -3.3; u <= 3.3001; u += 0.1) {
    points.push(`${points.length ? "L" : "M"}${(PARA.x + PARA.unit * u).toFixed(1)} ${(PARA.y - PARA.k * u * u).toFixed(1)}`);
  }
  return points.join(" ");
}

// y = sin x along the bottom, across the whole screen.
const AXIS_Y = 790;
const AXIS_X0 = 40;
const AXIS_X1 = 1400;
const AMPLITUDE = 48;
const PERIOD = 260;
function sinePath(): string {
  const points: string[] = [];
  for (let x = AXIS_X0 + 20; x <= AXIS_X1 - 10; x += 4) {
    const y = AXIS_Y - AMPLITUDE * Math.sin(((x - (AXIS_X0 + 20)) / PERIOD) * 2 * Math.PI);
    points.push(`${points.length ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(" ");
}

const MONO = "ui-monospace, Menlo, monospace";

export default function ScienceBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <svg className="h-full w-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="qw-grid-minor" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke={INK} strokeOpacity="0.035" strokeWidth="1" />
          </pattern>
          <pattern id="qw-grid-major" width="120" height="120" patternUnits="userSpaceOnUse">
            <rect width="120" height="120" fill="url(#qw-grid-minor)" />
            <path d="M120 0H0V120" fill="none" stroke={INK} strokeOpacity="0.06" strokeWidth="1" />
          </pattern>
          {/* Full strength at the edges, about a third down the middle where the text is. */}
          <linearGradient id="qw-fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2="0">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.2" stopColor="#fff" stopOpacity="0.35" />
            <stop offset="0.8" stopColor="#fff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <mask id="qw-edges" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
            <rect width={W} height={H} fill="url(#qw-fade)" />
          </mask>
        </defs>

        {/* Graph paper */}
        <rect width={W} height={H} fill="url(#qw-grid-major)" />

        {/* The drawings sit a step further back than the grid, and fade where the text is. */}
        <g opacity="0.85" mask="url(#qw-edges)">
          {/* Electric field between two charges */}
          <g fill="none" stroke={LINE} strokeOpacity="0.17" strokeWidth="1.25">
            {FIELD_LINES.map((line, i) => (
              <path key={i} d={line.d} />
            ))}
          </g>
          <g fill="none" stroke={LINE} strokeOpacity="0.4" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
            {FIELD_LINES.map((line, i) =>
              line.arrow.y > -20 ? (
                <path key={i} d="M-5 -4 L1 0 L-5 4" transform={`translate(${line.arrow.x.toFixed(1)} ${line.arrow.y.toFixed(1)}) rotate(${line.arrow.angle.toFixed(1)})`} />
              ) : null,
            )}
          </g>
          <g fontFamily="var(--font-heading)" fontWeight="600" textAnchor="middle" dominantBaseline="central">
            <circle cx={PLUS.x} cy={PLUS.y} r="13" fill={BG} stroke={PROTON} strokeOpacity="0.55" strokeWidth="1.5" />
            <text x={PLUS.x} y={PLUS.y + 1} fontSize="16" fill={PROTON} fillOpacity="0.7">+</text>
            <circle cx={MINUS.x} cy={MINUS.y} r="13" fill={BG} stroke={ELECTRON} strokeOpacity="0.55" strokeWidth="1.5" />
            <text x={MINUS.x} y={MINUS.y} fontSize="18" fill={ELECTRON} fillOpacity="0.7">−</text>
          </g>
          <text x={MINUS.x + 30} y={MINUS.y + 5} fontFamily={MONO} fontSize="13" fill={INK} fillOpacity="0.28">F = qE</text>

          {/* Bohr atom */}
          <g fill="none" stroke={LINE} strokeOpacity="0.2" strokeWidth="1.25">
            {SHELLS.map((shell) => (
              <circle key={shell.r} cx={ATOM.x} cy={ATOM.y} r={shell.r} strokeDasharray={shell.r > 100 ? "2 6" : undefined} />
            ))}
          </g>
          {SHELLS.map((shell) => (
            <g key={shell.r} className="qw-orbit" style={{ transformOrigin: `${ATOM.x}px ${ATOM.y}px`, animationDuration: `${shell.seconds}s` }}>
              {Array.from({ length: shell.electrons }, (_, i) => {
                const a = (i / shell.electrons) * 2 * Math.PI + shell.r;
                return <circle key={i} cx={ATOM.x + shell.r * Math.cos(a)} cy={ATOM.y + shell.r * Math.sin(a)} r="6" fill={ELECTRON} fillOpacity="0.75" />;
              })}
            </g>
          ))}
          {NUCLEUS.map((n, i) => (
            <circle key={i} cx={ATOM.x + n.dx} cy={ATOM.y + n.dy} r="8.5" fill={n.kind === "p" ? PROTON : NEUTRON} stroke={BG} fillOpacity="0.6" strokeWidth="1.5" />
          ))}
          <text x={ATOM.x + 26} y={ATOM.y + 46} fontFamily={MONO} fontSize="13" fill={INK} fillOpacity="0.3">Li</text>

          {/* Pythagoras */}
          <g fill="none" stroke={INK} strokeOpacity="0.16" strokeWidth="1.25">
            <path d={`M${TRI.x} ${TRI.y} H${TRI.x + TRI.a} L${TRI.x} ${TRI.y - TRI.b} Z`} />
            <path d={`M${TRI.x} ${TRI.y - 12} H${TRI.x + 12} V${TRI.y}`} />
          </g>
          <g fontFamily={MONO} fontSize="13" fill={INK} fillOpacity="0.28">
            <text x={TRI.x + TRI.a / 2 - 22} y={TRI.y - 8}>a</text>
            <text x={TRI.x - 18} y={TRI.y - TRI.b / 2 + 4}>b</text>
            <text x={TRI.x + TRI.a / 2 + 10} y={TRI.y - TRI.b / 2 - 6}>c</text>
            <text x={TRI.x + TRI.a + 40} y={TRI.y - TRI.b / 2 + 4} fillOpacity="0.3">a² + b² = c²</text>
          </g>

          {/* y = x² */}
          <g fill="none" stroke={INK} strokeOpacity="0.16" strokeWidth="1.25">
            <path d={`M${PARA.x - 160} ${PARA.y} H${PARA.x + 160}`} />
            <path d={`M${PARA.x + 152} ${PARA.y - 5} L${PARA.x + 160} ${PARA.y} L${PARA.x + 152} ${PARA.y + 5}`} />
            <path d={`M${PARA.x} ${PARA.y + 30} V${PARA.y - 175}`} />
            <path d={`M${PARA.x - 5} ${PARA.y - 167} L${PARA.x} ${PARA.y - 175} L${PARA.x + 5} ${PARA.y - 167}`} />
          </g>
          <path d={parabolaPath()} fill="none" stroke={LINE} strokeOpacity="0.35" strokeWidth="1.75" />
          <text x={PARA.x + 14} y={PARA.y - 160} fontFamily={MONO} fontSize="13" fill={INK} fillOpacity="0.3">y = x²</text>

          {/* y = sin x */}
          <g stroke={INK} strokeOpacity="0.16" strokeWidth="1.25" fill="none">
            <path d={`M${AXIS_X0} ${AXIS_Y} H${AXIS_X1}`} />
            <path d={`M${AXIS_X0 + 20} ${AXIS_Y + AMPLITUDE + 22} V${AXIS_Y - AMPLITUDE - 26}`} />
            <path d={`M${AXIS_X1 - 8} ${AXIS_Y - 5} L${AXIS_X1} ${AXIS_Y} L${AXIS_X1 - 8} ${AXIS_Y + 5}`} />
            <path d={`M${AXIS_X0 + 15} ${AXIS_Y - AMPLITUDE - 18} L${AXIS_X0 + 20} ${AXIS_Y - AMPLITUDE - 26} L${AXIS_X0 + 25} ${AXIS_Y - AMPLITUDE - 18}`} />
            {Array.from({ length: 10 }, (_, i) => {
              const x = AXIS_X0 + 20 + ((i + 1) * PERIOD) / 2;
              return x < AXIS_X1 - 10 ? <path key={i} d={`M${x} ${AXIS_Y - 4} V${AXIS_Y + 4}`} /> : null;
            })}
          </g>
          <path d={sinePath()} fill="none" stroke={LINE} strokeOpacity="0.35" strokeWidth="1.75" />
          <g fontFamily={MONO} fontSize="12" fill={INK} fillOpacity="0.26">
            {["π", "2π", "3π", "4π", "5π", "6π", "7π", "8π", "9π", "10π"].map((label, i) => {
              const x = AXIS_X0 + 20 + ((i + 1) * PERIOD) / 2;
              return x < AXIS_X1 - 30 ? (
                <text key={label} x={x - (label.length > 1 ? 10 : 6)} y={AXIS_Y + 20}>
                  {label}
                </text>
              ) : null;
            })}
            <text x={AXIS_X0 + 32} y={AXIS_Y - AMPLITUDE - 14} fontSize="13" fillOpacity="0.3">y = sin x</text>
          </g>
        </g>
      </svg>
    </div>
  );
}
