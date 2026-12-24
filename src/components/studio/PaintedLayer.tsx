"use client";

/* eslint-disable @next/next/no-img-element */
import { memo, useEffect, useRef, useState } from "react";
import type { MediaView } from "@/lib/media-view";
import { PAINT_SIZE } from "@/lib/paint-kit";
import { analyzePixels, getPixels } from "@/lib/pixels";

/** The last few finished pictures, so stepping back and forth between stages is instant. */
const finished = new Map<string, ImageData>();
const KEEP = 8;

async function paint(src: string, view: MediaView): Promise<ImageData> {
  const key = `${view.medium}:${view.style}:${view.stage}:${src}`;
  const ready = finished.get(key);
  if (ready) return ready;
  const px = await getPixels(src, PAINT_SIZE, true);
  const size = { data: px.data, width: px.width, height: px.height, stage: view.stage };
  const pixels = await (view.medium === "watercolor" ? analyzePixels({ kind: "watercolor", style: view.style, ...size }) : analyzePixels({ kind: "charcoal", style: view.style, ...size }));
  const image = new ImageData(pixels, px.width, px.height);
  finished.set(key, image);
  if (finished.size > KEEP) finished.delete(finished.keys().next().value as string);
  return image;
}

/**
 * The reference drawn in charcoal or painted in watercolour, laid exactly over the photo.
 * It is made once off the main thread, so panning and zooming stay smooth.
 */
export const PaintedLayer = memo(function PaintedLayer({ src, medium, style, stage, filter }: { src: string; filter?: string } & MediaView) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const job = `${medium}:${style}:${stage}:${src}`;
  const [done, setDone] = useState<{ job: string; ok: boolean } | null>(null);

  useEffect(() => {
    let stale = false;
    (async () => {
      try {
        const image = await paint(src, { medium, style, stage } as MediaView);
        const canvas = canvasRef.current;
        if (stale || !canvas) return;
        canvas.width = image.width;
        canvas.height = image.height;
        canvas.getContext("2d")?.putImageData(image, 0, 0);
        setDone({ job, ok: true });
      } catch {
        if (!stale) setDone({ job, ok: false });
      }
    })();
    return () => {
      stale = true;
    };
  }, [src, medium, style, stage, job]);

  const status = done?.job !== job ? "working" : done.ok ? "ready" : "failed";
  // Pictures the browser won't let us read still get the simpler built-in filter.
  if (status === "failed") {
    return <img src={src} alt="" draggable={false} data-testid="painted" data-status="failed" className="pointer-events-none absolute inset-0 block h-full w-full max-w-none" style={{ filter: `url(#gw-${medium})${filter ? ` ${filter}` : ""}` }} />;
  }
  return (
    <>
      <canvas ref={canvasRef} aria-hidden data-testid="painted" data-status={status} className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300 motion-reduce:transition-none ${done?.ok ? "opacity-100" : "opacity-0"}`} style={{ filter }} />
      {status === "working" && (
        <span role="status" className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 rounded-full bg-black/65 px-3 py-1 text-xs font-semibold whitespace-nowrap text-white">
          {medium === "watercolor" ? "Painting…" : "Drawing…"}
        </span>
      )}
    </>
  );
});
