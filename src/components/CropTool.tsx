"use client";

/* eslint-disable @next/next/no-img-element */
import { useState, type KeyboardEvent, type PointerEvent } from "react";
import { Check, Loader2, ScanFace, X } from "lucide-react";

/** A part of a picture, in percent of its width and height. */
export type CropArea = { x: number; y: number; w: number; h: number };
export const WHOLE: CropArea = { x: 0, y: 0, w: 100, h: 100 };

const LEAST = 8;
const clamp = (v: number, low: number, high: number) => Math.min(high, Math.max(low, v));

/** Which edges a handle moves: -1 the left or top one, 1 the right or bottom one, 0 the whole box. */
type Grip = { dx: -1 | 0 | 1; dy: -1 | 0 | 1; label: string };
const CORNERS: Grip[] = [
  { dx: -1, dy: -1, label: "Top left corner" },
  { dx: 1, dy: -1, label: "Top right corner" },
  { dx: -1, dy: 1, label: "Bottom left corner" },
  { dx: 1, dy: 1, label: "Bottom right corner" },
];
const BODY: Grip = { dx: 0, dy: 0, label: "Crop area" };

function moved(a: CropArea, grip: Grip, mx: number, my: number): CropArea {
  if (!grip.dx) return { ...a, x: clamp(a.x + mx, 0, 100 - a.w), y: clamp(a.y + my, 0, 100 - a.h) };
  const [right, bottom] = [a.x + a.w, a.y + a.h];
  const x = grip.dx < 0 ? clamp(a.x + mx, 0, right - LEAST) : a.x;
  const y = grip.dy < 0 ? clamp(a.y + my, 0, bottom - LEAST) : a.y;
  const r = grip.dx > 0 ? clamp(right + mx, a.x + LEAST, 100) : right;
  const b = grip.dy > 0 ? clamp(bottom + my, a.y + LEAST, 100) : bottom;
  return { x, y, w: r - x, h: b - y };
}

/** The area round a head, measured in head heights: above it, down from its top, and across. */
function round(head: CropArea, width: number, height: number, up: number, down: number, across: number): CropArea {
  const wide = ((head.h * height) / width) * across;
  const x = clamp(head.x + head.w / 2 - wide / 2, 0, 100);
  const y = clamp(head.y - head.h * up, 0, 100);
  return { x, y, w: Math.min(100, head.x + head.w / 2 + wide / 2) - x, h: Math.min(100, head.y + head.h * down) - y };
}

/** Lets someone choose part of a picture by hand, or find the head and shoulders in it. */
export function CropTool({ src, width, height, start, onDone, onCancel }: { src: string; width: number; height: number; start: CropArea; onDone: (area: CropArea) => void; onCancel: () => void }) {
  const [area, setArea] = useState(start);
  const [finding, setFinding] = useState(false);
  const [note, setNote] = useState("");
  const [drag, setDrag] = useState<{ grip: Grip; x: number; y: number; from: CropArea } | null>(null);

  function grab(e: PointerEvent, grip: Grip) {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({ grip, x: e.clientX, y: e.clientY, from: area });
  }
  function pull(e: PointerEvent) {
    const box = e.currentTarget.closest("[data-stage]")?.getBoundingClientRect();
    if (drag && box) setArea(moved(drag.from, drag.grip, ((e.clientX - drag.x) / box.width) * 100, ((e.clientY - drag.y) / box.height) * 100));
  }
  function press(e: KeyboardEvent, grip: Grip) {
    const step = e.shiftKey ? 5 : 1;
    const way = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!way) return;
    e.preventDefault();
    e.stopPropagation();
    setArea((a) => moved(a, grip, way[0], way[1]));
  }
  const handlers = (grip: Grip) => ({
    onPointerDown: (e: PointerEvent) => grab(e, grip),
    onPointerMove: pull,
    onPointerUp: () => setDrag(null),
    onPointerCancel: () => setDrag(null),
    onKeyDown: (e: KeyboardEvent) => press(e, grip),
  });

  async function find(up: number, down: number, across: number) {
    setFinding(true);
    setNote("");
    try {
      const { fitHeadIn } = await import("@/lib/face-finder");
      const fit = await fitHeadIn(src);
      if (fit) setArea(round(fit.box, width, height, up, down, across));
      else setNote("We couldn’t find a face here. Drag the corners instead.");
    } catch {
      setNote("The face finder didn’t load. Drag the corners instead.");
    } finally {
      setFinding(false);
    }
  }

  return (
    <div className="card space-y-3 p-3" role="group" aria-label="Crop the picture">
      <div className="flex justify-center">
        <div data-stage className="relative touch-none overflow-hidden rounded-xl select-none">
          <img src={src} alt="The whole picture" draggable={false} className="block max-h-[520px] w-auto max-w-full" />
          <div
            tabIndex={0}
            role="group"
            aria-label="Crop area. Move it with the arrow keys."
            className="absolute cursor-move outline-2 outline-white"
            style={{ left: `${area.x}%`, top: `${area.y}%`, width: `${area.w}%`, height: `${area.h}%`, boxShadow: "0 0 0 9999px rgb(0 0 0 / 0.62)" }}
            {...handlers(BODY)}
          >
            {CORNERS.map((c) => (
              <button
                key={c.label}
                type="button"
                aria-label={`${c.label}. Move it with the arrow keys.`}
                className={`absolute flex h-11 w-11 items-center justify-center ${c.dx < 0 ? "left-0" : "right-0"} ${c.dy < 0 ? "top-0" : "bottom-0"} ${c.dx === c.dy ? "cursor-nwse-resize" : "cursor-nesw-resize"}`}
                {...handlers(c)}
              >
                <span className={`absolute h-5 w-5 border-white ${c.dx < 0 ? "left-0 border-l-4" : "right-0 border-r-4"} ${c.dy < 0 ? "top-0 border-t-4" : "bottom-0 border-b-4"}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn-outline" disabled={finding} onClick={() => void find(0.3, 1.45, 2.3)}>
          {finding ? <Loader2 className="h-4 w-4 animate-spin" /> : <ScanFace className="h-4 w-4" />} Head and shoulders
        </button>
        <button type="button" className="btn-outline" disabled={finding} onClick={() => void find(0.12, 1.12, 1.15)}>
          Face only
        </button>
        <button type="button" className="btn-outline" disabled={finding} onClick={() => setArea(WHOLE)}>
          Whole picture
        </button>
      </div>
      {note && <p role="status" className="text-xs text-error">{note}</p>}
      <p className="text-xs text-muted">Drag the corners, or drag inside the box to move it. The part you cut off never leaves this device.</p>
      <div className="flex gap-2">
        <button type="button" className="btn-primary flex-1" disabled={finding} onClick={() => onDone(area)}>
          <Check className="h-4 w-4" /> Use this crop
        </button>
        <button type="button" className="btn-ghost" onClick={onCancel}>
          <X className="h-4 w-4" /> Cancel
        </button>
      </div>
    </div>
  );
}
