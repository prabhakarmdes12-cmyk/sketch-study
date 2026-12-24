"use client";

/* eslint-disable @next/next/no-img-element */
import { memo, useEffect, useRef, useState } from "react";
import { analyzePixels, getPixels } from "@/lib/pixels";
import { WASH_SIZE, type WashStyle } from "@/lib/watercolor";

/**
 * The reference painted as a watercolour, laid exactly over the photo.
 * It is painted once off the main thread, so panning and zooming stay smooth.
 */
export const WatercolorLayer = memo(function WatercolorLayer({ src, style, filter }: { src: string; style: WashStyle; filter?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const job = `${style}:${src}`;
  const [done, setDone] = useState<{ job: string; ok: boolean } | null>(null);

  useEffect(() => {
    let stale = false;
    (async () => {
      try {
        const px = await getPixels(src, WASH_SIZE);
        if (stale) return;
        const painted = await analyzePixels({ kind: "watercolor", data: px.data, width: px.width, height: px.height, style });
        const canvas = canvasRef.current;
        if (stale || !canvas) return;
        canvas.width = px.width;
        canvas.height = px.height;
        canvas.getContext("2d")?.putImageData(new ImageData(painted, px.width, px.height), 0, 0);
        setDone({ job, ok: true });
      } catch {
        if (!stale) setDone({ job, ok: false });
      }
    })();
    return () => {
      stale = true;
    };
  }, [src, style, job]);

  const status = done?.job !== job ? "working" : done.ok ? "ready" : "failed";
  // Pictures the browser won't let us read still get the simpler built-in filter.
  if (status === "failed") {
    return <img src={src} alt="" draggable={false} data-testid="watercolor" data-status="failed" className="pointer-events-none absolute inset-0 block h-full w-full max-w-none" style={{ filter: `url(#gw-watercolor)${filter ? ` ${filter}` : ""}` }} />;
  }
  return (
    <>
      <canvas ref={canvasRef} aria-hidden data-testid="watercolor" data-status={status} className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300 motion-reduce:transition-none ${done?.ok ? "opacity-100" : "opacity-0"}`} style={{ filter }} />
      {status === "working" && (
        <span role="status" className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 rounded-full bg-black/65 px-3 py-1 text-xs font-semibold whitespace-nowrap text-white">
          Painting…
        </span>
      )}
    </>
  );
});
