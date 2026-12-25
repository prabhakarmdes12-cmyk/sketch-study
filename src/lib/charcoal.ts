import { blur, clamp, contours, detailMap, dragAlong, even, flatten, hatching, mix, noiseField, quantile, readRgb, smooth, strokeField, type PaintStage } from "./paint-kit";
import { DEFAULT_TUNE, type PaintTune } from "./paint-tune";

/**
 * Draws a photo in charcoal, the way the stick behaves: a light touch catches only the tops of
 * the paper grain, a heavy one fills it. Strokes follow the form, a stump softens them, and the
 * lights are bare paper. Pure pixel work, so it runs in the worker and in Node.
 */
export type CharcoalStyle = "sketch" | "soft" | "dramatic";

export const CHARCOAL_STYLES: { value: CharcoalStyle; label: string; hint: string }[] = [
  { value: "sketch", label: "Sketch", hint: "Open lines and hatching, lots of bare paper" },
  { value: "soft", label: "Soft", hint: "Rubbed with a finger or stump, gentle edges" },
  { value: "dramatic", label: "Dramatic", hint: "Covered in black, lights lifted out with an eraser" },
];

export const CHARCOAL_STEPS: Record<PaintStage, { label: string; hint: string }> = {
  1: { label: "Lines", hint: "Only the big shapes, with a light hand. Check tilts and proportions now, while it is easy to change." },
  2: { label: "Shadow shape", hint: "One flat tone for everything in shadow. No details yet, and the lights stay bare paper." },
  3: { label: "Half tones", hint: "Rub the shadow, then add the grays between light and dark. Turn the form slowly." },
  4: { label: "Accents", hint: "The darkest darks and a few sharp edges, then lift the brightest lights with an eraser." },
};

type Look = { slant: number; follow: number; rub: number; line: number; stroke: number; reach: number; black: number; fade: number; ground: number };
const LOOK: Record<CharcoalStyle, Look> = {
  sketch: { slant: -0.95, follow: 0.85, rub: 0.16, line: 0.95, stroke: 1.7, reach: 17, black: 0.96, fade: 1, ground: 0 },
  soft: { slant: -0.8, follow: 0.9, rub: 0.74, line: 0.6, stroke: 2, reach: 13, black: 0.95, fade: 0.55, ground: 0 },
  dramatic: { slant: -0.85, follow: 0.9, rub: 0.5, line: 0.5, stroke: 2.6, reach: 20, black: 1, fade: 0.16, ground: 0.14 },
};

const PAPER = [247, 243, 234];
const COAL = [30, 28, 27];

export function drawCharcoal(data: Uint8ClampedArray, w: number, h: number, style: CharcoalStyle, stage: PaintStage = 4, tune: PaintTune = DEFAULT_TUNE): Uint8ClampedArray<ArrayBuffer> {
  const look = LOOK[style];
  const scale = Math.max(w, h) / 1000;
  const n = w * h;
  const { lum } = readRgb(data, n);
  const detail = detailMap(lum, w, h, scale);

  // 1. Simplify: big calm shapes everywhere, small ones where the drawing matters.
  const [broad] = flatten([lum], lum, w, h, 14 * scale, 0.006);
  const [fine] = flatten([lum], lum, w, h, 3 * scale, 0.0012);

  // 2. Fit the photo to what charcoal can do. White paper is kept for the lights.
  const lo = quantile(lum, 0.02);
  // Skin in a dark photo is not white, so the white of the paper stays above it.
  const top = quantile(lum, 0.975);
  const hi = Math.max(lo + 0.15, top + 0.45 * Math.max(0, 0.86 - top));
  const middle = clamp((quantile(lum, 0.5) - lo) / (hi - lo), 0.06, 0.94);
  // A dark photo is opened up, so the drawing isn't one black sheet.
  const open = clamp(Math.log(style === "dramatic" ? 0.42 : 0.6) / Math.log(middle), 0.72, 1.3);
  const slope = 2 ** (tune.contrast / 100);
  const tone = (l: number) => {
    const plain = Math.pow(clamp((l - lo) / (hi - lo)), open * 2 ** (tune.dark / 100));
    // Contrast pushes tones away from the middle, or pulls them toward it.
    return tune.contrast ? (plain < 0.5 ? 0.5 * (2 * plain) ** slope : 1 - 0.5 * (2 - 2 * plain) ** slope) : plain;
  };

  // 3. The sheet's own look: strokes, paper tooth, and a ragged border where the drawing stops.
  const flow = strokeField(lum, w, h, scale, look.slant, look.follow);
  const marks = even(dragAlong(noiseField(w, h, Math.max(1.3, look.stroke * scale), 5), flow, w, h, look.reach * scale));
  const cross = even(hatching(w, h, look.slant + 1.15, Math.max(1.6, look.stroke * 1.5 * scale), look.reach * 2 * scale, 6));
  const tooth = even(mix([[noiseField(w, h, Math.max(1.2, 1.7 * scale), 31), 0.6], [noiseField(w, h, Math.max(2, 3.6 * scale), 32), 0.4]]));
  const wander = mix([[noiseField(w, h, 150 * scale, 41), 0.6], [noiseField(w, h, 45 * scale, 42), 0.4]]);
  const press = noiseField(w, h, 70 * scale, 51);

  const outline = contours(stage <= 2 ? broad : lum, flow, w, h, Math.max(1, (stage <= 2 ? 2.2 : 1.3) * scale), (stage <= 2 ? 14 : 8) * scale);
  const bold = stage >= 3 ? contours(lum, flow, w, h, Math.max(1.2, 2.8 * scale), 10 * scale) : null;
  const rubbed = blur(broad, w, h, 5 * scale);

  const out = new Uint8ClampedArray(n * 4);
  const middleX = w / 2;
  const middleY = h / 2;
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i++) {
      const d = detail[i];
      const flat = broad[i];
      const l = flat + (fine[i] - flat) * clamp(0.25 + d) * (stage === 3 ? 0.55 : 1);
      let dark = 1 - tone(l);
      // Bare paper for the lights, a gentle slope through the middle, firm blacks.
      dark = clamp((dark - 0.09) / 0.88);
      dark = dark * (0.72 + 0.28 * dark);

      // The drawing thins out toward the border of the sheet, sooner in calm places.
      const edge = Math.min(x, y, w - 1 - x, h - 1 - y) / (Math.min(w, h) * 0.5);
      const far = Math.hypot((x - middleX) / middleX, (y - middleY) / middleY);
      const keep = smooth(0.02, 0.3, edge + (wander[i] - 0.5) * 0.34 + d * 0.16);
      const calm = 1 - look.fade * (1 - keep) - look.fade * 0.42 * (1 - d) * smooth(0.35, 1.1, far);
      dark *= clamp(calm);
      if (look.ground) dark = Math.max(dark, look.ground * keep);

      let mass: number;
      let rub = look.rub;
      if (stage === 1) mass = 0;
      else if (stage === 2) {
        const shadow = smooth(0.5, 0.6, 1 - tone(broad[i])) * clamp(calm);
        mass = shadow * 0.42;
        // Laid with the side of the stick and rubbed flat, so the shape reads before any detail.
        rub = 0.78;
      } else if (stage === 3) mass = Math.min(dark, 0.46 + 0.1 * dark);
      else mass = dark;

      // Pigment lands where paper and stroke stand highest; pressing harder reaches lower.
      const grain = 0.62 * marks[i] + 0.38 * tooth[i];
      const reach = mass * (0.9 + 0.2 * press[i]);
      const soft = 0.13 + 0.1 * mass;
      let coal = smooth(1 - reach * 1.12 - soft, 1 - reach * 1.12 + soft, grain);
      // Dark places get a second set of strokes the other way.
      const second = smooth(0.42, 0.8, mass);
      if (second > 0) coal += (1 - coal) * second * smooth(1 - mass * 0.8 - 0.2, 1 - mass * 0.8 + 0.2, 0.6 * cross[i] + 0.4 * tooth[i]);
      const stump = stage === 2 ? mass : Math.min(mass, 1) * 0.55 + clamp((1 - tone(rubbed[i]) - 0.1) * 0.9) * clamp(calm) * 0.45 * (stage === 3 ? 0.85 : 1);
      let ink = stage === 1 ? 0 : coal * (1 - rub) + rub * clamp(stump) * (0.86 + 0.28 * tooth[i]);
      ink = Math.min(ink, 0.25 + mass * 1.25);
      ink *= look.black * (0.58 + 0.42 * smooth(0.05, 0.7, mass)) * (0.9 + 0.13 * marks[i]);

      // Lines, pressed harder in the shadows and breaking up on the grain.
      const weight = stage === 1 ? 0.62 : stage === 2 ? 0.7 : look.line * (0.5 + 0.5 * press[i]) * (stage === 4 ? 1 : 0.62);
      const skip = smooth(0.02, 0.5, outline[i] * 1.15 - 0.55 * (1 - 0.5 * marks[i] - 0.5 * tooth[i]) + 0.12);
      const faint = stage === 1 ? 1 : clamp(0.35 + 0.65 * keep);
      let stroke = outline[i] * skip * weight * faint;
      if (bold) stroke = Math.max(stroke, bold[i] * skip * weight * 0.6 * faint * smooth(0.2, 0.7, dark) * (stage === 4 ? 1 : 0.6));
      ink = 1 - (1 - ink) * (1 - stroke * 0.92);

      // The eraser: a last touch of clean paper on the brightest lights.
      if (stage === 4) ink *= 1 - 0.9 * smooth(0.83, 0.97, tone(fine[i])) * (0.6 + 0.4 * marks[i]);

      const shade = 1 - (0.5 - tooth[i]) * 0.03;
      const keepPaper = clamp(1 - ink);
      const k = i * 4;
      for (let c = 0; c < 3; c++) out[k + c] = COAL[c] + (PAPER[c] * shade - COAL[c]) * keepPaper;
      out[k + 3] = 255;
    }
  }
  return out;
}
