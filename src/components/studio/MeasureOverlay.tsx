"use client";

import { memo } from "react";
import { sightAngle, type Pt } from "@/lib/align";

export type Plumb = { id: number; axis: "v" | "h"; x: number; y: number };

const INK = "rgba(12,10,8,0.75)";
const PLUMB = "#ff9f6b";
const ANGLE = "#ffd166";
const PIN = "#ff6b57";

/** Small mark, 44px touch target. */
function Handle({ id, at, color, label, active }: { id: string; at: Pt; color: string; label?: string; active?: boolean }) {
  return (
    <g data-handle={id} transform={`translate(${at.x} ${at.y})`} className="cursor-grab" style={{ pointerEvents: "all" }}>
      <circle r={22} fill="transparent" />
      <circle r={active ? 13 : 11} fill="rgba(0,0,0,0.12)" stroke={INK} strokeWidth={4} />
      <circle r={active ? 13 : 11} fill="none" stroke={color} strokeWidth={2} />
      <circle r={1.6} fill={color} stroke={INK} strokeWidth={0.6} />
      {label && (
        <text x={16} y={-12} fill={color} stroke={INK} strokeWidth={3} paintOrder="stroke" fontSize={12} fontWeight={700}>
          {label}
        </text>
      )}
    </g>
  );
}

function Line({ a, b, color, width = 1.5, dash }: { a: Pt; b: Pt; color: string; width?: number; dash?: string }) {
  const p = { x1: a.x, y1: a.y, x2: b.x, y2: b.y };
  return (
    <>
      <line {...p} stroke={INK} strokeWidth={width + 2} strokeDasharray={dash} />
      <line {...p} stroke={color} strokeWidth={width} strokeDasharray={dash} />
    </>
  );
}

function AngleTool({ a, b, active }: { a: Pt; b: Pt; active: string | null }) {
  const reading = sightAngle(a, b);
  const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const u = { x: (b.x - a.x) / len, y: (b.y - a.y) / len };
  const side = u.x >= 0 ? 1 : -1;
  const r = Math.min(46, Math.max(18, len * 0.6));
  const text = `${reading.fromLevel.toFixed(1)}° from level · ${reading.fromPlumb.toFixed(1)}° from plumb`;
  return (
    <g>
      <Line a={{ x: a.x - u.x * 2000, y: a.y - u.y * 2000 }} b={{ x: a.x + u.x * 2000, y: a.y + u.y * 2000 }} color={ANGLE} width={0.75} dash="2 6" />
      <Line a={a} b={{ x: a.x + side * Math.max(r + 18, len * 0.8), y: a.y }} color="#ffffff" width={1} dash="5 4" />
      <path d={`M ${a.x + side * r} ${a.y} A ${r} ${r} 0 0 ${side * u.y >= 0 ? 1 : 0} ${a.x + u.x * r} ${a.y + u.y * r}`} fill="none" stroke={ANGLE} strokeWidth={2} />
      <Line a={a} b={b} color={ANGLE} width={2} />
      <Handle id="angle:a" at={a} color={ANGLE} active={active === "angle:a"} />
      <Handle id="angle:b" at={b} color={ANGLE} active={active === "angle:b"} />
      <text x={(a.x + b.x) / 2} y={Math.min(a.y, b.y) - 24} textAnchor="middle" fill={ANGLE} stroke={INK} strokeWidth={4} paintOrder="stroke" fontSize={13} fontWeight={700} className="pointer-events-none">
        {text}
      </text>
    </g>
  );
}

/** Plumb lines, protractor and alignment pins. All coordinates are frame pixels. */
export const MeasureOverlay = memo(function MeasureOverlay({
  width,
  height,
  plumbs,
  angle,
  pins,
  pinPrefix = "pin",
  active,
}: {
  width: number;
  height: number;
  plumbs?: Plumb[];
  angle?: { a: Pt; b: Pt } | null;
  pins?: [Pt, Pt] | null;
  pinPrefix?: string;
  active: string | null;
}) {
  return (
    <svg width={width} height={height} className="pointer-events-none absolute inset-0 select-none">
      {plumbs?.map((p) => {
        const id = `plumb:${p.id}`;
        const a = p.axis === "v" ? { x: p.x, y: 0 } : { x: 0, y: p.y };
        const b = p.axis === "v" ? { x: p.x, y: height } : { x: width, y: p.y };
        return (
          <g key={p.id}>
            <Line a={a} b={b} color={PLUMB} />
            <line data-handle={id} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="transparent" strokeWidth={28} style={{ pointerEvents: "stroke" }} className={p.axis === "v" ? "cursor-ew-resize" : "cursor-ns-resize"} />
            <Handle id={id} at={p} color={PLUMB} active={active === id} />
          </g>
        );
      })}
      {angle && <AngleTool a={angle.a} b={angle.b} active={active} />}
      {pins && (
        <>
          <Line a={pins[0]} b={pins[1]} color={PIN} width={1} dash="4 4" />
          {pins.map((p, i) => (
            <Handle key={i} id={`${pinPrefix}:${i}`} at={p} color={PIN} label={String(i + 1)} active={active === `${pinPrefix}:${i}`} />
          ))}
        </>
      )}
    </svg>
  );
});
