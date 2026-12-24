import { runPixelJob, type PixelJob, type PixelResult } from "./pixel-jobs";

/** Working size for all analysis. Enough for shadow shapes, small enough for a tablet. */
const ANALYSIS_SIZE = 640;
const CACHE_LIMIT = 4;

const cache = new Map<string, Promise<ImageData>>();

async function decode(src: string, size: number, enlarge: boolean): Promise<ImageData> {
  const img = new window.Image();
  img.src = src;
  await img.decode();
  const fit = size / Math.max(img.naturalWidth, img.naturalHeight);
  const scale = enlarge ? fit : Math.min(1, fit);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("Canvas unavailable");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return ctx.getImageData(0, 0, canvas.width, canvas.height);
}

/**
 * Downscaled pixels of a same-origin image, decoded once and shared by every tool.
 * `enlarge` also brings small pictures up to size, so brush marks are always the same width.
 */
export function getPixels(src: string, size = ANALYSIS_SIZE, enlarge = false): Promise<ImageData> {
  const key = `${size}:${enlarge}:${src}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const pending = decode(src, size, enlarge);
  cache.set(key, pending);
  pending.catch(() => cache.delete(key));
  if (cache.size > CACHE_LIMIT) cache.delete(cache.keys().next().value as string);
  return pending;
}

type Waiting = { resolve: (value: never) => void; reject: (reason: Error) => void; job: PixelJob };

let worker: Worker | null | undefined;
let nextId = 1;
const waiting = new Map<number, Waiting>();

function getWorker(): Worker | null {
  if (worker !== undefined) return worker;
  try {
    worker = new Worker(new URL("./pixel.worker.ts", import.meta.url), { type: "module" });
    worker.onmessage = (e: MessageEvent<{ id: number; result?: never; error?: string }>) => {
      const w = waiting.get(e.data.id);
      if (!w) return;
      waiting.delete(e.data.id);
      if (e.data.error) w.reject(new Error(e.data.error));
      else w.resolve(e.data.result as never);
    };
    // A worker that cannot start (old browser, strict CSP) falls back to the main thread.
    worker.onerror = () => {
      worker = null;
      for (const [id, w] of waiting) {
        waiting.delete(id);
        try {
          w.resolve(runPixelJob(w.job) as never);
        } catch (err) {
          w.reject(err as Error);
        }
      }
    };
  } catch {
    worker = null;
  }
  return worker;
}

/** Runs palette / shadow-edge analysis off the main thread. */
export function analyzePixels<J extends PixelJob>(job: J): Promise<PixelResult<J>> {
  const w = getWorker();
  if (!w) return Promise.resolve().then(() => runPixelJob(job));
  return new Promise((resolve, reject) => {
    const id = nextId++;
    waiting.set(id, { resolve: resolve as (value: never) => void, reject, job });
    w.postMessage({ id, job });
  });
}
