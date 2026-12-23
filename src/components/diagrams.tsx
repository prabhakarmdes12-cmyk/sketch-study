import type { ReactNode } from "react";
import { PIGMENTS, RECIPES } from "@/lib/colors";
import type { DiagramKey } from "@/lib/guides";

const INK = "#241a14";
const SIENNA = "#b0461c";
const OCHRE = "#6b5514";
const ROSE = "#b32632";
const SKIN = "#f0e6df";

function Figure({ children, caption }: { children: ReactNode; caption: string }) {
  return (
    <figure className="on-sheet my-6 overflow-hidden rounded-xl border border-fg/10 p-6">
      <div className="flex justify-center">{children}</div>
      <figcaption className="mt-3 text-center text-xs text-muted">{caption}</figcaption>
    </figure>
  );
}

const label = { fontSize: 11, fill: INK, fontFamily: "var(--font-inter), sans-serif" } as const;

function LoomisFront() {
  const levels = [
    { y: 20, t: "Crown" },
    { y: 60, t: "Hairline" },
    { y: 140, t: "Brow" },
    { y: 160, t: "Eyes · ½" },
    { y: 220, t: "Nose base" },
    { y: 246.7, t: "Mouth" },
    { y: 300, t: "Chin" },
  ];
  const eye = (x1: number, x2: number) => {
    const mx = (x1 + x2) / 2;
    return (
      <g key={x1}>
        <path d={`M${x1} 160 Q${mx} 148 ${x2} 160 Q${mx} 169 ${x1} 160 Z`} fill="#fff" stroke={INK} strokeWidth={1.2} />
        <circle cx={mx} cy={159} r={5.5} fill={INK} />
        <path d={`M${x1 - 2} 145 Q${mx} 136 ${x2 + 3} 143`} fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" />
      </g>
    );
  };
  return (
    <svg viewBox="0 0 400 320" className="w-full max-w-md" role="img" aria-label="Loomis front-view proportions">
      <rect x={50} y={20} width={240} height={280} fill="none" stroke={OCHRE} strokeDasharray="4 4" />
      <path d="M170 20 C236 20 268 78 266 150 C264 214 236 280 170 300 C104 280 76 214 74 150 C72 78 104 20 170 20 Z" fill={SKIN} stroke={INK} strokeWidth={1.5} />
      <path d="M74 150 C60 150 58 205 76 214 Z M266 150 C280 150 282 205 264 214 Z" fill={SKIN} stroke={INK} strokeWidth={1.2} />
      <line x1={170} y1={20} x2={170} y2={300} stroke={OCHRE} strokeDasharray="2 4" />
      {levels.map((l) => (
        <g key={l.t}>
          <line x1={50} x2={300} y1={l.y} y2={l.y} stroke={l.t.startsWith("Eyes") ? SIENNA : OCHRE} strokeWidth={l.t.startsWith("Eyes") ? 1.4 : 0.8} strokeDasharray={l.t.startsWith("Eyes") ? undefined : "4 3"} />
          <text x={306} y={l.y + 4} style={label}>{l.t}</text>
        </g>
      ))}
      {[113, 151, 189, 227].map((x) => (
        <line key={x} x1={x} x2={x} y1={150} y2={172} stroke={SIENNA} strokeWidth={1} />
      ))}
      {eye(115, 149)}
      {eye(191, 225)}
      <path d="M163 196 L157 215 Q170 224 183 215 L177 196" fill="none" stroke={INK} strokeWidth={1.2} />
      <path d="M138 244 Q155 238 170 242 Q185 238 202 244 Q170 258 138 244 Z" fill={ROSE} opacity={0.75} stroke={INK} strokeWidth={1} />
      <g fill={INK} style={{ fontSize: 10 }}>
        <text x={18} y={44}>½</text>
        <text x={18} y={104}>1</text>
        <text x={18} y={184}>1</text>
        <text x={18} y={264}>1</text>
      </g>
      <path d="M34 22 V58 M34 62 V138 M34 142 V218 M34 222 V298" stroke={SIENNA} strokeWidth={2} />
      <text x={178} y={315} style={{ ...label, fontSize: 10 }} textAnchor="middle">Five eye-widths across · ears between brow and nose</text>
    </svg>
  );
}

function LoomisSide() {
  return (
    <svg viewBox="0 0 400 330" className="w-full max-w-md" role="img" aria-label="Loomis side-view proportions">
      <rect x={40} y={20} width={280} height={280} fill="none" stroke={OCHRE} strokeDasharray="4 4" />
      <circle cx={196} cy={124} r={104} fill={SKIN} stroke={INK} strokeWidth={1.5} />
      <ellipse cx={186} cy={146} rx={44} ry={62} fill="none" stroke={OCHRE} strokeDasharray="3 3" />
      <path d="M100 82 C80 105 72 125 70 140 L66 160 L52 214 Q50 222 64 222 L66 232 Q60 240 66 248 L68 262 Q66 292 104 300 L150 296 Q200 284 226 236" fill={SKIN} stroke={INK} strokeWidth={1.5} />
      <ellipse cx={226} cy={180} rx={14} ry={40} fill={SKIN} stroke={INK} strokeWidth={1.2} />
      <path d="M78 158 L92 154 L90 164 Z" fill={INK} />
      {[
        { y: 140, t: "Brow" },
        { y: 220, t: "Nose base" },
        { y: 300, t: "Chin" },
      ].map((l) => (
        <g key={l.t}>
          <line x1={40} x2={330} y1={l.y} y2={l.y} stroke={OCHRE} strokeDasharray="4 3" strokeWidth={0.8} />
          <text x={334} y={l.y + 4} style={label}>{l.t}</text>
        </g>
      ))}
      <line x1={180} y1={20} x2={180} y2={300} stroke={SIENNA} strokeDasharray="2 4" />
      <text x={184} y={318} style={{ ...label, fontSize: 10 }}>Midpoint: ear sits just behind it</text>
    </svg>
  );
}

function ThreeQuarter() {
  return (
    <svg viewBox="0 0 340 320" className="w-full max-w-sm" role="img" aria-label="Three-quarter construction">
      <path d="M170 20 C240 22 268 90 262 156 C256 220 226 286 176 300 C120 300 84 240 78 168 C72 92 104 22 170 20 Z" fill={SKIN} stroke={INK} strokeWidth={1.5} />
      <ellipse cx={118} cy={176} rx={18} ry={42} fill="none" stroke={OCHRE} strokeDasharray="3 3" />
      <path d="M204 22 C214 70 220 110 214 138 C208 150 206 158 212 166 C224 200 232 214 220 224 C226 240 222 250 216 262 C218 280 210 292 198 300" fill="none" stroke={SIENNA} strokeWidth={2} />
      {[
        "M84 140 Q170 156 258 132",
        "M86 166 Q170 182 258 158",
        "M92 222 Q170 236 250 216",
      ].map((d) => (
        <path key={d} d={d} fill="none" stroke={OCHRE} strokeDasharray="4 3" />
      ))}
      <path d="M132 166 Q152 154 176 166 Q152 176 132 166 Z" fill="#fff" stroke={INK} />
      <path d="M226 162 Q236 156 246 162 Q236 168 226 162 Z" fill="#fff" stroke={INK} />
      <text x={226} y={60} style={label}>Center line wraps</text>
      <text x={250} y={185} style={label}>Far eye narrows</text>
      <text x={20} y={260} style={label}>Side plane</text>
      <line x1={60} y1={252} x2={108} y2={208} stroke={INK} strokeWidth={0.6} />
    </svg>
  );
}

function FigureEight() {
  const names = ["", "Chin", "Nipples", "Navel", "Crotch · ½", "Mid-thigh", "Knees", "Mid-shin", "Feet"];
  return (
    <svg viewBox="0 0 280 480" className="h-[420px] w-auto" role="img" aria-label="Eight-head figure canon">
      {names.map((n, i) => {
        const y = 20 + i * 55;
        return (
          <g key={i}>
            <line x1={30} x2={190} y1={y} y2={y} stroke={i === 4 ? ROSE : OCHRE} strokeWidth={i === 4 ? 1.6 : 0.8} strokeDasharray={i === 4 ? undefined : "4 3"} />
            {n && <text x={198} y={y + 4} style={label}>{n}</text>}
            {i < 8 && (
              <text x={14} y={y + 32} style={{ ...label, fill: SIENNA, fontWeight: 600 }}>
                {i + 1}
              </text>
            )}
          </g>
        );
      })}
      <g fill={SKIN} stroke={INK} strokeWidth={1.2}>
        <path d="M64 97 L52 180 L48 290 L58 292 L66 185 L74 110 Z" />
        <path d="M156 97 L168 180 L172 290 L162 292 L154 185 L146 110 Z" />
        <path d="M74 238 L106 246 L102 350 L98 455 L84 460 L80 350 Z" />
        <path d="M146 238 L114 246 L118 350 L122 455 L136 460 L140 350 Z" />
        <path d="M64 95 Q110 85 156 95 L146 150 Q140 175 138 185 Q150 215 148 240 L110 248 L72 240 Q70 215 82 185 Q80 175 74 150 Z" />
        <rect x={102} y={72} width={16} height={16} />
        <ellipse cx={110} cy={47.5} rx={19} ry={27.5} />
      </g>
      <circle cx={92} cy={130} r={2.5} fill={INK} />
      <circle cx={128} cy={130} r={2.5} fill={INK} />
      <circle cx={110} cy={185} r={2.5} fill={INK} />
    </svg>
  );
}

function Contrapposto() {
  return (
    <svg viewBox="0 0 300 390" className="h-[360px] w-auto" role="img" aria-label="Contrapposto diagram">
      <line x1={120} y1={78} x2={120} y2={372} stroke={INK} strokeDasharray="3 4" />
      <path d="M112 22 C142 92 94 172 118 364" fill="none" stroke={SIENNA} strokeWidth={2.5} strokeDasharray="7 5" />
      <circle cx={118} cy={40} r={20} fill={SKIN} stroke={INK} strokeWidth={1.4} />
      <g stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.85}>
        <path d="M120 62 L120 80" />
        <path d="M120 80 Q108 140 120 198" />
        <path d="M92 192 L104 280 L118 360" />
        <path d="M150 204 L160 290 L172 352" />
        <path d="M80 94 L70 170 L76 232" />
        <path d="M160 82 L178 148 L152 198" />
      </g>
      <line x1={70} y1={96} x2={172} y2={80} stroke={OCHRE} strokeWidth={2.5} />
      <line x1={82} y1={190} x2={162} y2={206} stroke={SIENNA} strokeWidth={2.5} />
      <text x={178} y={80} style={{ ...label, fill: OCHRE, fontWeight: 600 }}>Shoulder line</text>
      <text x={168} y={214} style={{ ...label, fill: SIENNA, fontWeight: 600 }}>Hip line</text>
      <text x={126} y={384} style={label}>Plumb line: neck over weight foot</text>
      <text x={150} y={28} style={{ ...label, fill: SIENNA }}>Line of action</text>
    </svg>
  );
}

function FormSphere() {
  const lab = (x: number, y: number, t: string, px: number, py: number, anchor: "start" | "end" = "start") => (
    <g key={t}>
      <line x1={anchor === "start" ? x - 4 : x + 4} y1={y - 4} x2={px} y2={py} stroke={INK} strokeWidth={0.6} />
      <circle cx={px} cy={py} r={2} fill={SIENNA} />
      <text x={x} y={y} style={label} textAnchor={anchor}>{t}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 420 250" className="w-full max-w-lg" role="img" aria-label="Light on a sphere">
      <defs>
        <radialGradient id="gw-sphere" cx="0.36" cy="0.32" r="0.78">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.12" stopColor="#eeece9" />
          <stop offset="0.45" stopColor="#afaaa5" />
          <stop offset="0.66" stopColor="#484440" />
          <stop offset="0.74" stopColor="#2a2623" />
          <stop offset="0.9" stopColor="#494541" />
          <stop offset="1" stopColor="#686360" />
        </radialGradient>
        <radialGradient id="gw-cast" cx="0.3" cy="0.5" r="0.7">
          <stop offset="0" stopColor="#1b1815" stopOpacity="0.85" />
          <stop offset="1" stopColor="#1b1815" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={250} cy={200} rx={120} ry={18} fill="url(#gw-cast)" />
      <circle cx={180} cy={112} r={86} fill="url(#gw-sphere)" />
      {lab(70, 40, "Highlight", 148, 78, "end")}
      {lab(70, 110, "Light", 128, 112, "end")}
      {lab(70, 180, "Halftone", 160, 160, "end")}
      {lab(310, 60, "Core shadow", 226, 140)}
      {lab(310, 110, "Reflected light", 254, 136)}
      {lab(310, 170, "Occlusion", 196, 198)}
      {lab(310, 236, "Cast shadow", 300, 204)}
    </svg>
  );
}

function LightingPatterns() {
  const names = ["Rembrandt", "Butterfly", "Loop", "Split", "Rim light"];
  return (
    <svg viewBox="0 0 650 175" className="w-full" role="img" aria-label="Portrait lighting patterns">
      <defs>
        {names.map((_, i) => (
          <clipPath key={i} id={`gw-face-${i}`}>
            <ellipse cx={65 + i * 130} cy={72} rx={40} ry={52} />
          </clipPath>
        ))}
      </defs>
      {names.map((n, i) => {
        const cx = 65 + i * 130;
        const cy = 72;
        return (
          <g key={n}>
            <ellipse cx={cx} cy={cy} rx={40} ry={52} fill={SKIN} />
            <g clipPath={`url(#gw-face-${i})`} fill={INK}>
              {i === 0 && (
                <path fillRule="evenodd" opacity={0.6} d={`M${cx + 2} ${cy - 60} H${cx + 45} V${cy + 60} H${cx + 2} Z M${cx + 7} ${cy - 1} L${cx + 26} ${cy - 1} L${cx + 9} ${cy + 18} Z`} />
              )}
              {i === 1 && (
                <>
                  <path opacity={0.6} d={`M${cx - 9} ${cy + 13} Q${cx} ${cy + 22} ${cx + 9} ${cy + 13} Q${cx} ${cy + 17} ${cx - 9} ${cy + 13} Z`} />
                  <ellipse opacity={0.3} cx={cx - 40} cy={cy + 10} rx={8} ry={40} />
                  <ellipse opacity={0.3} cx={cx + 40} cy={cy + 10} rx={8} ry={40} />
                </>
              )}
              {i === 2 && (
                <>
                  <path opacity={0.6} d={`M${cx + 2} ${cy + 10} Q${cx + 16} ${cy + 13} ${cx + 12} ${cy + 23} Q${cx + 5} ${cy + 17} ${cx + 2} ${cy + 10} Z`} />
                  <ellipse opacity={0.35} cx={cx + 42} cy={cy} rx={12} ry={52} />
                </>
              )}
              {i === 3 && <rect opacity={0.65} x={cx} y={cy - 60} width={45} height={120} />}
              {i === 4 && (
                <>
                  <ellipse cx={cx} cy={cy} rx={40} ry={52} fill="#f8e9c9" />
                  <ellipse cx={cx + 5} cy={cy + 2} rx={40} ry={52} opacity={0.82} />
                </>
              )}
            </g>
            <ellipse cx={cx} cy={cy} rx={40} ry={52} fill="none" stroke={INK} strokeWidth={1.2} />
            <g stroke={i === 4 ? "#f8e9c9" : INK} fill="none" strokeWidth={1.2} strokeLinecap="round">
              <path d={`M${cx - 21} ${cy - 10} Q${cx - 15} ${cy - 14} ${cx - 9} ${cy - 10}`} />
              <path d={`M${cx + 9} ${cy - 10} Q${cx + 15} ${cy - 14} ${cx + 21} ${cy - 10}`} />
              <path d={`M${cx} ${cy - 6} L${cx + 3} ${cy + 10} L${cx - 4} ${cy + 12}`} />
              <path d={`M${cx - 11} ${cy + 27} Q${cx} ${cy + 31} ${cx + 11} ${cy + 27}`} />
            </g>
            <path d={`M${cx - 58} ${cy - 54} l14 10`} stroke={SIENNA} strokeWidth={2} markerEnd="" />
            <circle cx={i === 1 ? cx : i === 4 ? cx + 30 : cx - 56} cy={i === 1 ? cy - 66 : cy - 58} r={5} fill="#f2c14e" stroke={SIENNA} />
            <text x={cx} y={150} textAnchor="middle" style={{ ...label, fontWeight: 600 }}>{n}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** Back of a left hand, built from a palm block, a thumb wedge and fingers in three sections. */
function HandBlocks() {
  const fingers = [
    { x: 206, y: 181, turn: 9, length: 120, w: 25 },
    { x: 179, y: 172, turn: 1, length: 134, w: 26 },
    { x: 152, y: 178, turn: -7, length: 122, w: 25 },
    { x: 128, y: 193, turn: -17, length: 95, w: 21 },
  ];
  /** Where a point on a finger ends up, measured from its knuckle, so the arcs pass through the joints. */
  const at = (f: (typeof fingers)[number], part: number) => {
    const a = (f.turn * Math.PI) / 180;
    return [f.x + Math.sin(a) * f.length * part, f.y - Math.cos(a) * f.length * part];
  };
  /** A smooth curve through one joint of every finger (Catmull-Rom, written as Béziers). */
  const arc = (part: number) => {
    const p = fingers.map((f) => at(f, part));
    const xy = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;
    return p.slice(1).reduce((d, end, i) => {
      const start = p[i];
      const before = p[i - 1] ?? start;
      const after = p[i + 2] ?? end;
      return `${d} C${xy(start[0] + (end[0] - before[0]) / 6, start[1] + (end[1] - before[1]) / 6)} ${xy(end[0] - (after[0] - start[0]) / 6, end[1] - (after[1] - start[1]) / 6)} ${xy(end[0], end[1])}`;
    }, `M${xy(p[0][0], p[0][1])}`);
  };
  const sections = [
    [0, 0.45],
    [0.45, 0.76],
    [0.76, 1],
  ];
  return (
    <svg viewBox="0 0 400 350" className="w-full max-w-md" role="img" aria-label="Hand built from a palm block, a thumb wedge and fingers in three sections">
      <path d="M138 300 L202 300 L206 342 L136 342 Z" fill={SKIN} stroke={INK} strokeWidth={1.2} />
      <path d="M190 298 L238 236 L216 190 L190 220 Z" fill={SIENNA} fillOpacity={0.18} stroke={INK} strokeWidth={1.2} strokeLinejoin="round" />
      <path d="M136 300 L204 300 L221 186 Q180 158 116 199 Z" fill={SKIN} stroke={INK} strokeWidth={1.5} strokeLinejoin="round" />
      <g transform="translate(228 226) rotate(33)">
        <rect x={-14} y={-46} width={28} height={50} rx={9} fill={SKIN} stroke={INK} strokeWidth={1.2} />
        <rect x={-12} y={-82} width={24} height={38} rx={11} fill={SKIN} stroke={INK} strokeWidth={1.2} />
      </g>
      {fingers.map((f) => (
        <g key={f.x} transform={`translate(${f.x} ${f.y}) rotate(${f.turn})`}>
          {sections.map(([from, to], i) => {
            const w = f.w - i * 2.5;
            return <rect key={from} x={-w / 2} y={-f.length * to} width={w} height={f.length * (to - from)} rx={i === 2 ? 9 : 5} fill={SKIN} stroke={INK} strokeWidth={1.2} />;
          })}
        </g>
      ))}
      {[0, 0.45, 0.76].map((part) => (
        <path key={part} d={arc(part)} fill="none" stroke={part === 0 ? SIENNA : OCHRE} strokeWidth={part === 0 ? 2.2 : 1.4} strokeDasharray={part === 0 ? undefined : "4 3"} strokeLinejoin="round" />
      ))}
      <g stroke={OCHRE} strokeWidth={1}>
        <path d="M58 38 H72 M65 38 V300 M58 172 H72 M58 300 H72" fill="none" />
      </g>
      <g style={label}>
        <text x={40} y={109}>½</text>
        <text x={40} y={240}>½</text>
        <text x={262} y={66}>Three sections,</text>
        <text x={262} y={80}>each one shorter</text>
        <text x={290} y={128}>Joints on arcs</text>
        <text x={290} y={196}>Thumb: its own</text>
        <text x={290} y={210}>direction</text>
        <text x={250} y={268}>Thumb wedge</text>
        <text x={150} y={250}>Palm block</text>
        <text x={218} y={330}>Wrist</text>
      </g>
      <path d="M286 124 L232 130 M246 262 L222 246" stroke={INK} strokeWidth={0.6} />
    </svg>
  );
}

function ValueScale() {
  const grays = ["#fafafa", "#dcdcdc", "#c0c0c0", "#a4a4a4", "#888888", "#6b6b6b", "#505050", "#353535", "#1a1a1a"];
  return (
    <div className="w-full max-w-xl">
      <div className="flex overflow-hidden rounded-xl ring-1 ring-fg/15">
        {grays.map((g, i) => (
          <div key={g} className="flex h-16 flex-1 items-end justify-center pb-1.5 text-xs font-semibold" style={{ background: g, color: i < 5 ? INK : "#fafafa" }}>
            {i + 1}
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex justify-between text-xs text-muted">
        <span>Paper white</span>
        <span>Light family 1–4 · Shadow family 6–9</span>
        <span>Darkest dark</span>
      </div>
    </div>
  );
}

function PencilGrades() {
  const grades = [
    ["4H", "#dcd8d1"],
    ["2H", "#c8c3bb"],
    ["HB", "#a9a39a"],
    ["2B", "#8b847a"],
    ["4B", "#6b645b"],
    ["6B", "#4a453f"],
    ["8B", "#282522"],
  ];
  return (
    <div className="w-full max-w-xl">
      <div className="grid grid-cols-7 gap-1.5">
        {grades.map(([g, c]) => (
          <div key={g} className="text-center">
            <div className="h-14 rounded-lg ring-1 ring-fg/10" style={{ background: `repeating-linear-gradient(115deg, ${c} 0 2px, color-mix(in srgb, ${c} 82%, white) 2px 4px)` }} />
            <span className="mt-1 block text-xs font-semibold">{g}</span>
          </div>
        ))}
      </div>
      <div className="mt-1 flex justify-between text-xs text-muted">
        <span>← Hard, light, crisp (construction)</span>
        <span>Soft, dark, smudgy (accents) →</span>
      </div>
    </div>
  );
}

function Consistency() {
  const steps = [
    { n: "Tea", a: 0.18, d: "Mostly water: first washes, glows" },
    { n: "Milk", a: 0.42, d: "Even mix: midtones" },
    { n: "Cream", a: 0.7, d: "More pigment: shadows" },
    { n: "Butter", a: 0.95, d: "Thick: darkest accents" },
  ];
  return (
    <div className="grid w-full max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
      {steps.map((s) => (
        <div key={s.n} className="text-center">
          <div className="h-16 rounded-[40%_60%_55%_45%/55%_45%_60%_40%]" style={{ background: SIENNA, opacity: s.a }} />
          <p className="mt-1.5 text-sm font-semibold">{s.n}</p>
          <p className="text-xs text-muted">{s.d}</p>
        </div>
      ))}
    </div>
  );
}

function SkinChart() {
  const skins = RECIPES.filter((r) => r.family === "skin" || r.family === "shadow" || r.family === "flush");
  return (
    <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3">
      {skins.map((r) => (
        <div key={r.id} className="flex items-center gap-2.5 rounded-xl border border-fg/10 bg-surface p-2">
          <span className="h-10 w-10 shrink-0 rounded-[45%_55%_50%_50%] ring-1 ring-fg/10" style={{ background: r.hex }} />
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold">{r.name}</p>
            <p className="flex flex-wrap gap-1 text-xs text-muted">
              {r.pigments.map((p) => (
                <span key={p} className="inline-flex items-center gap-0.5">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: PIGMENTS[p]?.hex }} />
                  {p}
                </span>
              ))}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

const CAPTIONS: Record<DiagramKey, string> = {
  "loomis-front": "Front view: 3 units wide × 3½ tall. Eyes on the halfway line; hairline, brow, nose base and chin split the face into thirds.",
  "loomis-side": "Side view fits a 3½-unit square. The ear sits just behind the midpoint, between the brow and nose lines.",
  "three-quarter": "In a turned head the center line follows the form and horizontal guides become curves.",
  "figure-8": "The idealized 8-head figure. Real adults average 7–7½ heads, but the landmarks keep the same order.",
  contrapposto: "Weight on one leg: hips tilt up on the standing side, shoulders tilt the opposite way.",
  "hand-blocks": "Back of the hand. The knuckles sit halfway between wrist and middle fingertip, and every row of joints lies on an arc.",
  "value-scale": "A 9-step value scale. Squint to sort every area into the light or the shadow family.",
  "form-sphere": "The anatomy of light on a form, from highlight to cast shadow.",
  "lighting-patterns": "Classic portrait lighting patterns, recognized by the shape of the shadows.",
  "pencil-grades": "Graphite grades from hard (H) to soft (B).",
  consistency: "Watercolor consistencies: value comes from the ratio of water to pigment.",
  "skin-chart": "Starting skin, shadow and flush mixes from a split-primary portrait palette (approximate swatches).",
};

export function Diagram({ k }: { k: DiagramKey }) {
  const content: Record<DiagramKey, ReactNode> = {
    "loomis-front": <LoomisFront />,
    "loomis-side": <LoomisSide />,
    "three-quarter": <ThreeQuarter />,
    "figure-8": <FigureEight />,
    contrapposto: <Contrapposto />,
    "hand-blocks": <HandBlocks />,
    "value-scale": <ValueScale />,
    "form-sphere": <FormSphere />,
    "lighting-patterns": <LightingPatterns />,
    "pencil-grades": <PencilGrades />,
    consistency: <Consistency />,
    "skin-chart": <SkinChart />,
  };
  return <Figure caption={CAPTIONS[k]}>{content[k]}</Figure>;
}

export function MiniLoomis({ className = "" }: { className?: string }) {
  return (
    <div className={`on-sheet rounded-xl p-4 ${className}`}>
      <LoomisFront />
    </div>
  );
}
