"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useDeferredValue, useEffect, useEffectEvent, useMemo, useRef, useState } from "react";
import { studioWord, type StudioWordKey } from "@/lib/studio-words";
import { STUDY_MODES, defaultMode, sectionVisible, type ModeChoice } from "@/lib/study-modes";
import { optionText, intervalText } from "@/lib/taxonomy-hi";
import { useRouter } from "next/navigation";
import {
  Boxes,
  Brush,
  Camera,
  CircleAlert,
  CircleCheck,
  Columns2,
  Contrast,
  Crosshair,
  DraftingCompass,
  Droplets,
  FlipHorizontal2,
  Grid3x3,
  Highlighter,
  ImagePlus,
  Keyboard,
  Layers,
  Lock,
  LockOpen,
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
  SunMoon,
  Timer,
  X,
  PenLine,
} from "lucide-react";
import type { StudyRubric } from "@/db/schema";
import { celebrate, errorPulse } from "@/lib/feedback";
import { alignPins, type Pt } from "@/lib/align";
import { rgbToHex, sortByLightness } from "@/lib/colors";
import type { Drill } from "@/lib/drills";
import { analyzePixels, getPixels } from "@/lib/pixels";
import { DEFAULT_TUNE, tuneText, type PaintTune } from "@/lib/paint-tune";
import { startingHead, type HeadFit } from "@/lib/head-fit";
import { DEFAULT_HEAD_POSE, type HeadPose } from "@/lib/planar-head";
import { rubricAverage } from "@/lib/rubric";
import { GRID_KINDS, PAPERS, STUDY_MEDIUMS, STUDY_TYPES, formatClock, labelFor, type GuideKind, type MediaMode } from "@/lib/taxonomy";
import { StudyCardButton } from "@/components/StudyCardButton";
import { StudyTour } from "@/components/StudyTour";
import { GridOverlay, PosterizeDefs, beep, fileToJpeg, fileToPreview } from "./client-bits";
import { MediaFilterDefs } from "./filters";
import { Segmented } from "./Segmented";
import { CHARCOAL_STYLES, type CharcoalStyle } from "@/lib/charcoal";
import { DEFAULT_INK, PEN_INKS, PEN_STYLES, type PenStyle } from "@/lib/pen";
import { MEDIA_STEPS, mediaView } from "@/lib/media-view";
import { PAINT_STAGES, type PaintStage } from "@/lib/paint-kit";
import { WASH_STYLES, type WashStyle } from "@/lib/watercolor";
import { OIL_PASTEL_STYLES, type OilPastelStyle } from "@/lib/oilpastel";
import { ColorPanel } from "./studio/ColorPanel";
import { DrawingStage, type Drawing, type PinPair } from "./studio/DrawingStage";
import { DrillBanner } from "./studio/DrillBanner";
import { PaintedLayer } from "./studio/PaintedLayer";
import { PaintMixer } from "./studio/PaintMixer";
import { GuideSliders } from "./studio/GuideSliders";
import { HeadGuide, defaultGuideBox, type GuideBox } from "./studio/HeadGuide";
import { boxInFrame, dragGuide, tiltLimit } from "./studio/guide-drag";
import { MeasureOverlay, type Plumb } from "./studio/MeasureOverlay";
import { AlignedDrawing, ReferenceImage, type Blend } from "./studio/ReferenceImage";
import { RubricInput } from "./studio/Rubric";
import { STUDY_SHORTCUTS, ShortcutsDialog, isTypingTarget } from "./studio/ShortcutsDialog";
import { TerminatorOverlay } from "./studio/TerminatorOverlay";
import { GUIDE_COLORS, GUIDE_WEIGHTS, useGuideStyle } from "./studio/useGuideStyle";
import { useIsolated } from "./studio/useIsolated";
import { useSize } from "./studio/useSize";
import { saveRequest } from "@/lib/browser-store";
import { frameToImage, imageToFrame, useStageGestures } from "./studio/useStageGestures";
import { useStudyTimer } from "./studio/useStudyTimer";

type Props = {
  /** The language of the toolbar labels. Only the labels change; the rest of the page is still English. */
  lang?: "en" | "hi";
  refData: { id: number; slug: string; title: string; alt?: string; src: string; width: number; height: number; category: string; palette: string[]; angle?: string; fit?: HeadFit };
  initialTimerSec?: number;
  drill?: Drill;
  /** Set by a link such as a foundation-track day; otherwise the drill decides. */
  startMode?: ModeChoice;
};

type AngleLine = { a: Pt; b: Pt };
/** Everything a handle can move, captured when a drag starts so it can be undone. */
type Snapshot = { box: GuideBox; rot: number; pose: HeadPose; plumbs: Plumb[]; angle: AngleLine; pins: PinPair };

const SAVE_FAILED = "We couldn’t save this study because the server did not respond. Your notes and ratings are still here. Check your connection and save again.";
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const nextLevel = (l: number) => (l === 0 ? 2 : l === 2 ? 3 : l === 3 ? 5 : 0);
const DEFAULT_PINS: PinPair = [
  { x: 0.4, y: 0.4 },
  { x: 0.6, y: 0.4 },
];

function DrawingInputs({ compact = false, onFile }: { compact?: boolean; onFile: (file: File | undefined, fromCamera?: boolean) => void }) {
  const cls = compact
    ? "flex cursor-pointer items-center gap-1.5 text-muted hover:text-brand-ink pointer-coarse:min-h-10"
    : "flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-fg/25 bg-surface px-3 py-4 text-xs text-muted transition hover:border-brand hover:text-brand-ink";
  return (
    <div className={compact ? "flex gap-4 text-xs" : "grid grid-cols-2 gap-2"}>
      <label className={cls}>
        <ImagePlus className="h-4 w-4" /> Gallery
        <input type="file" accept="image/*" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
      </label>
      <label className={cls}>
        <Camera className="h-4 w-4" /> Camera
        <input type="file" accept="image/*" capture="environment" className="sr-only" onChange={(e) => onFile(e.target.files?.[0], true)} />
      </label>
    </div>
  );
}

export default function StudyWorkspace({ refData, initialTimerSec, drill, startMode, lang = "en" }: Props) {
  const router = useRouter();
  const w = (key: StudioWordKey) => studioWord(key, lang);
  const W = refData.width;
  const H = refData.height;
  const setup = drill?.setup;

  // ----- view tools -----
  const [gray, setGray] = useState(setup?.gray ?? false);
  const [levels, setLevels] = useState<number>(setup?.levels ?? 0);
  const [shift, setShift] = useState(0);
  const [blur, setBlur] = useState(setup?.blur ?? 0);
  const [flip, setFlip] = useState(false);
  const [gridKind, setGridKind] = useState<string>(setup?.gridKind ?? "none");
  const [gridDark, setGridDark] = useState(false);
  const [media, setMedia] = useState<MediaMode>("none");
  const [wash, setWash] = useState<WashStyle>("balanced");
  const [coal, setCoal] = useState<CharcoalStyle>("soft");
  const [pastel, setPastel] = useState<OilPastelStyle>("bold");
  const [pen, setPen] = useState<PenStyle>("hatch");
  const [ink, setInk] = useState(DEFAULT_INK);
  const [step, setStep] = useState<PaintStage>(4);
  const [tune, setTune] = useState<PaintTune>(DEFAULT_TUNE);
  const painted = mediaView(media, wash, coal, pastel, step, tune, pen, ink);
  const [paperId, setPaperId] = useState("none");
  const [landscape, setLandscape] = useState(false);
  const [terminator, setTerminator] = useState(setup?.terminator ?? false);
  const [split, setSplit] = useState(0);
  const [picker, setPicker] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [palette, setPalette] = useState<string[]>(() => sortByLightness(refData.palette));
  const [tab, setTab] = useState<"view" | "color" | "log">("view");
  const [mode, setMode] = useState<ModeChoice>(() => startMode ?? defaultMode(setup, drill?.medium));

  // ----- guides & measuring (all in image coordinates) -----
  const [guide, setGuide] = useState<GuideKind>(setup?.guide ?? "none");
  const [planes, setPlanes] = useState(setup?.planes ?? false);
  const [pose, setPose] = useState<HeadPose>(() => ({ ...DEFAULT_HEAD_POSE, yaw: startingHead(refData).yaw, pitch: startingHead(refData).pitch }));
  const [box, setBox] = useState<GuideBox>(() => (setup?.guide === "figure" ? defaultGuideBox("figure", W, H) : startingHead(refData).box));
  const [rot, setRot] = useState(() => (setup?.guide === "figure" ? 0 : startingHead(refData).rot));
  /** A head found in this visit, for pictures that weren't measured beforehand. */
  const [found, setFound] = useState<HeadFit>();
  const [fitting, setFitting] = useState<"idle" | "busy" | "none" | "failed">("idle");
  const [guideStyle, setGuideStyle] = useGuideStyle();
  const [heads, setHeads] = useState(8);
  const [guideLocked, setGuideLocked] = useState(false);
  const [plumbOn, setPlumbOn] = useState(setup?.plumb ?? false);
  const [plumbs, setPlumbs] = useState<Plumb[]>([
    { id: 1, axis: "v", x: 0.5, y: 0.3 },
    { id: 2, axis: "h", x: 0.3, y: 0.42 },
  ]);
  const [angleOn, setAngleOn] = useState(setup?.angle ?? false);
  const [angle, setAngle] = useState<AngleLine>({ a: { x: 0.4, y: 0.38 }, b: { x: 0.62, y: 0.36 } });
  const [activeHandle, setActiveHandle] = useState<string | null>(null);

  // ----- compare -----
  const [drawing, setDrawing] = useState<Drawing | null>(null);
  const [compareMode, setCompareMode] = useState<"side" | "overlay">("side");
  const [blend, setBlend] = useState<Blend>("normal");
  const [overlayOpacity, setOverlayOpacity] = useState(0.5);
  const [drawingFlip, setDrawingFlip] = useState(false);
  const [pinsOn, setPinsOn] = useState(false);
  const [refPins, setRefPins] = useState<PinPair>(DEFAULT_PINS);
  const [drawingPins, setDrawingPins] = useState<PinPair>(DEFAULT_PINS);

  // ----- shell -----
  const [zen, setZen] = useState(false);
  const [help, setHelp] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // ----- log form -----
  const [medium, setMedium] = useState(drill?.medium ?? "pencil");
  const [studyType, setStudyType] = useState(drill?.studyType ?? "finished");
  const [minutesEdit, setMinutesEdit] = useState<number | null>(null);
  const [rubric, setRubric] = useState<StudyRubric>({});
  const [notes, setNotes] = useState("");
  const [attach, setAttach] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const timer = useStudyTimer({
    initialTarget: initialTimerSec,
    onExpire: () => {
      beep(660, 0.25);
      window.setTimeout(() => beep(880, 0.35), 300);
      setTab("log");
      setMessage({ ok: true, text: "Time! Rate and log your study below." });
      setNotice("Time! Step back and compare before you log it.");
    },
  });
  const minutes = minutesEdit ?? (timer.elapsed > 0 && !timer.running ? Math.max(1, Math.round(timer.elapsed / 60)) : initialTimerSec ? Math.round(initialTimerSec / 60) : 15);

  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [stageRef, stage] = useSize<HTMLDivElement>();
  const dragStart = useRef<{ at: Pt; snap: Snapshot } | null>(null);

  // Sliders stay instant; the expensive SVG filters catch up on a lower-priority render.
  const filterBlur = useDeferredValue(blur);
  const filterShift = useDeferredValue(shift);
  const edgeSplit = useDeferredValue(split);

  // The frame keeps the paper ratio. The photo is scaled to cover it and moves behind it.
  const paperDef = paperId === "none" ? undefined : PAPERS.find((p) => p.id === paperId);
  const frameAspect = Math.max(0.1, paperDef ? (landscape ? paperDef.h / paperDef.w : paperDef.w / paperDef.h) : W / H);
  const margin = zen ? 8 : 36;
  const viewportH = Math.min(Math.max(0, stage.h - margin), Math.max(0, stage.w - margin) / frameAspect);
  const viewportW = viewportH * frameAspect;
  const fit = viewportH > 0 ? Math.max(viewportW / W, viewportH / H) : 0;
  const geometry = { viewportW, viewportH, imageW: W * fit, imageH: H * fit };

  const { view, gesturing, zoomTo, reset, onDoubleClick, stageProps } = useStageGestures({
    stageRef,
    frameRef,
    geometry,
    onTap: (at) => {
      if (picker) void sampleAt(at);
    },
    onHandleStart: (id, at) => {
      dragStart.current = { at, snap: { box, rot, pose, plumbs, angle, pins: refPins } };
      setActiveHandle(id);
    },
    onHandleMove: (id, at) => {
      const d = dragStart.current;
      if (d) moveHandle(id, d.snap, d.at, at);
    },
    onHandleCancel: () => {
      const s = dragStart.current?.snap;
      if (!s) return;
      setBox(s.box);
      setRot(s.rot);
      setPose(s.pose);
      setPlumbs(s.plumbs);
      setAngle(s.angle);
      setRefPins(s.pins);
    },
  });

  const toFrame = (p: Pt) => imageToFrame(p, view, geometry, flip);
  const toImage = (p: Pt) => frameToImage(p, view, geometry, flip);
  const naturalZoom = fit > 0 ? 1 / fit : 1;

  function moveHandle(id: string, s: Snapshot, from: Pt, to: Pt) {
    const [kind, part] = id.split(":");
    const a = toImage(from);
    const b = toImage(to);
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const shiftPt = (p: Pt): Pt => ({ x: clamp(p.x + dx, 0, 1), y: clamp(p.y + dy, 0, 1) });
    if (kind === "box") {
      const next = dragGuide(part, s, from, to, { view, geometry, flip, limit: tiltLimit(refData) });
      setBox(next.box);
      setRot(next.rot);
      setPose(next.pose);
    } else if (kind === "plumb") {
      setPlumbs(s.plumbs.map((p) => (p.id === Number(part) ? { ...p, ...shiftPt(p) } : p)));
    } else if (kind === "angle") {
      setAngle(part === "a" ? { ...s.angle, a: shiftPt(s.angle.a) } : { ...s.angle, b: shiftPt(s.angle.b) });
    } else if (kind === "pin") {
      setRefPins(part === "0" ? [shiftPt(s.pins[0]), s.pins[1]] : [s.pins[0], shiftPt(s.pins[1])]);
    }
  }

  const isVisible = (p: Pt) => {
    const f = toFrame(p);
    return f.x >= 0 && f.y >= 0 && f.x <= viewportW && f.y <= viewportH;
  };

  function togglePlumb() {
    // When zoomed in, bring the lines to the visible area instead of leaving them off-screen.
    if (!plumbOn && !plumbs.some(isVisible)) {
      const c = toImage({ x: viewportW / 2, y: viewportH / 2 });
      setPlumbs([
        { id: 1, axis: "v", ...c },
        { id: 2, axis: "h", ...c },
      ]);
    }
    setPlumbOn(!plumbOn);
  }

  function addPlumb(axis: "v" | "h") {
    const n = plumbs.length % 4;
    const at = toImage({ x: viewportW * (0.38 + n * 0.08), y: viewportH * (0.38 + n * 0.08) });
    setPlumbs([...plumbs, { id: Math.max(0, ...plumbs.map((p) => p.id)) + 1, axis, ...at }]);
    setPlumbOn(true);
  }

  function toggleAngle() {
    if (!angleOn && !(isVisible(angle.a) && isVisible(angle.b))) {
      setAngle({ a: toImage({ x: viewportW * 0.35, y: viewportH / 2 }), b: toImage({ x: viewportW * 0.65, y: viewportH / 2 }) });
    }
    setAngleOn(!angleOn);
  }

  /** Puts the head guide on the sitter's head, or where it best starts. */
  function placeHead(at: HeadFit = found ?? startingHead(refData)) {
    setBox(at.box);
    setRot(at.rot);
    setPose((p) => ({ ...p, yaw: at.yaw, pitch: at.pitch }));
  }

  function switchGuide(next: GuideKind) {
    if (next === "figure" && guide !== "figure") {
      setBox(defaultGuideBox("figure", W, H));
      setRot(0);
      setPlanes(false);
    } else if (next !== "figure" && guide === "figure") placeHead();
    setGuide(next);
  }

  function togglePlanes() {
    if (!planes && guide === "figure") {
      setGuide("none");
      placeHead();
    }
    setPlanes(!planes);
  }

  async function fitToFace() {
    if (refData.fit) return placeHead(refData.fit);
    setFitting("busy");
    try {
      const { fitHeadIn } = await import("@/lib/face-finder");
      const at = await fitHeadIn(refData.src, refData.angle);
      if (at) {
        setFound(at);
        placeHead(at);
      }
      setFitting(at ? "idle" : "none");
    } catch {
      setFitting("failed");
    }
  }

  const cycleGrid = () => setGridKind((k) => GRID_KINDS[(GRID_KINDS.findIndex((g) => g.id === k) + 1) % GRID_KINDS.length].id);

  function cycleCompare() {
    if (!drawing) {
      setTab("view");
      setNotice("Load a photo of your drawing first (Study tools → Compare).");
    } else if (compareMode === "side") {
      setCompareMode("overlay");
      setBlend("normal");
    } else if (blend !== "difference") {
      setBlend("difference");
      setOverlayOpacity(1);
    } else {
      setCompareMode("side");
      setBlend("normal");
      setOverlayOpacity(0.5);
    }
  }

  // Curated references ship with a palette; uploads without one get it from the worker.
  useEffect(() => {
    if (refData.palette.length) return;
    let stale = false;
    getPixels(refData.src)
      .then((px) => analyzePixels({ kind: "palette", data: px.data, colors: 7 }))
      .then((colors) => {
        if (!stale) setPalette(colors);
      })
      .catch(() => undefined);
    return () => {
      stale = true;
    };
  }, [refData.src, refData.palette.length]);

  async function sampleAt(at: Pt) {
    const p = toImage(at);
    if (at.x < 0 || at.y < 0 || at.x > viewportW || at.y > viewportH || p.x < 0 || p.x > 1 || p.y < 0 || p.y > 1) return;
    try {
      const { data, width, height } = await getPixels(refData.src);
      const cx = Math.round(p.x * (width - 1));
      const cy = Math.round(p.y * (height - 1));
      const sum = [0, 0, 0];
      let n = 0;
      for (let y = Math.max(0, cy - 2); y <= Math.min(height - 1, cy + 2); y++) {
        for (let x = Math.max(0, cx - 2); x <= Math.min(width - 1, cx + 2); x++) {
          const i = (y * width + x) * 4;
          sum[0] += data[i];
          sum[1] += data[i + 1];
          sum[2] += data[i + 2];
          n++;
        }
      }
      setPicked((prev) => [rgbToHex([sum[0] / n, sum[1] / n, sum[2] / n]), ...prev].slice(0, 8));
      setTab("color");
    } catch {
      setNotice("We couldn’t read this image’s colors. Reload the page and try again.");
    }
  }

  // Free the previous drawing's memory when it is replaced or the page closes.
  useEffect(() => {
    return () => {
      if (drawing) URL.revokeObjectURL(drawing.url);
    };
  }, [drawing]);

  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), 4500);
    return () => window.clearTimeout(t);
  }, [notice]);

  // ----- fullscreen & zen -----
  async function toggleFullscreen() {
    if (zen) {
      setZen(false);
      if (document.fullscreenElement) await document.exitFullscreen().catch(() => undefined);
      return;
    }
    setZen(true);
    // iPhone Safari has no element fullscreen; zen alone still fills the window there.
    await rootRef.current?.requestFullscreen?.().catch(() => undefined);
  }

  useEffect(() => {
    const onChange = () => {
      if (!document.fullscreenElement) setZen(false);
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => {
    if (!zen) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
    };
  }, [zen]);

  // ----- keyboard -----
  function toggleTimer() {
    if (!timer.running) setMinutesEdit(null);
    timer.toggle();
  }

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "?") {
      if (!isTypingTarget(e) || help) {
        e.preventDefault();
        setHelp((h) => !h);
      }
      return;
    }
    if (help || isTypingTarget(e)) return;
    const arrows: Record<string, Pt> = { ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 }, ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 } };
    const arrow = arrows[e.key];
    if (arrow) {
      if (!activeHandle || activeHandle === "box:rotate") return;
      e.preventDefault();
      const step = e.shiftKey ? 10 : 1;
      moveHandle(activeHandle, { box, rot, pose, plumbs, angle, pins: refPins }, { x: 0, y: 0 }, { x: arrow.x * step, y: arrow.y * step });
      return;
    }
    if (e.repeat) return;
    const actions: Record<string, () => void> = {
      m: () => setFlip((v) => !v),
      g: cycleGrid,
      l: () => switchGuide(guide === "loomis" ? "none" : "loomis"),
      s: togglePlanes,
      b: () => setBlur((v) => (v ? 0 : 6)),
      v: () => setLevels(nextLevel),
      c: () => setGray((v) => !v),
      t: () => setTerminator((v) => !v),
      h: togglePlumb,
      a: toggleAngle,
      p: () => setPicker((v) => !v),
      d: cycleCompare,
      f: () => void toggleFullscreen(),
      z: () => (zen ? void toggleFullscreen() : setZen(true)),
      "0": reset,
      "+": () => zoomTo(view.zoom * 1.3),
      "=": () => zoomTo(view.zoom * 1.3),
      "-": () => zoomTo(view.zoom / 1.3),
      " ": toggleTimer,
      escape: () => {
        if (picker) setPicker(false);
        else if (zen) void toggleFullscreen();
      },
    };
    const action = actions[e.key.toLowerCase()];
    if (!action) return;
    e.preventDefault();
    action();
  });

  useEffect(() => {
    const listener = (e: KeyboardEvent) => onKey(e);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  function launchTimedPractice() {
    const flag = (v: boolean) => (v ? "1" : "0");
    const params = new URLSearchParams({
      ref: refData.slug,
      category: refData.category,
      view: "1",
      gray: flag(gray),
      levels: String(levels),
      shift: shift.toFixed(2),
      blur: String(blur),
      guide,
      planes: flag(planes),
      yaw: String(pose.yaw),
      pitch: String(pose.pitch),
      light: String(pose.lightAngle),
      guideX: box.x.toFixed(2),
      guideY: box.y.toFixed(2),
      guideW: box.w.toFixed(2),
      guideH: box.h.toFixed(2),
      guideRot: String(rot),
      heads: String(heads),
      media,
      wash,
      coal,
      pastel,
      stage: String(step),
      mix: tuneText(tune),
      grid: gridKind,
      gridDark: flag(gridDark),
      paper: paperId,
      landscape: flag(landscape),
      flip: flag(flip),
      zoom: view.zoom.toFixed(2),
      panX: view.x.toFixed(4),
      panY: view.y.toFixed(4),
    });
    router.push(`/practice?${params.toString()}`);
  }

  /** A photo from the camera opens straight onto the reference, overlaid with alignment pins. */
  async function loadDrawing(file: File | undefined, fromCamera = false) {
    if (!file) return;
    try {
      const preview = await fileToPreview(file);
      setDrawing({ ...preview, file });
      setDrawingPins(DEFAULT_PINS);
      if (fromCamera) {
        setCompareMode("overlay");
        setPinsOn(true);
      }
    } catch {
      setNotice("We couldn’t open that photo. Its format may not be supported. Save it as a JPEG or PNG and try again.");
    }
  }

  /** The shared props for the study card: the same values the journal entry would get. */
  function studyCardProps() {
    return {
      title: refData.title,
      referenceSrc: refData.src,
      drawingSrc: drawing?.url,
      medium: labelFor(STUDY_MEDIUMS, medium),
      studyType: labelFor(STUDY_TYPES, studyType),
      durationSec: minutes * 60,
      rubric,
      palette,
      createdAt: new Date().toISOString(),
      label: w("exportCard"),
      busyLabel: w("exportingCard"),
      failedText: w("exportCardFailed"),
    };
  }

  async function saveStudy() {
    setSaving(true);
    setMessage(null);
    try {
      const j = drawing && attach ? await fileToJpeg(drawing.file, 1400, 0.85) : undefined;
      const res = await saveRequest("/api/studies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          refId: refData.id,
          medium,
          studyType,
          durationSec: minutes * 60,
          rubric,
          drillId: drill?.id,
          notes,
          image: j?.dataUrl,
          imageWidth: j?.width,
          imageHeight: j?.height,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? SAVE_FAILED);
      setMessage({ ok: true, text: "Saved to your journal." });
      celebrate();
      setNotes("");
      setRubric({});
      router.refresh();
    } catch (err) {
      errorPulse();
      setMessage({ ok: false, text: err instanceof Error && !(err instanceof TypeError) ? err.message : SAVE_FAILED });
    } finally {
      setSaving(false);
    }
  }

  const alignment = useMemo(() => {
    if (!drawing) return null;
    // Both images are measured in reference pixels at zoom 1, so scale 1 means "same width".
    const dh = (W * drawing.h) / drawing.w;
    const d = drawingPins.map((p) => ({ x: (drawingFlip ? 1 - p.x : p.x) * W, y: p.y * dh })) as PinPair;
    const r = refPins.map((p) => ({ x: p.x * W, y: p.y * H })) as PinPair;
    return alignPins(d, r);
  }, [drawing, drawingPins, refPins, drawingFlip, W, H]);

  const overlayOn = Boolean(drawing && compareMode === "overlay");
  const difference = overlayOn && blend === "difference";
  const compareSide = Boolean(drawing && compareMode === "side");
  const filter =
    [
      levels ? "url(#gw-values)" : gray || difference ? "grayscale(1)" : "",
      filterBlur ? `blur(${filterBlur}px)` : "",
    ]
      .filter(Boolean)
      .join(" ") || undefined;
  const guideShown = guide !== "none" || planes;
  const guideRect = boxInFrame(box, view, geometry, flip);
  const shownPose = useMemo(() => (flip ? { ...pose, yaw: -pose.yaw, lightAngle: -pose.lightAngle } : pose), [flip, pose]);
  const hud = [
    levels ? `${levels} values` : gray ? "Grayscale" : "",
    blur ? "Squint" : "",
    flip ? "Mirrored" : "",
    gridKind !== "none" ? `Grid ${GRID_KINDS.find((g) => g.id === gridKind)?.label ?? ""}` : "",
    paperDef ? `Paper ${paperDef.label}${landscape ? " L" : ""}` : "",
    view.zoom > 1 ? `${Math.round(view.zoom * 100)}%` : "",
  ].filter(Boolean);
  useIsolated(rootRef, zen);
  const toolBtn = (on: boolean) => `tool-btn ${on ? "tool-btn-on" : ""}`;
  const stageBtn = "inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-white/20 bg-black/60 px-3 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur hover:bg-black/80 pointer-coarse:min-h-11";
  const stageHeight = zen ? "h-full" : "h-[62vh] min-h-[380px]";
  const closeHelp = useCallback(() => setHelp(false), []);

  const zenTools: { key: string; label: string; icon: typeof Layers; on: boolean; run: () => void }[] = [
    { key: "V", label: "Values", icon: Layers, on: levels > 0, run: () => setLevels(nextLevel) },
    { key: "B", label: "Squint", icon: Droplets, on: blur > 0, run: () => setBlur((v) => (v ? 0 : 6)) },
    { key: "M", label: "Mirror", icon: FlipHorizontal2, on: flip, run: () => setFlip((v) => !v) },
    { key: "G", label: "Grid", icon: Grid3x3, on: gridKind !== "none", run: cycleGrid },
    { key: "L", label: "Head lines", icon: ScanFace, on: guide === "loomis", run: () => switchGuide(guide === "loomis" ? "none" : "loomis") },
    { key: "S", label: "Planes", icon: Boxes, on: planes, run: togglePlanes },
    { key: "T", label: "Terminator", icon: SunMoon, on: terminator, run: () => setTerminator((v) => !v) },
    { key: "H", label: "Plumb lines", icon: Crosshair, on: plumbOn, run: togglePlumb },
    { key: "A", label: "Angle", icon: DraftingCompass, on: angleOn, run: toggleAngle },
  ];

  const clockChip = (
    <button type="button" onClick={toggleTimer} aria-label={timer.running ? w("timerPause") : w("timerStart")} title={`${w("timerStart")} (Space)`} className={stageBtn}>
      {timer.running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
      <span className="font-mono text-sm tabular-nums">{formatClock(timer.shown)}</span>
    </button>
  );

  return (
    <div ref={rootRef} className={zen ? "on-stage fixed inset-0 z-50 flex flex-col gap-2 bg-stage p-2" : ""} data-testid="studio" data-zen={zen}>
      {drill && !zen && <DrillBanner drill={drill} />}
      <PosterizeDefs id="gw-values" levels={levels || 3} shift={filterShift} />
      <MediaFilterDefs />
      <div className={zen ? "min-h-0 flex-1" : "grid gap-5 lg:grid-cols-[minmax(0,1fr)_380px]"}>
        <div className={zen ? "h-full" : "min-w-0"}>
          <div className={`${zen ? "h-full" : ""} ${compareSide ? `grid gap-3 ${zen ? "grid-cols-2" : "sm:grid-cols-2"}` : ""}`}>
            <div
              ref={stageRef}
              data-testid="stage"
              className={`relative touch-none overflow-hidden rounded-xl bg-stage-2 select-none [-webkit-touch-callout:none] ${stageHeight}`}
              style={{ cursor: picker ? "crosshair" : view.zoom > 1 || paperDef ? "grab" : "default" }}
              onDoubleClick={(e) => {
                if (!picker) onDoubleClick(e, naturalZoom);
              }}
              {...stageProps}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  ref={frameRef}
                  className={`gw-paper-frame relative isolate shrink-0 overflow-hidden ${paperDef ? "shadow-[0_0_0_1px_rgba(247,242,232,0.7),0_0_0_9999px_rgba(16,14,12,0.38)]" : ""}`}
                  style={{ width: viewportW, height: viewportH, background: paperDef ? "#f7f2e8" : "transparent" }}
                >
                  <ReferenceImage
                    src={refData.src}
                    alt={refData.alt ?? refData.title}
                    width={geometry.imageW}
                    height={geometry.imageH}
                    filter={filter}
                    painted={painted}
                    x={view.x * viewportW}
                    y={view.y * viewportH}
                    zoom={view.zoom}
                    flip={flip}
                    gesturing={gesturing}
                  >
                    {terminator && <TerminatorOverlay src={refData.src} split={edgeSplit} />}
                    {overlayOn && drawing && pinsOn && alignment && (
                      <AlignedDrawing
                        src={drawing.url}
                        width={W * fit}
                        height={((W * drawing.h) / drawing.w) * fit}
                        matrix={[alignment.matrix[0], alignment.matrix[1], alignment.matrix[2], alignment.matrix[3], alignment.matrix[4] * fit, alignment.matrix[5] * fit]}
                        flip={drawingFlip}
                        opacity={overlayOpacity}
                        blend={blend}
                      />
                    )}
                  </ReferenceImage>
                  {overlayOn && drawing && !(pinsOn && alignment) && (
                    <img
                      src={drawing.url}
                      alt="Your drawing overlay"
                      draggable={false}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                      style={{ opacity: overlayOpacity, transform: drawingFlip ? "scaleX(-1)" : undefined, mixBlendMode: blend, filter: difference ? "grayscale(1)" : undefined }}
                    />
                  )}
                  {gridKind !== "none" && <GridOverlay kind={gridKind} dark={gridDark} />}
                  <div className="pointer-events-none absolute inset-0 border border-white/20" />
                  {guideShown && fit > 0 && (
                    <HeadGuide
                      left={guideRect.x}
                      top={guideRect.y}
                      width={guideRect.w}
                      height={guideRect.h}
                      rotation={flip ? -rot : rot}
                      guide={guide}
                      planes={planes}
                      pose={shownPose}
                      heads={heads}
                      interactive={!guideLocked && !picker}
                    />
                  )}
                  {(plumbOn || angleOn || (pinsOn && drawing)) && fit > 0 && (
                    <div className={picker ? "pointer-events-none [&_*]:pointer-events-none!" : ""}>
                      <MeasureOverlay
                        width={viewportW}
                        height={viewportH}
                        plumbs={plumbOn ? plumbs.map((p) => ({ ...p, ...toFrame(p) })) : undefined}
                        angle={angleOn ? { a: toFrame(angle.a), b: toFrame(angle.b) } : null}
                        pins={pinsOn && drawing ? [toFrame(refPins[0]), toFrame(refPins[1])] : null}
                        active={activeHandle}
                      />
                    </div>
                  )}
                </div>
              </div>

              {!zen && (
                <div className="pointer-events-none absolute top-3 left-3 flex max-w-[45%] flex-wrap gap-1.5">
                  {hud.map((h) => (
                    <span key={h} className="rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white">
                      {h}
                    </span>
                  ))}
                </div>
              )}
              {!zen && (
                <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
                  <button type="button" onClick={launchTimedPractice} className={stageBtn}>
                    <Timer className="h-3.5 w-3.5" /> Practice this view
                  </button>
                  <button type="button" onClick={() => void toggleFullscreen()} className={stageBtn} aria-label={w("fullscreenStudio")} title={`${w("fullscreen")} (F)`}>
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
              {!zen && <div className="absolute bottom-3 left-3 z-20">{clockChip}</div>}
              {(picker || notice) && (
                <span role="status" className="pointer-events-none absolute bottom-3 left-1/2 z-20 w-max max-w-[70%] -translate-x-1/2 rounded-full bg-brand px-3 py-1.5 text-center text-xs font-semibold text-white">
                  {notice ?? "Eyedropper: tap to sample a color"}
                </span>
              )}
            </div>
            {compareSide && drawing && (
              <DrawingStage
                drawing={drawing}
                flip={drawingFlip}
                gridKind={gridKind}
                dark={gridDark}
                gray={gray || levels > 0}
                pins={pinsOn ? drawingPins : null}
                onPins={setDrawingPins}
                className={stageHeight}
              />
            )}
          </div>

          {!zen && (
            <>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <button type="button" className={toolBtn(gray && !levels)} aria-pressed={gray && !levels} onClick={() => setGray((v) => !v)} title={`${w("grayscale")} (C)`}>
                  <Contrast className="h-3.5 w-3.5" /> {w("grayscale")}
                </button>
                <button type="button" className={toolBtn(levels > 0)} aria-pressed={levels > 0} onClick={() => setLevels(nextLevel)} title={`${w("valuePosterize")} (V)`}>
                  <Layers className="h-3.5 w-3.5" /> {levels ? `${levels} ${w("values")}` : w("values")}
                </button>
                <button type="button" className={toolBtn(blur > 0)} aria-pressed={blur > 0} onClick={() => setBlur((b) => (b ? 0 : 6))} title={`${w("squintBlur")} (B)`}>
                  <Droplets className="h-3.5 w-3.5" /> {w("squint")}
                </button>
                <button type="button" className={toolBtn(flip)} aria-pressed={flip} onClick={() => setFlip((v) => !v)} title={`${w("mirror")} (M)`}>
                  <FlipHorizontal2 className="h-3.5 w-3.5" /> {w("mirror")}
                </button>
                <select aria-label={w("grid")} className="tool-btn cursor-pointer" value={gridKind} onChange={(e) => setGridKind(e.target.value)} title={`${w("grid")} (G)`}>
                  {GRID_KINDS.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.label === "None" ? `${w("grid")}: ${w("none")}` : `${w("grid")}: ${optionText("grid", g.id, g.label, lang)}`}
                    </option>
                  ))}
                </select>
                <button type="button" className={toolBtn(plumbOn)} aria-pressed={plumbOn} onClick={togglePlumb} title={`${w("plumbLines")} (H)`}>
                  <Crosshair className="h-3.5 w-3.5" /> {w("plumbLines")}
                </button>
                <button type="button" className={toolBtn(angleOn)} aria-pressed={angleOn} onClick={toggleAngle} title={`${w("angle")} (A)`}>
                  <DraftingCompass className="h-3.5 w-3.5" /> {w("angle")}
                </button>
                <button type="button" className={toolBtn(guide === "loomis")} aria-pressed={guide === "loomis"} onClick={() => switchGuide(guide === "loomis" ? "none" : "loomis")} title={`${w("headLines")} (L)`}>
                  <ScanFace className="h-3.5 w-3.5" /> {w("headLines")}
                </button>
                <button type="button" className={toolBtn(planes)} aria-pressed={planes} onClick={togglePlanes} title={`${w("planes")} (S)`}>
                  <Boxes className="h-3.5 w-3.5" /> {w("planes")}
                </button>
                <button type="button" className={toolBtn(guide === "figure")} aria-pressed={guide === "figure"} onClick={() => switchGuide(guide === "figure" ? "none" : "figure")} title={w("heads")}>
                  <PersonStanding className="h-3.5 w-3.5" /> {w("heads")}
                </button>
                <button type="button" className={toolBtn(terminator)} aria-pressed={terminator} onClick={() => setTerminator((v) => !v)} title={`${w("terminatorAndCore")} (T)`}>
                  <SunMoon className="h-3.5 w-3.5" /> {w("terminator")}
                </button>
                <button type="button" className={toolBtn(media === "charcoal")} aria-pressed={media === "charcoal"} onClick={() => setMedia((m) => (m === "charcoal" ? "none" : "charcoal"))} title={w("charcoal")}>
                  <Brush className="h-3.5 w-3.5" /> {w("charcoal")}
                </button>
                <button type="button" className={toolBtn(media === "watercolor")} aria-pressed={media === "watercolor"} onClick={() => setMedia((m) => (m === "watercolor" ? "none" : "watercolor"))} title={w("watercolor")}>
                  <Paintbrush className="h-3.5 w-3.5" /> {w("watercolor")}
                </button>
                <button type="button" className={toolBtn(media === "oilpastel")} aria-pressed={media === "oilpastel"} onClick={() => setMedia((m) => (m === "oilpastel" ? "none" : "oilpastel"))} title={w("oilPastel")}>
                  <Highlighter className="h-3.5 w-3.5" /> {w("oilPastel")}
                </button>
                <button type="button" className={toolBtn(media === "pen")} aria-pressed={media === "pen"} onClick={() => setMedia((m) => (m === "pen" ? "none" : "pen"))} title="Pen">
                  <PenLine className="h-3.5 w-3.5" /> Pen
                </button>
                <button type="button" className={toolBtn(picker)} aria-pressed={picker} onClick={() => setPicker((p) => !p)} title={`${w("eyedropper")} (P)`}>
                  <Pipette className="h-3.5 w-3.5" /> {w("eyedropper")}
                </button>
                <button type="button" className="tool-btn" onClick={() => setHelp(true)} title={`${w("keyboardShortcuts")} (?)`}>
                  <Keyboard className="h-3.5 w-3.5" /> {w("shortcuts")}
                </button>
                <div className="ms-auto flex items-center gap-2">
                  <button type="button" className="tool-btn" onClick={() => zoomTo(view.zoom / 1.3)} aria-label={w("zoomOut")}>
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <input type="range" min={1} max={6} step={0.05} value={view.zoom} onChange={(e) => zoomTo(Number(e.target.value))} className="w-24 sm:w-32" aria-label={w("zoomLevel")} />
                  <button type="button" className="tool-btn" onClick={() => zoomTo(view.zoom * 1.3)} aria-label={w("zoomIn")}>
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-11 text-center text-xs tabular-nums text-muted">{Math.round(view.zoom * 100)}%</span>
                  <button type="button" className="tool-btn" onClick={reset} title={`${w("fit")} (0)`}>
                    Fit
                  </button>
                  <button type="button" className="tool-btn" onClick={() => zoomTo(naturalZoom)} title={w("actualSize")}>
                    1:1
                  </button>
                </div>
              </div>
              <p className="mt-2 text-xs text-muted">{w("panHint")}</p>
            </>
          )}
        </div>

        {!zen && (
          <aside className="card h-fit p-4 lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto">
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
              <div className="mb-5 space-y-2">
                <StudyTour lang={lang} onMode={setMode} />
                <p className="label">{w("modeLabel")}</p>
                <div role="group" aria-label={w("modeLabel")} className="grid grid-cols-2 gap-1.5">
                  {STUDY_MODES.map((m) => (
                    <button key={m.value} type="button" className={`${toolBtn(mode === m.value)} ${m.value === "all" ? "col-span-2" : ""} w-full justify-center`} aria-pressed={mode === m.value} onClick={() => setMode(m.value)}>
                      {w(m.label)}
                    </button>
                  ))}
                </div>
                {STUDY_MODES.find((m) => m.value === mode)?.hint && <p className="text-xs text-muted">{w(STUDY_MODES.find((m) => m.value === mode)!.hint!)}</p>}
              </div>
            )}
            {tab === "view" && (
              <div className="space-y-5 text-sm">
                <section hidden={!sectionVisible(mode, "values")}>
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
                    <label className="mt-2 block text-xs text-muted">
                      Shift the light/shadow split
                      <input type="range" min={-0.3} max={0.3} step={0.01} value={shift} onChange={(e) => setShift(Number(e.target.value))} className="w-full" />
                    </label>
                  )}
                </section>
                <section hidden={!sectionVisible(mode, "paint")}>
                  <p className="label">See it drawn or painted</p>
                  <Segmented
                    value={media}
                    onChange={setMedia}
                    options={[
                      { value: "none", label: "Photo" },
                      { value: "charcoal", label: "Charcoal" },
                      { value: "watercolor", label: "Watercolor" },
                      { value: "oilpastel", label: "Oil pastel" },
                      { value: "pen", label: "Pen" },
                    ]}
                  />
                  {painted && (
                    <div className="mt-3 space-y-3">
                      <div>
                        {painted.medium === "charcoal" && <Segmented value={coal} onChange={setCoal} options={CHARCOAL_STYLES} />}
                        {painted.medium === "watercolor" && (
                          <div role="group" aria-label={w("styleWatercolor")} className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                            {WASH_STYLES.map((o) => (
                              <button key={o.value} type="button" className={`${toolBtn(wash === o.value)} w-full justify-center`} aria-pressed={wash === o.value} onClick={() => setWash(o.value)}>
                                {o.label}
                              </button>
                            ))}
                          </div>
                        )}
                        {painted.medium === "pen" && (
                          <>
                            <div role="group" aria-label="Pen style" className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                              {PEN_STYLES.map((o) => (
                                <button key={o.value} type="button" className={`${toolBtn(pen === o.value)} w-full justify-center`} aria-pressed={pen === o.value} onClick={() => setPen(o.value)}>
                                  {o.label}
                                </button>
                              ))}
                            </div>
                            <div role="group" aria-label="Ink colour" className="mt-2 flex flex-wrap items-center gap-2">
                              {PEN_INKS.map((o) => (
                                <button key={o.value} type="button" title={o.label} aria-label={`${o.label} ink`} aria-pressed={ink === o.value} onClick={() => setInk(o.value)} className={`h-7 w-7 rounded-full border-2 ${ink === o.value ? "border-fg" : "border-transparent"}`} style={{ background: o.value }} />
                              ))}
                              <label className="inline-flex items-center gap-1.5 text-xs text-muted">
                                Custom
                                <input type="color" value={ink} onChange={(e) => setInk(e.target.value)} aria-label="Custom ink colour" className="h-7 w-9 cursor-pointer rounded border border-fg bg-transparent" />
                              </label>
                            </div>
                          </>
                        )}
                        {painted.medium === "oilpastel" && (
                          <div role="group" aria-label={w("styleOilPastel")} className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                            {OIL_PASTEL_STYLES.map((o) => (
                              <button key={o.value} type="button" className={`${toolBtn(pastel === o.value)} w-full justify-center`} aria-pressed={pastel === o.value} onClick={() => setPastel(o.value)}>
                                {o.label}
                              </button>
                            ))}
                          </div>
                        )}
                        <p className="mt-1.5 text-xs text-muted">
                          {(painted.medium === "charcoal" ? CHARCOAL_STYLES : painted.medium === "oilpastel" ? OIL_PASTEL_STYLES : painted.medium === "pen" ? PEN_STYLES : WASH_STYLES).find((o) => o.value === painted.style)?.hint}.
                        </p>
                      </div>
                      {/* Below the large layout the picture scrolls away, so a small copy stays in sight of the sliders. */}
                      <div className="sticky top-16 z-10 -mx-1 flex justify-center rounded-xl bg-stage p-2 lg:hidden" aria-hidden>
                        <div className="relative h-44 max-w-full overflow-hidden" style={{ aspectRatio: `${geometry.imageW} / ${geometry.imageH}` }}>
                          <img src={refData.src} alt="" className="h-full w-full" />
                          <PaintedLayer src={refData.src} quick {...painted} />
                        </div>
                      </div>
                      <>
                        <PaintMixer medium={painted.medium} tune={tune} onChange={setTune} />
                          <div>
                            <p className="label">Build it up in four steps</p>
                            <ol className="grid grid-cols-2 gap-1.5">
                              {PAINT_STAGES.map((s) => (
                                <li key={s}>
                                  <button type="button" className={`${toolBtn(step === s)} h-full w-full justify-start text-start`} aria-pressed={step === s} onClick={() => setStep(s)}>
                                    <span className="tabular-nums">{s}.</span> {MEDIA_STEPS[painted.medium][s].label}
                                  </button>
                                </li>
                              ))}
                            </ol>
                            <p className="mt-1.5 text-sm" aria-live="polite">
                              {MEDIA_STEPS[painted.medium][step].hint}
                            </p>
                          </div>
                      </>
                    </div>
                  )}
                </section>
                <section hidden={!sectionVisible(mode, "values")}>
                  <label className="label" htmlFor="gw-blur">
                    Squint blur · {blur}px
                  </label>
                  <input id="gw-blur" type="range" min={0} max={16} step={1} value={blur} onChange={(e) => setBlur(Number(e.target.value))} className="w-full" />
                </section>
                <section hidden={!sectionVisible(mode, "values")}>
                  <p className="label">{w("terminatorAndCore")}</p>
                  <button type="button" className={toolBtn(terminator)} aria-pressed={terminator} onClick={() => setTerminator((v) => !v)}>
                    <SunMoon className="h-3.5 w-3.5" /> {terminator ? "Hide shadow edges" : "Show shadow edges"}
                  </button>
                  {terminator && (
                    <div className="mt-2 space-y-2 rounded-xl bg-surface-2/70 p-3 text-xs text-muted">
                      <ul className="space-y-1">
                        {[
                          ["#ff9426", "Terminator: soft edge where the form turns from the light"],
                          ["#a81c22", "Core shadow: darkest band just past the terminator"],
                          ["#ffec96", "Hard edge: cast shadow or outline"],
                        ].map(([c, t]) => (
                          <li key={c} className="flex items-start gap-2">
                            <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: c }} /> {t}
                          </li>
                        ))}
                      </ul>
                      <label className="block">
                        Light/shadow split
                        <input type="range" min={-0.25} max={0.25} step={0.01} value={split} onChange={(e) => setSplit(Number(e.target.value))} className="w-full" />
                      </label>
                      <p>{w("tipTerminator")}</p>
                    </div>
                  )}
                </section>
                <section hidden={!sectionVisible(mode, "measure")}>
                  <p className="label">{w("measure")}</p>
                  <div className="flex flex-wrap gap-1.5">
                    <button type="button" className={toolBtn(plumbOn)} aria-pressed={plumbOn} onClick={togglePlumb}>
                      <Crosshair className="h-3.5 w-3.5" /> Plumb lines
                    </button>
                    <button type="button" className={toolBtn(angleOn)} aria-pressed={angleOn} onClick={toggleAngle}>
                      <DraftingCompass className="h-3.5 w-3.5" /> Angle
                    </button>
                  </div>
                  {(plumbOn || angleOn) && (
                    <div className="mt-2 space-y-2 rounded-xl bg-surface-2/70 p-3 text-xs text-muted">
                      {plumbOn && (
                        <>
                          <p>{w("tipMeasure")}</p>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button type="button" className="tool-btn" disabled={plumbs.length >= 8} onClick={() => addPlumb("v")}>
                              <Plus className="h-3 w-3" /> Vertical
                            </button>
                            <button type="button" className="tool-btn" disabled={plumbs.length >= 8} onClick={() => addPlumb("h")}>
                              <Plus className="h-3 w-3" /> Horizontal
                            </button>
                            {plumbs.length > 1 && (
                              <button type="button" className="tool-btn" onClick={() => setPlumbs(plumbs.slice(0, -1))}>
                                <Minus className="h-3 w-3" /> Last line
                              </button>
                            )}
                          </div>
                        </>
                      )}
                      {angleOn && <p>{w("tipAngle")}</p>}
                      <p>{w("tipHandles")}</p>
                    </div>
                  )}
                </section>
                <section hidden={!sectionVisible(mode, "guide")}>
                  <p className="label">{w("guideLines")}</p>
                  <Segmented
                    value={guide}
                    onChange={switchGuide}
                    options={[
                      { value: "none", label: "None" },
                      { value: "loomis", label: "Head lines" },
                      { value: "ratios", label: "Measures" },
                      { value: "figure", label: "Figure" },
                    ]}
                  />
                  <button type="button" className={`${toolBtn(planes)} mt-1.5`} aria-pressed={planes} onClick={togglePlanes}>
                    <Boxes className="h-3.5 w-3.5" /> {planes ? "Hide planar head" : "Add planar head (Asaro)"}
                  </button>
                  {guideShown && (
                    <div className="mt-2 space-y-2 rounded-xl bg-surface-2/70 p-3 text-xs text-muted">
                      <p>
                        {guide === "figure"
                          ? "Fit the top edge to the crown and the bottom to the feet. Each band is one head-length. The pubic bone sits near the halfway mark."
                          : guide === "loomis"
                            ? "The Loomis construction: a ball with its sides sliced off, the brow and centre lines wrapped round it, and the jaw hung below. Drag the box to move it, the round handle underneath to turn it."
                            : guide === "ratios"
                            ? "For a head seen from the front. Fit the top edge to the crown and the bottom to the chin. The eyes sit at ½, with hairline, brow, nose base and chin dividing the face into thirds. The head is five eyes wide, with the ears between brow and nose."
                            : "Fit the head from crown to chin, then turn it and move its light until the dark planes match the shadows you see."}
                      </p>
                      {guide !== "figure" && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button type="button" className="tool-btn" disabled={fitting === "busy"} onClick={() => void fitToFace()}>
                            <ScanFace className="h-3.5 w-3.5" /> {fitting === "busy" ? "Finding the head…" : "Fit to face"}
                          </button>
                          {(guide === "loomis" || planes) && (
                            <button type="button" className="tool-btn" onClick={() => setPose({ ...pose, yaw: -pose.yaw })}>
                              <FlipHorizontal2 className="h-3.5 w-3.5" /> Face the other way
                            </button>
                          )}
                          <p role="status" className="w-full empty:hidden">
                            {fitting === "none" && "No clear face found. Side and back views are hard to find, so place the lines by hand."}
                            {fitting === "failed" && "This picture couldn’t be read, so place the lines by hand."}
                          </p>
                        </div>
                      )}
                      {guide === "loomis" && (
                        <div className="space-y-2">
                          <div className="flex items-center gap-1.5" role="group" aria-label={w("lineColour")}>
                            {GUIDE_COLORS.map((c) => (
                              <button
                                key={c.value}
                                type="button"
                                aria-label={c.label}
                                title={c.label}
                                aria-pressed={guideStyle.color === c.value}
                                onClick={() => setGuideStyle({ color: c.value })}
                                className={`h-7 w-7 rounded-full border border-fg/25 pointer-coarse:h-10 pointer-coarse:w-10 ${guideStyle.color === c.value ? "ring-2 ring-brand ring-offset-2 ring-offset-surface-2" : ""}`}
                                style={{ background: c.hex }}
                              />
                            ))}
                          </div>
                          <Segmented value={guideStyle.weight} onChange={(weight) => setGuideStyle({ weight })} options={GUIDE_WEIGHTS.map(({ value, label }) => ({ value, label }))} />
                          <Segmented
                            value={guideStyle.detail ? "all" : "main"}
                            onChange={(v) => setGuideStyle({ detail: v === "all" })}
                            options={[
                              { value: "main", label: "Main shapes" },
                              { value: "all", label: "All lines" },
                            ]}
                          />
                          <label className="flex items-center gap-2 pointer-coarse:min-h-10">
                            <input type="checkbox" checked={guideStyle.names} onChange={(e) => setGuideStyle({ names: e.target.checked })} /> Name the lines
                          </label>
                        </div>
                      )}
                      <GuideSliders rot={rot} pose={pose} limit={tiltLimit(refData)} turns={planes || guide === "loomis"} light={planes} mirrored={flip} onRot={setRot} onPose={setPose} />
                      {guide === "figure" && (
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
                      <div className="flex items-center gap-4">
                        <button type="button" className="inline-flex items-center gap-1 font-semibold text-brand-ink pointer-coarse:min-h-11" aria-pressed={guideLocked} onClick={() => setGuideLocked((v) => !v)}>
                          {guideLocked ? <Lock className="h-3.5 w-3.5" /> : <LockOpen className="h-3.5 w-3.5" />} {guideLocked ? "Unlock guide" : "Lock guide"}
                        </button>
                        <button
                          type="button"
                          className="font-semibold text-brand-ink underline pointer-coarse:min-h-11"
                          onClick={() => {
                            if (guide === "figure") {
                              setBox(defaultGuideBox("figure", W, H));
                              setRot(0);
                            } else {
                              placeHead();
                              setPose((p) => ({ ...p, lightAngle: DEFAULT_HEAD_POSE.lightAngle }));
                            }
                          }}
                        >
                          Reset guide
                        </button>
                      </div>
                    </div>
                  )}
                </section>
                <section hidden={!sectionVisible(mode, "compare")}>
                  <p className="label">{w("compareHead2")}</p>
                  {!drawing ? (
                    <>
                      <DrawingInputs onFile={(f, cam) => void loadDrawing(f, cam)} />
                      <p className="mt-1.5 text-xs text-muted">{w("compareLoad")}</p>
                      <p className="mt-1 text-xs text-muted">{w("compareSnapHint")}</p>
                    </>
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
                      <button
                        type="button"
                        className={toolBtn(pinsOn)}
                        aria-pressed={pinsOn}
                        onClick={() => {
                          setPinsOn(!pinsOn);
                          if (!pinsOn) setCompareMode("side");
                        }}
                      >
                        <Crosshair className="h-3.5 w-3.5" /> {pinsOn ? "Alignment pins on" : "Align with 2 pins"}
                      </button>
                      {pinsOn && (
                        <div className="rounded-xl bg-surface-2/70 p-3 text-xs text-muted">
                          {compareMode === "side" ? (
                            <p>{w("compareDrag")}</p>
                          ) : (
                            <p>
                              {alignment ? `Pupils (or your two landmarks) now match${Math.abs(alignment.degrees) >= 0.1 ? `, with your drawing turned ${Math.abs(alignment.degrees).toFixed(1)}°` : ""}. Anything that still doubles up is a proportion error.` : "Move the pins apart to align the images."}
                            </p>
                          )}
                          {compareMode === "side" && (
                            <button type="button" className="mt-2 font-semibold text-brand-ink underline" onClick={() => setCompareMode("overlay")}>
                              Check the aligned overlay →
                            </button>
                          )}
                        </div>
                      )}
                      {compareMode === "overlay" && (
                        <>
                          <Segmented
                            value={blend}
                            onChange={(b) => {
                              setBlend(b);
                              if (b === "difference") setOverlayOpacity(1);
                            }}
                            options={[
                              { value: "normal", label: "Fade" },
                              { value: "difference", label: "Difference" },
                              { value: "multiply", label: "Multiply" },
                            ]}
                          />
                          {blend === "difference" && <p className="text-xs text-muted">{w("diffHint")}</p>}
                          <label className="block text-xs text-muted">
                            Overlay opacity · {Math.round(overlayOpacity * 100)}%
                            <input type="range" min={0} max={1} step={0.01} value={overlayOpacity} onChange={(e) => setOverlayOpacity(Number(e.target.value))} className="w-full" />
                          </label>
                        </>
                      )}
                      <div className="flex items-center justify-between text-xs">
                        <label className="flex items-center gap-1.5 text-muted">
                          <input type="checkbox" checked={drawingFlip} onChange={(e) => setDrawingFlip(e.target.checked)} /> Mirror my drawing
                        </label>
                        <button type="button" className="inline-flex items-center gap-1 text-muted hover:text-error pointer-coarse:min-h-10" onClick={() => setDrawing(null)}>
                          <X className="h-3.5 w-3.5" /> Remove
                        </button>
                        <StudyCardButton {...studyCardProps()} className="mt-2" />
                      </div>
                      {compareMode === "side" && (
                        <p className="flex items-center gap-1.5 text-xs text-muted">
                          <Columns2 className="h-3.5 w-3.5 shrink-0" /> Grid and grayscale apply to both images, so you can compare cell by cell.
                        </p>
                      )}
                    </div>
                  )}
                </section>
                <section hidden={!sectionVisible(mode, "grid")}>
                  <p className="label">{w("grid")}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {GRID_KINDS.map((g) => (
                      <button key={g.id} type="button" aria-pressed={gridKind === g.id} onClick={() => setGridKind(g.id)} className={toolBtn(gridKind === g.id)}>
                        {optionText("grid", g.id, g.label, lang)}
                      </button>
                    ))}
                  </div>
                  <label className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                    <input type="checkbox" checked={gridDark} onChange={(e) => setGridDark(e.target.checked)} /> Dark grid lines
                  </label>
                </section>
                <section hidden={!sectionVisible(mode, "paper")}>
                  <p className="label">{w("paperCrop")}</p>
                  <div className="flex gap-1.5">
                    <select
                      className="field-sm"
                      value={paperId}
                      onChange={(e) => {
                        setPaperId(e.target.value);
                        reset();
                      }}
                      aria-label={w("paperSize")}
                    >
                      {PAPERS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className={toolBtn(landscape)}
                      onClick={() => {
                        setLandscape((v) => !v);
                        reset();
                      }}
                      disabled={paperId === "none"}
                      title={w("swapOrientation")}
                    >
                      {landscape ? "Landscape" : "Portrait"}
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    The page ratio stays locked; drag or pinch the photo underneath to reframe it. The grid stays on the sheet. Sizes show paper format, not monitor scale (A-series in mm, US sizes in inches).
                  </p>
                </section>
              </div>
            )}

            {tab === "color" && <ColorPanel picker={picker} setPicker={setPicker} picked={picked} setPicked={setPicked} palette={palette} />}

            {tab === "log" && (
              <div className="space-y-5 text-sm">
                <section className="on-stage rounded-xl border border-white/10 bg-stage-2 p-4 text-white">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-white/75">
                      <Timer className="h-3.5 w-3.5" /> {timer.mode === "down" ? "Countdown" : "Stopwatch"}
                    </span>
                    <div className="flex gap-1 text-xs">
                      {(["up", "down"] as const).map((m) => (
                        <button key={m} type="button" aria-pressed={timer.mode === m} onClick={() => timer.changeMode(m)} className={`rounded-full px-2 py-0.5 pointer-coarse:min-h-10 pointer-coarse:px-3 ${timer.mode === m ? "bg-white text-stage" : "text-white/75 hover:text-white"}`}>
                          {m === "up" ? "Stopwatch" : "Countdown"}
                        </button>
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 font-display text-5xl tabular-nums">{formatClock(timer.shown)}</p>
                  {timer.mode === "down" && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {[60, 120, 300, 600, 900, 1800, 3600].map((s) => (
                        <button key={s} type="button" aria-pressed={timer.target === s} onClick={() => timer.changeTarget(s)} className={`rounded-full px-2 py-0.5 text-xs pointer-coarse:min-h-10 pointer-coarse:px-3 ${timer.target === s ? "bg-brand text-white" : "bg-white/10 text-white/85 hover:bg-white/20"}`}>
                          {s / 60}m
                        </button>
                      ))}
                    </div>
                  )}
                  <div className="mt-3 flex gap-2">
                    <button type="button" className="btn bg-white text-stage hover:bg-white/90" onClick={toggleTimer}>
                      {timer.running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />} {timer.running ? "Pause" : "Start"}
                    </button>
                    <button type="button" className="btn text-white/85 hover:bg-white/10" onClick={timer.reset}>
                      <RotateCcw className="h-4 w-4" /> Reset
                    </button>
                  </div>
                </section>

                <section className="space-y-3">
                  <p className="label">{w("logThisStudy")}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <select className="field-sm" value={medium} onChange={(e) => setMedium(e.target.value)} aria-label={w("medium")}>
                      {STUDY_MEDIUMS.map((m) => (
                        <option key={m.value} value={m.value}>
                          {optionText("medium", m.value, m.label, lang)}
                        </option>
                      ))}
                    </select>
                    <select className="field-sm" value={studyType} onChange={(e) => setStudyType(e.target.value)} aria-label={w("studyType")}>
                      {STUDY_TYPES.map((m) => (
                        <option key={m.value} value={m.value}>
                          {optionText("studyType", m.value, m.label, lang)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <label className="flex items-center gap-2 text-xs text-muted">
                    Minutes
                    <input type="number" min={1} max={600} value={minutes} onChange={(e) => setMinutesEdit(clamp(Number(e.target.value) || 1, 1, 600))} className="field-sm w-20 py-1" />
                  </label>
                  <div className="rounded-xl border border-fg/10 bg-surface p-3">
                    <p className="mb-2 flex items-baseline justify-between text-xs">
                      <span className="font-semibold">{w("selfCritique")}</span>
                      <span className="text-muted">{rubricAverage(rubric)?.toFixed(1) ?? "Optional, tap to rate"}</span>
                    </p>
                    <RubricInput value={rubric} onChange={setRubric} criteria={drill?.criteria} />
                  </div>
                  <textarea
                    className="field-sm min-h-24"
                    placeholder={w("notesPlaceholder")}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    aria-label={w("studyNotes")}
                  />
                  {drawing ? (
                    <label className="flex items-center gap-2 text-xs text-muted">
                      <input type="checkbox" checked={attach} onChange={(e) => setAttach(e.target.checked)} />
                      Attach the drawing loaded in “Compare”
                    </label>
                  ) : (
                    <div>
                      <DrawingInputs compact onFile={(f) => void loadDrawing(f)} />
                      <p className="mt-1 text-xs text-muted">{w("attachPhoto")}</p>
                    </div>
                  )}
                  <button type="button" className="btn-primary min-h-12 w-full" disabled={saving} onClick={() => void saveStudy()}>
                    {saving ? "Saving…" : "Save to journal"}
                  </button>
                  <StudyCardButton {...studyCardProps()} className="mt-2" />
                  {message &&
                    (message.ok ? (
                      <p role="status" className="flex items-center gap-1.5 text-sm text-success">
                        <CircleCheck className="h-4 w-4 shrink-0" /> {message.text}
                      </p>
                    ) : (
                      <p role="alert" className="notice-error">
                        <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" /> {message.text}
                      </p>
                    ))}
                </section>
              </div>
            )}
          </aside>
        )}
      </div>

      {zen && (
        <div className="flex shrink-0 items-center justify-between gap-2">
          {clockChip}
          <div className="flex min-w-0 gap-1 overflow-x-auto">
            {zenTools.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={t.run}
                aria-pressed={t.on}
                aria-label={t.label}
                title={`${t.label} (${t.key})`}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition ${t.on ? "bg-white text-stage" : "text-white/75 hover:bg-white/10 hover:text-white"}`}
              >
                <t.icon className="h-4.5 w-4.5" />
              </button>
            ))}
          </div>
          <div className="flex gap-1.5">
            <button type="button" onClick={() => setHelp(true)} className={`${stageBtn} max-sm:hidden`} aria-label={w("keyboardShortcuts")} title={`${w("keyboardShortcuts")} (?)`}>
              <Keyboard className="h-3.5 w-3.5" />
            </button>
            <button type="button" onClick={() => void toggleFullscreen()} className={stageBtn} aria-label={w("exitZen")} title={`${w("exit")} (Esc)`}>
              <Minimize2 className="h-3.5 w-3.5" /> <span className="hidden sm:inline">{w("exit")}</span>
            </button>
          </div>
        </div>
      )}
      {help && <ShortcutsDialog groups={STUDY_SHORTCUTS} onClose={closeHelp} />}
    </div>
  );
}
