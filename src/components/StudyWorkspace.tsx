"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { useRouter } from "next/navigation";
import {
  Brush,
  Camera,
  CircleCheck,
  Columns2,
  Contrast,
  Droplets,
  FlipHorizontal2,
  Grid3x3,
  ImagePlus,
  Layers,
  Maximize2,
  Minimize2,
  Minus,
  Paintbrush,
  Pause,
  PersonStanding,
  Pipette,
  Play,
  Plus,
  RotateCcw,
  ScanFace,
  Star,
  Timer,
  X,
} from "lucide-react";
import { PIGMENTS, analyzeColor, grayHex, kmeansPalette, rgbToHex, sortByLightness } from "@/lib/colors";
import { GRID_KINDS, PAPERS, STUDY_MEDIUMS, STUDY_TYPES, formatClock, type ViewerPreset } from "@/lib/taxonomy";
import { GridOverlay, PosterizeDefs, beep, fileToJpeg, readPixels } from "./client-bits";
import { MediaFilterDefs } from "./filters";

type Box = { x: number; y: number; w: number; h: number };
type Drawing = { url: string; file: File; w: number; h: number };

type Props = {
  refData: { id: number; slug: string; title: string; src: string; width: number; height: number; category: string; palette: string[] };
  initialTimerSec?: number;
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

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

function defaultBox(kind: "loomis" | "figure", W: number, H: number): Box {
  if (kind === "figure") {
    const h = 88;
    const w = (((h / 100) * H * 0.3) / W) * 100;
    return { x: 50 - w / 2, y: 6, w, h };
  }
  const h = 40;
  const w = (((h / 100) * H * 0.75) / W) * 100;
  return { x: 50 - w / 2, y: 12, w, h };
}

function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setSize({ w: entry.contentRect.width, h: entry.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
}

function Segmented<T extends string | number>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1 rounded-xl bg-paper-2 p-1">
      {options.map((o) => (
        <button
          key={String(o.value)}
          type="button"
          onClick={() => onChange(o.value)}
          className={`flex-1 rounded-lg px-2 py-1 text-xs font-medium transition ${
            value === o.value ? "bg-white text-ink shadow-sm" : "text-graphite hover:text-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function ColorRow({ hex }: { hex: string }) {
  const a = analyzeColor(hex);
  return (
    <li className="flex gap-3 rounded-xl border border-ink/10 bg-white/60 p-2.5">
      <div className="flex shrink-0 flex-col gap-1">
        <span className="h-10 w-10 rounded-lg ring-1 ring-ink/10" style={{ background: hex }} />
        <span className="h-3 w-10 rounded ring-1 ring-ink/10" style={{ background: grayHex(hex) }} title="Value (grayscale)" />
      </div>
      <div className="min-w-0 flex-1 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono font-semibold">{hex}</span>
          <span className="chip capitalize">{a.temperature}</span>
        </div>
        <p className="mt-0.5 text-graphite">
          Value {a.valueStep}/9 · Pencil <b className="text-ink">{a.grade}</b> · <span title={a.consistency.note}>{a.consistency.label}</span>
        </p>
        <p className="mt-1 font-semibold text-ink">{a.recipe.name}</p>
        {a.recipe.pigments.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1">
            {a.recipe.pigments.map((p) => (
              <span key={p} className="inline-flex items-center gap-1 rounded-full bg-paper-2 px-1.5 py-0.5 text-[11px]">
                <span className="h-2 w-2 rounded-full" style={{ background: PIGMENTS[p]?.hex ?? "#999" }} />
                {p}
              </span>
            ))}
          </div>
        )}
        <p className="mt-1 text-graphite/90">{a.recipe.note}</p>
      </div>
    </li>
  );
}

function DrawingStage({ drawing, flip, gridKind, dark, gray }: { drawing: Drawing; flip: boolean; gridKind: string; dark: boolean; gray: boolean }) {
  const [ref, size] = useSize<HTMLDivElement>();
  const fit = size.w && size.h ? Math.min(size.w / drawing.w, size.h / drawing.h) : 0;
  return (
    <div ref={ref} className="relative h-[62vh] min-h-[380px] overflow-hidden rounded-2xl bg-[#1d1b18]">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative" style={{ width: drawing.w * fit, height: drawing.h * fit }}>
          <img
            src={drawing.url}
            alt="Your drawing"
            className="block h-full w-full"
            style={{ transform: flip ? "scaleX(-1)" : undefined, filter: gray ? "grayscale(1)" : undefined }}
          />
          {gridKind !== "none" && <GridOverlay kind={gridKind} dark={dark} />}
        </div>
      </div>
      <span className="absolute top-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white">Your drawing</span>
    </div>
  );
}

export default function StudyWorkspace({ refData, initialTimerSec }: Props) {
  const router = useRouter();
  const W = refData.width;
  const H = refData.height;
  const defaultGuide = refData.category === "figure" ? "figure" : "loomis";

  // ----- view tools -----
  const [gray, setGray] = useState(false);
  const [levels, setLevels] = useState(0);
  const [shift, setShift] = useState(0);
  const [blur, setBlur] = useState(0);
  const [flip, setFlip] = useState(false);
  const [gridKind, setGridKind] = useState<string>("none");
  const [gridDark, setGridDark] = useState(false);
  const [media, setMedia] = useState<"none" | "charcoal" | "watercolor">("none");
  const [paperId, setPaperId] = useState("none");
  const [landscape, setLandscape] = useState(false);
  const [guide, setGuide] = useState<"none" | "loomis" | "figure">("none");
  const [box, setBox] = useState<Box>(() => defaultBox(defaultGuide, W, H));
  const [rot, setRot] = useState(0);
  const [heads, setHeads] = useState(8);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [picker, setPicker] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [palette, setPalette] = useState<string[]>(() => sortByLightness(refData.palette));
  const [tab, setTab] = useState<"view" | "color" | "log">("view");

  // ----- compare -----
  const [drawing, setDrawing] = useState<Drawing | null>(null);
  const [compareMode, setCompareMode] = useState<"side" | "overlay">("side");
  const [overlayOpacity, setOverlayOpacity] = useState(0.5);
  const [drawingFlip, setDrawingFlip] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // ----- timer -----
  const [timerMode, setTimerMode] = useState<"up" | "down">(initialTimerSec ? "down" : "up");
  const [target, setTarget] = useState(initialTimerSec ?? 900);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const startRef = useRef<{ t0: number; base: number } | null>(null);

  // ----- log form -----
  const [medium, setMedium] = useState("pencil");
  const [studyType, setStudyType] = useState("finished");
  const [minutes, setMinutes] = useState(initialTimerSec ? Math.round(initialTimerSec / 60) : 15);
  const [rating, setRating] = useState(3);
  const [notes, setNotes] = useState("");
  const [attach, setAttach] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const [stageRef, stage] = useSize<HTMLDivElement>();
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const pixels = useRef<ImageData | null>(null);
  const panState = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ dist: number; zoom: number; mx: number; my: number } | null>(null);
  const drag = useRef<{ mode: "move" | "resize"; sx: number; sy: number; box: Box } | null>(null);

  const paperDef = paperId === "none" ? undefined : PAPERS.find((p) => p.id === paperId);
  const paperRatio = paperDef ? (landscape ? paperDef.h / paperDef.w : paperDef.w / paperDef.h) : W / H;
  const viewAspect = Math.max(0.1, paperRatio);
  const maxFrameH = Math.max(0, stage.h - 36);
  const maxFrameW = Math.max(0, stage.w - 36);
  const viewportH = maxFrameH && maxFrameW ? Math.min(maxFrameH, maxFrameW / viewAspect) : 0;
  const viewportW = viewportH * viewAspect;
  // The frame stays the selected paper ratio. The source image is scaled to cover it,
  // then moved behind this fixed viewport; grid coordinates are always paper coordinates.
  const fit = viewportW && viewportH ? Math.max(viewportW / W, viewportH / H) : 0;
  const imageW = W * fit;
  const imageH = H * fit;
  const clampZoom = (z: number) => Math.min(6, Math.max(1, z));
  function clampPan(p: { x: number; y: number }, z: number) {
    if (!viewportW || !viewportH) return { x: 0, y: 0 };
    const maxX = Math.max(0, (imageW * z - viewportW) / 2);
    const maxY = Math.max(0, (imageH * z - viewportH) / 2);
    const limitX = maxX / viewportW;
    const limitY = maxY / viewportH;
    return {
      x: Math.min(limitX, Math.max(-limitX, p.x)),
      y: Math.min(limitY, Math.max(-limitY, p.y)),
    };
  }

  // Load pixels for the eyedropper + palette extraction
  useEffect(() => {
    let cancelled = false;
    readPixels(refData.src, 480)
      .then((data) => {
        if (cancelled) return;
        pixels.current = data;
        if (!refData.palette.length) setPalette(kmeansPalette(data.data, 7, 2));
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [refData.src, refData.palette.length]);

  // Ctrl/⌘ + wheel (or trackpad pinch) zoom
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!(e.ctrlKey || e.metaKey || e.altKey)) return;
      e.preventDefault();
      const next = clampZoom(zoom * (e.deltaY < 0 ? 1.12 : 1 / 1.12));
      setZoom(next);
      setPan((p) => clampPan(p, next));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [stageRef, zoom, stage.w, stage.h, paperId, landscape]);

  useEffect(() => {
    setPan((current) => clampPan(current, zoom));
    // Keep a valid crop when the paper orientation or fullscreen viewport changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom, stage.w, stage.h, paperId, landscape]);

  // Timer loop
  useEffect(() => {
    if (!running) return;
    startRef.current = { t0: performance.now(), base: elapsed };
    const id = window.setInterval(() => {
      const s = startRef.current;
      if (s) setElapsed(s.base + (performance.now() - s.t0) / 1000);
    }, 250);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  useEffect(() => {
    if (!running && elapsed > 0) setMinutes(Math.max(1, Math.round(elapsed / 60)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  useEffect(() => {
    if (running && timerMode === "down" && elapsed >= target) {
      setRunning(false);
      setElapsed(target);
      beep(660, 0.25);
      window.setTimeout(() => beep(880, 0.35), 300);
      setTab("log");
      setMessage({ ok: true, text: "Time! Log your study below." });
    }
  }, [elapsed, running, target, timerMode]);

  // Revoke drawing object URLs
  useEffect(() => {
    return () => {
      if (drawing) URL.revokeObjectURL(drawing.url);
    };
  }, [drawing]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      switch (e.key.toLowerCase()) {
        case "g":
          setGray((v) => !v);
          break;
        case "v":
          setLevels((l) => (l === 0 ? 2 : l === 2 ? 3 : l === 3 ? 5 : 0));
          break;
        case "f":
          setFlip((v) => !v);
          break;
        case "h":
          setGridKind((k) => GRID_KINDS[(GRID_KINDS.findIndex((g) => g.id === k) + 1) % GRID_KINDS.length].id);
          break;
        case "b":
          setBlur((b) => (b ? 0 : 6));
          break;
        case "l":
          setGuide((g) => (g === "loomis" ? "none" : "loomis"));
          break;
        case "p":
          setPicker((p) => !p);
          break;
        case "0":
          setZoom(1);
          break;
        case " ":
          e.preventDefault();
          setRunning((r) => !r);
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const update = () => setIsFullscreen(document.fullscreenElement === stageRef.current);
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, [stageRef]);

  async function toggleViewerFullscreen() {
    const el = stageRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement === el) await document.exitFullscreen();
      else await el.requestFullscreen();
    } catch {
      setMessage({ ok: false, text: "Fullscreen is not available in this browser." });
    }
  }

  function launchTimedPractice() {
    const preset: ViewerPreset = {
      gray,
      levels: levels as ViewerPreset["levels"],
      shift,
      blur,
      media,
      gridKind,
      gridDark,
      paperId,
      landscape,
      flip,
      zoom,
      panX: pan.x,
      panY: pan.y,
      guide,
      guideBox: box,
      guideRotation: rot,
      heads,
    };
    const params = new URLSearchParams({
      ref: refData.slug,
      category: refData.category,
      view: "1",
      gray: preset.gray ? "1" : "0",
      levels: String(preset.levels),
      shift: preset.shift.toFixed(2),
      blur: String(preset.blur),
      guide: preset.guide,
      guideX: preset.guideBox.x.toFixed(2),
      guideY: preset.guideBox.y.toFixed(2),
      guideW: preset.guideBox.w.toFixed(2),
      guideH: preset.guideBox.h.toFixed(2),
      guideRot: String(preset.guideRotation),
      heads: String(preset.heads),
      media: preset.media,
      grid: preset.gridKind,
      gridDark: preset.gridDark ? "1" : "0",
      paper: preset.paperId,
      landscape: preset.landscape ? "1" : "0",
      flip: preset.flip ? "1" : "0",
      zoom: preset.zoom.toFixed(2),
      panX: preset.panX.toFixed(4),
      panY: preset.panY.toFixed(4),
    });
    router.push(`/practice?${params.toString()}`);
  }

  function switchGuide(next: "none" | "loomis" | "figure") {
    if (next !== "none" && next !== guide) {
      setBox(defaultBox(next, W, H));
      setRot(0);
    }
    setGuide(next);
  }

  function sampleAt(clientX: number, clientY: number) {
    const img = imgRef.current;
    const data = pixels.current;
    const frame = frameRef.current;
    if (!img || !data || !frame) return;
    const fr = frame.getBoundingClientRect();
    if (clientX < fr.left || clientX > fr.right || clientY < fr.top || clientY > fr.bottom) return;
    const r = img.getBoundingClientRect();
    let rx = (clientX - r.left) / r.width;
    const ry = (clientY - r.top) / r.height;
    if (rx < 0 || rx > 1 || ry < 0 || ry > 1) return;
    if (flip) rx = 1 - rx;
    const cx = Math.round(rx * (data.width - 1));
    const cy = Math.round(ry * (data.height - 1));
    let R = 0;
    let G = 0;
    let B = 0;
    let n = 0;
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        const x = cx + dx;
        const y = cy + dy;
        if (x < 0 || y < 0 || x >= data.width || y >= data.height) continue;
        const i = (y * data.width + x) * 4;
        R += data.data[i];
        G += data.data[i + 1];
        B += data.data[i + 2];
        n++;
      }
    }
    if (!n) return;
    setPicked((p) => [rgbToHex([R / n, G / n, B / n]), ...p].slice(0, 8));
    setTab("color");
  }

  function onStagePointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    const target = e.target as HTMLElement;
    if (target.closest("button, select, input, textarea, label")) return;
    if (picker && e.pointerType === "mouse" && e.button === 0) {
      sampleAt(e.clientX, e.clientY);
      return;
    }
    if (e.button !== 0 && e.pointerType === "mouse") return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size >= 2) {
      const pts = Array.from(pointers.current.values());
      pinch.current = {
        dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y),
        zoom,
        mx: (pts[0].x + pts[1].x) / 2,
        my: (pts[0].y + pts[1].y) / 2,
      };
      panState.current = null;
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }
    if (zoom <= 1.001 && !paperDef) return;
    panState.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function startDrag(e: ReactPointerEvent<HTMLDivElement>, mode: "move" | "resize") {
    if (picker) return;
    e.stopPropagation();
    e.preventDefault();
    drag.current = { mode, sx: e.clientX, sy: e.clientY, box };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onDragMove(e: ReactPointerEvent<HTMLDivElement>) {
    const d = drag.current;
    const f = frameRef.current;
    if (!d || !f) return;
    const r = f.getBoundingClientRect();
    const dx = ((e.clientX - d.sx) / r.width) * 100;
    const dy = ((e.clientY - d.sy) / r.height) * 100;
    if (d.mode === "move") setBox({ ...d.box, x: d.box.x + dx, y: d.box.y + dy });
    else setBox({ ...d.box, w: Math.max(4, d.box.w + dx), h: Math.max(4, d.box.h + dy) });
  }

  async function loadDrawing(file: File | undefined) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => setDrawing({ url, file, w: img.naturalWidth, h: img.naturalHeight });
    img.src = url;
  }

  async function saveStudy() {
    setSaving(true);
    setMessage(null);
    try {
      let image: string | undefined;
      let imageWidth: number | undefined;
      let imageHeight: number | undefined;
      if (drawing && attach) {
        const j = await fileToJpeg(drawing.file, 1400, 0.85);
        image = j.dataUrl;
        imageWidth = j.width;
        imageHeight = j.height;
      }
      const res = await fetch("/api/studies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          refId: refData.id,
          medium,
          studyType,
          durationSec: Math.round(minutes * 60),
          rating,
          notes,
          image,
          imageWidth,
          imageHeight,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Could not save");
      setMessage({ ok: true, text: "Saved to your journal." });
      setNotes("");
      router.refresh();
    } catch (err) {
      setMessage({ ok: false, text: err instanceof Error ? err.message : "Could not save" });
    } finally {
      setSaving(false);
    }
  }

  const filter = [
    levels ? "url(#gw-values)" : gray ? "grayscale(1)" : "",
    media !== "none" ? `url(#gw-${media})` : "",
    blur ? `blur(${blur}px)` : "",
  ].filter(Boolean).join(" ") || undefined;
  const compareSide = Boolean(drawing && compareMode === "side");
  const shown = timerMode === "down" ? Math.max(0, target - elapsed) : elapsed;
  const figureLines = Array.from({ length: Math.floor(heads) + 1 }, (_, i) => i / heads).concat(heads % 1 ? [1] : []);
  const hud = [
    levels ? `${levels} values` : gray ? "Grayscale" : "",
    blur ? "Squint" : "",
    flip ? "Mirrored" : "",
    gridKind !== "none" ? `Grid ${GRID_KINDS.find((g) => g.id === gridKind)?.label ?? ""}` : "",
    paperDef ? `Paper ${paperDef.label}${landscape ? " L" : ""}` : "",
    zoom > 1 ? `${Math.round(zoom * 100)}%` : "",
  ].filter(Boolean);

  const toolBtn = (on: boolean) => `tool-btn ${on ? "tool-btn-on" : ""}`;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
      <div className="min-w-0">
        <div className={compareSide ? "grid grid-cols-2 gap-3" : ""}>
          <div
            ref={stageRef}
            className="gw-viewer-stage relative h-[62vh] min-h-[380px] touch-none overflow-hidden rounded-2xl bg-[#1d1b18] select-none"
            style={{ cursor: picker ? "crosshair" : zoom > 1 || paperDef ? "grab" : "default" }}
            onPointerDown={onStagePointerDown}
            onPointerMove={(e) => {
              if (pointers.current.has(e.pointerId)) pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
              const pc = pinch.current;
              if (pc && pointers.current.size >= 2) {
                const pts = Array.from(pointers.current.values());
                const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
                const mx = (pts[0].x + pts[1].x) / 2;
                const my = (pts[0].y + pts[1].y) / 2;
                const next = clampZoom(pc.zoom * (d / Math.max(1, pc.dist)));
                setZoom(next);
                setPan((p) => clampPan({
                  x: p.x + (mx - pc.mx) / Math.max(1, viewportW),
                  y: p.y + (my - pc.my) / Math.max(1, viewportH),
                }, next));
                pc.mx = mx;
                pc.my = my;
                return;
              }
              const s = panState.current;
              if (s) setPan(clampPan({
                x: s.px + (e.clientX - s.x) / Math.max(1, viewportW),
                y: s.py + (e.clientY - s.y) / Math.max(1, viewportH),
              }, zoom));
            }}
            onPointerUp={(e) => {
              pointers.current.delete(e.pointerId);
              if (pointers.current.size < 2) pinch.current = null;
              if (pointers.current.size === 0) panState.current = null;
            }}
            onPointerCancel={(e) => {
              pointers.current.delete(e.pointerId);
              pinch.current = null;
              panState.current = null;
            }}
            onDoubleClick={() => {
              const nat = fit > 0 ? clampZoom(1 / fit) : 1;
              setZoom((z) => {
                const target = z > 1.05 ? 1 : nat;
                setPan((p) => clampPan(p, target));
                return target;
              });
            }}
          >
            <PosterizeDefs id="gw-values" levels={levels || 3} shift={shift} />
            <MediaFilterDefs />
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div
                ref={frameRef}
                className={`gw-paper-frame relative shrink-0 overflow-hidden ${paperDef ? "border border-paper/70 shadow-[0_0_0_9999px_rgba(16,14,12,0.38)]" : ""}`}
                style={{ width: viewportW, height: viewportH, background: paperDef ? "#f7f2e8" : "transparent" }}
              >
                <img
                  ref={imgRef}
                  src={refData.src}
                  alt={refData.title}
                  draggable={false}
                  className="absolute top-1/2 left-1/2 block max-w-none select-none"
                  style={{
                    width: imageW,
                    height: imageH,
                    filter,
                    transform: `translate(-50%, -50%) translate(${pan.x * viewportW}px, ${pan.y * viewportH}px) scale(${zoom}) ${flip ? "scaleX(-1)" : ""}`,
                    transformOrigin: "center center",
                  }}
                />
                {drawing && compareMode === "overlay" && (
                  <img
                    src={drawing.url}
                    alt="Your drawing overlay"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                    style={{ opacity: overlayOpacity, transform: drawingFlip ? "scaleX(-1)" : undefined }}
                  />
                )}
                {gridKind !== "none" && <GridOverlay kind={gridKind} dark={gridDark} />}
                <div className="pointer-events-none absolute inset-0 border border-white/20" />
                <span className="pointer-events-none absolute top-2 left-2 rounded bg-black/65 px-2 py-1 text-[10px] font-semibold text-white">
                  {paperDef
                    ? `${paperDef.label} · ${landscape ? `${paperDef.h} × ${paperDef.w}` : `${paperDef.w} × ${paperDef.h}`}${paperDef.unit ? ` ${paperDef.unit}` : ""} · locked crop`
                    : "Original ratio"}
                </span>
                {guide !== "none" && (
                  <div
                    className="absolute cursor-move border-[1.5px] border-dashed border-amber-300"
                    style={{
                      left: `${box.x}%`,
                      top: `${box.y}%`,
                      width: `${box.w}%`,
                      height: `${box.h}%`,
                      transform: `rotate(${rot}deg)`,
                      filter: "drop-shadow(0 0 1px rgba(0,0,0,0.85))",
                    }}
                    onPointerDown={(e) => startDrag(e, "move")}
                    onPointerMove={onDragMove}
                    onPointerUp={() => (drag.current = null)}
                  >
                    {guide === "loomis" ? (
                      <>
                        <div className="absolute inset-y-0 left-1/2 border-l border-amber-300/80" />
                        <div className="absolute inset-x-0 bg-amber-300/10" style={{ top: `${(3 / 7) * 100}%`, height: `${(2 / 7) * 100}%` }} />
                        {LOOMIS_LINES.map((l) => (
                          <div
                            key={l.label}
                            className={`absolute inset-x-0 border-t ${l.strong ? "border-amber-200" : "border-amber-300/80"}`}
                            style={{ top: `${l.at * 100}%` }}
                          >
                            <span className="absolute left-full ml-1.5 -translate-y-1/2 rounded bg-black/60 px-1 py-px text-[10px] whitespace-nowrap text-amber-100">
                              {l.label}
                            </span>
                          </div>
                        ))}
                        {[20, 40, 60, 80].map((x) => (
                          <div key={x} className="absolute h-[8%] border-l border-amber-200" style={{ left: `${x}%`, top: "46%" }} />
                        ))}
                        <span className="absolute right-full mr-1.5 -translate-y-1/2 rounded bg-black/60 px-1 py-px text-[10px] whitespace-nowrap text-amber-100" style={{ top: "57%" }}>
                          Ears
                        </span>
                      </>
                    ) : (
                      <>
                        <div className="absolute inset-y-0 left-1/2 border-l border-amber-300/60" />
                        <div className="absolute inset-x-0 border-t-2 border-rose" style={{ top: "50%" }}>
                          <span className="absolute left-full ml-1.5 -translate-y-1/2 rounded bg-black/60 px-1 py-px text-[10px] whitespace-nowrap text-rose-100">½ height</span>
                        </div>
                        {figureLines.map((at, i) => (
                          <div key={`${at}-${i}`} className="absolute inset-x-0 border-t border-amber-300/80" style={{ top: `${at * 100}%` }}>
                            <span className="absolute right-full mr-1.5 -translate-y-1/2 rounded bg-black/60 px-1 py-px text-[10px] whitespace-nowrap text-amber-100">
                              {heads === 8 ? FIGURE_LABELS_8[i] ?? "" : i === 0 ? "Crown" : at === 1 ? "Feet" : `${i}`}
                            </span>
                          </div>
                        ))}
                      </>
                    )}
                    <div
                      className="absolute -right-2 -bottom-2 h-4 w-4 cursor-nwse-resize rounded-full border-2 border-white bg-amber-400 shadow"
                      onPointerDown={(e) => startDrag(e, "resize")}
                    />
                  </div>
                )}
              </div>
            </div>
            {hud.length > 0 && (
              <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
                {hud.map((h) => (
                  <span key={h} className="rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white">
                    {h}
                  </span>
                ))}
              </div>
            )}
            <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
              <button type="button" onClick={launchTimedPractice} className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-black/60 px-3 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur hover:bg-black/80">
                <Timer className="h-3.5 w-3.5" /> Practice this view
              </button>
              <button type="button" onClick={toggleViewerFullscreen} className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-black/60 px-3 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur hover:bg-black/80" aria-label={isFullscreen ? "Exit fullscreen viewer" : "Open fullscreen viewer"}>
                {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">{isFullscreen ? "Exit" : "Fullscreen"}</span>
              </button>
            </div>
            {isFullscreen && (
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/65 px-3 py-1.5 text-[11px] text-white/90">
                {paperDef ? `${paperDef.label} locked crop` : "Original image ratio"} · {GRID_KINDS.find((g) => g.id === gridKind)?.label} grid · {media === "none" ? (levels ? `${levels}-value` : gray ? "grayscale" : "colour") : media}
                <span className="ml-2 text-white/60">Esc to exit · drag to pan · pinch / wheel to zoom</span>
              </div>
            )}
            {picker && (
              <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-sienna px-3 py-1 text-[11px] font-semibold text-white">
                Eyedropper: click to sample a color
              </span>
            )}
          </div>
          {compareSide && drawing && (
            <DrawingStage drawing={drawing} flip={drawingFlip} gridKind={gridKind} dark={gridDark} gray={gray || levels > 0} />
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <button type="button" className={toolBtn(gray && !levels)} onClick={() => setGray((v) => !v)} title="Grayscale (G)">
            <Contrast className="h-3.5 w-3.5" /> Grayscale
          </button>
          <button
            type="button"
            className={toolBtn(levels > 0)}
            onClick={() => setLevels((l) => (l === 0 ? 3 : l === 3 ? 5 : l === 5 ? 2 : 0))}
            title="Value posterize (V)"
          >
            <Layers className="h-3.5 w-3.5" /> {levels ? `${levels} values` : "Values"}
          </button>
          <button type="button" className={toolBtn(blur > 0)} onClick={() => setBlur((b) => (b ? 0 : 6))} title="Squint blur (B)">
            <Droplets className="h-3.5 w-3.5" /> Squint
          </button>
          <button type="button" className={toolBtn(flip)} onClick={() => setFlip((v) => !v)} title="Mirror (F)">
            <FlipHorizontal2 className="h-3.5 w-3.5" /> Mirror
          </button>
          <select
            aria-label="Grid"
            className="tool-btn cursor-pointer"
            value={gridKind}
            onChange={(e) => setGridKind(e.target.value)}
            title="Grid (H cycles)"
          >
            {GRID_KINDS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label === "None" ? "Grid: none" : `Grid: ${g.label}`}
              </option>
            ))}
          </select>
          <button type="button" className={toolBtn(media === "charcoal")} onClick={() => setMedia((m) => (m === "charcoal" ? "none" : "charcoal"))} title="Charcoal filter">
            <Brush className="h-3.5 w-3.5" /> Charcoal
          </button>
          <button type="button" className={toolBtn(media === "watercolor")} onClick={() => setMedia((m) => (m === "watercolor" ? "none" : "watercolor"))} title="Watercolor filter">
            <Paintbrush className="h-3.5 w-3.5" /> Watercolor
          </button>
          <button type="button" className={toolBtn(guide === "loomis")} onClick={() => switchGuide(guide === "loomis" ? "none" : "loomis")} title="Loomis head guide (L)">
            <ScanFace className="h-3.5 w-3.5" /> Loomis
          </button>
          <button type="button" className={toolBtn(guide === "figure")} onClick={() => switchGuide(guide === "figure" ? "none" : "figure")} title="Figure head-count guide">
            <PersonStanding className="h-3.5 w-3.5" /> Heads
          </button>
          <button type="button" className={toolBtn(picker)} onClick={() => setPicker((p) => !p)} title="Eyedropper (P)">
            <Pipette className="h-3.5 w-3.5" /> Eyedropper
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button type="button" className="tool-btn" onClick={() => setZoom((z) => clampZoom(z / 1.3))} aria-label="Zoom out">
              <Minus className="h-3.5 w-3.5" />
            </button>
            <input
              type="range"
              min={1}
              max={6}
              step={0.05}
              value={zoom}
              onChange={(e) => setZoom(clampZoom(Number(e.target.value)))}
              className="w-24 sm:w-32"
              aria-label="Zoom level"
            />
            <button type="button" className="tool-btn" onClick={() => setZoom(clampZoom(zoom * 1.3))} aria-label="Zoom in">
              <Plus className="h-3.5 w-3.5" />
            </button>
            <span className="w-11 text-center text-xs tabular-nums text-graphite">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              className="tool-btn"
              onClick={() => {
                setZoom(1);
                setPan({ x: 0, y: 0 });
              }}
              title="Fit image (0)"
            >
              Fit
            </button>
            <button
              type="button"
              className="tool-btn"
              onClick={() => {
                const nat = fit > 0 ? clampZoom(1 / fit) : 1;
                setZoom(nat);
                setPan((p) => clampPan(p, nat));
              }}
              title="Actual size, no scaling"
            >
              1:1
            </button>
          </div>
        </div>
        <p className="mt-2 text-[11px] text-graphite/80">
          Shortcuts: G grayscale · V values · B squint · F mirror · H grid · L Loomis · P eyedropper · Space timer · Ctrl/⌘ + scroll or pinch to zoom, drag to pan.
        </p>
      </div>

      <aside className="card h-fit p-4 lg:sticky lg:top-20">
        <div className="mb-4">
          <Segmented
            value={tab}
            onChange={setTab}
            options={[
              { value: "view", label: "Study tools" },
              { value: "color", label: "Color & value" },
              { value: "log", label: "Timer & log" },
            ]}
          />
        </div>

        {tab === "view" && (
          <div className="space-y-5 text-sm">
            <section>
              <p className="label">Value posterize (notan)</p>
              <Segmented
                value={levels}
                onChange={setLevels}
                options={[
                  { value: 0, label: "Off" },
                  { value: 2, label: "2" },
                  { value: 3, label: "3" },
                  { value: 5, label: "5" },
                ]}
              />
              {levels > 0 && (
                <label className="mt-2 block text-xs text-graphite">
                  Shift the light/shadow split
                  <input type="range" min={-0.3} max={0.3} step={0.01} value={shift} onChange={(e) => setShift(Number(e.target.value))} className="w-full" />
                </label>
              )}
            </section>
            <section>
              <p className="label">Squint blur · {blur}px</p>
              <input type="range" min={0} max={16} step={1} value={blur} onChange={(e) => setBlur(Number(e.target.value))} className="w-full" />
            </section>
            <section>
              <p className="label">Grid</p>
              <div className="flex flex-wrap gap-1.5">
                {GRID_KINDS.map((g) => (
                  <button key={g.id} type="button" onClick={() => setGridKind(g.id)} className={`tool-btn ${gridKind === g.id ? "tool-btn-on" : ""}`}>
                    {g.label}
                  </button>
                ))}
              </div>
              <label className="mt-2 flex items-center gap-1.5 text-xs text-graphite">
                <input type="checkbox" checked={gridDark} onChange={(e) => setGridDark(e.target.checked)} /> Dark grid lines
              </label>
            </section>
            <section>
              <p className="label">Paper size (crop frame)</p>
              <div className="flex gap-1.5">
                <select
                  className="field py-1.5"
                  value={paperId}
                  onChange={(e) => {
                    setPaperId(e.target.value);
                    setPan({ x: 0, y: 0 });
                    setZoom(1);
                  }}
                  aria-label="Paper size"
                >
                  {PAPERS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className={`tool-btn ${landscape ? "tool-btn-on" : ""}`}
                  onClick={() => {
                    setLandscape((v) => !v);
                    setPan({ x: 0, y: 0 });
                    setZoom(1);
                  }}
                  disabled={paperId === "none"}
                  title="Swap orientation"
                >
                  {landscape ? "Landscape" : "Portrait"}
                </button>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-graphite">
                The page ratio stays locked; drag or pinch the photo underneath to reframe it. The grid stays on the sheet. Sizes show paper format, not monitor scale (A-series in mm, US sizes in inches).
              </p>
            </section>
            <section>
              <p className="label">Proportion guide</p>
              <Segmented
                value={guide}
                onChange={switchGuide}
                options={[
                  { value: "none", label: "None" },
                  { value: "loomis", label: "Loomis head" },
                  { value: "figure", label: "Figure heads" },
                ]}
              />
              {guide !== "none" && (
                <div className="mt-2 space-y-2 rounded-xl bg-paper-2/70 p-3 text-xs text-graphite">
                  <p>
                    {guide === "loomis"
                      ? "Drag the box so its top edge touches the crown and its bottom edge the chin (corner dot resizes). The canon puts the eyes at ½, with hairline, brow, nose base and chin dividing the face into thirds, the head five eyes wide, and the ears between brow and nose."
                      : "Fit the top edge to the crown and the bottom to the feet. Each band is one head-length. The pubic bone sits near the halfway mark."}
                  </p>
                  {guide === "loomis" ? (
                    <label className="block">
                      Head tilt · {rot}°
                      <input type="range" min={-40} max={40} step={1} value={rot} onChange={(e) => setRot(Number(e.target.value))} className="w-full" />
                    </label>
                  ) : (
                    <Segmented
                      value={heads}
                      onChange={setHeads}
                      options={[
                        { value: 7, label: "7 heads" },
                        { value: 7.5, label: "7½ (natural)" },
                        { value: 8, label: "8 (ideal)" },
                      ]}
                    />
                  )}
                  <button type="button" className="text-xs font-semibold text-sienna underline" onClick={() => { setBox(defaultBox(guide, W, H)); setRot(0); }}>
                    Reset guide
                  </button>
                </div>
              )}
            </section>
            <section>
              <p className="label">Compare with your drawing</p>
              {!drawing ? (
                <div>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-ink/25 bg-white/50 px-3 py-4 text-xs text-graphite transition hover:border-sienna hover:text-sienna">
                      <ImagePlus className="h-4 w-4" /> Gallery
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => loadDrawing(e.target.files?.[0])} />
                    </label>
                    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-ink/25 bg-white/50 px-3 py-4 text-xs text-graphite transition hover:border-sienna hover:text-sienna">
                      <Camera className="h-4 w-4" /> Camera
                      <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => loadDrawing(e.target.files?.[0])} />
                    </label>
                  </div>
                  <p className="mt-1.5 text-[11px] text-graphite">Load a photo of your drawing to compare.</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <Segmented
                    value={compareMode}
                    onChange={setCompareMode}
                    options={[
                      { value: "side", label: "Side by side" },
                      { value: "overlay", label: "Overlay" },
                    ]}
                  />
                  {compareMode === "overlay" && (
                    <label className="block text-xs text-graphite">
                      Overlay opacity · {Math.round(overlayOpacity * 100)}%
                      <input type="range" min={0.05} max={1} step={0.05} value={overlayOpacity} onChange={(e) => setOverlayOpacity(Number(e.target.value))} className="w-full" />
                    </label>
                  )}
                  <div className="flex items-center justify-between text-xs">
                    <label className="flex items-center gap-1.5 text-graphite">
                      <input type="checkbox" checked={drawingFlip} onChange={(e) => setDrawingFlip(e.target.checked)} /> Mirror my drawing
                    </label>
                    <button type="button" className="inline-flex items-center gap-1 text-graphite hover:text-red-700" onClick={() => setDrawing(null)}>
                      <X className="h-3.5 w-3.5" /> Remove
                    </button>
                  </div>
                  <p className="flex items-center gap-1.5 text-[11px] text-graphite">
                    <Columns2 className="h-3.5 w-3.5" /> Grid and grayscale apply to both images, so you can compare cell by cell.
                  </p>
                </div>
              )}
            </section>
          </div>
        )}

        {tab === "color" && (
          <div className="space-y-5">
            <section>
              <div className="mb-2 flex items-center justify-between">
                <p className="label mb-0">Eyedropper samples</p>
                <button type="button" className={toolBtn(picker)} onClick={() => setPicker((p) => !p)}>
                  <Pipette className="h-3.5 w-3.5" /> {picker ? "Picking…" : "Pick"}
                </button>
              </div>
              {picked.length === 0 ? (
                <p className="rounded-xl bg-paper-2/70 p-3 text-xs text-graphite">
                  Turn on the eyedropper and click any spot (a cheek, a shadow, a jewel) to get its value, pencil grade and a watercolor mix.
                </p>
              ) : (
                <ul className="space-y-2">
                  {picked.map((h, i) => (
                    <ColorRow key={`${h}-${i}`} hex={h} />
                  ))}
                  <button type="button" className="text-xs text-graphite underline" onClick={() => setPicked([])}>
                    Clear samples
                  </button>
                </ul>
              )}
            </section>
            <section>
              <p className="label">Image palette · light → dark</p>
              <div className="mb-2 flex h-6 overflow-hidden rounded-lg ring-1 ring-ink/10">
                {palette.map((c, i) => (
                  <span key={`${c}-v-${i}`} className="flex-1" style={{ background: grayHex(c) }} title={`Value of ${c}`} />
                ))}
              </div>
              <ul className="max-h-[46vh] space-y-2 overflow-y-auto pr-1">
                {palette.map((c, i) => (
                  <ColorRow key={`${c}-${i}`} hex={c} />
                ))}
              </ul>
              <p className="mt-2 text-[11px] text-graphite/80">
                Mixes are starting points from a split-primary portrait palette. Keep to three pigments or fewer per mix, and test on scrap paper.
              </p>
            </section>
          </div>
        )}

        {tab === "log" && (
          <div className="space-y-5 text-sm">
            <section className="rounded-2xl bg-ink p-4 text-paper">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-paper/70 uppercase">
                  <Timer className="h-3.5 w-3.5" /> {timerMode === "down" ? "Countdown" : "Stopwatch"}
                </span>
                <div className="flex gap-1 text-[11px]">
                  {(["up", "down"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setTimerMode(m);
                        setRunning(false);
                        setElapsed(0);
                      }}
                      className={`rounded-full px-2 py-0.5 ${timerMode === m ? "bg-paper text-ink" : "text-paper/70 hover:text-paper"}`}
                    >
                      {m === "up" ? "Stopwatch" : "Countdown"}
                    </button>
                  ))}
                </div>
              </div>
              <p className="mt-2 font-display text-5xl tabular-nums">{formatClock(shown)}</p>
              {timerMode === "down" && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {[60, 120, 300, 600, 900, 1800, 3600].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setTarget(s);
                        setElapsed(0);
                        setRunning(false);
                      }}
                      className={`rounded-full px-2 py-0.5 text-[11px] ${target === s ? "bg-sienna text-white" : "bg-paper/10 text-paper/80 hover:bg-paper/20"}`}
                    >
                      {s / 60}m
                    </button>
                  ))}
                </div>
              )}
              <div className="mt-3 flex gap-2">
                <button type="button" className="btn bg-paper text-ink hover:bg-white" onClick={() => setRunning((r) => !r)}>
                  {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />} {running ? "Pause" : "Start"}
                </button>
                <button
                  type="button"
                  className="btn text-paper/80 hover:bg-paper/10"
                  onClick={() => {
                    setRunning(false);
                    setElapsed(0);
                  }}
                >
                  <RotateCcw className="h-4 w-4" /> Reset
                </button>
              </div>
            </section>

            <section className="space-y-3">
              <p className="label">Log this study</p>
              <div className="grid grid-cols-2 gap-2">
                <select className="field" value={medium} onChange={(e) => setMedium(e.target.value)} aria-label="Medium">
                  {STUDY_MEDIUMS.map((m) => (
                    <option key={m.value} value={m.value}>{m.label}</option>
                  ))}
                </select>
                <select className="field" value={studyType} onChange={(e) => setStudyType(e.target.value)} aria-label="Study type">
                  {STUDY_TYPES.map((m) => (
                    <option key={m.value} value={m.value}>{m.label}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 text-xs text-graphite">
                  Minutes
                  <input type="number" min={1} max={600} value={minutes} onChange={(e) => setMinutes(clamp(Number(e.target.value) || 1, 1, 600))} className="field w-20 py-1" />
                </label>
                <div className="flex items-center gap-0.5" aria-label="Self rating">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} type="button" onClick={() => setRating(n)} aria-label={`${n} stars`}>
                      <Star className={`h-5 w-5 ${n <= rating ? "fill-ochre text-ochre" : "text-ink/25"}`} />
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                className="field min-h-20"
                placeholder="What went well? What to fix next time? (e.g. eyes too high, shadows too warm)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
              {drawing ? (
                <label className="flex items-center gap-2 text-xs text-graphite">
                  <input type="checkbox" checked={attach} onChange={(e) => setAttach(e.target.checked)} />
                  Attach the drawing loaded in “Compare”
                </label>
              ) : (
                <div>
                  <div className="flex gap-4 text-xs">
                    <label className="flex cursor-pointer items-center gap-1.5 text-graphite hover:text-sienna">
                      <ImagePlus className="h-4 w-4" /> Gallery
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => loadDrawing(e.target.files?.[0])} />
                    </label>
                    <label className="flex cursor-pointer items-center gap-1.5 text-graphite hover:text-sienna">
                      <Camera className="h-4 w-4" /> Camera
                      <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => loadDrawing(e.target.files?.[0])} />
                    </label>
                  </div>
                  <p className="mt-1 text-[11px] text-graphite">Attach a photo of your work.</p>
                </div>
              )}
              <button type="button" className="btn-sienna w-full" disabled={saving} onClick={saveStudy}>
                {saving ? "Saving…" : "Save to journal"}
              </button>
              {message && (
                <p className={`flex items-center gap-1.5 text-xs ${message.ok ? "text-emerald-700" : "text-red-700"}`}>
                  {message.ok && <CircleCheck className="h-4 w-4" />} {message.text}
                </p>
              )}
            </section>
          </div>
        )}
      </aside>
    </div>
  );
}
