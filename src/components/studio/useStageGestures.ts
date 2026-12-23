"use client";

import { useEffect, useEffectEvent, useRef, useState, type PointerEvent as ReactPointerEvent, type MouseEvent as ReactMouseEvent, type RefObject } from "react";
import type { Pt } from "@/lib/align";

export const MAX_ZOOM = 6;

/** All sizes in CSS pixels at zoom 1. The viewport is the visible frame; the image may be larger. */
export type StageGeometry = { viewportW: number; viewportH: number; imageW: number; imageH: number };

/** Pan is stored as a fraction of the viewport, so it survives resizing. */
export type StageView = { zoom: number; x: number; y: number };

const HOME: StageView = { zoom: 1, x: 0, y: 0 };
const TAP_SLOP = 8;

const clampZoom = (z: number) => Math.min(MAX_ZOOM, Math.max(1, z));

export function clampView(v: StageView, g: StageGeometry): StageView {
  const zoom = clampZoom(v.zoom);
  if (!g.viewportW || !g.viewportH) return { zoom, x: 0, y: 0 };
  const limitX = Math.max(0, (g.imageW * zoom - g.viewportW) / 2) / g.viewportW;
  const limitY = Math.max(0, (g.imageH * zoom - g.viewportH) / 2) / g.viewportH;
  return { zoom, x: Math.min(limitX, Math.max(-limitX, v.x)), y: Math.min(limitY, Math.max(-limitY, v.y)) };
}

/** Image coordinates (0–1, unmirrored) → pixels inside the frame. */
export function imageToFrame(p: Pt, v: StageView, g: StageGeometry, flip: boolean): Pt {
  const x = flip ? 1 - p.x : p.x;
  return {
    x: g.viewportW * (0.5 + v.x) + (x - 0.5) * g.imageW * v.zoom,
    y: g.viewportH * (0.5 + v.y) + (p.y - 0.5) * g.imageH * v.zoom,
  };
}

/** Pixels inside the frame → image coordinates (0–1, unmirrored). */
export function frameToImage(p: Pt, v: StageView, g: StageGeometry, flip: boolean): Pt {
  const x = (p.x - g.viewportW * (0.5 + v.x)) / Math.max(1, g.imageW * v.zoom) + 0.5;
  return {
    x: flip ? 1 - x : x,
    y: (p.y - g.viewportH * (0.5 + v.y)) / Math.max(1, g.imageH * v.zoom) + 0.5,
  };
}

type Gesture =
  | { kind: "pan"; from: Pt; view: StageView }
  | { kind: "pinch"; distance: number; mid: Pt; view: StageView }
  | { kind: "handle"; id: string }
  | null;

type Options = {
  stageRef: RefObject<HTMLElement | null>;
  frameRef: RefObject<HTMLElement | null>;
  geometry: StageGeometry;
  initialView?: StageView;
  /** Called with frame-pixel positions. Handles are elements carrying `data-handle`. */
  onHandleStart?: (id: string, at: Pt) => void;
  onHandleMove?: (id: string, at: Pt) => void;
  /** A second finger turned the drag into a pinch: undo it. */
  onHandleCancel?: (id: string) => void;
  onTap?: (at: Pt) => void;
};

/**
 * One gesture engine for a zoomable image with draggable guides on top.
 * One finger / mouse drags a handle or pans, two fingers always pinch — even when the first
 * finger landed on a guide — and touches are ignored while a pen is down (palm rejection).
 */
export function useStageGestures(o: Options) {
  const { stageRef, frameRef, geometry } = o;
  const [rawView, setRawView] = useState<StageView>(o.initialView ?? HOME);
  const [gesturing, setGesturing] = useState(false);
  const view = clampView(rawView, geometry);

  const pointers = useRef(new Map<number, Pt & { type: string }>());
  const gesture = useRef<Gesture>(null);
  const downAt = useRef<Pt | null>(null);
  const frameJob = useRef<{ raf: number; run: () => void } | null>(null);

  // Pointer events can arrive several times per frame (240 Hz pens); render at most once per frame.
  function schedule(run: () => void) {
    if (frameJob.current) {
      frameJob.current.run = run;
      return;
    }
    frameJob.current = {
      run,
      raf: requestAnimationFrame(() => {
        const job = frameJob.current;
        frameJob.current = null;
        job?.run();
      }),
    };
  }

  function flush() {
    const job = frameJob.current;
    if (!job) return;
    cancelAnimationFrame(job.raf);
    frameJob.current = null;
    job.run();
  }

  useEffect(
    () => () => {
      if (frameJob.current) cancelAnimationFrame(frameJob.current.raf);
      frameJob.current = null;
    },
    [],
  );

  function toFrame(clientX: number, clientY: number): Pt {
    const r = frameRef.current?.getBoundingClientRect();
    return { x: clientX - (r?.left ?? 0), y: clientY - (r?.top ?? 0) };
  }

  /** Zooms so the image point under `focus` (frame pixels) stays put. */
  function zoomedAt(from: StageView, zoom: number, focus: Pt, to: Pt = focus): StageView {
    const { viewportW: w, viewportH: h } = geometry;
    const z = clampZoom(zoom);
    const ratio = z / from.zoom;
    return clampView(
      {
        zoom: z,
        x: (to.x - w / 2 - (focus.x - w / 2 - from.x * w) * ratio) / Math.max(1, w),
        y: (to.y - h / 2 - (focus.y - h / 2 - from.y * h) * ratio) / Math.max(1, h),
      },
      geometry,
    );
  }

  const zoomTo = (zoom: number, focus: Pt = { x: geometry.viewportW / 2, y: geometry.viewportH / 2 }) => setRawView(zoomedAt(view, zoom, focus));

  const onWheel = useEffectEvent((e: WheelEvent) => {
    if (!(e.ctrlKey || e.metaKey || e.altKey)) return;
    e.preventDefault();
    zoomTo(view.zoom * Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * 0.006), toFrame(e.clientX, e.clientY));
  });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const listener = (e: WheelEvent) => onWheel(e);
    el.addEventListener("wheel", listener, { passive: false });
    return () => el.removeEventListener("wheel", listener);
  }, [stageRef]);

  function beginPinch() {
    const [a, b] = [...pointers.current.values()];
    if (gesture.current?.kind === "handle") o.onHandleCancel?.(gesture.current.id);
    gesture.current = { kind: "pinch", distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, view };
    downAt.current = null;
    setGesturing(true);
  }

  function onPointerDown(e: ReactPointerEvent<HTMLElement>) {
    const target = e.target as Element;
    if (target.closest("button, select, input, textarea, label, a, dialog")) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const active = pointers.current;
    const penDown = [...active.values()].some((p) => p.type === "pen");
    if (penDown && e.pointerType === "touch") return;
    if (e.pointerType === "pen" && active.size) {
      active.clear();
      if (gesture.current?.kind === "handle") o.onHandleCancel?.(gesture.current.id);
      gesture.current = null;
    }
    flush();
    const at = toFrame(e.clientX, e.clientY);
    active.set(e.pointerId, { ...at, type: e.pointerType });
    e.currentTarget.setPointerCapture(e.pointerId);
    if (active.size === 2) {
      beginPinch();
      return;
    }
    if (active.size > 2) return;
    downAt.current = at;
    const handle = target.closest("[data-handle]")?.getAttribute("data-handle");
    if (handle) {
      gesture.current = { kind: "handle", id: handle };
      o.onHandleStart?.(handle, at);
      return;
    }
    gesture.current = { kind: "pan", from: at, view };
    setGesturing(true);
  }

  function onPointerMove(e: ReactPointerEvent<HTMLElement>) {
    const active = pointers.current;
    const known = active.get(e.pointerId);
    if (!known) return;
    const at = toFrame(e.clientX, e.clientY);
    active.set(e.pointerId, { ...at, type: known.type });
    if (downAt.current && Math.hypot(at.x - downAt.current.x, at.y - downAt.current.y) > TAP_SLOP) downAt.current = null;
    schedule(() => {
      const g = gesture.current;
      if (!g) return;
      if (g.kind === "pinch") {
        const [a, b] = [...active.values()];
        if (!a || !b) return;
        const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        setRawView(zoomedAt(g.view, (g.view.zoom * Math.hypot(a.x - b.x, a.y - b.y)) / g.distance, g.mid, mid));
        return;
      }
      if (g.kind === "handle") {
        o.onHandleMove?.(g.id, at);
        return;
      }
      setRawView(
        clampView(
          {
            zoom: g.view.zoom,
            x: g.view.x + (at.x - g.from.x) / Math.max(1, geometry.viewportW),
            y: g.view.y + (at.y - g.from.y) / Math.max(1, geometry.viewportH),
          },
          geometry,
        ),
      );
    });
  }

  function release(e: ReactPointerEvent<HTMLElement>, cancelled: boolean) {
    const active = pointers.current;
    if (!active.has(e.pointerId)) return;
    flush();
    active.delete(e.pointerId);
    const g = gesture.current;
    if (active.size === 0) {
      if (!cancelled && downAt.current && g?.kind === "pan") o.onTap?.(downAt.current);
      if (cancelled && g?.kind === "handle") o.onHandleCancel?.(g.id);
      gesture.current = null;
      downAt.current = null;
      setGesturing(false);
    } else if (active.size === 1 && g?.kind === "pinch") {
      const [rest] = [...active.values()];
      gesture.current = { kind: "pan", from: { x: rest.x, y: rest.y }, view };
    }
  }

  function onDoubleClick(e: ReactMouseEvent<HTMLElement>, naturalZoom: number) {
    if ((e.target as Element).closest("button, select, input, textarea, label, a, dialog, [data-handle]")) return;
    zoomTo(view.zoom > 1.05 ? 1 : Math.max(2, naturalZoom), toFrame(e.clientX, e.clientY));
  }

  return {
    view,
    gesturing,
    zoomTo,
    reset: () => setRawView(HOME),
    onDoubleClick,
    stageProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp: (e: ReactPointerEvent<HTMLElement>) => release(e, false),
      onPointerCancel: (e: ReactPointerEvent<HTMLElement>) => release(e, true),
    },
  };
}
