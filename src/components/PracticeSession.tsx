"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Brush,
  CircleCheck,
  Contrast,
  FlipHorizontal2,
  Grid3x3,
  Layers,
  Maximize2,
  Minimize2,
  Minus,
  Paintbrush,
  Pause,
  Plus,
  Play,
  RotateCcw,
  Settings2,
  Square,
  Timer,
} from "lucide-react";
import {
  ANGLES,
  CATEGORIES,
  CLASS_PRESETS,
  FIXED_INTERVALS,
  GENDERS,
  GRID_KINDS,
  PAPERS,
  DEFAULT_VIEWER_PRESET,
  formatClock,
  formatDuration,
  intervalLabel,
  presetTotalSeconds,
  type RefLite,
  type Segment,
  type ViewerPreset,
} from "@/lib/taxonomy";
import { GridOverlay, PosterizeDefs, beep } from "./client-bits";
import { MediaFilterDefs } from "./filters";

type Item =
  | { kind: "pose"; ref: RefLite; seconds: number; seg: number; tip?: string; view?: Segment["view"] }
  | { kind: "break"; seconds: number; seg: number; tip?: string };
type Drawn = { ref: RefLite; seconds: number };

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const segText = (s: Segment) => (s.kind === "break" ? `${intervalLabel(s.seconds)} break` : `${s.count ?? 1} × ${intervalLabel(s.seconds)}`);

export default function PracticeSession({
  refs,
  favoriteIds,
  initialPreset,
  initialCategory,
  initialRefSlug,
  initialView,
}: {
  refs: RefLite[];
  favoriteIds: number[];
  initialPreset?: string;
  initialCategory?: string;
  initialRefSlug?: string;
  initialView?: ViewerPreset;
}) {
  const favSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);
  const pinnedRef = useMemo(() => refs.find((r) => r.slug === initialRefSlug), [refs, initialRefSlug]);

  // ----- setup -----
  const [phase, setPhase] = useState<"setup" | "running" | "review">("setup");
  const [cats, setCats] = useState<string[]>(initialCategory ? [initialCategory] : ["face", "figure", "turnaround", "hands"]);
  const [angle, setAngle] = useState("");
  const [gender, setGender] = useState("");
  const [onlyFav, setOnlyFav] = useState(false);
  const [mode, setMode] = useState<"fixed" | "class">(initialPreset ? "class" : "fixed");
  const [intervalSec, setIntervalSec] = useState(60);
  const [customMin, setCustomMin] = useState("");
  const [count, setCount] = useState(initialRefSlug ? 1 : 10);
  const [presetId, setPresetId] = useState(
    CLASS_PRESETS.some((p) => p.id === initialPreset) ? (initialPreset as string) : CLASS_PRESETS[1].id,
  );
  const [sound, setSound] = useState(true);
  const [fade, setFade] = useState(true);
  const [randomFlip, setRandomFlip] = useState(false);
  const [startGray, setStartGray] = useState(initialView?.gray ?? false);

  // ----- running -----
  const [queue, setQueue] = useState<Item[]>([]);
  const [idx, setIdx] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [gray, setGray] = useState(initialView?.gray ?? false);
  const [levels, setLevels] = useState<number>(initialView?.levels ?? 0);
  const [viewShift, setViewShift] = useState(initialView?.shift ?? 0);
  const [viewBlur, setViewBlur] = useState(initialView?.blur ?? 0);
  const [media, setMedia] = useState<ViewerPreset["media"]>(initialView?.media ?? "none");
  const [practiceGuide, setPracticeGuide] = useState<ViewerPreset["guide"]>(initialView?.guide ?? "none");
  const [guideBox, setGuideBox] = useState(initialView?.guideBox ?? DEFAULT_VIEWER_PRESET.guideBox);
  const [guideRotation, setGuideRotation] = useState(initialView?.guideRotation ?? 0);
  const [heads, setHeads] = useState(initialView?.heads ?? 8);
  const [flip, setFlip] = useState(initialView?.flip ?? false);
  const [gridKind, setGridKind] = useState(initialView?.gridKind ?? "none");
  const [gridDark, setGridDark] = useState(initialView?.gridDark ?? false);
  const [paperId, setPaperId] = useState(initialView?.paperId ?? "none");
  const [landscape, setLandscape] = useState(initialView?.landscape ?? false);
  const [practiceZoom, setPracticeZoom] = useState(initialView?.zoom ?? 1);
  const [practicePan, setPracticePan] = useState({ x: initialView?.panX ?? 0, y: initialView?.panY ?? 0 });
  const playerStageRef = useRef<HTMLDivElement>(null);
  const playerPointers = useRef(new Map<number, { x: number; y: number }>());
  const playerDrag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const playerPinch = useRef<{ dist: number; zoom: number; mx: number; my: number } | null>(null);
  const [playerSize, setPlayerSize] = useState({ w: 0, h: 0 });
  const [banner, setBanner] = useState<string | null>(null);
  const [drawn, setDrawn] = useState<Drawn[]>([]);
  const [saved, setSaved] = useState<"idle" | "saving" | "saved" | "error">("idle");

  const endAt = useRef(0);
  const pausedLeft = useRef(0);
  const lastBeep = useRef(0);
  const drawnRef = useRef<Drawn[]>([]);
  const labelRef = useRef("");
  const modeRef = useRef<"fixed" | "class">("fixed");

  const pool = useMemo(
    () =>
      refs.filter(
        (r) =>
          cats.includes(r.category) &&
          (!angle || r.angle === angle) &&
          (!gender || r.gender === gender) &&
          (!onlyFav || favSet.has(r.id)) &&
          (!pinnedRef || r.id === pinnedRef.id),
      ),
    [refs, cats, angle, gender, onlyFav, favSet, pinnedRef],
  );

  useEffect(() => {
    if (phase !== "running") return;
    const el = playerStageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setPlayerSize({ w: entry.contentRect.width, h: entry.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, [phase]);

  useEffect(() => {
    const update = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);

  const customSec = customMin ? Math.round(Number(customMin) * 60) : 0;
  const fixedSec = customSec > 0 ? customSec : intervalSec;
  const fixedCount = count || pool.length;
  const preset = CLASS_PRESETS.find((p) => p.id === presetId) ?? CLASS_PRESETS[0];
  const estimate = mode === "class" ? presetTotalSeconds(preset) : fixedSec * fixedCount;

  function enterItem(items: Item[], i: number) {
    const item = items[i];
    endAt.current = performance.now() + item.seconds * 1000;
    pausedLeft.current = item.seconds;
    lastBeep.current = 0;
    setRemaining(item.seconds);
    setPaused(false);
    if (item.kind === "pose") setFlip(randomFlip ? Math.random() < 0.5 : (initialView?.flip ?? false));
    const prev = i > 0 ? items[i - 1] : undefined;
    if (!prev || prev.seg !== item.seg) {
      if (item.kind === "pose") {
        if (item.view === "values3") setLevels(3);
        else if (item.view === "gray") { setLevels(0); setGray(true); }
        else if (modeRef.current === "class") setLevels(0);
      }
      if (modeRef.current === "class") {
        const segItems = items.filter((x) => x.seg === item.seg);
        const head = item.kind === "break" ? `Break · ${intervalLabel(item.seconds)}` : `Now: ${segItems.length} × ${intervalLabel(item.seconds)} poses`;
        setBanner(item.tip ? `${head}: ${item.tip}` : head);
      }
    }
  }

  function start() {
    if (!pool.length) return;
    const segments: Segment[] = mode === "class" ? preset.segments : [{ count: fixedCount, seconds: fixedSec }];
    labelRef.current = mode === "class" ? preset.label : `${fixedCount} × ${intervalLabel(fixedSec)}`;
    modeRef.current = mode;
    let bag = shuffle(pool);
    let bi = 0;
    const next = () => {
      if (bi >= bag.length) {
        bag = shuffle(pool);
        bi = 0;
      }
      return bag[bi++];
    };
    const items: Item[] = [];
    segments.forEach((s, si) => {
      if (s.kind === "break") items.push({ kind: "break", seconds: s.seconds, seg: si, tip: s.tip });
      else for (let i = 0; i < (s.count ?? 1); i++) items.push({ kind: "pose", ref: next(), seconds: s.seconds, seg: si, tip: s.tip, view: s.view });
    });
    drawnRef.current = [];
    setDrawn([]);
    setSaved("idle");
    setGray(initialView?.gray ?? startGray);
    setLevels(initialView?.levels ?? 0);
    setViewShift(initialView?.shift ?? 0);
    setViewBlur(initialView?.blur ?? 0);
    setMedia(initialView?.media ?? "none");
    setPracticeGuide(initialView?.guide ?? "none");
    setGuideBox(initialView?.guideBox ?? DEFAULT_VIEWER_PRESET.guideBox);
    setGuideRotation(initialView?.guideRotation ?? 0);
    setHeads(initialView?.heads ?? 8);
    setFlip(initialView?.flip ?? false);
    setGridKind(initialView?.gridKind ?? "none");
    setGridDark(initialView?.gridDark ?? false);
    setPaperId(initialView?.paperId ?? "none");
    setLandscape(initialView?.landscape ?? false);
    setPracticeZoom(initialView?.zoom ?? 1);
    setPracticePan({ x: initialView?.panX ?? 0, y: initialView?.panY ?? 0 });
    setQueue(items);
    setIdx(0);
    setPhase("running");
    enterItem(items, 0);
  }

  function timeSpent(item: Item): number {
    const left = paused ? pausedLeft.current : Math.max(0, (endAt.current - performance.now()) / 1000);
    return Math.round(item.seconds - left);
  }

  async function save(list: Drawn[]) {
    if (!list.length) return;
    setSaved("saving");
    try {
      const res = await fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: modeRef.current,
          label: labelRef.current,
          poses: list.length,
          totalSec: list.reduce((s, d) => s + d.seconds, 0),
          refIds: list.map((d) => d.ref.id),
        }),
      });
      setSaved(res.ok ? "saved" : "error");
    } catch {
      setSaved("error");
    }
  }

  function finish(includeCurrent: boolean) {
    const item = queue[idx];
    if (includeCurrent && item?.kind === "pose") {
      const spent = timeSpent(item);
      if (spent >= 3) drawnRef.current = [...drawnRef.current, { ref: item.ref, seconds: spent }];
    }
    const list = drawnRef.current;
    setDrawn(list);
    setPhase("review");
    setBanner(null);
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
    void save(list);
  }

  function advance(dir: 1 | -1) {
    const item = queue[idx];
    if (dir === 1 && item?.kind === "pose") {
      const spent = timeSpent(item);
      if (spent >= 3) drawnRef.current = [...drawnRef.current, { ref: item.ref, seconds: spent }];
    }
    const ni = idx + dir;
    if (ni < 0) return;
    if (ni >= queue.length) {
      finish(false);
      return;
    }
    setIdx(ni);
    enterItem(queue, ni);
  }

  function togglePause() {
    if (paused) {
      endAt.current = performance.now() + pausedLeft.current * 1000;
      setPaused(false);
    } else {
      pausedLeft.current = Math.max(0, (endAt.current - performance.now()) / 1000);
      setPaused(true);
    }
  }

  // Timer tick
  useEffect(() => {
    if (phase !== "running" || paused) return;
    const id = window.setInterval(() => {
      const left = (endAt.current - performance.now()) / 1000;
      setRemaining(Math.max(0, left));
      const whole = Math.ceil(left);
      if (sound && whole >= 1 && whole <= 3 && lastBeep.current !== whole) {
        lastBeep.current = whole;
        beep(whole === 1 ? 990 : 740, 0.12);
      }
      if (left <= 0) advance(1);
    }, 100);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, paused, idx, sound, queue]);

  // Banner auto-hide
  useEffect(() => {
    if (!banner) return;
    const t = window.setTimeout(() => setBanner(null), 4200);
    return () => window.clearTimeout(t);
  }, [banner]);

  // Keyboard controls
  useEffect(() => {
    if (phase !== "running") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      switch (e.key) {
        case " ":
          e.preventDefault();
          togglePause();
          break;
        case "ArrowRight":
          advance(1);
          break;
        case "ArrowLeft":
          advance(-1);
          break;
        case "Escape":
          if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
          break;
        default:
          switch (e.key.toLowerCase()) {
            case "g":
              setGray((v) => !v);
              break;
            case "v":
              setLevels((l) => (l === 0 ? 3 : l === 3 ? 5 : 0));
              break;
            case "f":
              setFlip((v) => !v);
              break;
            case "h":
              setGridKind((k) => GRID_KINDS[(GRID_KINDS.findIndex((g) => g.id === k) + 1) % GRID_KINDS.length].id);
              break;
          }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const toggleCat = (c: string) => setCats((cs) => (cs.includes(c) ? cs.filter((x) => x !== c) : [...cs, c]));

  // ---------------- RUNNING ----------------
  if (phase === "running" && queue[idx]) {
    const item = queue[idx];
    const totalPoses = queue.filter((q) => q.kind === "pose").length;
    const poseNumber = queue.slice(0, idx + 1).filter((q) => q.kind === "pose").length;
    const progress = item.seconds ? 1 - remaining / item.seconds : 0;
    const activeRef = item.kind === "pose" ? item.ref : refs[0];
    const filter = [
      levels ? "url(#gw-practice-values)" : gray ? "grayscale(1)" : "",
      media !== "none" ? `url(#gw-${media})` : "",
      viewBlur ? `blur(${viewBlur}px)` : "",
    ].filter(Boolean).join(" ") || undefined;
    const paperDef = PAPERS.find((p) => p.id === paperId) ?? PAPERS[0];
    const paperAspect = paperDef.id === "none" ? activeRef.width / activeRef.height : (landscape ? paperDef.h / paperDef.w : paperDef.w / paperDef.h);
    const stageW = playerSize.w || 960;
    const stageH = playerSize.h || 600;
    const frameH = Math.min(Math.max(1, stageH - 32), Math.max(1, (stageW - 32) / Math.max(0.1, paperAspect)));
    const frameW = frameH * Math.max(0.1, paperAspect);
    const imageScale = Math.max(frameW / activeRef.width, frameH / activeRef.height);
    const imageW = activeRef.width * imageScale;
    const imageH = activeRef.height * imageScale;
    const clampPlayerPan = (p: { x: number; y: number }, z: number) => {
      const maxX = Math.max(0, (imageW * z - frameW) / 2) / frameW;
      const maxY = Math.max(0, (imageH * z - frameH) / 2) / frameH;
      return { x: Math.min(maxX, Math.max(-maxX, p.x)), y: Math.min(maxY, Math.max(-maxY, p.y)) };
    };
    const changeZoom = (next: number) => {
      const z = Math.min(6, Math.max(1, next));
      setPracticeZoom(z);
      setPracticePan((p) => clampPlayerPan(p, z));
    };
    const ctl = (on: boolean) =>
      `inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs font-medium transition ${on ? "bg-white text-ink" : "bg-white/10 text-white/85 hover:bg-white/20"}`;
    const togglePlayerFullscreen = () => {
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
      else void document.documentElement.requestFullscreen().catch(() => undefined);
    };
    const togglePracticeGuide = () => {
      if (practiceGuide !== "none") {
        setPracticeGuide("none");
        return;
      }
      const next: ViewerPreset["guide"] = activeRef.category === "figure" ? "figure" : "loomis";
      const h = next === "figure" ? 88 : 40;
      const ratio = next === "figure" ? 0.3 : 0.75;
      const w = ((h / 100 * frameH * ratio) / frameW) * 100;
      setGuideBox({ x: 50 - w / 2, y: next === "figure" ? 6 : 12, w, h });
      setGuideRotation(0);
      setPracticeGuide(next);
    };
    return (
      <div className="gw-practice-player fixed inset-0 z-50 flex flex-col overflow-hidden bg-[#121110] text-white">
        <PosterizeDefs id="gw-practice-values" levels={levels || 3} shift={viewShift} />
        <MediaFilterDefs />
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-4 sm:py-3">
          <div className="text-xs text-white/70 sm:text-sm">
            {item.kind === "pose" ? <>Pose <b className="text-white">{poseNumber}</b> of {totalPoses}</> : <b className="text-white">Break</b>} · {labelRef.current}
            {pinnedRef && <span className="ml-2 rounded-full bg-sienna/80 px-2 py-0.5 text-[10px] text-white">One reference</span>}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button type="button" className={ctl(gray && !levels)} onClick={() => setGray((v) => !v)} title="Grayscale (G)">
              <Contrast className="h-3.5 w-3.5" /> Gray
            </button>
            <button type="button" className={ctl(levels > 0)} onClick={() => setLevels((l) => (l === 0 ? 3 : l === 3 ? 5 : 0))} title="Values (V)">
              <Layers className="h-3.5 w-3.5" /> {levels ? `${levels} values` : "Values"}
            </button>
            {levels > 0 && <label className="flex items-center gap-1 text-[10px] text-white/65" title="Shift value threshold"><input type="range" min={-0.3} max={0.3} step={0.01} value={viewShift} onChange={(e) => setViewShift(Number(e.target.value))} className="w-16" />Shift</label>}
            <button type="button" className={ctl(viewBlur > 0)} onClick={() => setViewBlur((b) => b ? 0 : 6)} title="Squint blur (B)">
              Squint {viewBlur ? `${viewBlur}px` : "off"}
            </button>
            <button type="button" className={ctl(practiceGuide !== "none")} onClick={togglePracticeGuide} title="Toggle proportion guide">
              {practiceGuide === "none" ? "Guide" : practiceGuide === "figure" ? `${heads}-head guide` : "Loomis guide"}
            </button>
            <button type="button" className={ctl(flip)} onClick={() => setFlip((v) => !v)} title="Mirror (F)">
              <FlipHorizontal2 className="h-3.5 w-3.5" /> Mirror
            </button>
            <select aria-label="Practice grid" value={gridKind} onChange={(e) => setGridKind(e.target.value)} className="max-w-32 rounded-lg border border-white/10 bg-[#282624] px-2 py-1.5 text-xs text-white">
              {GRID_KINDS.map((g) => <option key={g.id} value={g.id}>{g.label === "None" ? "Grid: off" : `Grid: ${g.label}`}</option>)}
            </select>
            <select aria-label="Practice paper size" value={paperId} onChange={(e) => { setPaperId(e.target.value); setPracticePan({ x: 0, y: 0 }); setPracticeZoom(1); }} className="max-w-32 rounded-lg border border-white/10 bg-[#282624] px-2 py-1.5 text-xs text-white">
              {PAPERS.map((p) => <option key={p.id} value={p.id}>{p.label === "No frame" ? "Paper: none" : p.label}</option>)}
            </select>
            <button type="button" className={ctl(landscape)} disabled={paperId === "none"} onClick={() => { setLandscape((v) => !v); setPracticePan({ x: 0, y: 0 }); setPracticeZoom(1); }}>
              {landscape ? "Landscape" : "Portrait"}
            </button>
            <button type="button" className={ctl(media === "charcoal")} onClick={() => setMedia((m) => m === "charcoal" ? "none" : "charcoal")} title="Charcoal simulation">
              <Brush className="h-3.5 w-3.5" /> Charcoal
            </button>
            <button type="button" className={ctl(media === "watercolor")} onClick={() => setMedia((m) => m === "watercolor" ? "none" : "watercolor")} title="Watercolor simulation">
              <Paintbrush className="h-3.5 w-3.5" /> Wash
            </button>
            <label className="flex shrink-0 items-center gap-1 text-[11px] text-white/70" title="Use dark grid lines on pale images">
              <input type="checkbox" checked={gridDark} onChange={(e) => setGridDark(e.target.checked)} /> Dark grid
            </label>
            <button type="button" className={ctl(isFullscreen)} onClick={togglePlayerFullscreen} title="Toggle fullscreen">
              {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              {isFullscreen ? "Exit" : "Fullscreen"}
            </button>
            <button type="button" onClick={() => finish(true)} className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-sienna px-3 py-1.5 text-xs font-semibold text-white hover:bg-sienna-dark">
              <Square className="h-3.5 w-3.5" /> End
            </button>
          </div>
        </div>
        <div className="h-1 shrink-0 bg-white/10"><div className="h-full bg-sienna" style={{ width: `${Math.min(100, progress * 100)}%` }} /></div>

        <div ref={playerStageRef} className="relative flex min-h-0 flex-1 touch-none items-center justify-center overflow-hidden p-4">
          {item.kind === "pose" ? (
            <div
              className="relative shrink-0 overflow-hidden border border-white/15 bg-[#1d1b18] shadow-2xl"
              style={{ width: frameW, height: frameH, touchAction: "none" }}
              onPointerDown={(e) => {
                if (e.pointerType === "mouse" && e.button !== 0) return;
                playerPointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
                if (playerPointers.current.size >= 2) {
                  const pts = Array.from(playerPointers.current.values());
                  playerPinch.current = { dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y), zoom: practiceZoom, mx: (pts[0].x + pts[1].x) / 2, my: (pts[0].y + pts[1].y) / 2 };
                  playerDrag.current = null;
                } else {
                  playerDrag.current = { x: e.clientX, y: e.clientY, px: practicePan.x, py: practicePan.y };
                }
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (playerPointers.current.has(e.pointerId)) playerPointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
                const pinch = playerPinch.current;
                if (pinch && playerPointers.current.size >= 2) {
                  const pts = Array.from(playerPointers.current.values());
                  const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
                  const mx = (pts[0].x + pts[1].x) / 2;
                  const my = (pts[0].y + pts[1].y) / 2;
                  const z = Math.min(6, Math.max(1, pinch.zoom * dist / Math.max(1, pinch.dist)));
                  setPracticeZoom(z);
                  setPracticePan((p) => clampPlayerPan({ x: p.x + (mx - pinch.mx) / frameW, y: p.y + (my - pinch.my) / frameH }, z));
                  pinch.mx = mx; pinch.my = my;
                  return;
                }
                const drag = playerDrag.current;
                if (drag) setPracticePan(clampPlayerPan({ x: drag.px + (e.clientX - drag.x) / frameW, y: drag.py + (e.clientY - drag.y) / frameH }, practiceZoom));
              }}
              onPointerUp={(e) => { playerPointers.current.delete(e.pointerId); if (playerPointers.current.size < 2) playerPinch.current = null; if (!playerPointers.current.size) playerDrag.current = null; }}
              onPointerCancel={(e) => { playerPointers.current.delete(e.pointerId); playerPinch.current = null; playerDrag.current = null; }}
              onWheel={(e) => {
                if (!(e.ctrlKey || e.metaKey || e.altKey)) return;
                e.preventDefault();
                changeZoom(practiceZoom * (e.deltaY < 0 ? 1.12 : 1 / 1.12));
              }}
              onDoubleClick={() => { const z = practiceZoom > 1.05 ? 1 : 2; changeZoom(z); if (z === 1) setPracticePan({ x: 0, y: 0 }); }}
            >
              <img
                key={`${item.ref.id}-${idx}`}
                src={item.ref.src}
                alt={item.ref.title}
                draggable={false}
                className="absolute top-1/2 left-1/2 block max-w-none select-none"
                style={{ width: imageW, height: imageH, filter, transform: `translate(-50%, -50%) translate(${practicePan.x * frameW}px, ${practicePan.y * frameH}px) scale(${practiceZoom}) ${flip ? "scaleX(-1)" : ""}`, transformOrigin: "center center" }}
              />
              {gridKind !== "none" && <GridOverlay kind={gridKind} dark={gridDark} />}
              {practiceGuide !== "none" && (
                <div className="pointer-events-none absolute border border-dashed border-amber-300/80" style={{ left: `${guideBox.x}%`, top: `${guideBox.y}%`, width: `${guideBox.w}%`, height: `${guideBox.h}%`, transform: `rotate(${guideRotation}deg)` }}>
                  <div className="absolute inset-y-0 left-1/2 border-l border-amber-300/80" />
                  {(practiceGuide === "loomis" ? [0, 1 / 7, 3 / 7, 0.5, 5 / 7, 0.81, 1] : Array.from({ length: Math.ceil(heads) + 1 }, (_, i) => i / heads)).map((at, i) => (
                    <div key={`${at}-${i}`} className={`absolute inset-x-0 border-t ${at === 0.5 ? "border-rose" : "border-amber-300/70"}`} style={{ top: `${at * 100}%` }} />
                  ))}
                </div>
              )}
              {paperId !== "none" && <span className="pointer-events-none absolute top-2 left-2 rounded bg-black/65 px-2 py-1 text-[10px] font-semibold text-white">{paperDef.label} · locked crop</span>}
              {fade && remaining <= 5 && <div className="pointer-events-none absolute inset-0 z-10 bg-black" style={{ opacity: ((5 - remaining) / 5) * 0.6 }} />}
            </div>
          ) : (
            <div className="max-w-md text-center"><p className="font-display text-5xl">Break</p><p className="mt-3 text-white/70">{item.tip ?? "Stretch, rest your eyes and look at your drawings from a distance."}</p></div>
          )}
          {banner && <div className="absolute top-4 left-1/2 z-20 max-w-lg -translate-x-1/2 animate-in rounded-2xl bg-paper px-5 py-3 text-center text-sm font-medium text-ink shadow-2xl">{banner}</div>}
          {paused && <button type="button" onClick={togglePause} className="absolute inset-0 z-30 flex items-center justify-center bg-black/55"><span className="font-display text-5xl">Paused</span></button>}
        </div>

        <div className="flex shrink-0 items-end justify-between gap-4 px-4 pb-3 sm:pb-4">
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => advance(-1)} disabled={idx === 0} className="rounded-full bg-white/10 p-3 hover:bg-white/20 disabled:opacity-30" aria-label="Previous"><ChevronLeft className="h-5 w-5" /></button>
            <button type="button" onClick={togglePause} className="rounded-full bg-white p-3 text-ink hover:bg-paper" aria-label={paused ? "Resume" : "Pause"}>{paused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}</button>
            <button type="button" onClick={() => advance(1)} className="rounded-full bg-white/10 p-3 hover:bg-white/20" aria-label="Next"><ChevronRight className="h-5 w-5" /></button>
            <span className="ml-2 hidden text-xs text-white/50 md:inline">Space pause · ← → navigate · G V F H tools · drag/pinch image · Esc exits fullscreen · End ends session</span>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" className="rounded-lg bg-white/10 p-2 hover:bg-white/20" onClick={() => changeZoom(practiceZoom / 1.25)} aria-label="Zoom out"><Minus className="h-4 w-4" /></button>
            <input aria-label="Timed practice zoom" type="range" min={1} max={6} step={0.05} value={practiceZoom} onChange={(e) => changeZoom(Number(e.target.value))} className="hidden w-24 sm:block" />
            <button type="button" className="rounded-lg bg-white/10 p-2 hover:bg-white/20" onClick={() => changeZoom(practiceZoom * 1.25)} aria-label="Zoom in"><Plus className="h-4 w-4" /></button>
            <span className="w-10 text-right text-xs tabular-nums text-white/60">{Math.round(practiceZoom * 100)}%</span>
            <div className={`font-display text-5xl tabular-nums sm:text-7xl ${remaining <= 5 ? "text-rose" : ""}`}>{formatClock(remaining)}</div>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- REVIEW ----------------
  if (phase === "review") {
    const total = drawn.reduce((s, d) => s + d.seconds, 0);
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="card relative overflow-hidden p-6 sm:p-8">
          <div className="wash -top-20 -right-10 h-56 w-56 bg-sienna/40" />
          <p className="eyebrow">Session complete</p>
          <h1 className="mt-2 font-display text-4xl">Nice work.</h1>
          <p className="mt-2 text-graphite">
            {drawn.length} pose{drawn.length === 1 ? "" : "s"} · {formatDuration(total)} of focused drawing · {labelRef.current}
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-sm">
            {saved === "saved" && (
              <span className="flex items-center gap-1.5 text-emerald-700">
                <CircleCheck className="h-4 w-4" /> Saved to your journal
              </span>
            )}
            {saved === "saving" && <span className="text-graphite">Saving…</span>}
            {saved === "error" && <span className="text-red-700">Couldn’t save this session.</span>}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" className="btn-primary" onClick={start}>
              <RotateCcw className="h-4 w-4" /> Practice again
            </button>
            <button type="button" className="btn-outline" onClick={() => setPhase("setup")}>
              <Settings2 className="h-4 w-4" /> Change settings
            </button>
            <Link href="/journal" className="btn-ghost">
              Open journal →
            </Link>
          </div>
        </div>
        <h2 className="mt-10 font-display text-2xl">Compare without time pressure</h2>
        <p className="text-sm text-graphite">Lay your drawings next to these and look for the biggest differences in angle and proportion first.</p>
        {drawn.length === 0 ? (
          <p className="mt-4 text-sm text-graphite">No poses were held long enough to record.</p>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {drawn.map((d, i) => (
              <Link key={`${d.ref.id}-${i}`} href={`/library/${d.ref.slug}`} className="group">
                <div className="overflow-hidden rounded-xl bg-paper-3">
                  <img src={d.ref.src} alt={d.ref.title} className="aspect-[3/4] w-full object-cover transition group-hover:scale-105" loading="lazy" />
                </div>
                <p className="mt-1.5 truncate text-sm font-medium group-hover:text-sienna">{d.ref.title}</p>
                <p className="text-xs text-graphite">
                  #{i + 1} · {formatDuration(d.seconds)}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ---------------- SETUP ----------------
  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <div className="space-y-6">
        <section className="card p-5">
          <h2 className="font-display text-xl">1 · What to draw</h2>
          {pinnedRef ? (
            <div className="mt-4 flex items-center gap-4 rounded-2xl border border-sienna/25 bg-sienna/5 p-3">
              <img src={pinnedRef.src} alt={pinnedRef.title} className="h-24 w-20 shrink-0 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold tracking-wide text-sienna uppercase">Single reference · original view restored</p>
                <h3 className="mt-1 truncate font-display text-xl">{pinnedRef.title}</h3>
                <p className="mt-1 text-xs text-graphite">
                  {initialView?.paperId !== "none" ? `${PAPERS.find((p) => p.id === initialView?.paperId)?.label ?? "Paper"} locked crop` : "Original ratio"}
                  {initialView?.gridKind && initialView.gridKind !== "none" ? ` · ${GRID_KINDS.find((g) => g.id === initialView.gridKind)?.label} grid` : ""}
                  {initialView?.media && initialView.media !== "none" ? ` · ${initialView.media}` : ""}
                </p>
                <Link href={`/library/${pinnedRef.slug}`} className="mt-1 inline-block text-xs font-semibold text-sienna underline">Return to reference</Link>
              </div>
            </div>
          ) : (
            <>
              <div className="mt-3 flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button key={c.value} type="button" onClick={() => toggleCat(c.value)} className={`tool-btn rounded-full px-3.5 py-2 text-sm ${cats.includes(c.value) ? "tool-btn-on" : ""}`}>
                    {c.label}
                  </button>
                ))}
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <select className="field" value={angle} onChange={(e) => setAngle(e.target.value)} aria-label="Angle">
                  <option value="">Any angle</option>
                  {ANGLES.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
                </select>
                <select className="field" value={gender} onChange={(e) => setGender(e.target.value)} aria-label="Sitter">
                  <option value="">Any sitter</option>
                  {GENDERS.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
                </select>
                <label className="flex items-center gap-2 rounded-xl border border-ink/15 bg-white/70 px-3 py-2 text-sm">
                  <input type="checkbox" checked={onlyFav} onChange={(e) => setOnlyFav(e.target.checked)} /> Favorites only
                </label>
              </div>
            </>
          )}
        </section>

        <section className="card p-5">
          <h2 className="font-display text-xl">2 · How long</h2>
          <div className="mt-3 inline-flex rounded-xl bg-paper-2 p-1">
            {(["fixed", "class"] as const).map((m) => (
              <button key={m} type="button" onClick={() => setMode(m)} className={`rounded-lg px-4 py-1.5 text-sm font-medium ${mode === m ? "bg-white shadow-sm" : "text-graphite"}`}>
                {m === "fixed" ? "Fixed interval" : "Class mode"}
              </button>
            ))}
          </div>

          {mode === "fixed" ? (
            <div className="mt-4 space-y-4">
              <div>
                <p className="label">Time per pose</p>
                <div className="flex flex-wrap gap-2">
                  {FIXED_INTERVALS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setIntervalSec(s);
                        setCustomMin("");
                      }}
                      className={`tool-btn rounded-full px-3 py-1.5 text-sm ${!customMin && intervalSec === s ? "tool-btn-on" : ""}`}
                    >
                      {intervalLabel(s)}
                    </button>
                  ))}
                  <input
                    type="number"
                    min={0.25}
                    step={0.25}
                    placeholder="Custom min"
                    value={customMin}
                    onChange={(e) => setCustomMin(e.target.value)}
                    className="field w-32 py-1.5"
                  />
                </div>
              </div>
              <div>
                <p className="label">Number of poses</p>
                <div className="flex flex-wrap gap-2">
                  {[5, 10, 20, 30, 0].map((n) => (
                    <button key={n} type="button" onClick={() => setCount(n)} className={`tool-btn rounded-full px-3 py-1.5 text-sm ${count === n ? "tool-btn-on" : ""}`}>
                      {n === 0 ? `All (${pool.length})` : n}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {CLASS_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPresetId(p.id)}
                  className={`rounded-2xl border p-4 text-left transition ${presetId === p.id ? "border-sienna bg-sienna/5 ring-2 ring-sienna/20" : "border-ink/10 bg-white/60 hover:border-ink/30"}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg">{p.label}</span>
                    <span className="chip">{formatDuration(presetTotalSeconds(p))}</span>
                  </div>
                  <p className="mt-1 text-xs text-graphite">{p.description}</p>
                  <p className="mt-2 text-[11px] font-medium text-ink/70">{p.segments.map(segText).join(" → ")}</p>
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="card p-5">
          <h2 className="font-display text-xl">3 · Options</h2>
          <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            <label className="flex items-center gap-2"><input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} /> Beep during the last 3 seconds</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={fade} onChange={(e) => setFade(e.target.checked)} /> Fade to dark as time runs out</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={randomFlip} onChange={(e) => setRandomFlip(e.target.checked)} /> Randomly mirror poses (draw what you see)</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={startGray} onChange={(e) => setStartGray(e.target.checked)} /> Start in grayscale (value focus)</label>
          </div>
        </section>
      </div>

      <aside className="card h-fit p-5 lg:sticky lg:top-20">
        <p className="eyebrow flex items-center gap-1.5">
          <Timer className="h-3.5 w-3.5" /> Session summary
        </p>
        <p className="mt-3 font-display text-4xl">{formatDuration(estimate)}</p>
        <p className="text-sm text-graphite">{mode === "class" ? preset.segments.map(segText).join(" → ") : `${fixedCount} poses × ${intervalLabel(fixedSec)}`}</p>
        <div className="mt-4 flex -space-x-3">
          {pool.slice(0, 6).map((r) => (
            <img key={r.id} src={r.src} alt="" className="h-12 w-12 rounded-full border-2 border-paper object-cover" />
          ))}
        </div>
        <p className="mt-2 text-sm text-graphite">
          {pool.length} matching reference{pool.length === 1 ? "" : "s"}
          {mode === "fixed" && fixedCount > pool.length && pool.length > 0 ? " (repeats will be reshuffled)" : ""}
        </p>
        <button type="button" onClick={start} disabled={!pool.length} className="btn-sienna mt-5 w-full py-3 text-base">
          <Play className="h-4 w-4" /> Start drawing
        </button>
        {!pool.length && <p className="mt-2 text-xs text-red-700">No references match. Widen your filters.</p>}
        <div className="mt-6 rounded-xl bg-paper-2/70 p-4 text-xs leading-relaxed text-graphite">
          <p className="font-semibold text-ink">How to use short poses</p>
          <ul className="mt-1 list-disc space-y-1 pl-4">
            <li>30 s – 1 min: the line of action and big tilts only.</li>
            <li>2 – 5 min: head shape, landmarks, shadow shapes.</li>
            <li>10+ min: proportions first, then values from dark to light (pencil) or light to dark (watercolor).</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
