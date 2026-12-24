"use client";

import { memo, type PointerEvent } from "react";
import { headOval, type GuideId, type Point } from "@/lib/viewfinder";

const LINE = "rgba(255,214,120,0.95)";
const SOFT = "rgba(255,214,120,0.6)";
const HEADS = ["Crown", "Chin", "Chest", "Navel", "Hips", "Mid-thigh", "Knees", "Shins"];

function Tag({ x, y, children, end = false }: { x: number; y: number; children: string; end?: boolean }) {
  return (
    <text x={x} y={y} fill="#ffe7b5" fontSize={11} fontWeight={600} textAnchor={end ? "end" : "start"} style={{ paintOrder: "stroke" }} stroke="rgba(0,0,0,0.75)" strokeWidth={3}>
      {children}
    </text>
  );
}

function Head({ w, h, guide, turned }: { w: number; h: number; guide: GuideId; turned: boolean }) {
  const oval = headOval(guide, w / h, turned);
  if (!oval) return null;
  const [x, y, ow, oh] = [oval.x * w, oval.y * h, oval.w * w, oval.h * h];
  const middle = x + ow / 2;
  const chin = y + oh;
  const big = guide === "head" || guide === "side";
  const room = turned ? -1 : 1;
  return (
    <g fill="none" stroke={LINE} strokeWidth={1.5}>
      <ellipse cx={middle} cy={y + oh / 2} rx={ow / 2} ry={oh / 2} />
      {big && (
        <>
          <path d={`M${x - ow * 0.06} ${y + oh / 2}H${x + ow * 1.06}`} />
          <path d={`M${x + ow * 0.2} ${y + oh * 0.72}H${x + ow * 0.8}`} stroke={SOFT} strokeDasharray="4 4" />
          {guide === "head" && <path d={`M${middle} ${y}V${chin}`} stroke={SOFT} strokeDasharray="4 4" />}
          {/* Neck and shoulders: about two and a half head widths across. */}
          <path d={`M${middle - ow * 0.27} ${chin - oh * 0.06}V${chin + oh * 0.14}Q${middle - ow * 1.1} ${chin + oh * 0.24} ${middle - ow * 1.25} ${h}M${middle + ow * 0.27} ${chin - oh * 0.06}V${chin + oh * 0.14}Q${middle + ow * 1.1} ${chin + oh * 0.24} ${middle + ow * 1.25} ${h}`} stroke={SOFT} />
          <g stroke="none">
            <Tag x={x + ow * 1.08} y={y + oh / 2 - 4}>Eyes</Tag>
            <Tag x={x + ow * 0.82} y={y + oh * 0.72 + 4}>Nose</Tag>
          </g>
        </>
      )}
      {guide === "side" && (
        <g>
          <path d={`M${middle + room * ow * 0.68} ${y + oh * 0.34}h${room * w * 0.16}m${-room * 8} -6l${room * 8} 6l${-room * 8} 6`} strokeDasharray="0" />
          <g stroke="none">
            <Tag x={middle + room * ow * 0.68} y={y + oh * 0.34 - 10} end={turned}>
              Leave room
            </Tag>
          </g>
        </g>
      )}
      {guide === "half" &&
        [2, 3, 4].map((n) => (
          <g key={n}>
            <path d={`M${w * 0.18} ${y + oh * n}H${w * 0.82}`} stroke={SOFT} strokeDasharray="4 4" />
            <g stroke="none">
              <Tag x={w * 0.18} y={y + oh * n - 5}>{HEADS[n]}</Tag>
            </g>
          </g>
        ))}
      {guide === "full" && (
        <>
          <path d={`M${middle} ${y}V${h * 0.94}`} stroke={SOFT} strokeDasharray="4 4" />
          {HEADS.map((name, n) => (
            <g key={name}>
              <path d={`M${w * 0.26} ${y + oh * n}H${w * 0.74}`} stroke={n ? SOFT : LINE} />
              <g stroke="none">
                <Tag x={w * 0.26 - 6} y={y + oh * n + 4} end>
                  {name}
                </Tag>
              </g>
            </g>
          ))}
          <path d={`M${w * 0.26} ${h * 0.94}H${w * 0.74}`} />
          <g stroke="none">
            <Tag x={w * 0.26 - 6} y={h * 0.94 + 4} end>
              Soles
            </Tag>
          </g>
        </>
      )}
    </g>
  );
}

function Land({ w, h, guide, point }: { w: number; h: number; guide: GuideId; point: Point }) {
  if (guide === "sky" || guide === "land") {
    const y = guide === "sky" ? (h * 2) / 3 : h / 3;
    return (
      <g fill="none" stroke={LINE} strokeWidth={1.5}>
        <path d={`M0 ${y}H${w}`} />
        {[1 / 3, 2 / 3].flatMap((a) => [1 / 3, 2 / 3].map((b) => <circle key={`${a}${b}`} cx={w * a} cy={h * b} r={7} stroke={SOFT} />))}
        <g stroke="none">
          <Tag x={8} y={y - 6}>Horizon</Tag>
        </g>
      </g>
    );
  }
  if (guide === "depth") {
    const bands: [string, number][] = [
      ["Far: pale, soft, cool", 0.34],
      ["Middle: your subject", 0.68],
      ["Near: dark, sharp, warm", 1],
    ];
    return (
      <g fill="none" stroke={LINE} strokeWidth={1.5}>
        {bands.map(([name, at], i) => (
          <g key={name}>
            {at < 1 && <path d={`M0 ${h * at}H${w}`} strokeDasharray="6 5" />}
            <g stroke="none">
              <Tag x={8} y={h * (i ? bands[i - 1][1] : 0) + 18}>{name}</Tag>
            </g>
          </g>
        ))}
      </g>
    );
  }
  if (guide === "lines") {
    const [x, y] = [point.x * w, point.y * h];
    const far = Math.hypot(w, h) * 1.5;
    return (
      <g fill="none" stroke={SOFT} strokeWidth={1.25}>
        {Array.from({ length: 24 }, (_, i) => (i * Math.PI) / 12)
          .filter((a) => Math.abs(Math.sin(a)) > 0.01)
          .map((a) => (
            <path key={a} d={`M${x + Math.cos(a) * 26} ${y + Math.sin(a) * 26}L${x + Math.cos(a) * far} ${y + Math.sin(a) * far}`} />
          ))}
        <path d={`M0 ${y}H${w}`} stroke={LINE} strokeWidth={1.75} />
        <g stroke="none">
          <Tag x={8} y={y - 6}>Eye level</Tag>
        </g>
      </g>
    );
  }
  return null;
}

/** Drawn over the camera picture. Everything is in pixels of the frame, so circles stay round. */
export const FrameGuides = memo(function FrameGuides({ w, h, guide, turned, point, boxes, onPoint }: { w: number; h: number; guide: GuideId; turned: boolean; point: Point; boxes: number; onPoint: (p: Point) => void }) {
  const drag = (e: PointerEvent<HTMLButtonElement>) => {
    const box = e.currentTarget.parentElement?.getBoundingClientRect();
    if (!box || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const part = (v: number) => Math.min(1, Math.max(0, v));
    onPoint({ x: part((e.clientX - box.left) / box.width), y: part((e.clientY - box.top) / box.height) });
  };
  return (
    <>
      <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} className="pointer-events-none absolute inset-0" aria-hidden style={{ filter: "drop-shadow(0 0 1px rgba(0,0,0,0.8))" }}>
        <Head w={w} h={h} guide={guide} turned={turned} />
        <Land w={w} h={h} guide={guide} point={point} />
        {boxes > 1 &&
          Array.from({ length: boxes }, (_, i) => (
            <g key={i} fill="#fff" fontSize={10} fontWeight={600} stroke="rgba(0,0,0,0.7)" strokeWidth={3} style={{ paintOrder: "stroke" }}>
              <text x={((i + 0.5) * w) / boxes} y={12} textAnchor="middle">
                {String.fromCharCode(65 + i)}
              </text>
              <text x={5} y={((i + 0.5) * h) / boxes + 4}>
                {i + 1}
              </text>
            </g>
          ))}
      </svg>
      {guide === "lines" && (
        <button
          type="button"
          aria-label="Meeting point. Drag it, or move it with the arrow keys."
          className="absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-move touch-none items-center justify-center rounded-full"
          style={{ left: point.x * w, top: point.y * h }}
          onPointerDown={(e) => {
            e.stopPropagation();
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={drag}
          onPointerUp={(e) => e.stopPropagation()}
          onKeyDown={(e) => {
            const way = { ArrowLeft: [-0.02, 0], ArrowRight: [0.02, 0], ArrowUp: [0, -0.02], ArrowDown: [0, 0.02] }[e.key];
            if (!way) return;
            e.preventDefault();
            onPoint({ x: Math.min(1, Math.max(0, point.x + way[0])), y: Math.min(1, Math.max(0, point.y + way[1])) });
          }}
        >
          <span className="h-5 w-5 rounded-full border-2 border-black/60 bg-amber-300 shadow" />
        </button>
      )}
    </>
  );
});
