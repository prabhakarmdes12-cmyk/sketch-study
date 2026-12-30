import { blur, clamp, contours, noiseField, quantile, readRgb, smooth, strokeField, type PaintStage } from "./paint-kit";
import { DEFAULT_TUNE, type PaintTune } from "./paint-tune";

/**
 * Draws a photo in pen and ink: a line round each shape, then parallel strokes for the shadows,
 * crossed where the shadow is deep, and solid black in the darkest places. The lights stay bare
 * paper. The ink colour is chosen by the student. Pure pixel work, so it runs in the worker and in Node.
 */
export type PenStyle = "contour" | "hatch" | "heavy" | "fineliner";

export const PEN_STYLES: { value: PenStyle; label: string; hint: string }[] = [
  { value: "contour", label: "Contour", hint: "Only the outlines of the form, drawn with a steady hand" },
  { value: "hatch", label: "Hatch", hint: "Outlines with parallel strokes in the shadows, crossed where they are deep" },
  { value: "heavy", label: "Heavy", hint: "Dense strokes and solid masses in the darks, with pale streaks of paper left in them" },
  { value: "fineliner", label: "Fine liner", hint: "Thin, even lines with tight hatching, and bare paper for the lights" },
];

export const PEN_STEPS: Record<PaintStage, { label: string; hint: string }> = {
  1: { label: "Outline", hint: "Only the outlines. Check the proportions and the tilts before adding any shadow." },
  2: { label: "Shadow shape", hint: "The first strokes, only in the deepest shadows. The lights stay bare paper." },
  3: { label: "Hatching", hint: "Shadows are built with parallel strokes, and crossed where they are darkest." },
  4: { label: "Accents", hint: "The darkest darks in solid ink, and the outlines of the strongest edges firmed up." },
};

/** Common inks for a pen drawing. The first is the default, black. */
export const PEN_INKS: { value: string; label: string }[] = [
  { value: "#141414", label: "Black" },
  { value: "#4a3523", label: "Sepia" },
  { value: "#1f2f5c", label: "Indigo" },
  { value: "#7a2e22", label: "Sanguine" },
];
export const DEFAULT_INK = PEN_INKS[0].value;

const PAPER = [250, 248, 243];

/** A hex colour such as "#141414", or the default ink when the value is anything else. */
export function inkRgb(hex: string): [number, number, number] {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  const value = m ? m[1] : DEFAULT_INK.slice(1);
  return [parseInt(value.slice(0, 2), 16), parseInt(value.slice(2, 4), 16), parseInt(value.slice(4, 6), 16)];
}

type Look = {
  /** Outline width, in units of a 1000px picture. */
  line: number;
  /** The first set of strokes: spacing, angle, the most ink it lays, and the darkness where it starts. */
  first: { period: number; angle: number; max: number; from: number };
  /** The crossing set of strokes, laid where the shadow is deep. */
  cross: { period: number; angle: number; max: number; from: number };
  /** Darkness at which solid ink starts to appear. Above 1 means never. */
  solid: number;
  /** How far a flat dark area is lifted toward paper, from 0 (none) to 1 (fully). */
  calm: number;
  /** Pale streaks of bare paper left inside the solid areas, along the form. */
  streak: boolean;
};

const LOOK: Record<PenStyle, Look> = {
  contour: { line: 1.5, first: { period: 0, angle: 0, max: 0, from: 1 }, cross: { period: 0, angle: 0, max: 0, from: 1 }, solid: 2, calm: 0.5, streak: false },
  hatch: { line: 1.25, first: { period: 5.5, angle: -0.85, max: 0.78, from: 0.2 }, cross: { period: 6.6, angle: 0.5, max: 0.7, from: 0.5 }, solid: 2, calm: 0.5, streak: false },
  heavy: { line: 1.6, first: { period: 4.4, angle: -0.85, max: 0.92, from: 0.1 }, cross: { period: 4.8, angle: 0.5, max: 0.9, from: 0.3 }, solid: 0.7, calm: 0.9, streak: true },
  fineliner: { line: 0.9, first: { period: 3.1, angle: -0.8, max: 0.62, from: 0.12 }, cross: { period: 3.5, angle: 0.5, max: 0.82, from: 0.4 }, solid: 0.82, calm: 0.5, streak: false },
};

/** How much of each stroke set is laid at each stage. Earlier stages draw less, and later ones add to them. */
const STAGE: Record<PaintStage, { first: number; cross: number; solid: boolean; accent: number }> = {
  1: { first: 0, cross: 0, solid: false, accent: 0 },
  2: { first: 0.45, cross: 0, solid: false, accent: 0 },
  3: { first: 1, cross: 1, solid: false, accent: 0 },
  4: { first: 1, cross: 1, solid: true, accent: 1 },
};

/**
 * A regular stroke, the one a pen makes, with a little wander from the hand. Returns ink for a
 * stripe set to cover `share` of the paper.
 */
function stripe(x: number, y: number, cosA: number, sinA: number, period: number, wander: number, share: number): number {
  if (share <= 0) return 0;
  const s = (x * cosA + y * sinA) / period + wander;
  const f = s - Math.floor(s);
  const d = Math.min(f, 1 - f);
  // Half of the stripe, measured from its centre, is ink when the stripe covers `share` of the sheet.
  const half = share / 2;
  return clamp((half - d) / 0.06 + 0.5);
}

export function drawPen(
  data: Uint8ClampedArray,
  w: number,
  h: number,
  style: PenStyle,
  stage: PaintStage = 4,
  tune: PaintTune = DEFAULT_TUNE,
  ink: string = DEFAULT_INK,
): Uint8ClampedArray<ArrayBuffer> {
  const look = LOOK[style];
  const plan = STAGE[stage];
  const scale = Math.max(w, h) / 1000;
  const n = w * h;
  const { lum } = readRgb(data, n);
  const [inkR, inkG, inkB] = inkRgb(ink);

  // 1. The tone of each place, with the same fit to the paper as the other media. Dark photos are opened up.
  const lo = quantile(lum, 0.02);
  const top = quantile(lum, 0.975);
  const hi = Math.max(lo + 0.15, top + 0.45 * Math.max(0, 0.86 - top));
  const gamma = 2 ** (tune.dark / 100);
  const slope = 2 ** (tune.contrast / 100);
  const darkness = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let t = clamp((lum[i] - lo) / (hi - lo));
    t = Math.pow(t, gamma);
    t = clamp(0.5 + (t - 0.5) * slope);
    darkness[i] = 1 - t;
  }
  // A large flat area, such as a dark backdrop, is drawn as paper with light hatching, not as a black sheet.
  // Edges and detail keep their full value, so the figure still reads.
  const near = blur(lum, w, h, 5 * scale);
  const far = blur(lum, w, h, 26 * scale);
  const flatness = new Float32Array(n);
  for (let i = 0; i < n; i++) flatness[i] = 1 - smooth(0.02, 0.09, Math.abs(near[i] - far[i]) / (0.1 + far[i]));
  const calmed = blur(flatness, w, h, 12 * scale);
  for (let i = 0; i < n; i++) darkness[i] *= 1 - look.calm * calmed[i];

  // 2. Lines round the form. Lines follow the flow of the drawing, and stay steady on the sheet.
  const flat = blur(lum, w, h, 3 * scale);
  const flow = strokeField(lum, w, h, scale, -0.9, 0.85);
  // Later stages keep every line from the earlier ones, and add the finer edges on top.
  const width = Math.max(0.8, look.line * scale);
  const outline = contours(flat, flow, w, h, width, 8 * scale);
  if (stage >= 3) {
    const fine = contours(lum, flow, w, h, width, 8 * scale);
    for (let i = 0; i < n; i++) outline[i] = Math.max(outline[i], fine[i]);
  }
  const lineGain = 2 ** (tune.line / 100);

  // 3. A wander per place, so the strokes read as drawn by hand and not by a machine.
  const wander = noiseField(w, h, Math.max(2, 9 * scale), 61);

  const firstCos = Math.cos(look.first.angle);
  const firstSin = Math.sin(look.first.angle);
  const crossCos = Math.cos(look.cross.angle);
  const crossSin = Math.sin(look.cross.angle);
  const streakCos = Math.cos(look.first.angle + 0.35);
  const streakSin = Math.sin(look.first.angle + 0.35);

  const out = new Uint8ClampedArray(n * 4);
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i++) {
      const dark = darkness[i];
      const k = i * 4;

      let ink1 = 0;
      if (look.first.max > 0 && plan.first > 0) {
        // Stroke share grows with the darkness, from the first threshold up to the set's maximum.
        const share = plan.first * look.first.max * clamp((dark - look.first.from) / (1 - look.first.from));
        ink1 = stripe(x, y, firstCos, firstSin, look.first.period * scale, (wander[i] - 0.5) * 0.7, share);
      }

      let ink2 = 0;
      if (look.cross.max > 0 && plan.cross > 0) {
        const share = plan.cross * look.cross.max * clamp((dark - look.cross.from) / (1 - look.cross.from));
        ink2 = stripe(x, y, crossCos, crossSin, look.cross.period * scale, (wander[i] - 0.5) * 0.7, share);
      }

      // Solid ink in the darkest places, where the strokes would run together anyway.
      let solid = plan.solid && dark > look.solid ? clamp((dark - look.solid) / (1 - look.solid)) : 0;
      // Highlight streaks: a few pale strokes of paper pulled through the solid mass, along the form.
      if (look.streak && solid > 0) {
        const streak = stripe(x, y, streakCos, streakSin, 2.2 * scale, (wander[i] - 0.5) * 0.4, 0.22);
        solid *= 1 - 0.85 * streak * smooth(0.6, 0.95, dark);
      }

      // Lines: firmer on the shadow side and on the strongest edges at the last stage.
      const edge = clamp(outline[i] * lineGain * (1 + plan.accent * 0.5 * dark));

      const total = 1 - (1 - ink1) * (1 - ink2) * (1 - solid) * (1 - edge);
      const keepPaper = clamp(1 - total);
      for (let c = 0; c < 3; c++) {
        const shade = PAPER[c];
        const pen = c === 0 ? inkR : c === 1 ? inkG : inkB;
        out[k + c] = pen + (shade - pen) * keepPaper;
      }
      out[k + 3] = 255;
    }
  }
  return out;
}
