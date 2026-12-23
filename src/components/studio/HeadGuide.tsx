"use client";

import { memo, useMemo } from "react";
import { projectHead, type HeadPose } from "@/lib/planar-head";
import type { GuideKind } from "@/lib/taxonomy";

/** Percent of the image. */
export type GuideBox = { x: number; y: number; w: number; h: number };

const LOOMIS_LINES = [
  { at: 0, label: "Crown" },
  { at: 1 / 7, label: "Hairline" },
  { at: 3 / 7, label: "Brow" },
  { at: 0.5, label: "Eyes · ½", strong: true },
  { at: 5 / 7, label: "Nose base" },
  { at: (2.5 + 1 / 3) / 3.5, label: "Mouth" },
  { at: 1, label: "Chin" },
];

const FIGURE_LABELS_8 = ["Crown", "Chin", "Nipples", "Navel", "Crotch", "Mid-thigh", "Knees", "Mid-shin", "Feet"];
const TAG = "pointer-events-none absolute -translate-y-1/2 rounded bg-black/60 px-1 py-px text-[10px] whitespace-nowrap";

export function defaultGuideBox(kind: "head" | "figure", W: number, H: number): GuideBox {
  const h = kind === "figure" ? 88 : 40;
  const w = (((h / 100) * H * (kind === "figure" ? 0.3 : 0.75)) / W) * 100;
  return { x: 50 - w / 2, y: kind === "figure" ? 6 : 12, w, h };
}

/** Resizes a rotated box from its bottom-right corner. dx/dy and the box are in the same pixels. */
export function resizeRotated(box: GuideBox, degrees: number, dx: number, dy: number, min: number): GuideBox {
  const r = (degrees * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  const w = Math.max(min, box.w + dx * c + dy * s);
  const h = Math.max(min, box.h - dx * s + dy * c);
  const hw = (w - box.w) / 2;
  const hh = (h - box.h) / 2;
  const cx = box.x + box.w / 2 + hw * c - hh * s;
  const cy = box.y + box.h / 2 + hw * s + hh * c;
  return { x: cx - w / 2, y: cy - h / 2, w, h };
}

function Planes({ pose }: { pose: HeadPose }) {
  const planes = useMemo(() => projectHead(pose), [pose]);
  return (
    <svg viewBox="-0.375 0 0.75 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
      {planes.map((p, i) => (
        <polygon
          key={i}
          points={p.points.map(([x, y]) => `${x.toFixed(4)},${y.toFixed(4)}`).join(" ")}
          fill={p.shadow ? "rgba(28,20,14,0.55)" : `rgba(255,240,205,${(0.05 + p.light * 0.3).toFixed(3)})`}
          stroke="rgba(255,205,90,0.85)"
          strokeWidth={1}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

function LoomisLines() {
  return (
    <>
      <div className="absolute inset-y-0 left-1/2 border-l border-amber-300/80" />
      <div className="absolute inset-x-0 bg-amber-300/10" style={{ top: `${(3 / 7) * 100}%`, height: `${(2 / 7) * 100}%` }} />
      {LOOMIS_LINES.map((l) => (
        <div key={l.label} className={`absolute inset-x-0 border-t ${l.strong ? "border-amber-200" : "border-amber-300/80"}`} style={{ top: `${l.at * 100}%` }}>
          <span className={`${TAG} left-full ml-1.5 text-amber-100`}>{l.label}</span>
        </div>
      ))}
      {[20, 40, 60, 80].map((x) => (
        <div key={x} className="absolute h-[8%] border-l border-amber-200" style={{ left: `${x}%`, top: "46%" }} />
      ))}
      <span className={`${TAG} right-full mr-1.5 text-amber-100`} style={{ top: "57%" }}>
        Ears
      </span>
    </>
  );
}

function FigureLines({ heads }: { heads: number }) {
  const lines = Array.from({ length: Math.floor(heads) + 1 }, (_, i) => i / heads).concat(heads % 1 ? [1] : []);
  return (
    <>
      <div className="absolute inset-y-0 left-1/2 border-l border-amber-300/60" />
      <div className="absolute inset-x-0 border-t-2 border-rose" style={{ top: "50%" }}>
        <span className={`${TAG} left-full ml-1.5 text-rose-100`}>½ height</span>
      </div>
      {lines.map((at, i) => (
        <div key={`${at}-${i}`} className="absolute inset-x-0 border-t border-amber-300/80" style={{ top: `${at * 100}%` }}>
          <span className={`${TAG} right-full mr-1.5 text-amber-100`}>{heads === 8 ? (FIGURE_LABELS_8[i] ?? "") : i === 0 ? "Crown" : at === 1 ? "Feet" : `${i}`}</span>
        </div>
      ))}
    </>
  );
}

/** Loomis head, figure head-count and planar head. Positions are frame pixels. */
export const HeadGuide = memo(function HeadGuide({
  left,
  top,
  width,
  height,
  rotation,
  guide,
  planes,
  pose,
  heads,
  interactive = false,
}: {
  left: number;
  top: number;
  width: number;
  height: number;
  rotation: number;
  guide: GuideKind;
  planes: boolean;
  pose: HeadPose;
  heads: number;
  interactive?: boolean;
}) {
  return (
    <div
      data-handle={interactive ? "box:move" : undefined}
      className={`absolute border-[1.5px] border-dashed border-amber-300 ${interactive ? "cursor-move" : "pointer-events-none"}`}
      style={{ left, top, width, height, transform: `rotate(${rotation}deg)`, filter: "drop-shadow(0 0 1px rgba(0,0,0,0.85))" }}
    >
      {planes && <Planes pose={pose} />}
      {guide === "loomis" && <LoomisLines />}
      {guide === "figure" && <FigureLines heads={heads} />}
      {interactive && (
        <>
          <span data-handle="box:rotate" title="Tilt the guide" className="absolute -top-14 left-1/2 flex h-11 w-11 -translate-x-1/2 cursor-grab items-center justify-center">
            <span className="h-5 w-5 rounded-full border-2 border-white bg-amber-600 shadow" />
            <span className="pointer-events-none absolute top-[32px] h-6 border-l border-amber-300" />
          </span>
          <span data-handle="box:resize" title="Resize the guide" className="absolute -right-[22px] -bottom-[22px] flex h-11 w-11 cursor-nwse-resize items-center justify-center">
            <span className="h-5 w-5 rounded-full border-2 border-white bg-amber-400 shadow" />
          </span>
        </>
      )}
    </div>
  );
});
