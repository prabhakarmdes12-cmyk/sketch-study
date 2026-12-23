/**
 * Finds where a photo's light family meets its shadow family and labels each stretch of
 * that border: soft = terminator (the form turning away), hard = cast shadow or contour.
 * It reads brightness only, so dark hair and clothing count as shadow too.
 */
export type ShadowEdgeResult = {
  width: number;
  height: number;
  rgba: Uint8ClampedArray<ArrayBuffer>;
  /** Share of the image in the shadow family, 0–1. */
  shadowShare: number;
};

const TERMINATOR: [number, number, number] = [255, 148, 38];
const HARD_EDGE: [number, number, number] = [255, 236, 150];
const CORE: [number, number, number] = [168, 28, 34];

function boxBlur(src: Float32Array, w: number, h: number, r: number): Float32Array {
  const tmp = new Float32Array(src.length);
  const out = new Float32Array(src.length);
  const span = r * 2 + 1;
  for (let y = 0; y < h; y++) {
    const row = y * w;
    let sum = 0;
    for (let i = -r; i <= r; i++) sum += src[row + Math.min(w - 1, Math.max(0, i))];
    for (let x = 0; x < w; x++) {
      tmp[row + x] = sum / span;
      sum += src[row + Math.min(w - 1, x + r + 1)] - src[row + Math.max(0, x - r)];
    }
  }
  for (let x = 0; x < w; x++) {
    let sum = 0;
    for (let i = -r; i <= r; i++) sum += tmp[Math.min(h - 1, Math.max(0, i)) * w + x];
    for (let y = 0; y < h; y++) {
      out[y * w + x] = sum / span;
      sum += tmp[Math.min(h - 1, y + r + 1) * w + x] - tmp[Math.max(0, y - r) * w + x];
    }
  }
  return out;
}

/** Otsu's method: the split that best separates two brightness families. */
export function otsuThreshold(lum: Float32Array): number {
  const hist = new Uint32Array(256);
  for (let i = 0; i < lum.length; i++) hist[Math.min(255, Math.max(0, Math.round(lum[i])))]++;
  let total = 0;
  for (let i = 0; i < 256; i++) total += i * hist[i];
  let darkCount = 0;
  let darkSum = 0;
  let best = 127;
  let bestVar = -1;
  for (let t = 0; t < 255; t++) {
    darkCount += hist[t];
    if (!darkCount) continue;
    const lightCount = lum.length - darkCount;
    if (!lightCount) break;
    darkSum += t * hist[t];
    const gap = darkSum / darkCount - (total - darkSum) / lightCount;
    const between = darkCount * lightCount * gap * gap;
    if (between > bestVar) {
      bestVar = between;
      best = t;
    }
  }
  return best + 0.5;
}

/** Flips islands smaller than `minSize` so the overlay keeps only big, drawable shapes. */
function dropSmallIslands(mask: Uint8Array, w: number, h: number, minSize: number) {
  const seen = new Uint8Array(mask.length);
  const stack: number[] = [];
  for (let start = 0; start < mask.length; start++) {
    if (seen[start]) continue;
    const value = mask[start];
    const members: number[] = [start];
    seen[start] = 1;
    stack.push(start);
    while (stack.length) {
      const i = stack.pop() as number;
      const x = i % w;
      const visit = (j: number) => {
        if (!seen[j] && mask[j] === value) {
          seen[j] = 1;
          members.push(j);
          stack.push(j);
        }
      };
      if (x > 0) visit(i - 1);
      if (x < w - 1) visit(i + 1);
      if (i >= w) visit(i - w);
      if (i < w * (h - 1)) visit(i + w);
    }
    if (members.length < minSize) for (const i of members) mask[i] = value ? 0 : 1;
  }
}

export function findShadowEdges(data: Uint8ClampedArray, w: number, h: number, split = 0): ShadowEdgeResult {
  const n = w * h;
  const lum = new Float32Array(n);
  for (let i = 0; i < n; i++) lum[i] = data[i * 4] * 0.2126 + data[i * 4 + 1] * 0.7152 + data[i * 4 + 2] * 0.0722;

  const unit = Math.max(w, h) / 480;
  const fine = boxBlur(lum, w, h, Math.max(1, Math.round(unit)));
  const broad = boxBlur(boxBlur(lum, w, h, Math.round(3 * unit)), w, h, Math.round(3 * unit));
  const threshold = Math.min(250, Math.max(5, otsuThreshold(broad) + split * 255));

  const shadow = new Uint8Array(n);
  for (let i = 0; i < n; i++) shadow[i] = broad[i] < threshold ? 1 : 0;
  dropSmallIslands(shadow, w, h, Math.round(n * 0.002));
  let shadowCount = 0;
  for (let i = 0; i < n; i++) shadowCount += shadow[i];

  const at = (x: number, y: number) =>
    fine[Math.min(h - 1, Math.max(0, Math.round(y))) * w + Math.min(w - 1, Math.max(0, Math.round(x)))];

  // Edge sharpness: how much of the total light→shadow drop happens right at the border.
  const near = 2 * unit;
  const far = 11 * unit;
  const border: number[] = [];
  const sharpness: number[] = [];
  const slot = new Int32Array(n).fill(-1);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      if (!shadow[i] || (shadow[i - 1] && shadow[i + 1] && shadow[i - w] && shadow[i + w])) continue;
      const gx = broad[i + 1] - broad[i - 1];
      const gy = broad[i + w] - broad[i - w];
      const g = Math.hypot(gx, gy);
      if (g < 1e-3) continue;
      const ux = gx / g;
      const uy = gy / g;
      const total = at(x + ux * far, y + uy * far) - at(x - ux * far, y - uy * far);
      if (total < 10) continue;
      slot[i] = border.length;
      border.push(i);
      sharpness.push(Math.min(1, Math.max(0, (at(x + ux * near, y + uy * near) - at(x - ux * near, y - uy * near)) / total)));
    }
  }

  // Average along the border so a stretch reads as one kind of edge, not confetti.
  const reach = Math.round(5 * unit);
  const soft = new Uint8Array(border.length);
  for (let b = 0; b < border.length; b++) {
    const x = border[b] % w;
    const y = (border[b] - x) / w;
    let sum = 0;
    let count = 0;
    for (let yy = Math.max(0, y - reach); yy <= Math.min(h - 1, y + reach); yy++) {
      for (let xx = Math.max(0, x - reach); xx <= Math.min(w - 1, x + reach); xx++) {
        const s = slot[yy * w + xx];
        if (s >= 0) {
          sum += sharpness[s];
          count++;
        }
      }
    }
    soft[b] = sum / count < 0.5 ? 1 : 0;
  }

  const rgba = new Uint8ClampedArray(n * 4);
  const put = (i: number, c: [number, number, number], a: number) => {
    rgba[i * 4] = c[0];
    rgba[i * 4 + 1] = c[1];
    rgba[i * 4 + 2] = c[2];
    rgba[i * 4 + 3] = a;
  };

  // Core shadow: the band just inside the shadow family, fading away from the terminator.
  const bandWidth = Math.round(13 * unit);
  const distance = new Int16Array(n).fill(-1);
  let frontier: number[] = [];
  border.forEach((i, b) => {
    if (soft[b]) {
      distance[i] = 0;
      frontier.push(i);
    }
  });
  for (let d = 1; d <= bandWidth && frontier.length; d++) {
    const next: number[] = [];
    for (const i of frontier) {
      const x = i % w;
      const grow = (j: number) => {
        if (shadow[j] && distance[j] < 0) {
          distance[j] = d;
          put(j, CORE, Math.round(120 * (1 - d / (bandWidth + 1))));
          next.push(j);
        }
      };
      if (x > 0) grow(i - 1);
      if (x < w - 1) grow(i + 1);
      if (i >= w) grow(i - w);
      if (i < n - w) grow(i + w);
    }
    frontier = next;
  }

  const thick = Math.max(1, Math.round(unit));
  border.forEach((i, b) => {
    const x = i % w;
    const y = (i - x) / w;
    for (let dy = -thick; dy <= thick; dy++) {
      for (let dx = -thick; dx <= thick; dx++) {
        const xx = x + dx;
        const yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= w || yy >= h || dx * dx + dy * dy > thick * thick + 0.5) continue;
        put(yy * w + xx, soft[b] ? TERMINATOR : HARD_EDGE, 235);
      }
    }
  });

  return { width: w, height: h, rgba, shadowShare: shadowCount / n };
}
