"use client";

/* eslint-disable @next/next/no-img-element */
import { memo, useEffect, useRef, useState } from "react";
import type { MediaView } from "@/lib/media-view";
import { PAINT_SIZE } from "@/lib/paint-kit";
import { tuneText } from "@/lib/paint-tune";
import { analyzePixels, getPixels } from "@/lib/pixels";

/** The last few finished pictures, so stepping back and forth between stages is instant. */
const finished = new Map<string, ImageData>();
const KEEP = 12;

/** A quick small version, shown while the full one is being made. */
const SKETCH_SIZE = 420;

const jobKey = (src: string, view: MediaView, size: number) => `${size}:${view.medium}:${view.style}:${view.stage}:${tuneText(view.tune)}:${src}`;

let line: Promise<unknown> = Promise.resolve();
/** One picture at a time. A slider asks for many, and those already out of date are skipped. */
function paint(src: string, view: MediaView, size: number, wanted: () => boolean): Promise<ImageData | null> {
  const key = jobKey(src, view, size);
  // The oil-pastel view never reaches the painter; the SVG filter alone shows it.
  if (view.medium === "oilpastel") return Promise.resolve(null);
  const turn = line.then(async () => {
    const ready = finished.get(key);
    if (ready || !wanted()) return ready ?? null;
    const px = await getPixels(src, size, true);
    const job = { data: px.data, width: px.width, height: px.height, stage: view.stage, tune: view.tune };
    const pixels = await (view.medium === "watercolor" ? analyzePixels({ kind: "watercolor", style: view.style, ...job }) : analyzePixels({ kind: "charcoal", style: view.style, ...job }));
    const image = new ImageData(pixels, px.width, px.height);
    finished.set(key, image);
    if (finished.size > KEEP) finished.delete(finished.keys().next().value as string);
    return image;
  });
  line = turn.catch(() => undefined);
  return turn;
}

/**
 * The reference drawn in charcoal or painted in watercolour, laid exactly over the photo.
 * It is made once off the main thread, so panning and zooming stay smooth. `quick` stops at the small version.
 */
export const PaintedLayer = memo(function PaintedLayer({ src, medium, style, stage, tune, filter, quick }: { src: string; filter?: string; quick?: boolean } & MediaView) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const job = jobKey(src, { medium, style, stage, tune } as MediaView, quick ? SKETCH_SIZE : PAINT_SIZE);
  const [done, setDone] = useState<{ job: string; ok: boolean } | null>(null);
  const [shownSrc, setShownSrc] = useState("");

  useEffect(() => {
    if (medium === "oilpastel") return;
    let stale = false;
    const view = { medium, style, stage, tune } as MediaView;
    const show = (image: ImageData | null) => {
      const canvas = canvasRef.current;
      if (stale || !canvas || !image) return false;
      canvas.width = image.width;
      canvas.height = image.height;
      canvas.getContext("2d")?.putImageData(image, 0, 0);
      return true;
    };
    (async () => {
      try {
        if (!quick && !finished.has(job) && show(await paint(src, view, SKETCH_SIZE, () => !stale))) {
          setShownSrc(src);
          // While a slider is still moving, the small version is enough.
          await new Promise((next) => window.setTimeout(next, 250));
        }
        if (!stale && show(await paint(src, view, quick ? SKETCH_SIZE : PAINT_SIZE, () => !stale))) {
          setShownSrc(src);
          setDone({ job, ok: true });
        }
      } catch {
        if (!stale) setDone({ job, ok: false });
      }
    })();
    return () => {
      stale = true;
    };
  }, [src, medium, style, stage, tune, job, quick]);

  // The oil-pastel view is the SVG filter alone; its painter arrives later.
  if (medium === "oilpastel") {
    return <img src={src} alt="" draggable={false} data-testid="painted" data-status="ready" className="pointer-events-none absolute inset-0 block h-full w-full max-w-none" style={{ filter: `url(#gw-oilpastel)${filter ? ` ${filter}` : ""}` }} />;
  }
  const status = done?.job !== job ? "working" : done.ok ? "ready" : "failed";
  // Pictures the browser won't let us read still get the simpler built-in filter.
  if (status === "failed") {
    return <img src={src} alt="" draggable={false} data-testid="painted" data-status="failed" className="pointer-events-none absolute inset-0 block h-full w-full max-w-none" style={{ filter: `url(#gw-${medium})${filter ? ` ${filter}` : ""}` }} />;
  }
  return (
    <>
      <canvas ref={canvasRef} aria-hidden data-testid="painted" data-status={status} className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300 motion-reduce:transition-none ${shownSrc === src ? "opacity-100" : "opacity-0"}`} style={{ filter }} />
      {status === "working" && !quick && (
        <span role="status" className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 rounded-full bg-black/65 px-3 py-1 text-xs font-semibold whitespace-nowrap text-white">
          {medium === "watercolor" ? "Painting…" : "Drawing…"}
        </span>
      )}
    </>
  );
});
