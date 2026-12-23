"use client";

import { memo, useEffect, useRef, useState } from "react";
import { analyzePixels, getPixels } from "@/lib/pixels";

/** Draws the soft/hard shadow border and core-shadow band over the reference image. */
export const TerminatorOverlay = memo(function TerminatorOverlay({ src, split }: { src: string; split: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<"working" | "ready" | "failed">("working");

  useEffect(() => {
    let stale = false;
    const wait = window.setTimeout(async () => {
      try {
        const px = await getPixels(src);
        if (stale) return;
        const result = await analyzePixels({ kind: "edges", data: px.data, width: px.width, height: px.height, split });
        const canvas = canvasRef.current;
        if (stale || !canvas) return;
        canvas.width = result.width;
        canvas.height = result.height;
        canvas.getContext("2d")?.putImageData(new ImageData(result.rgba, result.width, result.height), 0, 0);
        setStatus("ready");
      } catch {
        if (!stale) setStatus("failed");
      }
    }, 90);
    return () => {
      stale = true;
      window.clearTimeout(wait);
    };
  }, [src, split]);

  return <canvas ref={canvasRef} data-testid="terminator" data-status={status} className="pointer-events-none absolute inset-0 h-full w-full" />;
});
