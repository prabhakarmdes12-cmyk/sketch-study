"use client";

/* eslint-disable @next/next/no-img-element */
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useEffectEvent, useMemo, useRef, useState, type PointerEvent } from "react";
import { Camera, Check, Download, FlipVertical2, GalleryHorizontalEnd, Grid3x3, Images, Layers2, ListPlus, Loader2, Maximize2, Minimize2, PencilRuler, RotateCw, ScanFace, SunMedium, SwitchCamera, Trash2, X } from "lucide-react";
import { saveRequest } from "@/lib/browser-store";
import { describePhoto, handOver, type CameraPhoto } from "@/lib/camera-photo";
import { analyzeColor, kmeansPalette, rgbToHex } from "@/lib/colors";
import { errorPulse, tick } from "@/lib/feedback";
import { blur } from "@/lib/paint-kit";
import { GRID_KINDS, PAPERS } from "@/lib/taxonomy";
import { boxSize, CAMERA_GUIDES, CAMERA_VIEWS, faceLight, flattenValues, frameRect, headOval, levelFrom, pictureLight, readLight, type CameraMode, type CameraView, type GuideId, type LightReading, type Point } from "@/lib/viewfinder";
import { fileToPreview, GridOverlay, readPixels } from "../client-bits";
import { Segmented } from "../Segmented";
import { useSize } from "../studio/useSize";
import { FrameGuides } from "./FrameGuides";

export type Sample = { mode: CameraMode; src: string; title: string; slug: string };
type Status = "idle" | "starting" | "live" | "picture";
type Source = { el: HTMLVideoElement | HTMLImageElement; w: number; h: number; slug?: string };
type Shot = { id: number; url: string; w: number; h: number; mode: CameraMode; guide: GuideId; at: Date; slug?: string };
type Spot = Point & { hex: string };
/** Extra camera controls that only some phones offer. */
type Range = { min: number; max: number; step: number };
type Tool = "guide" | "light" | "paper" | "photos";
type Controls = { zoom?: Range; exposureCompensation?: Range };

const GRIDS = GRID_KINDS.filter((g) => ["none", "thirds", "4", "6", "8", "golden", "diag"].includes(g.id));
const MIDDLE: Point = { x: 0.5, y: 0.5 };
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const percent = (v: number) => `${Math.round(v * 100)}%`;
const SAVE_FAILED = "We couldn’t save this photo because the studio did not respond. It is still here. Check your connection and try again.";

function whyNot(err: unknown): string {
  const name = err instanceof DOMException ? err.name : "";
  if (name === "NotAllowedError" || name === "SecurityError") return "The camera is blocked for this page. Allow it in your browser’s site settings, then start again. You can also use a photo.";
  if (name === "NotFoundError" || name === "OverconstrainedError") return "We couldn’t find a camera on this device. Open this page on your phone, or use a photo.";
  if (name === "NotReadableError") return "Another app is using the camera. Close it, then start again.";
  return "This browser can’t show the camera here. Open the page in Chrome or Safari, or use a photo.";
}

const shotTitle = (s: Shot) => `${s.mode === "portrait" ? "Sitter" : "View"}, ${s.at.toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}`;

/**
 * The site's one camera. On its own page it saves photos; with `onUse` it fills the screen over another
 * page, starts at once and hands the chosen photo back.
 */
export default function PainterCamera({ samples = [], shared, onUse, onClose }: { samples?: Sample[]; shared: boolean; onUse?: (photo: CameraPhoto) => void; onClose?: () => void }) {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const scratch = useRef<{ small: HTMLCanvasElement; tiny: HTMLCanvasElement } | null>(null);
  const press = useRef<{ x: number; y: number; at: Point; moved: boolean } | null>(null);
  const nextId = useRef(1);
  const [stageRef, stageSize] = useSize<HTMLDivElement>();

  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState("");
  const [source, setSource] = useState<Source | null>(null);
  const [facing, setFacing] = useState<"environment" | "user">("environment");
  const [controls, setControls] = useState<Controls>({});
  const [bright, setBright] = useState(0);

  const [mode, setMode] = useState<CameraMode>("portrait");
  const [guides, setGuides] = useState<Record<CameraMode, GuideId>>({ portrait: "head", scenery: "sky" });
  const [turned, setTurned] = useState(false);
  const [meet, setMeet] = useState<Point>({ x: 0.5, y: 0.42 });
  const [paperId, setPaperId] = useState("a4");
  const [wide, setWide] = useState(false);
  const [grid, setGrid] = useState("none");
  const [view, setView] = useState<CameraView>("color");
  const [shift, setShift] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [at, setAt] = useState<Point>(MIDDLE);
  const [mirror, setMirror] = useState(false);
  const [spots, setSpots] = useState<Spot[]>([]);
  const [light, setLight] = useState<LightReading | null>(null);
  const [level, setLevel] = useState<{ roll: number; pitch: number } | null>(null);
  const [wantsFull, setWantsFull] = useState(false);
  const full = wantsFull || Boolean(onUse);
  /** The panel that is open on a phone. Wide screens show them all. */
  const [tool, setTool] = useState<Tool | null>("guide");

  const [shots, setShots] = useState<Shot[]>([]);
  const [ghost, setGhost] = useState<number | null>(null);
  const [ghostSee, setGhostSee] = useState(0.45);
  const [withGrid, setWithGrid] = useState(false);
  const [saving, setSaving] = useState<number | null>(null);
  const [note, setNote] = useState("");

  const guide = guides[mode];
  const guideInfo = CAMERA_GUIDES[mode].find((g) => g.value === guide) ?? CAMERA_GUIDES[mode][0];
  const paper = PAPERS.find((p) => p.id === paperId) ?? PAPERS[0];
  const sheet = useMemo(() => {
    if (!paper.w) return null;
    const [short, long] = [Math.min(paper.w, paper.h), Math.max(paper.w, paper.h)];
    return { w: wide ? long : short, h: wide ? short : long, unit: paper.unit };
  }, [paper, wide]);
  const aspect = sheet ? sheet.w / sheet.h : source ? source.w / source.h : 3 / 4;
  const oval = useMemo(() => (mode === "portrait" ? headOval(guide, aspect, turned) : null), [mode, guide, aspect, turned]);
  const frame = useMemo(() => {
    const w = Math.min(stageSize.w, stageSize.h * aspect);
    return { w, h: w / aspect };
  }, [stageSize, aspect]);
  const boxes = /^\d+$/.test(grid) ? Number(grid) : 0;
  const ghostShot = shots.find((s) => s.id === ghost);

  // ---------- Camera ----------

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);
  useEffect(() => stop, [stop]);

  async function start(which = facing) {
    setProblem("");
    setNote("");
    // iPhones ask before sharing the level, and only straight after a tap.
    const motion = window.DeviceOrientationEvent as (typeof DeviceOrientationEvent & { requestPermission?: () => Promise<string> }) | undefined;
    if (motion?.requestPermission) void motion.requestPermission().catch(() => "denied");
    const video = videoRef.current;
    if (!video) return;
    setStatus("starting");
    stop();
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error("no camera");
      const stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: which }, width: { ideal: 2560 }, height: { ideal: 1440 } } });
      streamRef.current = stream;
      const track = stream.getVideoTracks()[0];
      track.addEventListener("ended", () => {
        if (streamRef.current !== stream) return;
        setStatus("idle");
        setProblem("The camera stopped. Start it again when you are ready.");
      });
      const can = (track.getCapabilities?.() ?? {}) as Controls;
      const usable = (r?: Range) => (r && r.max > r.min ? { min: r.min, max: r.max, step: r.step || 0.1 } : undefined);
      setControls({ zoom: usable(can.zoom), exposureCompensation: usable(can.exposureCompensation) });
      video.srcObject = stream;
      await video.play();
      setFacing(which);
      setMirror(which === "user");
      setSource({ el: video, w: video.videoWidth, h: video.videoHeight });
      setZoom(1);
      setBright(0);
      setAt(MIDDLE);
      setSpots([]);
      setStatus("live");
    } catch (err) {
      stop();
      setSource(null);
      setStatus("idle");
      setProblem(whyNot(err));
      errorPulse();
    }
  }

  async function show(src: string, slug?: string) {
    setProblem("");
    try {
      const img = new Image();
      img.src = src;
      await img.decode();
      stop();
      setControls({});
      setMirror(false);
      setZoom(1);
      setAt(MIDDLE);
      setSpots([]);
      setSource({ el: img, w: img.naturalWidth, h: img.naturalHeight, slug });
      setStatus("picture");
    } catch {
      setProblem("We couldn’t open that photo. Save it as a JPEG or PNG and try again.");
      errorPulse();
    }
  }
  async function open(file: File | undefined) {
    if (!file) return;
    try {
      await show((await fileToPreview(file, 2400)).url);
    } catch {
      setProblem("We couldn’t open that photo. Save it as a JPEG or PNG and try again.");
      errorPulse();
    }
  }

  function tune(change: Record<string, number>) {
    const track = streamRef.current?.getVideoTracks()[0];
    void track?.applyConstraints({ advanced: [change as MediaTrackConstraintSet] }).catch(() => undefined);
  }
  function brighten(value: number) {
    setBright(value);
    tune({ exposureCompensation: value });
  }
  /** Uses the lens when the phone lets us; otherwise it enlarges the picture. */
  function zoomTo(value: number) {
    setZoom(value);
    if (controls.zoom) tune({ zoom: value });
  }
  const crop = controls.zoom ? 1 : zoom;

  // Opened from another page: the tap that opened it counts as the wish to start.
  const begin = useEffectEvent(() => void start());
  const embedded = Boolean(onUse);
  useEffect(() => {
    if (!embedded) return;
    const id = window.setTimeout(() => begin(), 0);
    return () => window.clearTimeout(id);
  }, [embedded]);

  const leave = useEffectEvent(() => (onClose ? onClose() : setWantsFull(false)));
  useEffect(() => {
    if (!full) return;
    const page = document.documentElement;
    const before = page.style.overflow;
    page.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") leave();
    };
    window.addEventListener("keydown", key);
    return () => {
      page.style.overflow = before;
      window.removeEventListener("keydown", key);
    };
  }, [full]);

  // The screen shouldn't go dark while someone is mixing paint.
  useEffect(() => {
    if (status !== "live") return;
    let lock: WakeLockSentinel | undefined;
    let over = false;
    const hold = async () => {
      if (document.visibilityState !== "visible") return;
      void videoRef.current?.play().catch(() => undefined);
      const next = await navigator.wakeLock?.request("screen").catch(() => undefined);
      if (over) void next?.release();
      else lock = next;
    };
    void hold();
    document.addEventListener("visibilitychange", hold);
    return () => {
      over = true;
      document.removeEventListener("visibilitychange", hold);
      void lock?.release();
    };
  }, [status]);

  useEffect(() => {
    if (status !== "live") return;
    let last = 0;
    const turn = (e: DeviceOrientationEvent) => {
      if (e.beta === null || e.gamma === null || e.timeStamp - last < 100) return;
      last = e.timeStamp;
      setLevel(levelFrom(e.beta, e.gamma, window.screen.orientation?.angle ?? 0));
    };
    window.addEventListener("deviceorientation", turn);
    return () => {
      window.removeEventListener("deviceorientation", turn);
      setLevel(null);
    };
  }, [status]);

  // ---------- Picture ----------

  /** Draws the part of the source that fits on the paper. */
  const drawFrame = useEffectEvent((canvas: HTMLCanvasElement, longest: number) => {
    if (!source) return null;
    const { el } = source;
    const [sw, sh] = el instanceof HTMLVideoElement ? [el.videoWidth, el.videoHeight] : [source.w, source.h];
    const ctx = canvas.getContext("2d", { willReadFrequently: longest <= 480 });
    if (!sw || !sh || !ctx) return null;
    const [w, h] = aspect > 1 ? [longest, longest / aspect] : [longest * aspect, longest];
    const [cw, ch] = [Math.max(1, Math.round(w)), Math.max(1, Math.round(h))];
    if (canvas.width !== cw) canvas.width = cw;
    if (canvas.height !== ch) canvas.height = ch;
    const r = frameRect(sw, sh, aspect, crop, at);
    ctx.setTransform(mirror ? -1 : 1, 0, 0, 1, mirror ? cw : 0, 0);
    ctx.drawImage(el, r.x, r.y, r.w, r.h, 0, 0, cw, ch);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    return ctx;
  });

  const paint = useEffectEvent(() => {
    const canvas = canvasRef.current;
    if (!canvas || !source) return;
    scratch.current ??= { small: document.createElement("canvas"), tiny: document.createElement("canvas") };
    const { small, tiny } = scratch.current;
    const longest = Math.min(1400, Math.max(frame.w, frame.h) * Math.min(2, window.devicePixelRatio || 1)) || 600;
    if (view === "color") return void drawFrame(canvas, longest);
    // Shapes come from a small copy: fewer pixels, and the small details are already gone.
    if (!drawFrame(small, view === "squint" ? 36 : view === "gray" ? 900 : 220)) return;
    const flat = view === "two" || view === "three";
    const out = canvas.getContext("2d");
    if (!out) return;
    const big = flat ? 640 : longest;
    const k = big / Math.max(small.width, small.height);
    canvas.width = Math.round(small.width * k);
    canvas.height = Math.round(small.height * k);
    out.imageSmoothingQuality = "high";
    if (view === "squint") {
      // Enlarge a little, soften, then enlarge the rest, so no square edges show.
      const [w, h] = [small.width * 4, small.height * 4];
      tiny.width = w;
      tiny.height = h;
      const mid = tiny.getContext("2d", { willReadFrequently: true });
      if (!mid) return;
      mid.drawImage(small, 0, 0, w, h);
      const px = mid.getImageData(0, 0, w, h);
      for (let c = 0; c < 3; c++) {
        const one = new Float32Array(w * h);
        for (let i = 0; i < one.length; i++) one[i] = px.data[i * 4 + c];
        const soft = blur(one, w, h, 3, 2);
        for (let i = 0; i < one.length; i++) px.data[i * 4 + c] = soft[i];
      }
      mid.putImageData(px, 0, 0);
      out.drawImage(tiny, 0, 0, canvas.width, canvas.height);
      return;
    }
    out.drawImage(small, 0, 0, canvas.width, canvas.height);
    const px = out.getImageData(0, 0, canvas.width, canvas.height);
    if (flat) flattenValues(px.data, view, shift);
    else {
      const d = px.data;
      for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
    }
    out.putImageData(px, 0, 0);
  });

  const measure = useEffectEvent(() => {
    scratch.current ??= { small: document.createElement("canvas"), tiny: document.createElement("canvas") };
    const c = scratch.current.tiny;
    const ctx = drawFrame(c, 160);
    if (!ctx) return;
    const px = ctx.getImageData(0, 0, c.width, c.height);
    setLight(readLight(px.data, c.width, c.height, shift, oval));
    setSpots((old) => (old.length ? old.map((s) => ({ ...s, hex: colorAt(px, s) })) : old));
  });

  // The live picture is redrawn as it plays; a photo only when something changes.
  const live = status === "live";
  useEffect(() => {
    if (!source || !live) return;
    let id = 0;
    let read = 0;
    const loop = (now: number) => {
      paint();
      if (now - read > 400) {
        read = now;
        measure();
      }
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [source, live]);
  useEffect(() => {
    if (!source || live) return;
    const id = requestAnimationFrame(() => {
      paint();
      measure();
    });
    return () => cancelAnimationFrame(id);
  }, [source, live, aspect, crop, at, mirror, view, shift, oval, frame]);

  // ---------- Touch ----------

  function down(e: PointerEvent<HTMLDivElement>) {
    if (!source || (e.pointerType === "mouse" && e.button !== 0)) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    press.current = { x: e.clientX, y: e.clientY, at, moved: false };
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const p = press.current;
    if (!p || !source) return;
    const [dx, dy] = [e.clientX - p.x, e.clientY - p.y];
    if (!p.moved && Math.hypot(dx, dy) < 8) return;
    p.moved = true;
    const r = frameRect(source.w, source.h, aspect, crop, at);
    const spare = { x: source.w - r.w, y: source.h - r.h };
    const slide = (d: number, side: number, part: number, room: number, from: number) => (room > 1 ? clamp(from - ((d / side) * part) / room, 0, 1) : from);
    setAt({ x: slide(mirror ? -dx : dx, frame.w, r.w, spare.x, p.at.x), y: slide(dy, frame.h, r.h, spare.y, p.at.y) });
  }
  function up(e: PointerEvent<HTMLDivElement>) {
    const p = press.current;
    press.current = null;
    if (!p || p.moved) return;
    const box = e.currentTarget.getBoundingClientRect();
    const spot = { x: clamp((e.clientX - box.left) / box.width, 0, 0.999), y: clamp((e.clientY - box.top) / box.height, 0, 0.999) };
    const c = document.createElement("canvas");
    const ctx = drawNow(c, 160);
    if (!ctx) return;
    const hex = colorAt(ctx.getImageData(0, 0, c.width, c.height), spot);
    setSpots((old) => [...old.slice(-1), { ...spot, hex }]);
  }

  /** The same picture as the frame, for taps and the shutter. */
  function drawNow(canvas: HTMLCanvasElement, longest: number) {
    if (!source) return null;
    const { el } = source;
    const [sw, sh] = el instanceof HTMLVideoElement ? [el.videoWidth, el.videoHeight] : [source.w, source.h];
    const r = frameRect(sw, sh, aspect, crop, at);
    const k = Math.min(longest / Math.max(r.w, r.h), longest > 480 ? 1 : Infinity);
    canvas.width = Math.max(1, Math.round(r.w * k));
    canvas.height = Math.max(1, Math.round(r.h * k));
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    if (mirror) ctx.setTransform(-1, 0, 0, 1, canvas.width, 0);
    ctx.drawImage(el, r.x, r.y, r.w, r.h, 0, 0, canvas.width, canvas.height);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    return ctx;
  }

  function shoot() {
    const c = document.createElement("canvas");
    if (!drawNow(c, 2200)) return;
    tick();
    const shot: Shot = { id: nextId.current++, url: c.toDataURL("image/jpeg", 0.92), w: c.width, h: c.height, mode, guide, at: new Date(), slug: source?.slug };
    setShots((old) => [shot, ...old]);
    setNote("");
    setTool("photos");
  }

  // ---------- After the shot ----------

  async function study(shot: Shot) {
    if (shot.slug) return router.push(`/library/${shot.slug}`);
    setSaving(shot.id);
    setNote("");
    try {
      const px = await readPixels(shot.url, 200);
      const { url, ...about } = describePhoto(shot.url, shotTitle(shot), shot.mode === "scenery", shot.guide);
      const res = await saveRequest("/api/refs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...about,
          description: "Taken from life with the painter’s camera.",
          lighting: "soft-studio",
          mediums: ["pencil", "watercolor"],
          tags: ["from-life"],
          sourceType: "own-photo",
          rightsConfirmed: true,
          palette: kmeansPalette(px.data, 7, 1),
          width: shot.w,
          height: shot.h,
          image: url,
        }),
      });
      const data = (await res.json()) as { slug?: string; error?: string };
      if (!res.ok || !data.slug) throw new Error(data.error ?? SAVE_FAILED);
      router.push(`/library/${data.slug}`);
      router.refresh();
    } catch (err) {
      setNote(err instanceof Error && !(err instanceof TypeError) ? err.message : SAVE_FAILED);
      errorPulse();
      setSaving(null);
    }
  }

  function addDetails(shot: Shot) {
    const photo = describePhoto(shot.url, shotTitle(shot), shot.mode === "scenery", shot.guide);
    if (onUse) return onUse(photo);
    handOver(photo);
    router.push("/upload");
  }

  async function download(shot: Shot) {
    let url = shot.url;
    if (withGrid && grid !== "none") {
      const img = new Image();
      img.src = shot.url;
      await img.decode();
      const c = document.createElement("canvas");
      c.width = shot.w;
      c.height = shot.h;
      const ctx = c.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        const cuts = grid === "thirds" ? [1 / 3, 2 / 3] : grid === "golden" ? [0.382, 0.618] : grid === "diag" ? [] : Array.from({ length: boxes - 1 }, (_, i) => (i + 1) / boxes);
        ctx.beginPath();
        for (const p of cuts) {
          ctx.moveTo(p * shot.w, 0);
          ctx.lineTo(p * shot.w, shot.h);
          ctx.moveTo(0, p * shot.h);
          ctx.lineTo(shot.w, p * shot.h);
        }
        if (grid === "diag") {
          ctx.moveTo(0, 0);
          ctx.lineTo(shot.w, shot.h);
          ctx.moveTo(shot.w, 0);
          ctx.lineTo(0, shot.h);
        }
        const thin = Math.max(1, Math.max(shot.w, shot.h) / 900);
        for (const [color, width] of [["rgba(0,0,0,0.55)", thin * 2.4], ["rgba(255,255,255,0.95)", thin]] as const) {
          ctx.strokeStyle = color;
          ctx.lineWidth = width;
          ctx.stroke();
        }
        url = c.toDataURL("image/jpeg", 0.92);
      }
    }
    const a = document.createElement("a");
    a.href = url;
    a.download = `${shotTitle(shot).replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.jpg`;
    a.click();
  }

  // ---------- Words ----------

  const viewInfo = CAMERA_VIEWS.find((v) => v.value === view);
  const tilt = level ? Math.round(level.roll) : 0;
  const levelText = !level ? "" : Math.abs(level.roll) < 1.5 ? "Level" : `Turn ${Math.abs(tilt)}° ${tilt > 0 ? "right" : "left"}`;
  const bent = level && Math.abs(level.pitch) > 12 ? `The phone points ${level.pitch > 0 ? "up" : "down"}. ${mode === "portrait" ? "Heads look bent this way. Hold it upright." : "Walls and trees will lean. Hold it upright."}` : "";
  const readings = spots.map((s) => ({ ...s, info: analyzeColor(s.hex) }));
  const apart = readings.length === 2 ? readings[1].info.valueStep - readings[0].info.valueStep : 0;
  const box = boxes && sheet ? boxSize(sheet, boxes, boxes) : null;
  const zoomRange = controls.zoom ?? { min: 1, max: 4, step: 0.05 };
  const sample = samples.find((s) => s.mode === mode);
  const iconBtn = "inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full bg-white/12 px-3 text-xs font-semibold text-white transition hover:bg-white/20 disabled:opacity-40";
  const photoInput = (label: string, className: string, camera = false) => (
    <label className={className}>
      {camera ? <Camera className="h-4 w-4" /> : <Images className="h-4 w-4" />} {label}
      <input
        type="file"
        accept="image/*"
        {...(camera ? { capture: "environment" as const } : {})}
        className="sr-only"
        onChange={(e) => {
          void open(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
    </label>
  );

  const panel = (name: Tool) => `space-y-3 border-white/12 lg:block lg:border-b lg:pb-5 lg:last:border-0 ${tool === name ? "" : "max-lg:hidden"}`;
  const row = "flex gap-1.5 max-lg:-mx-3 max-lg:overflow-x-auto max-lg:px-3 max-lg:[scrollbar-width:none] max-lg:*:shrink-0 lg:flex-wrap";
  const tools: [Tool, string, typeof Camera][] = [
    ["guide", "Guide", ScanFace],
    ["light", "Light", SunMedium],
    ["paper", "Paper & grid", Grid3x3],
    ["photos", shots.length ? `Photos ${shots.length}` : "Photos", GalleryHorizontalEnd],
  ];
  // Phone: picture, open panel, tools, shutter. Sideways phone in full view and wide screens: tools beside the picture.
  const sideways = "max-lg:landscape:grid max-lg:landscape:grid-cols-[minmax(0,1fr)_20rem] max-lg:landscape:grid-rows-[auto_minmax(0,1fr)_auto_auto]";

  return (
    <section
      aria-label="Viewfinder"
      role={onUse ? "dialog" : undefined}
      aria-modal={onUse ? true : undefined}
      className={`on-stage flex flex-col overflow-hidden bg-stage text-fg lg:grid lg:grid-cols-[minmax(0,1fr)_22rem] ${full ? `fixed inset-0 z-50 !m-0 lg:grid-rows-[auto_minmax(0,1fr)_auto] ${sideways}` : "rounded-2xl"}`}
    >
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs lg:col-start-1">
        <span className="font-semibold">{sheet ? `${paper.label}, ${wide ? "wide" : "upright"}` : "Whole picture"}</span>
        {box && <span className="text-white/80">One box = {box}</span>}
        {levelText && <span className={`rounded-full px-2 py-0.5 font-semibold ${levelText === "Level" ? "bg-emerald-400 text-black" : "bg-white/15"}`}>{levelText}</span>}
        {onClose && (
          <button type="button" autoFocus className={`${iconBtn} h-9`} onClick={onClose}>
            <X className="h-4 w-4" /> Close
          </button>
        )}
      </div>

      <div ref={stageRef} className={`relative flex items-center justify-center lg:col-start-1 ${full ? "min-h-0 flex-1 max-lg:landscape:row-span-3" : source ? "h-[min(54dvh,46rem)] lg:h-[min(66dvh,46rem)]" : "min-h-96 pb-6 lg:min-h-[34rem]"}`}>
        <video ref={videoRef} playsInline muted aria-hidden className="pointer-events-none absolute h-px w-px opacity-0" />
        {source ? (
              <div
                data-testid="frame"
                className="relative touch-none overflow-hidden outline outline-white/25 select-none"
                style={{ width: frame.w, height: frame.h, cursor: "crosshair" }}
                onPointerDown={down}
                onPointerMove={move}
                onPointerUp={up}
                onPointerCancel={() => (press.current = null)}
              >
                <canvas ref={canvasRef} role="img" aria-label={live ? "Live camera picture" : "Your photo in the frame"} className="absolute inset-0 h-full w-full" />
                {ghostShot && <img src={ghostShot.url} alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full object-cover" style={{ opacity: ghostSee }} />}
                {grid !== "none" && <GridOverlay kind={grid} />}
                {frame.w > 0 && <FrameGuides w={frame.w} h={frame.h} guide={guide} turned={turned} point={meet} boxes={boxes} onPoint={setMeet} />}
                {level && (
                  <div className="pointer-events-none absolute inset-x-0 top-1/2 flex justify-center" aria-hidden>
                    <span className={`h-0.5 w-24 rounded ${levelText === "Level" ? "bg-emerald-400" : "bg-white"}`} style={{ transform: `rotate(${level.roll}deg)`, boxShadow: "0 0 2px rgba(0,0,0,0.8)" }} />
                  </div>
                )}
                {readings.map((s, i) => (
                  <span key={i} className="pointer-events-none absolute" style={{ left: s.x * frame.w, top: s.y * frame.h }}>
                    <span className="absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1.5px_rgba(0,0,0,0.7)]" style={{ background: s.hex }} />
                    <span className={`absolute rounded bg-black/75 px-1.5 py-0.5 text-[11px] font-semibold whitespace-nowrap text-white ${s.x > 0.7 ? "end-3.5" : "start-3.5"} ${s.y > 0.9 ? "bottom-2" : "top-2"}`}>
                      {readings.length > 1 ? `${"AB"[i]} · ` : ""}value {s.info.valueStep}
                    </span>
                  </span>
                ))}
              </div>
        ) : (
              <div className="max-w-sm space-y-4 p-6 text-center">
                <Camera className="mx-auto h-10 w-10 text-white/70" aria-hidden />
                <p className="font-display text-2xl text-white">Look before you paint</p>
                <p className="text-sm text-white/80">See your sitter or your view inside the shape of your paper, with the guides on top. The picture stays on your phone unless you save it.</p>
                {problem && (
                  <p role="alert" className="rounded-lg bg-white/12 p-3 text-sm text-white">
                    {problem}
                  </p>
                )}
                <button type="button" className="btn-primary min-h-12 w-full" disabled={status === "starting"} onClick={() => void start()}>
                  {status === "starting" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />} {status === "starting" ? "Starting…" : "Start the camera"}
                </button>
                <div className="flex flex-wrap justify-center gap-2">
                  {photoInput("Open a photo", `${iconBtn} cursor-pointer`)}
                  {sample && (
                    <button type="button" className={iconBtn} onClick={() => void show(sample.src, sample.slug)}>
                      Try a sample picture
                    </button>
                  )}
                </div>
              </div>
        )}
      </div>

      <div
        role="toolbar"
        aria-label="Camera tools"
        className={`grid grid-cols-4 gap-1 border-t border-white/12 px-3 pt-2 lg:hidden ${full ? "order-2 max-lg:landscape:order-none max-lg:landscape:col-start-2 max-lg:landscape:row-start-3" : "order-2"}`}
      >
        {tools.map(([name, label, Icon]) => (
          <button key={name} type="button" aria-pressed={tool === name} aria-label={label} onClick={() => setTool(tool === name ? null : name)} className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-lg text-[11px] font-semibold transition ${tool === name ? "bg-white/20 text-white" : "text-white/75 hover:bg-white/10"}`}>
            <Icon className="h-5 w-5" aria-hidden /> {label}
          </button>
        ))}
      </div>

      <div className={`space-y-2 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:order-none lg:col-start-1 ${source ? "" : "hidden"} ${full ? "order-3 max-lg:landscape:order-none max-lg:landscape:col-start-2 max-lg:landscape:row-start-4" : "order-1"}`}>
        {source && problem && (
          <p role="alert" className="rounded-lg bg-white/12 p-2 text-sm">
            {problem}
          </p>
        )}
        <div role="group" aria-label="How to see it" className="mx-auto flex max-w-xl gap-1 overflow-x-auto">
          {CAMERA_VIEWS.map((v) => (
            <button key={v.value} type="button" aria-pressed={view === v.value} onClick={() => setView(v.value)} className={`min-h-10 flex-1 rounded-lg px-2 text-xs font-semibold whitespace-nowrap transition ${view === v.value ? "bg-white text-black" : "bg-white/10 text-white hover:bg-white/20"}`}>
              {v.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 text-xs text-white">
          <span className="w-10 tabular-nums">{zoom.toFixed(1)}×</span>
          <input type="range" className="min-w-0 flex-1" min={zoomRange.min} max={zoomRange.max} step={zoomRange.step} value={zoom} onChange={(e) => zoomTo(Number(e.target.value))} aria-label="Zoom" />
        </div>
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                <div className="flex gap-2">
                  {photoInput("", `${iconBtn} cursor-pointer`)}
                  {live ? (
                    <button type="button" className={iconBtn} onClick={() => void start(facing === "user" ? "environment" : "user")} aria-label="Switch between front and back camera" title="Switch camera">
                      <SwitchCamera className="h-5 w-5" />
                    </button>
                  ) : (
                    <button type="button" className={iconBtn} onClick={() => void start()} aria-label="Start the camera" title="Start the camera">
                      <Camera className="h-5 w-5" />
                    </button>
                  )}
                </div>
                <button type="button" onClick={shoot} aria-label={live ? "Take the photo" : "Cut the photo to this frame"} title={live ? "Take the photo" : "Cut the photo to this frame"} className="h-16 w-16 rounded-full border-4 border-white bg-white/90 p-1 shadow transition active:scale-95">
                  <span className="block h-full w-full rounded-full bg-brand" />
                </button>
                <div className="flex justify-end gap-2">
                  <button type="button" className={`${iconBtn} ${mirror ? "bg-white/35" : ""}`} aria-pressed={mirror} onClick={() => setMirror((m) => !m)} aria-label="Mirror" title="Mirror: a fresh eye for mistakes">
                    <FlipVertical2 className="h-5 w-5" />
                  </button>
                  {!onUse && (
                  <button type="button" className={iconBtn} aria-pressed={full} onClick={() => setWantsFull((f) => !f)} aria-label={full ? "Leave full view" : "Full view"} title={full ? "Leave full view" : "Full view"}>
                    {full ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
                  </button>
                  )}
                </div>
              </div>
      </div>

      <div className={`relative min-h-0 lg:order-none lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:border-s lg:border-white/12 ${full ? "order-1 max-lg:landscape:order-none max-lg:landscape:col-start-2 max-lg:landscape:row-span-2 max-lg:landscape:row-start-1" : "order-3"}`}>
        <div className={`lg:absolute lg:inset-0 lg:max-h-none lg:space-y-5 lg:overflow-y-auto lg:p-4 ${tool ? "max-lg:px-3 max-lg:py-3" : ""} ${full ? "overflow-y-auto max-lg:max-h-[30dvh] max-lg:landscape:absolute max-lg:landscape:inset-0 max-lg:landscape:max-h-none" : ""}`}>
          <section aria-label="Photos" className={`${panel("photos")} ${shots.length ? "" : "lg:hidden"}`}>
            {shots.length === 0 && <p className="text-sm text-muted">Press the red button. Your photos wait here, and you choose what to do with them.</p>}
            {note && (
              <p role="status" className="rounded-lg bg-white/12 p-2 text-sm">
                {note}
              </p>
            )}
            <ul className="space-y-3">
              {shots.map((s) => (
                <li key={s.id} className="flex gap-3">
                  <img src={s.url} alt={shotTitle(s)} className="h-24 w-20 shrink-0 rounded-lg bg-surface-2 object-contain" />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs text-muted">{shotTitle(s)}</p>
                      <button
                        type="button"
                        className="btn-ghost -my-1 min-h-9 px-2"
                        aria-label={`Delete ${shotTitle(s)}`}
                        onClick={() => {
                          setShots((old) => old.filter((o) => o.id !== s.id));
                          if (ghost === s.id) setGhost(null);
                        }}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    {onUse ? (
                      <button type="button" className="btn-primary w-full px-3" onClick={() => addDetails(s)}>
                        <Check className="h-4 w-4" /> Use this photo
                      </button>
                    ) : (
                      <button type="button" className="btn-primary w-full px-3" disabled={saving !== null} onClick={() => void study(s)}>
                        {saving === s.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <PencilRuler className="h-4 w-4" />} {s.slug ? "Study it" : "Save and study it"}
                      </button>
                    )}
                    <div className="flex flex-wrap gap-1.5">
                      {!onUse && !s.slug && (
                        <button type="button" className="tool-btn" disabled={saving !== null} onClick={() => addDetails(s)}>
                          <ListPlus className="h-3.5 w-3.5" /> Add details
                        </button>
                      )}
                      <button type="button" className={`tool-btn ${ghost === s.id ? "tool-btn-on" : ""}`} aria-pressed={ghost === s.id} onClick={() => setGhost(ghost === s.id ? null : s.id)}>
                        <Layers2 className="h-3.5 w-3.5" /> Line up again
                      </button>
                      <button type="button" className="tool-btn" onClick={() => void download(s)}>
                        <Download className="h-3.5 w-3.5" /> Download
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            {ghostShot && (
              <label className="block text-xs text-muted">
                Your earlier photo lies over the live picture, so the sitter can return to the same place. How strong?
                <input type="range" className="w-full" min={0.1} max={0.9} step={0.05} value={ghostSee} onChange={(e) => setGhostSee(Number(e.target.value))} />
              </label>
            )}
            {shots.length > 0 && grid !== "none" && (
              <label className="flex min-h-10 items-center gap-2 text-sm">
                <input type="checkbox" checked={withGrid} onChange={(e) => setWithGrid(e.target.checked)} /> Download with the grid drawn on
              </label>
            )}
            {shots.length > 0 && (
              <p className="text-xs text-muted">
                {onUse ? "Only the photo you use goes into the form." : `Photos you don’t save or download are gone when you leave this page. ${shared ? "Every visitor can see what you save here, so ask your sitter first." : "What you save is kept in this browser, where only you can see it."} Save only photos that you took yourself.`}
              </p>
            )}
          </section>

          <section aria-label="Guide" className={panel("guide")}>
            <Segmented
              label="What are you painting?"
              value={mode}
              onChange={(m) => {
                setMode(m);
                setWide(m === "scenery");
              }}
              options={[
                { value: "portrait", label: "Portrait" },
                { value: "scenery", label: "Scenery" },
              ]}
            />
            <div className={row}>
              {CAMERA_GUIDES[mode].map((g) => (
                <button key={g.value} type="button" className={`tool-btn ${guide === g.value ? "tool-btn-on" : ""}`} aria-pressed={guide === g.value} onClick={() => setGuides((old) => ({ ...old, [mode]: g.value }))}>
                  {g.label}
                </button>
              ))}
            </div>
            {guide === "side" && mode === "portrait" && (
              <button type="button" className="tool-btn" onClick={() => setTurned((t) => !t)}>
                <FlipVertical2 className="h-3.5 w-3.5" /> Turn around
              </button>
            )}
            <ol className="list-decimal space-y-1 ps-5 text-sm">
              {guideInfo.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>

          <section aria-label="Light" className={panel("light")}>
            {source && light ? (
              <>
                <div>
                  <p className="label max-lg:hidden">Light in the frame</p>
                  <div className="flex h-5 overflow-hidden rounded-md ring-1 ring-fg/15" aria-hidden>
                    <span style={{ width: `${light.light * 100}%`, background: "#f5f2ea" }} />
                    <span style={{ width: `${light.middle * 100}%`, background: "#8c8780" }} />
                    <span className="flex-1" style={{ background: "#24211e" }} />
                  </div>
                  <p className="mt-1.5 text-xs text-muted tabular-nums">
                    Light {percent(light.light)} · Middle {percent(light.middle)} · Dark {percent(light.dark)}
                  </p>
                </div>
                {controls.exposureCompensation && (
                  <label className="block text-xs text-muted">
                    Brightness
                    <input type="range" className="w-full" min={controls.exposureCompensation.min} max={controls.exposureCompensation.max} step={controls.exposureCompensation.step} value={bright} onChange={(e) => brighten(Number(e.target.value))} />
                  </label>
                )}
                {(view === "two" || view === "three") && (
                  <label className="block text-xs text-muted">
                    Move the line between light and dark
                    <input type="range" className="w-full" min={-0.3} max={0.3} step={0.01} value={shift} onChange={(e) => setShift(Number(e.target.value))} />
                  </label>
                )}
                <p className="text-sm">{light.sides && oval && (guide === "head" || guide === "half") ? faceLight(light.sides) : pictureLight(light, mode)}</p>
                {light.white > 0.04 && <p className="text-sm">{percent(light.white)} is pure white, so its details are lost. {controls.exposureCompensation ? "Lower the brightness." : "Look at that part with your own eyes and note its color."}</p>}
                {light.black > 0.12 && <p className="text-sm">{percent(light.black)} is solid black. Your eyes see more in there than the photo does, so make a quick note of it.</p>}
                {bent && <p className="text-sm">{bent}</p>}
                {readings.length > 0 ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="label mb-0">Tapped spots</p>
                      <button type="button" className="tool-btn" onClick={() => setSpots([])}>
                        <X className="h-3.5 w-3.5" /> Clear
                      </button>
                    </div>
                    <ul className="space-y-2">
                      {readings.map((s, i) => (
                        <li key={i} className="flex gap-3 text-sm">
                          <span className="mt-0.5 h-9 w-9 shrink-0 rounded-lg ring-1 ring-fg/15" style={{ background: s.hex }} />
                          <span>
                            <span className="font-semibold">
                              {readings.length > 1 ? `${"AB"[i]}: ` : ""}Value {s.info.valueStep} of 9, {s.info.temperature}
                            </span>
                            <span className="block text-xs text-muted">
                              Pencil {s.info.grade}. Paint like {s.info.consistency.label.toLowerCase()}: {s.info.recipe.pigments.join(" + ") || "leave the paper"}.
                            </span>
                          </span>
                        </li>
                      ))}
                    </ul>
                    {readings.length === 2 ? (
                      <p className="text-sm">{apart === 0 ? "A and B have the same value. Join them into one shape." : `B is ${Math.abs(apart)} ${Math.abs(apart) === 1 ? "step" : "steps"} ${apart > 0 ? "darker" : "lighter"} than A.`}</p>
                    ) : (
                      <p className="text-xs text-muted">1 is white and 9 is black. Tap a second spot to compare the two.</p>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-muted">Tap any spot in the picture to read its value and a paint mix for it.</p>
                )}
                {view !== "color" && <p className="text-xs text-muted">{viewInfo?.hint}</p>}
              </>
            ) : (
              <p className="text-sm text-muted">Start the camera to see how light, middle and dark share the picture.</p>
            )}
          </section>

          <section aria-label="Paper and grid" className={panel("paper")}>
            <label className="block">
              <span className="label">Your paper</span>
              <span className="flex gap-2">
                <select aria-label="Your paper" className="field-sm" value={paperId} onChange={(e) => setPaperId(e.target.value)}>
                  {PAPERS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.id === "none" ? "Whole picture" : p.label.replace(/ (portrait|landscape)$/, "")}
                    </option>
                  ))}
                </select>
                <button type="button" className="tool-btn shrink-0" disabled={!sheet} onClick={() => setWide((v) => !v)}>
                  <RotateCw className="h-3.5 w-3.5" /> {wide ? "Wide" : "Upright"}
                </button>
              </span>
            </label>
            <div>
              <p className="label">Grid</p>
              <div className={row}>
                {GRIDS.map((g) => (
                  <button key={g.id} type="button" className={`tool-btn ${grid === g.id ? "tool-btn-on" : ""}`} aria-pressed={grid === g.id} onClick={() => setGrid(g.id)}>
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-xs text-muted">
              {boxes ? (box ? `Draw the same boxes on your paper, each ${box}. Then copy one box at a time.` : "Divide your paper into the same boxes, then copy one box at a time.") : "The frame shows exactly what fits on your paper. Drag the picture to slide it."}
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}

/** The average color of a small patch, so one odd pixel doesn't decide it. */
function colorAt(px: ImageData, p: Point): string {
  const [cx, cy] = [Math.floor(p.x * px.width), Math.floor(p.y * px.height)];
  const sum = [0, 0, 0, 0];
  for (let y = Math.max(0, cy - 1); y <= Math.min(px.height - 1, cy + 1); y++) {
    for (let x = Math.max(0, cx - 1); x <= Math.min(px.width - 1, cx + 1); x++) {
      const i = (y * px.width + x) * 4;
      for (let c = 0; c < 3; c++) sum[c] += px.data[i + c];
      sum[3]++;
    }
  }
  return rgbToHex([sum[0] / sum[3], sum[1] / sum[3], sum[2] / sum[3]]);
}
