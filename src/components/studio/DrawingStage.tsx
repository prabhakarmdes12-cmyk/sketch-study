"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import type { Pt } from "@/lib/align";
import { GridOverlay } from "../client-bits";
import { MeasureOverlay } from "./MeasureOverlay";
import { useSize } from "./useSize";
import { frameToImage, imageToFrame, useStageGestures } from "./useStageGestures";

export type Drawing = { url: string; file: File; w: number; h: number };
export type PinPair = [Pt, Pt];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** The student's drawing beside the reference, with its own zoom and alignment pins. */
export function DrawingStage({
  drawing,
  flip,
  gridKind,
  dark,
  gray,
  pins,
  onPins,
  className,
}: {
  drawing: Drawing;
  flip: boolean;
  gridKind: string;
  dark: boolean;
  gray: boolean;
  pins: PinPair | null;
  onPins: (pins: PinPair) => void;
  className: string;
}) {
  const [stageRef, size] = useSize<HTMLDivElement>();
  const start = useRef<{ at: Pt; pins: PinPair } | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const fit = size.w && size.h ? Math.min(size.w / drawing.w, size.h / drawing.h) : 0;
  const geometry = { viewportW: size.w, viewportH: size.h, imageW: drawing.w * fit, imageH: drawing.h * fit };

  const { view, gesturing, stageProps, onDoubleClick } = useStageGestures({
    stageRef,
    frameRef: stageRef,
    geometry,
    onHandleStart: (id, at) => {
      if (!pins) return;
      start.current = { at, pins };
      setActive(id);
    },
    onHandleMove: (id, at) => {
      const s = start.current;
      if (!s) return;
      const i = Number(id.split(":")[1]);
      const from = frameToImage(s.at, view, geometry, flip);
      const to = frameToImage(at, view, geometry, flip);
      const moved = { x: clamp01(s.pins[i].x + to.x - from.x), y: clamp01(s.pins[i].y + to.y - from.y) };
      onPins(i === 0 ? [moved, s.pins[1]] : [s.pins[0], moved]);
    },
    onHandleCancel: () => {
      if (start.current) onPins(start.current.pins);
    },
  });

  const w = geometry.imageW * view.zoom;
  const h = geometry.imageH * view.zoom;
  const left = size.w * (0.5 + view.x) - w / 2;
  const top = size.h * (0.5 + view.y) - h / 2;

  return (
    <div
      ref={stageRef}
      data-testid="drawing-stage"
      className={`relative touch-none overflow-hidden rounded-2xl bg-stage-2 select-none ${className}`}
      style={{ cursor: view.zoom > 1 ? "grab" : "default" }}
      onDoubleClick={(e) => onDoubleClick(e, fit ? 1 / fit : 1)}
      {...stageProps}
    >
      <div className="absolute" style={{ left, top, width: w, height: h, willChange: gesturing ? "transform" : undefined }}>
        <img
          src={drawing.url}
          alt="Your drawing"
          draggable={false}
          className="block h-full w-full"
          style={{ transform: flip ? "scaleX(-1)" : undefined, filter: gray ? "grayscale(1)" : undefined }}
        />
        {gridKind !== "none" && <GridOverlay kind={gridKind} dark={dark} />}
      </div>
      {pins && <MeasureOverlay width={size.w} height={size.h} pinPrefix="dpin" pins={[imageToFrame(pins[0], view, geometry, flip), imageToFrame(pins[1], view, geometry, flip)]} active={active} />}
      <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white">Your drawing</span>
    </div>
  );
}
