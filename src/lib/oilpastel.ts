import { blur, clamp, contours, dragAlong, even, hatching, mix, noiseField, quantile, readRgb, smooth, strokeField, type Field, type PaintStage } from "./paint-kit";
import { DEFAULT_TUNE, type PaintTune } from "./paint-tune";

/**
 * Draws a photo in oil pastel, the way the stick behaves. Pastel is pigment bound with oil and
 * wax, so it lands on the high points of the paper tooth and skips the hollows. Colour is
 * dragged along the strokes, so neighbouring hues mix on the paper instead of sitting in flat
 * posterised blocks. The sheet's tint shows through the lights, and dark accents are pressed
 * hard enough to crush the tooth. Pure pixel work, so it runs in the worker and in Node.
 */
export type OilPastelStyle = "bold" | "blended" | "rough";

export const OIL_PASTEL_STYLES: { value: OilPastelStyle; label: string; hint: string }[] = [
  { value: "bold", label: "Bold strokes", hint: "Confident strokes that follow the form, with colour dragged along them and the paper showing between" },
  { value: "blended", label: "Blended", hint: "Strokes rubbed with a finger or tissue into a soft, velvety sheen with only faint marks left" },
  { value: "rough", label: "Rough paper", hint: "Pressed hard on sanded paper, so the tooth breaks every stroke into speckles" },
];

export const OIL_PASTEL_STEPS: Record<PaintStage, { label: string; hint: string }> = {
  1: { label: "Block in", hint: "Light pressure and the side of the stick. Lay the big colour areas, and let the paper tint stay in the lights." },
  2: { label: "Colour masses", hint: "One hue for each area, with strokes that follow the form. Look for warm and cool in the same shape." },
  3: { label: "Layer & blend", hint: "Put darker colours over the shadows, then blend them or leave the strokes showing, whichever suits the style." },
  4: { label: "Accents & lights", hint: "Sharp darks at the edges, then the brightest lights laid on thick. Then stop." },
};

type Look = { slant: number; follow: number; reach: number; blend: number; tooth: number; press: number; edge: number; sat: number };
const LOOK: Record<OilPastelStyle, Look> = {
  bold: { slant: -0.8, follow: 0.9, reach: 14, blend: 0.22, tooth: 0.5, press: 1, edge: 0.85, sat: 1.18 },
  blended: { slant: -0.6, follow: 1, reach: 10, blend: 0.8, tooth: 0.2, press: 0.55, edge: 0.3, sat: 1.06 },
  rough: { slant: -1.05, follow: 0.6, reach: 7, blend: 0.08, tooth: 0.92, press: 1.3, edge: 0.6, sat: 1.22 },
};

/** A warm, mid-light toned sheet: the kind pastel is often worked on, and it shows in the lights. */
const PAPER = [228, 215, 194];

export function drawOilPastel(data: Uint8ClampedArray, w: number, h: number, style: OilPastelStyle, stage: PaintStage = 4, tune: PaintTune = DEFAULT_TUNE): Uint8ClampedArray<ArrayBuffer> {
  const look = LOOK[style];
  const scale = Math.max(w, h) / 1000;
  const n = w * h;
  const { rgb, lum } = readRgb(data, n);

  // 1. Tone: the photo's range is spread over the stick, with the same value sliders as the other media.
  const lo = quantile(lum, 0.02);
  const hi = Math.max(lo + 0.15, quantile(lum, 0.98));
  const expo = 2 ** (-tune.dark / 100);
  const slope = 2 ** (tune.contrast / 100);
  const dark = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let d = Math.pow(1 - clamp((lum[i] - lo) / (hi - lo)), expo);
    if (tune.contrast) d = d < 0.5 ? 0.5 * (2 * d) ** slope : 1 - 0.5 * (2 - 2 * d) ** slope;
    dark[i] = d;
  }

  // 2. Direction: strokes follow the form where it is clear, and cross it where it isn't.
  const flow = strokeField(lum, w, h, scale, look.slant, look.follow);
  const marks = even(dragAlong(noiseField(w, h, Math.max(1.3, 1.5 * scale), 71), flow, w, h, look.reach * scale));
  const tooth = even(mix([[noiseField(w, h, Math.max(1.2, 1.6 * scale), 72), 0.6], [noiseField(w, h, Math.max(2, 3.4 * scale), 73), 0.4]]));
  const press = noiseField(w, h, 70 * scale, 75);
  const cross = stage >= 3 ? even(hatching(w, h, look.slant + 1.2, Math.max(1.6, 1.6 * scale), look.reach * 1.6 * scale, 74)) : null;

  // 3. Colour: a soft version for the masses, and colour dragged along the strokes so hues mix on the sheet.
  const fine = rgb.map((c) => blur(c, w, h, 1.2 * scale)) as [Field, Field, Field];
  const broad = rgb.map((c) => blur(c, w, h, 6 * scale)) as [Field, Field, Field];
  const streak = rgb.map((c) => dragAlong(c, flow, w, h, look.reach * 0.7 * scale)) as [Field, Field, Field];
  const edges = stage >= 2 ? contours(lum, flow, w, h, Math.max(1, 1.8 * scale), 8 * scale) : null;

  const grip = clamp(look.tooth + tune.grain / 200, 0, 1);
  const satur = look.sat * 2 ** (tune.color / 100);
  const warm = tune.warm / 100;
  const lineAmt = look.edge * 2 ** (tune.line / 100);

  // Colour per channel, before paper and pressure are applied.
  const col: [Field, Field, Field] = [new Float32Array(n), new Float32Array(n), new Float32Array(n)];
  for (let i = 0; i < n; i++) {
    const d = dark[i];
    const detail = stage === 1 ? 0 : clamp(tune.detail / 100) * 0.5;
    const local = stage === 1 ? 0 : stage === 2 ? look.blend * 0.5 : look.blend;
    // Stroke-scale contrast: strokes read as strokes, not as noise.
    const r = [0, 0, 0];
    for (let c = 0; c < 3; c++) {
      const base = stage === 1 ? broad[c][i] : stage === 2 ? broad[c][i] * (1 - local) + fine[c][i] * local : fine[c][i] * (1 - local) + streak[c][i] * local;
      r[c] = base * (1 - detail) + fine[c][i] * detail;
    }
    const mean = (r[0] + r[1] + r[2]) / 3;
    for (let c = 0; c < 3; c++) {
      let v = mean + (r[c] - mean) * satur;
      // Shadows are worked with a deeper hue, and warm lights and cool shadows as the palette asks.
      v *= 1 - 0.1 * d * (stage >= 3 ? 1 : 0.5);
      v += (c === 0 ? warm : c === 2 ? -warm : 0) * 0.05 * (1 - d);
      col[c][i] = clamp(v) * 255;
    }
  }

  // 4. Deposit: how much pastel the tooth catches in each place.
  const out: [Field, Field, Field] = [new Float32Array(n), new Float32Array(n), new Float32Array(n)];
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i++) {
      const d = dark[i];
      // How hard the stick is pressed: little in the lights, firmly in the darks.
      let reach: number;
      if (stage === 1) reach = 0.26 + 0.14 * d;
      else if (stage === 2) reach = 0.5 + 0.3 * d;
      else if (stage === 3) reach = 0.66 + 0.24 * d;
      else reach = 0.78 + 0.22 * d - 0.3 * smooth(0.7, 1, 1 - d);
      reach *= 0.8 + 0.4 * press[i] * look.press;

      // The tooth decides which strokes catch. Blended work loses most of that, so the sheet stays smooth.
      const g = grip * (0.6 * marks[i] + 0.4 * tooth[i]) + (1 - grip) * 0.5;
      const soft = 0.06 + 0.06 * reach + 0.22 * (1 - grip);
      let deposit = smooth(1 - reach - soft, 1 - reach + soft, g);
      if (cross) deposit = Math.max(deposit, 0.4 * smooth(0.6, 0.9, d) * smooth(0.4, 0.8, cross[i]));
      // Dark pastel is pressed so hard that the paper barely shows through; the tooth only breaks the edge of the dark.
      deposit = Math.max(deposit, smooth(0.45, 0.8, d) * (0.88 + 0.12 * marks[i]));

      // Stage 4: the brightest lights are laid on thick, with a pale hue, over the paper.
      let pigment: [number, number, number] = [col[0][i], col[1][i], col[2][i]];
      if (stage === 4) {
        const light = smooth(0.8, 0.97, 1 - d);
        if (light > 0) {
          for (let c = 0; c < 3; c++) pigment[c] += (255 - pigment[c]) * 0.45 * light;
          deposit = Math.max(deposit, light * (0.8 + 0.2 * tooth[i]));
        }
      }

      // Lines where the form turns, darker than the pigment around them.
      const line = edges ? clamp(edges[i] * lineAmt * (stage === 4 ? 1 : 0.6)) : 0;
      for (let c = 0; c < 3; c++) {
        let v = PAPER[c] * (1 - deposit) + pigment[c] * deposit;
        v = v * (1 - 0.5 * line) + pigment[c] * 0.35 * 0.5 * line;
        out[c][i] = v;
      }
    }
  }

  // 5. Blended: the strokes are rubbed together, so colour moves between neighbours.
  if (look.blend >= 0.5 && stage >= 3) {
    for (let c = 0; c < 3; c++) {
      const soft = blur(out[c] as Field, w, h, 1.5 * scale);
      for (let i = 0; i < n; i++) out[c][i] = out[c][i] * 0.5 + soft[i] * 0.5;
    }
  }

  const result = new Uint8ClampedArray(n * 4);
  for (let i = 0, k = 0; i < n; i++, k += 4) {
    result[k] = out[0][i];
    result[k + 1] = out[1][i];
    result[k + 2] = out[2][i];
    result[k + 3] = 255;
  }
  return result;
}
