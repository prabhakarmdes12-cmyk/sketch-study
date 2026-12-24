/**
 * Paints a photo as a watercolour, the way a painter builds one up:
 * flat washes first, then pigment pooling at the wash edges, then paper grain.
 * Pure pixel work, so it runs in the worker and in Node.
 */
export type WashStyle = "loose" | "balanced" | "fine";

export const WASH_STYLES: { value: WashStyle; label: string; hint: string }[] = [
  { value: "loose", label: "Loose", hint: "Big washes, little detail" },
  { value: "balanced", label: "Balanced", hint: "Soft background, clear face" },
  { value: "fine", label: "Fine", hint: "Small washes, more detail" },
];

/** Longest side of the painted picture, in pixels. */
export const WASH_SIZE = 1100;

const STYLE: Record<WashStyle, { big: number; small: number; wobble: number; steps: number; layered: number; keep: number; margin: number }> = {
  loose: { big: 15, small: 3.8, wobble: 4.5, steps: 5, layered: 0.65, keep: 0.86, margin: 20 },
  balanced: { big: 8, small: 2.6, wobble: 2.8, steps: 7, layered: 0.5, keep: 0.95, margin: 12 },
  fine: { big: 4.5, small: 1.6, wobble: 1.6, steps: 9, layered: 0.35, keep: 1, margin: 0 },
};

const clamp = (v: number, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function hash(x: number, y: number, seed: number): number {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

/** Smooth value noise, 0..1, with one lattice cell every `cell` pixels. */
function noiseField(w: number, h: number, cell: number, seed: number): Float32Array {
  const out = new Float32Array(w * h);
  const cols = Math.ceil(w / cell) + 2;
  const rows = Math.ceil(h / cell) + 2;
  const grid = new Float32Array(cols * rows);
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) grid[y * cols + x] = hash(x, y, seed);
  const ease = (t: number) => t * t * (3 - 2 * t);
  for (let y = 0, i = 0; y < h; y++) {
    const gy = Math.floor(y / cell);
    const ty = ease(y / cell - gy);
    for (let x = 0; x < w; x++, i++) {
      const gx = Math.floor(x / cell);
      const tx = ease(x / cell - gx);
      const k = gy * cols + gx;
      const top = grid[k] + (grid[k + 1] - grid[k]) * tx;
      const low = grid[k + cols] + (grid[k + cols + 1] - grid[k + cols]) * tx;
      out[i] = top + (low - top) * ty;
    }
  }
  return out;
}

function mix(fields: [Float32Array, number][]): Float32Array {
  const out = new Float32Array(fields[0][0].length);
  for (const [f, k] of fields) for (let i = 0; i < out.length; i++) out[i] += f[i] * k;
  return out;
}

/** Box blur, run twice so it falls off smoothly. */
function blur(src: Float32Array, w: number, h: number, radius: number): Float32Array {
  const r = Math.max(1, Math.round(radius));
  let a = src;
  for (let pass = 0; pass < 2; pass++) {
    const across = new Float32Array(a.length);
    for (let y = 0; y < h; y++) {
      const row = y * w;
      let sum = 0;
      for (let x = -r; x <= r; x++) sum += a[row + clamp(x, 0, w - 1)];
      for (let x = 0; x < w; x++) {
        across[row + x] = sum / (2 * r + 1);
        sum += a[row + Math.min(w - 1, x + r + 1)] - a[row + Math.max(0, x - r)];
      }
    }
    const down = new Float32Array(a.length);
    for (let x = 0; x < w; x++) {
      let sum = 0;
      for (let y = -r; y <= r; y++) sum += across[clamp(y, 0, h - 1) * w + x];
      for (let y = 0; y < h; y++) {
        down[y * w + x] = sum / (2 * r + 1);
        sum += across[Math.min(h - 1, y + r + 1) * w + x] - across[Math.max(0, y - r) * w + x];
      }
    }
    a = down;
  }
  return a;
}

type Rgb = [Float32Array, Float32Array, Float32Array];

function luminance([r, g, b]: Rgb): Float32Array {
  const out = new Float32Array(r.length);
  for (let i = 0; i < out.length; i++) out[i] = 0.299 * r[i] + 0.587 * g[i] + 0.114 * b[i];
  return out;
}

/** Running sums, so the mean of any rectangle costs four reads. */
function table(src: Float32Array, w: number, h: number, squared = false): Float64Array {
  const W = w + 1;
  const t = new Float64Array(W * (h + 1));
  for (let y = 0; y < h; y++) {
    let row = 0;
    for (let x = 0; x < w; x++) {
      const v = src[y * w + x];
      row += squared ? v * v : v;
      t[(y + 1) * W + x + 1] = t[y * W + x + 1] + row;
    }
  }
  return t;
}

/**
 * Flat washes that stop at edges (Kuwahara): each pixel takes the colour of the
 * calmest squares around it, so texture melts away and outlines stay.
 */
function washes(rgb: Rgb, w: number, h: number, radius: number): Rgb {
  const r = Math.max(1, Math.round(radius));
  const W = w + 1;
  const lum = luminance(rgb);
  const [tr, tg, tb] = rgb.map((c) => table(c, w, h));
  const tl = table(lum, w, h);
  const tq = table(lum, w, h, true);
  const out: Rgb = [new Float32Array(w * h), new Float32Array(w * h), new Float32Array(w * h)];
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i++) {
      let sr = 0;
      let sg = 0;
      let sb = 0;
      let total = 0;
      for (let q = 0; q < 4; q++) {
        const x0 = Math.max(0, q & 1 ? x : x - r);
        const x1 = Math.min(w, (q & 1 ? x + r : x) + 1);
        const y0 = Math.max(0, q & 2 ? y : y - r);
        const y1 = Math.min(h, (q & 2 ? y + r : y) + 1);
        const n = (x1 - x0) * (y1 - y0);
        const a = y0 * W + x0;
        const b = y0 * W + x1;
        const c = y1 * W + x0;
        const d = y1 * W + x1;
        const mean = (tl[d] - tl[b] - tl[c] + tl[a]) / n;
        const variance = Math.max(0, (tq[d] - tq[b] - tq[c] + tq[a]) / n - mean * mean);
        const calm = 1 / (1e-5 + variance);
        const weight = (calm * calm * calm) / n;
        sr += (tr[d] - tr[b] - tr[c] + tr[a]) * weight;
        sg += (tg[d] - tg[b] - tg[c] + tg[a]) * weight;
        sb += (tb[d] - tb[b] - tb[c] + tb[a]) * weight;
        total += weight * n;
      }
      out[0][i] = sr / total;
      out[1][i] = sg / total;
      out[2][i] = sb / total;
    }
  }
  return out;
}

/** 0 in calm areas, 1 where the photo has fine structure such as eyes, hands and lace. */
function detailMap(lum: Float32Array, w: number, h: number, scale: number): Float32Array {
  const soft = blur(lum, w, h, 1.5 * scale);
  const grad = new Float32Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      grad[i] = Math.hypot(soft[i + 1] - soft[i - 1], soft[i + w] - soft[i - w]);
    }
  }
  const wide = blur(grad, w, h, 9 * scale);
  const sample: number[] = [];
  for (let i = 0; i < wide.length; i += 37) sample.push(wide[i]);
  sample.sort((a, b) => a - b);
  const low = sample[Math.floor(sample.length * 0.45)] ?? 0;
  const high = Math.max(low + 1e-4, sample[Math.floor(sample.length * 0.88)] ?? 1);
  for (let i = 0; i < wide.length; i++) wide[i] = smooth(low, high, wide[i]);
  return blur(wide, w, h, 12 * scale);
}

function sample(src: Float32Array, w: number, h: number, x: number, y: number): number {
  const cx = clamp(x, 0, w - 1.001);
  const cy = clamp(y, 0, h - 1.001);
  const x0 = Math.floor(cx);
  const y0 = Math.floor(cy);
  const tx = cx - x0;
  const ty = cy - y0;
  const i = y0 * w + x0;
  const right = x0 + 1 < w ? 1 : 0;
  const below = y0 + 1 < h ? w : 0;
  const top = src[i] + (src[i + right] - src[i]) * tx;
  const low = src[i + below] + (src[i + below + right] - src[i + below]) * tx;
  return top + (low - top) * ty;
}

export function paintWatercolor(data: Uint8ClampedArray, w: number, h: number, style: WashStyle): Uint8ClampedArray<ArrayBuffer> {
  const set = STYLE[style];
  const scale = Math.max(w, h) / 1000;
  const n = w * h;
  const photo: Rgb = [new Float32Array(n), new Float32Array(n), new Float32Array(n)];
  for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) photo[c][i] = data[i * 4 + c] / 255;

  // 1. Two sets of washes: broad for calm areas, small where the drawing matters.
  const detail = detailMap(luminance(photo), w, h, scale);
  for (let i = 0; i < n; i++) detail[i] *= set.keep;
  const small = washes(photo, w, h, set.small * scale);
  const broad = washes(washes(photo, w, h, set.big * scale), w, h, set.big * 0.7 * scale);

  // 2. A hand-held brush never leaves a ruler edge, so nudge the edges a little.
  const pushX = mix([[noiseField(w, h, 26 * scale, 3), 0.65], [noiseField(w, h, 9 * scale, 4), 0.35]]);
  const pushY = mix([[noiseField(w, h, 26 * scale, 7), 0.65], [noiseField(w, h, 9 * scale, 8), 0.35]]);
  const paint: Rgb = [new Float32Array(n), new Float32Array(n), new Float32Array(n)];
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i++) {
      const reach = set.wobble * 2 * scale * (1 - 0.8 * detail[i]);
      const sx = x + (pushX[i] - 0.5) * reach;
      const sy = y + (pushY[i] - 0.5) * reach;
      for (let c = 0; c < 3; c++) {
        const wide = sample(broad[c], w, h, sx, sy);
        paint[c][i] = wide + (sample(small[c], w, h, sx, sy) - wide) * detail[i];
      }
    }
  }

  // 3. Layered washes: tones settle into a few steps, with wandering borders.
  const drift = mix([[noiseField(w, h, 60 * scale, 11), 0.6], [noiseField(w, h, 18 * scale, 12), 0.4]]);
  const lum = luminance(paint);
  // Watercolour is a light medium, so a dark photo is painted with more water.
  const tones: number[] = [];
  for (let i = 0; i < n; i += 41) tones.push(lum[i]);
  tones.sort((a, b) => a - b);
  const middle = clamp(tones[Math.floor(tones.length / 2)] ?? 0.5, 0.05, 0.9);
  const thin = clamp(Math.log(0.52) / Math.log(middle), 0.62, 0.82);
  for (let i = 0; i < n; i++) {
    const l = lum[i];
    const v = clamp(l + (drift[i] - 0.5) * 0.03) * set.steps;
    const base = Math.floor(v);
    const stepped = (base + 0.5 + 0.5 * Math.tanh((v - base - 0.5) * 3.4)) / set.steps;
    let tone = l + (stepped - l) * set.layered * (1 - 0.55 * detail[i]);
    // Transparent paint: the lights are bare paper and the darks never turn to solid black.
    // The extra water goes into calm areas and dull colour. Skin keeps its own depth.
    const colour = Math.max(paint[0][i], paint[1][i], paint[2][i]) - Math.min(paint[0][i], paint[1][i], paint[2][i]);
    const warm = smooth(0.02, 0.12, paint[0][i] - paint[2][i]) * smooth(0.06, 0.16, colour);
    const water = thin + (0.92 - thin) * Math.max(0.75 * warm, 0.55 * detail[i]);
    tone = 0.07 + 0.93 * Math.pow(clamp(tone), water);
    tone += (1 - tone) * smooth(0.76, 0.97, tone) * 0.8;
    // Colour stays with the tone; middle tones carry the most pigment.
    const rich = 1 + 0.1 * tone * (1 - tone) * 4 - 0.6 * smooth(0.85, 1, tone);
    const lift = l > 0.02 ? Math.min(2.1, tone / l) : 1;
    // Strong colour is held back a little, so skin and turbans glow without turning neon.
    const strong = Math.max(paint[0][i], paint[1][i], paint[2][i]) - Math.min(paint[0][i], paint[1][i], paint[2][i]);
    const hold = ((0.6 + 0.4 * lift) * rich) / (1 + 0.42 * strong * strong);
    for (let c = 0; c < 3; c++) paint[c][i] = clamp(tone + hold * (paint[c][i] - l));
  }

  // 4. Pigment density: pooling on the dark side of an edge, uneven water, grain in the paper.
  const wet = luminance(paint);
  const near = blur(wet, w, h, 2.2 * scale);
  const far = blur(wet, w, h, 7 * scale);
  const pools = mix([[noiseField(w, h, 130 * scale, 21), 0.5], [noiseField(w, h, 48 * scale, 22), 0.3], [noiseField(w, h, 17 * scale, 23), 0.2]]);
  const tooth = mix([[noiseField(w, h, Math.max(1.6, 2.1 * scale), 31), 0.6], [noiseField(w, h, Math.max(2.6, 4.6 * scale), 32), 0.4]]);
  const out = new Uint8ClampedArray(n * 4);
  const paper = [253, 250, 243];
  const ragged = mix([[noiseField(w, h, 70 * scale, 41), 0.6], [noiseField(w, h, 20 * scale, 42), 0.3], [noiseField(w, h, 5 * scale, 43), 0.1]]);
  const margin = set.margin * scale;
  for (let i = 0; i < n; i++) {
    const l = wet[i];
    const calm = 1 - detail[i];
    const rim = clamp(near[i] - l, 0, 0.2) * 3.4 + clamp(far[i] - l, 0, 0.2) * 1.3;
    // A bloom: the thin dark line water leaves where it stops spreading.
    const bloom = Math.exp(-Math.pow((pools[i] - 0.56) / 0.012, 2)) * 0.16 * calm * calm * smooth(0.3, 0.6, l);
    // Uneven water belongs in backgrounds and pale cloth. On dark skin it would look like blotches.
    const water = (pools[i] - 0.5) * (0.12 + 0.8 * calm * calm) * (0.3 + 0.7 * smooth(0.2, 0.6, l));
    const grain = (0.5 - tooth[i]) * (0.2 + 0.35 * smooth(0.95, 0.35, l));
    // The paint stops short of the sheet's edge and leaves a hand-painted border.
    const x = i % w;
    const y = (i - x) / w;
    const inside = Math.min(x, y, w - 1 - x, h - 1 - y) - margin * (0.25 + 1.5 * ragged[i]);
    const covered = margin ? smooth(-0.8 * scale, 1.2 * scale, inside) : 1;
    const dried = margin ? 0.35 * Math.exp(-Math.pow((inside - 2 * scale) / (2 * scale), 2)) : 0;
    const density = rim + bloom + water + grain + dried;
    const shade = 1 - (0.5 - tooth[i]) * 0.035;
    for (let c = 0; c < 3; c++) {
      const v = paint[c][i];
      const painted = clamp(v - v * (1 - v) * density);
      out[i * 4 + c] = (1 + (painted - 1) * covered) * paper[c] * shade;
    }
    out[i * 4 + 3] = 255;
  }
  return out;
}
