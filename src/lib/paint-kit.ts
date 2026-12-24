/**
 * Shared parts of the watercolour and charcoal engines: noise, blurs, edge-keeping
 * smoothing, and strokes that follow the form. Pure number work, for the worker and Node.
 */
export type Field = Float32Array<ArrayBuffer>;

/** How far the picture has got: 1 is the first lines, 4 is the finished piece. */
export type PaintStage = 1 | 2 | 3 | 4;
/** Longest side of a painted or drawn picture, in pixels. */
export const PAINT_SIZE = 1100;
export const PAINT_STAGES: PaintStage[] = [1, 2, 3, 4];

export const clamp = (v: number, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
export const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function hash(x: number, y: number, seed: number): number {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

/** Smooth value noise, 0..1, with one lattice cell every `cell` pixels. */
export function noiseField(w: number, h: number, cell: number, seed: number): Field {
  const out = new Float32Array(w * h);
  const cols = Math.ceil(w / cell) + 2;
  const rows = Math.ceil(h / cell) + 2;
  const grid = new Float32Array(cols * rows);
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) grid[y * cols + x] = hash(x, y, seed);
  const ease = (t: number) => t * t * (3 - 2 * t);
  // The horizontal weights repeat on every row, so they are worked out once.
  const cellX = new Int32Array(w);
  const partX = new Float32Array(w);
  for (let x = 0; x < w; x++) {
    cellX[x] = Math.floor(x / cell);
    partX[x] = ease(x / cell - cellX[x]);
  }
  for (let y = 0, i = 0; y < h; y++) {
    const gy = Math.floor(y / cell);
    const ty = ease(y / cell - gy);
    for (let x = 0; x < w; x++, i++) {
      const k = gy * cols + cellX[x];
      const tx = partX[x];
      const top = grid[k] + (grid[k + 1] - grid[k]) * tx;
      const low = grid[k + cols] + (grid[k + cols + 1] - grid[k + cols]) * tx;
      out[i] = top + (low - top) * ty;
    }
  }
  return out;
}

/** Straight strokes in one direction: noise stretched along a slant. */
export function hatching(w: number, h: number, slant: number, wide: number, long: number, seed: number): Field {
  const out = new Float32Array(w * h);
  const cos = Math.cos(slant);
  const sin = Math.sin(slant);
  const far = Math.ceil((w + h) / wide) + 4;
  const SIZE = 1 << 16;
  const random = new Float32Array(SIZE);
  for (let i = 0; i < SIZE; i++) random[i] = hash(i, 0, seed);
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i++) {
      const v = (y * cos - x * sin) / wide + far;
      const row = v | 0;
      const tv = v - row;
      let sum = 0;
      for (let k = 0; k < 2; k++) {
        // Each row of strokes starts at its own place, so ends never line up.
        const u = (x * cos + y * sin) / long + far + random[(row + k) & 1023] * 9;
        const col = u | 0;
        const tu = u - col;
        const at = Math.imul(row + k, 1031);
        const a = random[(at + col) & (SIZE - 1)];
        const b = random[(at + col + 1) & (SIZE - 1)];
        sum += (a + (b - a) * tu * tu * (3 - 2 * tu)) * (k ? tv : 1 - tv);
      }
      out[i] = sum;
    }
  }
  return out;
}

export function mix(fields: [Field, number][]): Field {
  const out = new Float32Array(fields[0][0].length);
  for (const [f, k] of fields) for (let i = 0; i < out.length; i++) out[i] += f[i] * k;
  return out;
}

/** Box blur, run twice so it falls off smoothly. */
export function blur(src: Field, w: number, h: number, radius: number, passes = 2): Field {
  const r = Math.max(1, Math.round(radius));
  const k = 1 / (2 * r + 1);
  let a = src;
  for (let pass = 0; pass < passes; pass++) {
    const across = new Float32Array(a.length);
    for (let y = 0; y < h; y++) {
      const row = y * w;
      let sum = 0;
      for (let x = -r; x <= r; x++) sum += a[row + clamp(x, 0, w - 1)];
      for (let x = 0; x < w; x++) {
        across[row + x] = sum * k;
        sum += a[row + Math.min(w - 1, x + r + 1)] - a[row + Math.max(0, x - r)];
      }
    }
    // Down the page a whole row at a time, which is much kinder to the cache than column by column.
    const down = new Float32Array(a.length);
    const sums = new Float64Array(w);
    for (let y = -r; y <= r; y++) {
      const row = clamp(y, 0, h - 1) * w;
      for (let x = 0; x < w; x++) sums[x] += across[row + x];
    }
    for (let y = 0; y < h; y++) {
      const row = y * w;
      const next = Math.min(h - 1, y + r + 1) * w;
      const last = Math.max(0, y - r) * w;
      for (let x = 0; x < w; x++) {
        down[row + x] = sums[x] * k;
        sums[x] += across[next + x] - across[last + x];
      }
    }
    a = down;
  }
  return a;
}

/** The value below which `part` of the picture lies. */
export function quantile(src: Field, part: number, step = 37): number {
  const picked: number[] = [];
  for (let i = 0; i < src.length; i += step) picked.push(src[i]);
  picked.sort((a, b) => a - b);
  return picked[Math.min(picked.length - 1, Math.floor(picked.length * part))] ?? 0;
}

/** Averages blocks of `by` pixels, for work that doesn't need every one of them. */
function shrink(src: Field, w: number, h: number, by: number): { field: Field; w: number; h: number } {
  const sw = Math.max(1, Math.floor(w / by));
  const sh = Math.max(1, Math.floor(h / by));
  const field = new Float32Array(sw * sh);
  const k = 1 / (by * by);
  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      let sum = 0;
      for (let v = 0; v < by; v++) {
        const row = Math.min(h - 1, y * by + v) * w;
        for (let u = 0; u < by; u++) sum += src[row + Math.min(w - 1, x * by + u)];
      }
      field[y * sw + x] = sum * k;
    }
  }
  return { field, w: sw, h: sh };
}

function enlarge(src: Field, sw: number, sh: number, w: number, h: number, by: number): Field {
  const out = new Float32Array(w * h);
  for (let y = 0, i = 0; y < h; y++) {
    const gy = clamp((y + 0.5) / by - 0.5, 0, sh - 1);
    const y0 = Math.min(sh - 1, gy | 0);
    const y1 = Math.min(sh - 1, y0 + 1) * sw;
    const ty = gy - y0;
    for (let x = 0; x < w; x++, i++) {
      const gx = clamp((x + 0.5) / by - 0.5, 0, sw - 1);
      const x0 = gx | 0;
      const x1 = x0 + 1 < sw ? x0 + 1 : x0;
      const tx = gx - x0;
      const top = src[y0 * sw + x0] + (src[y0 * sw + x1] - src[y0 * sw + x0]) * tx;
      const low = src[y1 + x0] + (src[y1 + x1] - src[y1 + x0]) * tx;
      out[i] = top + (low - top) * ty;
    }
  }
  return out;
}

/**
 * Edge-keeping smoothing (a guided filter): skin, sky and walls melt into flat areas
 * while outlines stay where they are. `guide` decides what counts as an outline.
 */
export function flatten(channels: Field[], guide: Field, w: number, h: number, radius: number, softness: number): Field[] {
  // Wide smoothing is worked out on a smaller copy; only the last step needs every pixel.
  const by = radius >= 12 ? 4 : radius >= 6 ? 2 : 1;
  const small = by === 1 ? { field: guide, w, h } : shrink(guide, w, h, by);
  const g = small.field;
  const [sw, sh, r] = [small.w, small.h, radius / by];
  const n = g.length;
  const mean = blur(g, sw, sh, r, 1);
  const square = new Float32Array(n);
  for (let i = 0; i < n; i++) square[i] = g[i] * g[i];
  const variance = blur(square, sw, sh, r, 1);
  for (let i = 0; i < n; i++) variance[i] = Math.max(0, variance[i] - mean[i] * mean[i]) + softness;
  return channels.map((channel) => {
    const c = by === 1 ? channel : shrink(channel, w, h, by).field;
    const cMean = blur(c, sw, sh, r, 1);
    const both = new Float32Array(n);
    for (let i = 0; i < n; i++) both[i] = c[i] * g[i];
    const slope = blur(both, sw, sh, r, 1);
    const base = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      slope[i] = (slope[i] - cMean[i] * mean[i]) / variance[i];
      base[i] = cMean[i] - slope[i] * mean[i];
    }
    let a = blur(slope, sw, sh, r, 1);
    let b = blur(base, sw, sh, r, 1);
    if (by > 1) {
      a = enlarge(a, sw, sh, w, h, by);
      b = enlarge(b, sw, sh, w, h, by);
    }
    for (let i = 0; i < b.length; i++) b[i] += a[i] * guide[i];
    return b;
  });
}

/** 0 in calm areas, 1 where the photo has fine structure such as eyes, hands and lace. */
export function detailMap(lum: Field, w: number, h: number, scale: number): Field {
  const soft = blur(lum, w, h, 1.5 * scale);
  const grad = new Float32Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      // Eyes see ratios: without this, a face in the dark would count as empty.
      grad[i] = Math.hypot(soft[i + 1] - soft[i - 1], soft[i + w] - soft[i - w]) / (0.22 + soft[i]);
    }
  }
  const wide = blur(grad, w, h, 9 * scale);
  const low = quantile(wide, 0.45);
  const high = Math.max(low + 1e-4, quantile(wide, 0.88));
  for (let i = 0; i < wide.length; i++) wide[i] = smooth(low, high, wide[i]);
  return blur(wide, w, h, 12 * scale);
}

/**
 * The direction a hand would stroke: along the form where the form is clear (hair, folds, a jaw),
 * and at the hand's own slant where it isn't. Stored as unit steps.
 */
export function strokeField(lum: Field, w: number, h: number, scale: number, slant: number, follow: number): { x: Field; y: Field } {
  const n = w * h;
  const soft = blur(lum, w, h, 1.6 * scale);
  const xx = new Float32Array(n);
  const yy = new Float32Array(n);
  const xy = new Float32Array(n);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const gx = soft[i + 1] - soft[i - 1];
      const gy = soft[i + w] - soft[i - w];
      xx[i] = gx * gx;
      yy[i] = gy * gy;
      xy[i] = gx * gy;
    }
  }
  const a = blur(xx, w, h, 5 * scale);
  const b = blur(yy, w, h, 5 * scale);
  const c = blur(xy, w, h, 5 * scale);
  const drift = noiseField(w, h, 120 * scale, 61);
  const strong = new Float32Array(n);
  for (let i = 0; i < n; i++) strong[i] = a[i] + b[i];
  const usual = Math.max(1e-7, quantile(strong, 0.7));
  const outX = new Float32Array(n);
  const outY = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    // Angles are averaged at twice their size, so a line and its opposite count as the same line.
    const cos = a[i] - b[i];
    const sin = 2 * c[i];
    const size = Math.hypot(cos, sin);
    const clear = follow * (size / (strong[i] + 1e-9)) * smooth(0.1 * usual, 1.4 * usual, strong[i]);
    const own = 2 * (slant + (drift[i] - 0.5) * 0.5);
    const vx = (-clear * cos) / (size + 1e-9) + (1 - clear) * Math.cos(own);
    const vy = (-clear * sin) / (size + 1e-9) + (1 - clear) * Math.sin(own);
    const angle = Math.atan2(vy, vx) / 2;
    outX[i] = Math.cos(angle);
    outY[i] = Math.sin(angle);
  }
  return { x: outX, y: outY };
}

/** Drags a field along the strokes, so grain turns into marks and broken edges into lines. */
export function dragAlong(src: Field, flow: { x: Field; y: Field }, w: number, h: number, reach: number): Field {
  const steps = Math.max(1, Math.round(reach));
  const out = new Float32Array(src.length);
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i++) {
      let sum = src[i];
      let count = 1;
      for (let side = -1; side <= 1; side += 2) {
        let px = x;
        let py = y;
        let dx = flow.x[i] * side;
        let dy = flow.y[i] * side;
        for (let s = 0; s < steps; s++) {
          px += dx;
          py += dy;
          const qx = (px + 0.5) | 0;
          const qy = (py + 0.5) | 0;
          if (px < 0 || py < 0 || qx >= w || qy >= h) break;
          const k = qy * w + qx;
          sum += src[k];
          count++;
          const turn = flow.x[k] * dx + flow.y[k] * dy < 0 ? -1 : 1;
          dx = flow.x[k] * turn;
          dy = flow.y[k] * turn;
        }
      }
      out[i] = sum / count;
    }
  }
  return out;
}

/** Spreads values evenly over 0..1, so a threshold at 0.3 always covers 30% of the paper. */
export function even(src: Field): Field {
  let lo = Infinity;
  let hi = -Infinity;
  for (let i = 0; i < src.length; i++) {
    if (src[i] < lo) lo = src[i];
    if (src[i] > hi) hi = src[i];
  }
  const BINS = 1024;
  const scale = (BINS - 1) / Math.max(1e-9, hi - lo);
  const count = new Float64Array(BINS + 1);
  for (let i = 0; i < src.length; i++) count[((src[i] - lo) * scale) | 0]++;
  let sum = 0;
  for (let b = 0; b <= BINS; b++) {
    const here = count[b];
    count[b] = (sum + here / 2) / src.length;
    sum += here;
  }
  const out = new Float32Array(src.length);
  for (let i = 0; i < src.length; i++) out[i] = count[((src[i] - lo) * scale) | 0];
  return out;
}

/** Contour lines, 0..1: found on the dark side of an edge, then joined up along the form. */
export function contours(lum: Field, flow: { x: Field; y: Field }, w: number, h: number, width: number, reach: number): Field {
  const near = blur(lum, w, h, width);
  const far = blur(lum, w, h, width * 2.4);
  const edge = new Float32Array(lum.length);
  for (let i = 0; i < edge.length; i++) {
    // Eyes see ratios, so the same step counts for more in the dark. This keeps features on dark skin.
    edge[i] = Math.max(0, far[i] - near[i]) / (0.12 + far[i]);
  }
  const line = dragAlong(edge, flow, w, h, reach);
  const strong = Math.max(0.012, quantile(line, 0.965));
  for (let i = 0; i < line.length; i++) line[i] = smooth(0.22 * strong, 1.15 * strong, line[i]);
  return line;
}

export function readRgb(data: Uint8ClampedArray, n: number): { rgb: [Field, Field, Field]; lum: Field } {
  const rgb: [Field, Field, Field] = [new Float32Array(n), new Float32Array(n), new Float32Array(n)];
  const lum = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    for (let c = 0; c < 3; c++) rgb[c][i] = data[i * 4 + c] / 255;
    lum[i] = 0.299 * rgb[0][i] + 0.587 * rgb[1][i] + 0.114 * rgb[2][i];
  }
  return { rgb, lum };
}
