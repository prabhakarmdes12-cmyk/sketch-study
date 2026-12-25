import { blur, clamp, contours, detailMap, dragAlong, even, flatten, hatching, mix, noiseField, quantile, readRgb, smooth, strokeField, type Field, type PaintStage } from "./paint-kit";
import { DEFAULT_TUNE, type PaintTune } from "./paint-tune";

/**
 * Paints a photo as a watercolour, the way a painter builds one up: a pencil drawing, then
 * transparent glazes laid one over another from light to dark. Each glaze has its own shape,
 * so pigment gathers at its edge, blooms where it was wet, and settles in the paper's hollows.
 * Pure pixel work, so it runs in the worker and in Node.
 */
export type WashStyle = "loose" | "balanced" | "fine" | "wet" | "layers" | "dry" | "ink";

export const WASH_STYLES: { value: WashStyle; label: string; hint: string }[] = [
  { value: "loose", label: "Loose", hint: "Big wet washes that fade into bare paper" },
  { value: "balanced", label: "Balanced", hint: "Soft background, clear face" },
  { value: "fine", label: "Fine", hint: "Small washes, more detail, painted to the edge" },
  { value: "wet", label: "Wet-in-wet", hint: "Color dropped on wet paper. Edges melt and only a few places stay sharp" },
  { value: "layers", label: "Layers", hint: "Flat shapes with crisp edges, each one dry before the next" },
  { value: "dry", label: "Dry brush", hint: "Little water on rough paper, so white sparkles through the strokes" },
  { value: "ink", label: "Ink & wash", hint: "A lively pen line first, then a few loose colors over it" },
];

export const WASH_STEPS: Record<PaintStage, { label: string; hint: string }> = {
  1: { label: "First wash", hint: "A light pencil drawing, then one pale wash. Leave the brightest lights as bare paper." },
  2: { label: "Local color", hint: "When it is dry, give each thing its own color. Two or three flat washes, nothing dark." },
  3: { label: "Shadows", hint: "Join the shadows into big shapes and paint each one in a single pass." },
  4: { label: "Darks and details", hint: "Thick, creamy paint for the darkest places. Small brush for eyes, lips and hair, then stop." },
};

type Look = { flat: number; keep: number; wobble: number; fade: number; wet: number; pencil: number; spray: number; dry?: number; melt?: number; ink?: boolean; steps?: PaintTune["steps"] };
const LOOK: Record<WashStyle, Look> = {
  loose: { flat: 20, keep: 0.6, wobble: 5, fade: 1, wet: 1, pencil: 0.5, spray: 1 },
  balanced: { flat: 13, keep: 0.85, wobble: 3, fade: 0.62, wet: 0.7, pencil: 0.4, spray: 0.4 },
  fine: { flat: 7, keep: 1, wobble: 1.6, fade: 0.12, wet: 0.4, pencil: 0.3, spray: 0 },
  wet: { flat: 28, keep: 0.5, wobble: 8, fade: 0.85, wet: 1.9, pencil: 0.22, spray: 0.7, melt: 1 },
  layers: { flat: 15, keep: 0.8, wobble: 2.4, fade: 0.3, wet: 0, pencil: 0.18, spray: 0, steps: 5 },
  dry: { flat: 10, keep: 0.9, wobble: 2.4, fade: 1.05, wet: 0.12, pencil: 0.4, spray: 0.2, dry: 1 },
  ink: { flat: 20, keep: 0.3, wobble: 6, fade: 0.95, wet: 0.85, pencil: 1, spray: 0.8, ink: true },
};

/** How much paint has gone on where each glaze begins. A painter works from the first to the last. */
const GLAZES = [0.05, 0.17, 0.32, 0.52, 0.8, 1.15, 1.6];
const GLAZES_IN: Record<PaintStage, number> = { 1: 1, 2: 3, 3: 5, 4: 7 };

/** The same, for a picture kept to a few values: where each wash starts and how much paint it lays. */
const FEW: Record<2 | 3 | 4 | 5, [start: number, paint: number][]> = {
  2: [[0.6, 1.25]],
  3: [[0.3, 0.52], [0.92, 1.05]],
  4: [[0.2, 0.32], [0.55, 0.5], [1.08, 0.9]],
  5: [[0.13, 0.2], [0.38, 0.32], [0.74, 0.46], [1.2, 0.8]],
};
/** The part of those washes that is on the paper at each stage. */
const PART_IN: Record<PaintStage, number> = { 1: 0.2, 2: 0.45, 3: 0.75, 4: 1 };

const PAPER = [252, 249, 241];

/** How strongly a paint holds back red, green and blue, next to its overall strength. */
const SEPIA = [0.7, 1.04, 1.5];
const INDIGO = [1.4, 1, 0.7];
const SIENNA = [0.42, 1.12, 1.85];
const ULTRAMARINE = [1.55, 1.1, 0.42];

function repaint(absorb: number[], much: number, pigments: PaintTune["pigments"]): number[] {
  if (pigments === "photo") return absorb;
  if (pigments === "sepia") return SEPIA;
  if (pigments === "indigo") return INDIGO;
  const between = (a: number[], b: number[], t: number) => a.map((v, c) => v + (b[c] - v) * t);
  // Below 0 the color leans to red and yellow, above 0 to blue.
  const cool = (absorb[0] - absorb[2]) / 2;
  if (pigments === "two") return between(SIENNA, ULTRAMARINE, smooth(-0.95, 0.6, cool));
  // Deep shadows on warm things go cooler and lights go warmer.
  if (pigments === "light") return between(between(absorb, [0.45, 0.95, 1.6], 0.42 * smooth(0.75, 0.1, much)), [1.22, 1.16, 0.62], 0.52 * smooth(0.45, 1.3, much));
  // Ochre, red and black can only make a gray or an olive out of blue and green.
  return between(absorb, [1.03, 1, clamp(absorb[2], 0.93, 1.25)], smooth(-0.1, 0.12, absorb[0] - absorb[1]));
}

function warp(src: Field, dx: Field, dy: Field, w: number, h: number): Field {
  const out = new Float32Array(src.length);
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i++) {
      const px = clamp(x + dx[i], 0, w - 1.001);
      const py = clamp(y + dy[i], 0, h - 1.001);
      const x0 = px | 0;
      const y0 = py | 0;
      const tx = px - x0;
      const ty = py - y0;
      const k = y0 * w + x0;
      const below = h > 1 ? w : 0;
      const right = w > 1 ? 1 : 0;
      const top = src[k] + (src[k + right] - src[k]) * tx;
      const low = src[k + below] + (src[k + below + right] - src[k + below]) * tx;
      out[i] = top + (low - top) * ty;
    }
  }
  return out;
}

/** Drops flicked from the brush: a few small dots outside the painted part. */
function sprayDrops(w: number, h: number, scale: number, amount: number): Field {
  const out = new Float32Array(w * h);
  let seed = 7919;
  const next = () => {
    seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  for (let k = 0; k < 46 * amount; k++) {
    // Drops fall in loose groups near the sides.
    const side = next() < 0.5 ? next() * 0.26 : 1 - next() * 0.26;
    const cx = side * w;
    const cy = next() * h;
    const r = (0.8 + 4.2 * next() ** 4) * scale;
    for (let y = Math.max(0, Math.floor(cy - r - 1)); y <= Math.min(h - 1, cy + r + 1); y++) {
      for (let x = Math.max(0, Math.floor(cx - r - 1)); x <= Math.min(w - 1, cx + r + 1); x++) {
        const d = Math.hypot(x - cx, y - cy) / r;
        out[y * w + x] = Math.max(out[y * w + x], smooth(1.08, 0.86, d) * (0.6 + 0.4 * d));
      }
    }
  }
  return out;
}

export function paintWatercolor(data: Uint8ClampedArray, w: number, h: number, style: WashStyle, stage: PaintStage = 4, tune: PaintTune = DEFAULT_TUNE): Uint8ClampedArray<ArrayBuffer> {
  const by = (v: number) => v / 100;
  const look = { ...LOOK[style] };
  look.wet = Math.max(0, look.wet * (1 + 0.9 * by(tune.water)) + 0.55 * by(tune.water));
  look.wobble *= 1 + 0.5 * by(tune.water);
  look.flat *= 2 ** -by(tune.detail);
  look.keep = clamp(look.keep + 0.45 * by(tune.detail));
  look.pencil *= 1 + by(tune.line) * (tune.line > 0 ? 1.6 : 1);
  const dryBrush = clamp((look.dry ?? 0) + 0.8 * Math.max(0, -by(tune.water)));
  const melt = clamp((look.melt ?? 0) + 0.7 * by(tune.water));
  const grain = 1 + by(tune.grain) * (tune.grain > 0 ? 1.15 : 1);
  const few = tune.steps || look.steps;
  const scale = Math.max(w, h) / 1000;
  const n = w * h;
  const { rgb, lum } = readRgb(data, n);
  const detail = detailMap(lum, w, h, scale);

  // 1. Two versions of the photo: broad flat areas, and small shapes for eyes, hands and lace.
  const once = flatten([...rgb, lum], lum, w, h, look.flat * scale, 0.008);
  const [fr, fg, fb, fl] = flatten(once, once[3], w, h, look.flat * 0.8 * scale, 0.004);
  const [sr, sg, sb, sl] = flatten([...rgb, lum], lum, w, h, 2.4 * scale, 0.0008);

  // 2. A hand-held brush never leaves a ruler edge.
  const reach = look.wobble * 2 * scale;
  const pushX = mix([[noiseField(w, h, 30 * scale, 3), 0.6], [noiseField(w, h, 9 * scale, 4), 0.4]]);
  const pushY = mix([[noiseField(w, h, 30 * scale, 7), 0.6], [noiseField(w, h, 9 * scale, 8), 0.4]]);
  for (let i = 0; i < n; i++) {
    const free = reach * (1 - 0.85 * detail[i]);
    pushX[i] = (pushX[i] - 0.5) * free;
    pushY[i] = (pushY[i] - 0.5) * free;
  }
  const paint = [fr, fg, fb, fl].map((c) => warp(c, pushX, pushY, w, h));

  // On wet paper the color itself runs, except where the painter waited for a dry edge.
  const runs = new Float32Array(n);
  if (melt) {
    const far = paint.map((c) => blur(c, w, h, 17 * scale));
    for (let i = 0; i < n; i++) {
      runs[i] = melt * smooth(0.72, 0.18, detail[i]);
      for (let c = 0; c < 4; c++) paint[c][i] += (far[c][i] - paint[c][i]) * runs[i];
    }
  }

  // 3. Watercolour is a light medium, so a dark photo is painted with more water.
  const lo = quantile(lum, 0.01);
  const top = quantile(lum, 0.985);
  const hi = Math.max(lo + 0.2, top + 0.3 * Math.max(0, 0.9 - top));
  const middle = clamp((quantile(lum, 0.5) - lo) / (hi - lo), 0.05, 0.95);
  const water = clamp(Math.log(0.6) / Math.log(middle), 0.6, 1.02);
  /** Paint needed for a tone: 0 is bare paper, about 2 is the thickest dark. */
  const need = (l: number) => {
    const t = clamp((l - lo * 0.6) / (hi - lo * 0.6), 0.02, 1);
    const plain = Math.min(2.15, Math.max(0, -Math.log(t) * water - 0.04) * 1.02);
    if (!tune.dark && !tune.contrast) return plain;
    // Contrast opens the lights and deepens the darks around a middle gray.
    return Math.min(2.7, 0.62 * (plain / 0.62) ** (2 ** (0.9 * by(tune.contrast))) * 2 ** (1.1 * by(tune.dark)));
  };

  const wander = mix([[noiseField(w, h, 80 * scale, 11), 0.55], [noiseField(w, h, 26 * scale, 12), 0.3], [noiseField(w, h, 8 * scale, 13), 0.15]]);
  const pools = mix([[noiseField(w, h, 170 * scale, 21), 0.5], [noiseField(w, h, 60 * scale, 22), 0.32], [noiseField(w, h, 19 * scale, 23), 0.18]]);
  const wetness = noiseField(w, h, 110 * scale, 25);
  const hue = mix([[noiseField(w, h, 140 * scale, 27), 0.6], [noiseField(w, h, 42 * scale, 28), 0.4]]);
  const tooth = mix([[noiseField(w, h, Math.max(1.5, 2 * scale), 31), 0.45], [noiseField(w, h, Math.max(2.4, 4.4 * scale), 32), 0.55]]);
  const brush = mix([[hatching(w, h, -0.42, 60 * scale, 340 * scale, 44), 0.3], [noiseField(w, h, 190 * scale, 41), 0.5], [wander, 0.2]]);

  // Skin keeps its own depth and stays even. Extra water or loose blotches would change the person.
  const skin = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const [r, g, b] = [fr[i], fg[i], fb[i]];
    const warm = (r - b) / (r + 0.02);
    skin[i] = smooth(0.12, 0.3, warm) * smooth(0.95, 0.8, warm) * smooth(0.02, 0.1, (r - g) / (r + 0.02)) * smooth(0.0, 0.06, g - b) * smooth(0.08, 0.2, r);
  }

  // 4. Where the paint stops: the background runs out in brush strokes before the sheet ends.
  const cover = new Float32Array(n);
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i++) {
      const edge = Math.min(x, y, w - 1 - x, h - 1 - y) / (Math.min(w, h) * 0.5);
      const line = edge + (brush[i] - 0.5) * 0.66 * look.fade + (tooth[i] - 0.5) * 0.05 + detail[i] * 0.1 - 0.13 * look.fade;
      cover[i] = look.fade < 0.2 ? smooth(0.018, 0.028, edge + (wander[i] - 0.5) * 0.02) : smooth(0, 0.035 + 0.12 * wetness[i] * wetness[i], line);
    }
  }

  // 5. Glazes, light to dark. A wet edge spreads, a dry edge is crisp and holds a dark rim.
  const goal = new Float32Array(n);
  const small = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const calm = 1 - detail[i];
    small[i] = need(sl[i]);
    // Only true whites stay bare. Skin and sky get at least a breath of color.
    const tint = Math.max(fr[i], fg[i], fb[i]) - Math.min(fr[i], fg[i], fb[i]);
    const least = 0.2 * smooth(0.05, 0.2, tint) + 0.1 * skin[i];
    small[i] = Math.max(small[i], least * smooth(0.985, 0.8, sl[i]));
    const flat = Math.max(need(paint[3][i]), least);
    // Faces in deep shade have small steps in tone, so they follow the photo more closely.
    const drawn = Math.max(clamp(detail[i] * 1.15), 0.75 * smooth(0.34, 0.12, fl[i]), 0.35 * skin[i]) * look.keep;
    const shaped = flat + (small[i] - flat) * drawn * (stage === 4 ? 1 : 0.5);
    goal[i] = shaped * (1 - 0.16 * look.fade * calm * (1 - skin[i]) + 0.22 * skin[i]) + (wander[i] - 0.5) * (0.05 + 0.12 * calm) * (1 - 0.6 * skin[i]);
  }
  const depth = new Float32Array(n);
  const rim = new Float32Array(n);
  const washes: [start: number, paint: number][] = few
    ? FEW[few].slice(0, Math.max(1, Math.round(FEW[few].length * PART_IN[stage])))
    : GLAZES.slice(0, GLAZES_IN[stage]).map((from, k) => {
        const paint = (GLAZES[k + 1] ?? 2.1 + 0.6 * Math.max(0, by(tune.dark))) - from;
        return [from + paint * 0.35, paint];
      });
  for (let k = 0; k < washes.length; k++) {
    const [start, step] = washes[k];
    const shape = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const soft = step * ((few ? 0.07 : 0.12) + (k < 3 ? 0.95 : 0.4) * look.wet * smooth(0.5, 0.85, wetness[i]) * (1 - detail[i]) * (1 - 0.7 * skin[i]) + 0.9 * runs[i] + (few ? 0.05 : 0.32) * detail[i]);
      shape[i] = smooth(start - soft, start + soft, goal[i]) * cover[i];
    }
    const spread = blur(shape, w, h, 2.6 * scale);
    for (let i = 0; i < n; i++) {
      depth[i] += shape[i] * step;
      rim[i] += (1 - 0.85 * runs[i]) * Math.max(0, shape[i] - spread[i]) * shape[i] * (0.22 + 0.5 * step);
    }
  }

  // 6. The pencil drawing under it all, and a few drops off the brush.
  const flow = strokeField(lum, w, h, scale, -0.9, 0.95);
  const pencil = contours(stage === 1 ? once[3] : lum, flow, w, h, Math.max(1, (look.ink ? 0.95 : 1.05) * scale), (look.ink ? 12 : 9) * scale);
  const drops = look.spray && stage >= 3 ? sprayDrops(w, h, scale, look.spray) : null;
  const streak = dragAlong(tooth, flow, w, h, 5 * scale);
  // Bristles leave long thin gaps along the stroke, and the paper's grain breaks them up.
  const bristle = dryBrush ? even(mix([[even(dragAlong(noiseField(w, h, Math.max(1.4, 1.9 * scale), 61), flow, w, h, 8 * scale)), 0.52], [even(noiseField(w, h, Math.max(1.2, 1.7 * scale), 62)), 0.48]])) : null;
  const dropColor = [fr, fg, fb].map((c) => quantile(c, 0.4));

  const bloomWidth = 0.011 * (1 + 3.2 * melt);
  const vividness = 1 + by(tune.color) * (tune.color > 0 ? 0.6 : 0.95);
  const LINE = look.ink ? [0.9, 0.89, 0.86] : [0.62, 0.6, 0.56];
  const out = new Uint8ClampedArray(n * 4);
  const last = GLAZES[GLAZES_IN[stage]] ?? 9;
  // With few values the washes must stay flat, so small forms are not modelled on top.
  const model = few ? 0 : stage === 4 ? 1 : 0.35;
  for (let i = 0; i < n; i++) {
    const d = detail[i];
    const calm = 1 - d;
    // Small forms are modelled a little more closely than flat glazes can manage.
    const close = Math.min(small[i] * (1 + 0.22 * skin[i]), last) * cover[i];
    let much = depth[i] + (close - depth[i]) * clamp(Math.max(d * 0.75, 0.55 * smooth(0.34, 0.12, fl[i]), 0.3 * skin[i]) * look.keep + (style === "fine" ? 0.2 : 0)) * model;

    // Uneven water: pale where it pushed the pigment away, with a thin dark line where it stopped.
    const mid = smooth(0.04, 0.3, much) * smooth(2.4, 0.7, much);
    const flood = (pools[i] - 0.5) * (0.25 + 1.15 * calm * look.wet) * mid * (1 - 0.72 * skin[i]) * smooth(1.9, 0.6, small[i]) * (few ? 0.5 : 1);
    const bloom = Math.exp(-(((pools[i] - 0.57) / bloomWidth) ** 2)) * (0.0014 / bloomWidth) * calm * calm * look.wet * mid * (1 - skin[i]);
    much = much * (1 + flood) + rim[i] * (0.55 + 0.6 * calm) + bloom;

    // Heavy pigment sinks into the paper's hollows; a fast brush skips over them.
    const hollow = 0.5 - tooth[i];
    much *= Math.max(0, 1 + (grain * hollow * (0.46 + 0.35 * calm) * (1 - 0.45 * skin[i])) / (1 + 0.7 * much));
    const dry = smooth(0.98, 0.6, cover[i]) * look.fade;
    much *= 1 - dry * smooth(0.5, 0.62, tooth[i]);
    // A nearly dry brush rides over the hollows and leaves them white, less so in the darks.
    if (bristle) {
      const thirst = dryBrush * smooth(1.75, 0.35, much) * (1 - 0.55 * d) * (1 - 0.5 * skin[i]) * (0.12 + 0.95 * smooth(0.36, 0.66, wander[i]));
      much *= 1 - 0.9 * smooth(1 - 0.62 * thirst, 1.06 - 0.5 * thirst, bristle[i]);
    }
    if (much < 0) much = 0;

    // Transparent colour: more paint deepens the hue instead of adding black.
    const own = clamp(d * 1.1) * (stage === 4 ? 1 : 0.6);
    const r = paint[0][i] + (sr[i] - paint[0][i]) * own;
    const g = paint[1][i] + (sg[i] - paint[1][i]) * own;
    const b = paint[2][i] + (sb[i] - paint[2][i]) * own;
    const l = Math.max(0.03, 0.299 * r + 0.587 * g + 0.114 * b);
    const base = Math.max(0.3, -Math.log(clamp(l, 0.03, 0.97)));
    const shift = (hue[i] - 0.5) * 0.24 * (0.35 + 0.65 * calm) * (1 - 0.6 * skin[i]);
    const mixIn = [r, g, b];
    const warm = by(tune.warm) * 0.42;
    const lean = [-shift - warm, 0.1 * -Math.abs(warm), shift + warm];
    const line = stage === 1 ? Math.max(0.55, look.pencil) : look.pencil * (look.ink ? 1 : 1 - 0.5 * smooth(0.5, 1.4, much));
    const lead = clamp((look.ink ? smooth(0.3, 0.85, pencil[i]) * (0.55 + 0.45 * smooth(0.15, 0.5, detail[i])) * (0.2 + 0.8 * cover[i]) : pencil[i]) * line * smooth(0.28, 0.62, streak[i] * 0.7 + pencil[i] * 0.45));
    const drop = drops ? drops[i] * 0.55 * (1 - 0.6 * cover[i]) : 0;
    const shade = 1 - hollow * 0.045 * grain;
    const absorb = repaint(mixIn.map((v) => clamp(-Math.log(clamp(v, 0.012, 0.995)) / base, 0.05, 3.4)), much, tune.pigments);
    for (let c = 0; c < 3; c++) {
      const vivid = 1 + (absorb[c] - 1) * 1.12 * vividness + lean[c];
      let v = Math.exp(-much * Math.max(0.04, vivid));
      v *= 1 - drop * (1 - dropColor[c]);
      v *= 1 - lead * LINE[c];
      out[i * 4 + c] = v * PAPER[c] * shade;
    }
    out[i * 4 + 3] = 255;
  }
  return out;
}
