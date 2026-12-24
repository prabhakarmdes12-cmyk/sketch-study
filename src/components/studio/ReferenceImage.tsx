"use client";

/* eslint-disable @next/next/no-img-element */
import { memo, useState, type ReactNode, type Ref } from "react";
import { ImageOff } from "lucide-react";
import type { Matrix } from "@/lib/align";
import type { MediaView } from "@/lib/media-view";
import { PaintedLayer } from "./PaintedLayer";

export type Blend = "normal" | "difference" | "multiply";

/** Filtered pixels sit in their own element so panning and zooming never re-run the filters. */
const FilteredImage = memo(function FilteredImage({ src, alt, filter }: { src: string; alt: string; filter?: string }) {
  const [failed, setFailed] = useState<string | null>(null);
  if (failed === src) {
    return (
      <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 border border-white/15 bg-stage p-6 text-center text-sm text-white/85">
        <ImageOff className="h-8 w-8" aria-hidden />
        We can’t show this reference because its image file is missing.
      </span>
    );
  }
  const check = (el: HTMLImageElement | null) => {
    if (el?.complete && el.naturalWidth === 0) setFailed(src);
  };
  return <img ref={check} onError={() => setFailed(src)} src={src} alt={alt} draggable={false} className="absolute inset-0 block h-full w-full max-w-none select-none" style={{ filter }} />;
});

export function ReferenceImage({
  innerRef,
  src,
  alt,
  width,
  height,
  filter,
  painted,
  x,
  y,
  zoom,
  flip,
  gesturing,
  children,
}: {
  innerRef?: Ref<HTMLDivElement>;
  src: string;
  alt: string;
  width: number;
  height: number;
  filter?: string;
  /** Shows the picture as a charcoal drawing or a watercolour. */
  painted?: MediaView;
  /** Pan in pixels. */
  x: number;
  y: number;
  zoom: number;
  flip: boolean;
  gesturing: boolean;
  /** Overlays that live in image space: they mirror, pan and zoom with the photo. */
  children?: ReactNode;
}) {
  return (
    <div
      ref={innerRef}
      className="absolute top-1/2 left-1/2 isolate"
      style={{
        width,
        height,
        transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${zoom}) ${flip ? "scaleX(-1)" : ""}`,
        willChange: gesturing ? "transform" : undefined,
      }}
    >
      <FilteredImage src={src} alt={alt} filter={filter} />
      {painted && <PaintedLayer src={src} filter={filter} {...painted} />}
      {children}
    </div>
  );
}

/** The student's drawing laid over the reference, moved by the pin alignment. */
export function AlignedDrawing({ src, width, height, matrix, flip, opacity, blend }: { src: string; width: number; height: number; matrix: Matrix; flip: boolean; opacity: number; blend: Blend }) {
  return (
    <img
      src={src}
      alt="Your drawing, aligned to the reference"
      data-testid="aligned-drawing"
      draggable={false}
      className="pointer-events-none absolute top-0 left-0 block max-w-none origin-top-left"
      style={{
        width,
        height,
        transform: `matrix(${matrix.join(",")}) ${flip ? `translateX(${width}px) scaleX(-1)` : ""}`,
        opacity,
        mixBlendMode: blend,
        filter: blend === "difference" ? "grayscale(1)" : undefined,
      }}
    />
  );
}
