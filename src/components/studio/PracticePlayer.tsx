"use client";

import { useCallback, useEffect, useEffectEvent, useRef, useState } from "react";
import { Boxes, Brush, Check, ChevronLeft, ChevronRight, Contrast, Droplets, FlipHorizontal2, Highlighter, Keyboard, Layers, Maximize2, Minimize2, Minus, Paintbrush, Pause, Play, Plus, Rotate3d, RotateCcw, ScanFace, Square } from "lucide-react";
import { CLASS_PHASES, DEFAULT_VIEWER_PRESET, GRID_KINDS, PAPERS, formatClock, intervalLabel, labelFor, type ClassPhase, type RefLite, type Segment, type ViewerPreset } from "@/lib/taxonomy";
import { GridOverlay, PosterizeDefs, beep } from "../client-bits";
import { MediaFilterDefs } from "../filters";
import { mediaView } from "@/lib/media-view";
import { CHARCOAL_STYLES, type CharcoalStyle } from "@/lib/charcoal";
import { OIL_PASTEL_STYLES, type OilPastelStyle } from "@/lib/oilpastel";
import { WASH_STYLES, type WashStyle } from "@/lib/watercolor";
import type { Pt } from "@/lib/align";
import { startingHead, type HeadFit } from "@/lib/head-fit";
import { GuideSliders } from "./GuideSliders";
import { HeadGuide, defaultGuideBox } from "./HeadGuide";
import { boxInFrame, dragGuide, tiltLimit, type GuidePlace } from "./guide-drag";
import { ReferenceImage } from "./ReferenceImage";
import { PRACTICE_SHORTCUTS, ShortcutsDialog, isTypingTarget } from "./ShortcutsDialog";
import { useIsolated } from "./useIsolated";
import { useSize } from "./useSize";
import { useStageGestures } from "./useStageGestures";

export type QueueItem =
  | { kind: "pose"; ref: RefLite; seconds: number; seg: number; mirrored: boolean; phase?: ClassPhase; tip?: string; view?: Segment["view"] }
  | { kind: "break"; seconds: number; seg: number; tip?: string };
export type DrawnPose = { ref: RefLite; seconds: number };

/** Announces a new block of a class. */
function blockBanner(items: QueueItem[], i: number): string {
  const item = items[i];
  const time = intervalLabel(item.seconds);
  if (item.kind === "break") return `Break · ${time}${item.tip ? `: ${item.tip}` : ""}`;
  const count = items.filter((x) => x.seg === item.seg).length;
  const phase = item.phase ? `${labelFor(CLASS_PHASES, item.phase)} · ` : "";
  return `${phase}${count} × ${time}${item.tip ? `: ${item.tip}` : ""}`;
}

import { studioWord, type StudioWordKey } from "@/lib/studio-words";
import { optionText, intervalText } from "@/lib/taxonomy-hi";

export default function PracticePlayer({
  lang = "en",
  items,
  label,
  isClass,
  pinned,
  sound,
  fade,
  startGray,
  initialView,
  onFinish,
}: {
  /** The language of the labels on this screen. */
  lang?: "en" | "hi";
  items: QueueItem[];
  label: string;
  isClass: boolean;
  pinned: boolean;
  sound: boolean;
  fade: boolean;
  startGray: boolean;
  initialView?: ViewerPreset;
  onFinish: (drawn: DrawnPose[]) => void;
}) {
  const w = (key: StudioWordKey) => studioWord(key, lang);
  const start = initialView ?? { ...DEFAULT_VIEWER_PRESET, gray: startGray };
  const viewFor = (item: QueueItem, fallback: number) => (item.kind === "pose" && item.view === "values3" ? 3 : item.kind === "pose" && item.view === "gray" ? 0 : isClass ? 0 : fallback);

  const [idx, setIdx] = useState(0);
  const [remaining, setRemaining] = useState(items[0].seconds);
  const [paused, setPaused] = useState(false);
  const [banner, setBanner] = useState<string | null>(isClass ? blockBanner(items, 0) : null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [help, setHelp] = useState(false);
  const closeHelp = useCallback(() => setHelp(false), []);

  const [gray, setGray] = useState(start.gray || (items[0].kind === "pose" && items[0].view === "gray"));
  const [levels, setLevels] = useState<number>(start.levels || viewFor(items[0], start.levels));
  const [shift, setShift] = useState(start.shift);
  const [blur, setBlur] = useState(start.blur);
  const [media, setMedia] = useState(start.media);
  // The styles can be changed during the session, so they live in state rather than in the preset.
  const [wash, setWash] = useState<WashStyle>(start.wash);
  const [coal, setCoal] = useState<CharcoalStyle>(start.coal);
  const [pastel, setPastel] = useState<OilPastelStyle>(start.pastel);
  const painted = mediaView(media, wash, coal, pastel, start.stage, start.tune);
  const [guide, setGuide] = useState(start.guide);
  const [planes, setPlanes] = useState(start.planes);
  /** Guides moved by hand, or placed on the study page, for each picture. The others start where the head is. */
  const [places, setPlaces] = useState<Record<string, GuidePlace>>(() => {
    const first = items.find((q) => q.kind === "pose");
    if (!initialView?.guideBox.w || first?.kind !== "pose") return {};
    return { [`${start.guide === "figure" ? "figure" : "head"}-${first.ref.id}`]: { box: start.guideBox, rot: start.guideRotation, pose: start.headPose } };
  });
  const [adjusting, setAdjusting] = useState(start.guide === "none" && !start.planes);
  const [fitting, setFitting] = useState<{ id: number; state: "busy" | "none" | "failed" } | null>(null);
  const [flip, setFlip] = useState(items[0].kind === "pose" && items[0].mirrored);
  const [gridKind, setGridKind] = useState(start.gridKind);
  const [paperId, setPaperId] = useState(start.paperId);
  const [landscape, setLandscape] = useState(start.landscape);

  /** Seconds left on the current item, exact between renders. */
  const left = useRef(items[0].seconds);
  const lastBeep = useRef(0);
  const drawn = useRef<DrawnPose[]>([]);

  const item = items[idx];
  const activeRef = item.kind === "pose" ? item.ref : null;
  const poses = items.filter((q) => q.kind === "pose").length;
  const poseNumber = items.slice(0, idx + 1).filter((q) => q.kind === "pose").length;

  // ----- geometry & gestures -----
  const rootRef = useRef<HTMLDivElement>(null);
  useIsolated(rootRef, true);
  const frameRef = useRef<HTMLDivElement>(null);
  const [stageRef, stage] = useSize<HTMLDivElement>();
  const paperDef = PAPERS.find((p) => p.id === paperId) ?? PAPERS[0];
  const imageAspect = activeRef ? activeRef.width / activeRef.height : 1;
  const aspect = Math.max(0.1, paperDef.id === "none" ? imageAspect : landscape ? paperDef.h / paperDef.w : paperDef.w / paperDef.h);
  const viewportH = Math.min(Math.max(0, stage.h - 32), Math.max(0, stage.w - 32) / aspect);
  const viewportW = viewportH * aspect;
  const imageW = Math.max(viewportW, viewportH * imageAspect);
  const geometry = { viewportW, viewportH, imageW, imageH: imageW / imageAspect };
  const { view, gesturing, zoomTo, reset, onDoubleClick, stageProps } = useStageGestures({
    stageRef,
    frameRef,
    geometry,
    initialView: { zoom: start.zoom, x: start.panX, y: start.panY },
    onHandleStart: (_, at) => {
      if (place) dragStart.current = { at, place };
    },
    onHandleMove: (id, at) => {
      const d = dragStart.current;
      if (d) movePlace(dragGuide(id.split(":")[1], d.place, d.at, at, { view, geometry, flip, limit }));
    },
    onHandleCancel: () => {
      if (dragStart.current) movePlace(dragStart.current.place);
    },
  });

  // ----- guide -----
  const onFigure = guide === "figure";
  const guideShown = guide !== "none" || planes;
  const turns = guide === "loomis" || planes;
  const limit = activeRef ? tiltLimit(activeRef) : 60;
  const placeKey = `${onFigure ? "figure" : "head"}-${activeRef?.id}`;
  const place = activeRef && (places[placeKey] ?? startingPlace(activeRef, onFigure));
  const dragStart = useRef<{ at: Pt; place: GuidePlace } | null>(null);
  const movePlace = (next: GuidePlace) => setPlaces((old) => ({ ...old, [placeKey]: next }));

  function startingPlace(ref: RefLite, figure: boolean): GuidePlace {
    if (figure) return { box: defaultGuideBox("figure", ref.width, ref.height), rot: 0, pose: start.headPose };
    const { box, rot, yaw, pitch } = startingHead(ref);
    return { box, rot, pose: { yaw, pitch, lightAngle: start.headPose.lightAngle } };
  }

  async function fitToFace(ref: RefLite) {
    const put = (fit: HeadFit) =>
      setPlaces((old) => {
        const pose = (old[`head-${ref.id}`] ?? startingPlace(ref, false)).pose;
        return { ...old, [`head-${ref.id}`]: { box: fit.box, rot: fit.rot, pose: { ...pose, yaw: fit.yaw, pitch: fit.pitch } } };
      });
    if (ref.fit) return put(ref.fit);
    setFitting({ id: ref.id, state: "busy" });
    let state: "none" | "failed" | undefined;
    try {
      const { fitHeadIn } = await import("@/lib/face-finder");
      const fit = await fitHeadIn(ref.src, ref.angle);
      if (fit) put(fit);
      else state = "none";
    } catch {
      state = "failed";
    }
    // Another picture may be waiting for its own answer by now.
    setFitting((now) => (now?.id === ref.id ? (state ? { id: ref.id, state } : null) : now));
  }

  function record() {
    const spent = Math.round(item.seconds - left.current);
    if (item.kind === "pose" && spent >= 3) drawn.current = [...drawn.current, { ref: item.ref, seconds: spent }];
  }

  function finish() {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
    onFinish(drawn.current);
  }

  function goTo(next: number) {
    const target = items[next];
    left.current = target.seconds;
    lastBeep.current = 0;
    setRemaining(target.seconds);
    setPaused(false);
    setIdx(next);
    if (target.kind === "pose") setFlip(target.mirrored);
    if (target.seg !== item.seg) {
      if (target.kind === "pose") {
        setLevels(viewFor(target, levels));
        if (target.view === "gray") setGray(true);
      }
      if (isClass) setBanner(blockBanner(items, next));
    }
  }

  function advance() {
    record();
    if (idx + 1 >= items.length) finish();
    else goTo(idx + 1);
  }

  const onTick = useEffectEvent((seconds: number) => {
    left.current = Math.max(0, seconds);
    setRemaining(left.current);
    const whole = Math.ceil(seconds);
    if (sound && whole >= 1 && whole <= 3 && lastBeep.current !== whole) {
      lastBeep.current = whole;
      beep(whole === 1 ? 990 : 740, 0.12);
    }
    if (seconds <= 0) advance();
  });

  useEffect(() => {
    if (paused) return;
    const endsAt = performance.now() + left.current * 1000;
    const id = window.setInterval(() => onTick((endsAt - performance.now()) / 1000), 100);
    return () => window.clearInterval(id);
  }, [idx, paused]);

  useEffect(() => {
    if (!banner) return;
    const t = window.setTimeout(() => setBanner(null), 4200);
    return () => window.clearTimeout(t);
  }, [banner]);

  // Decode the next pose ahead of time so it appears the moment the timer rolls over.
  useEffect(() => {
    const next = items.slice(idx + 1).find((q) => q.kind === "pose");
    if (next?.kind === "pose") new window.Image().src = next.ref.src;
  }, [idx, items]);

  useEffect(() => {
    const update = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);

  function toggleFullscreen() {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
    else void document.documentElement.requestFullscreen?.().catch(() => undefined);
  }

  /** Heads: lines on and off. Figures: head-count, then the head lines when the head is known, then off. */
  function toggleGuide() {
    if (activeRef?.category === "figure" && guide === "none") {
      setPlanes(false);
      setGuide("figure");
      return;
    }
    setGuide(guide === "none" || (guide === "figure" && activeRef?.fit) ? "loomis" : "none");
  }

  function togglePlanes() {
    if (!planes && guide === "figure") setGuide("none");
    setPlanes(!planes);
  }

  const cycleLevels = () => setLevels((l) => (l === 0 ? 2 : l === 2 ? 3 : l === 3 ? 5 : 0));
  const cycleGrid = () => setGridKind((k) => GRID_KINDS[(GRID_KINDS.findIndex((g) => g.id === k) + 1) % GRID_KINDS.length].id);

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "?") {
      e.preventDefault();
      if (!help) setPaused(true);
      setHelp((h) => !h);
      return;
    }
    if (help || isTypingTarget(e) || e.repeat) return;
    const actions: Record<string, () => void> = {
      " ": () => setPaused((p) => !p),
      arrowright: advance,
      arrowleft: () => idx > 0 && goTo(idx - 1),
      m: () => setFlip((v) => !v),
      g: cycleGrid,
      v: cycleLevels,
      c: () => setGray((v) => !v),
      b: () => setBlur((v) => (v ? 0 : 6)),
      l: toggleGuide,
      s: togglePlanes,
      f: toggleFullscreen,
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

  const filter =
    [levels ? "url(#gw-practice-values)" : gray ? "grayscale(1)" : "", blur ? `blur(${blur}px)` : ""].filter(Boolean).join(" ") || undefined;
  const ctl = (on: boolean) =>
    `inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs font-medium transition pointer-coarse:min-h-11 ${on ? "bg-white text-stage" : "bg-white/10 text-white/85 hover:bg-white/20"}`;
  const select = "max-w-32 shrink-0 rounded-lg border border-white/10 bg-stage-2 px-2 py-1.5 text-xs text-white pointer-coarse:min-h-11";
  const boxAt = place && boxInFrame(place.box, view, geometry, flip);
  const mirror = flip ? -1 : 1;
  const pose = place && { yaw: place.pose.yaw * mirror, pitch: place.pose.pitch, lightAngle: place.pose.lightAngle * mirror };
  const fitState = fitting && fitting.id === activeRef?.id ? fitting.state : undefined;
  const guideOpen = guideShown && adjusting && Boolean(place);

  /** On phones End sits beside the title, so it never scrolls out of reach with the tools. */
  const endButton = (visibility: string) => (
    <button
      type="button"
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-strong pointer-coarse:min-h-11 ${visibility}`}
      onClick={() => {
        record();
        finish();
      }}
    >
      <Square className="h-3.5 w-3.5" /> End
    </button>
  );

  return (
    <div ref={rootRef} role="region" aria-label={w("timedPlayer")} className="on-stage fixed inset-0 z-50 flex flex-col overflow-hidden bg-stage text-white" data-testid="player">
      <PosterizeDefs id="gw-practice-values" levels={levels || 3} shift={shift} />
      <MediaFilterDefs />
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-4 sm:py-3 max-lg:landscape:flex-nowrap max-lg:landscape:py-1.5">
        <div className="min-w-0 flex-1 text-xs text-white/70 sm:flex-none sm:text-sm max-lg:landscape:max-w-40 max-lg:landscape:text-xs">
          {item.kind === "pose" ? (
            <>
              {item.phase && <span className="me-2 rounded-full bg-amber px-2 py-0.5 text-xs font-semibold text-stage">{optionText("phase", item.phase, labelFor(CLASS_PHASES, item.phase), lang)}</span>}
              Pose <b className="text-white">{poseNumber}</b> of {poses}
            </>
          ) : (
            <b className="text-white">{w("break")}</b>
          )}{" "}
          · {label}
          {pinned && <span className="ms-2 rounded-full bg-brand/80 px-2 py-0.5 text-xs text-white max-lg:landscape:hidden">{w("oneReference")}</span>}
        </div>
        {endButton("sm:hidden max-lg:landscape:order-last max-lg:landscape:inline-flex")}
        <div className="flex w-full items-center gap-1.5 overflow-x-auto sm:w-auto sm:flex-wrap sm:overflow-visible max-lg:landscape:min-w-0 max-lg:landscape:flex-1 max-lg:landscape:flex-nowrap max-lg:landscape:overflow-x-auto">
          <button type="button" className={ctl(gray && !levels)} aria-pressed={gray && !levels} onClick={() => setGray((v) => !v)} title={`${w("grayscale")} (C)`}>
            <Contrast className="h-3.5 w-3.5" /> {w("gray")}
          </button>
          <button type="button" className={ctl(levels > 0)} aria-pressed={levels > 0} onClick={cycleLevels} title={`${w("values")} (V)`}>
            <Layers className="h-3.5 w-3.5" /> {levels ? `${levels} values` : "Values"}
          </button>
          {levels > 0 && (
            <label className="flex items-center gap-1 text-xs text-white/75" title="Shift value threshold">
              <input type="range" min={-0.3} max={0.3} step={0.01} value={shift} onChange={(e) => setShift(Number(e.target.value))} className="w-16" />
              Shift
            </label>
          )}
          <button type="button" className={ctl(blur > 0)} aria-pressed={blur > 0} onClick={() => setBlur((b) => (b ? 0 : 6))} title={`${w("squintBlur")} (B)`}>
            <Droplets className="h-3.5 w-3.5" /> {w("squint")}
          </button>
          <button type="button" className={ctl(guide !== "none")} aria-pressed={guide !== "none"} onClick={toggleGuide} title={`${w("proportionGuide")} (L)`}>
            <ScanFace className="h-3.5 w-3.5" /> {guide === "none" ? w("guide") : guide === "figure" ? `${start.heads} · ${w("heads")}` : guide === "ratios" ? w("measures") : w("headLines")}
          </button>
          <button type="button" className={ctl(planes)} aria-pressed={planes} onClick={togglePlanes} title="Planar head (S)">
            <Boxes className="h-3.5 w-3.5" /> Planes
          </button>
          <button type="button" className={ctl(flip)} aria-pressed={flip} onClick={() => setFlip((v) => !v)} title={`${w("mirror")} (M)`}>
            <FlipHorizontal2 className="h-3.5 w-3.5" /> {w("mirror")}
          </button>
          <select aria-label={w("practiceGrid")} value={gridKind} onChange={(e) => setGridKind(e.target.value)} className={select} title="Grid (G)">
            {GRID_KINDS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label === "None" ? `${w("grid")}: ${w("off")}` : `${w("grid")}: ${optionText("grid", g.id, g.label, lang)}`}
              </option>
            ))}
          </select>
          <select
            aria-label={w("practicePaper")}
            value={paperId}
            onChange={(e) => {
              setPaperId(e.target.value);
              reset();
            }}
            className={select}
          >
            {PAPERS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label === "No frame" ? "Paper: none" : p.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            className={ctl(landscape)}
            disabled={paperId === "none"}
            onClick={() => {
              setLandscape((v) => !v);
              reset();
            }}
          >
            {landscape ? w("landscape") : w("portrait")}
          </button>
          <button type="button" className={ctl(media === "charcoal")} aria-pressed={media === "charcoal"} onClick={() => setMedia((m) => (m === "charcoal" ? "none" : "charcoal"))} title={w("charcoal")}>
            <Brush className="h-3.5 w-3.5" /> {w("charcoal")}
          </button>
          <button type="button" className={ctl(media === "watercolor")} aria-pressed={media === "watercolor"} onClick={() => setMedia((m) => (m === "watercolor" ? "none" : "watercolor"))} title={w("watercolor")}>
            <Paintbrush className="h-3.5 w-3.5" /> {w("watercolor")}
          </button>
          <button type="button" className={ctl(media === "oilpastel")} aria-pressed={media === "oilpastel"} onClick={() => setMedia((m) => (m === "oilpastel" ? "none" : "oilpastel"))} title={w("oilPastel")}>
            <Highlighter className="h-3.5 w-3.5" /> {w("oilPastel")}
          </button>
          {media !== "none" && (
            <div role="group" aria-label={`${media === "charcoal" ? "Charcoal" : media === "watercolor" ? "Watercolor" : "Oil pastel"} style`} className="flex items-center gap-1.5">
              {(media === "charcoal" ? CHARCOAL_STYLES : media === "watercolor" ? WASH_STYLES : OIL_PASTEL_STYLES).map((o) => {
                const on = media === "charcoal" ? coal === o.value : media === "watercolor" ? wash === o.value : pastel === o.value;
                return (
                  <button
                    key={o.value}
                    type="button"
                    className={ctl(on)}
                    aria-pressed={on}
                    title={o.hint}
                    onClick={() => {
                      if (media === "charcoal") setCoal(o.value as CharcoalStyle);
                      else if (media === "watercolor") setWash(o.value as WashStyle);
                      else setPastel(o.value as OilPastelStyle);
                    }}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
          )}
          <button
            type="button"
            className={ctl(false)}
            onClick={() => {
              setPaused(true);
              setHelp(true);
            }}
            aria-label={w("keyboardShortcuts")}
            title={`${w("keyboardShortcuts")} (?)`}
          >
            <Keyboard className="h-3.5 w-3.5" />
          </button>
          <button type="button" className={ctl(isFullscreen)} aria-pressed={isFullscreen} onClick={toggleFullscreen} aria-label={isFullscreen ? w("exitFullscreen") : w("fullscreen")} title={`${w("fullscreen")} (F)`}>
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
          {endButton("max-sm:hidden max-lg:landscape:hidden")}
        </div>
      </div>
      <div className="h-1 shrink-0 bg-white/10">
        <div className="h-full bg-brand" style={{ width: `${Math.min(100, item.seconds ? (1 - remaining / item.seconds) * 100 : 0)}%` }} />
      </div>

      <div className="flex min-h-0 flex-1 flex-col max-lg:landscape:flex-row">
        <div
          ref={stageRef}
          className="relative flex min-h-0 min-w-0 flex-1 touch-none items-center justify-center overflow-hidden select-none"
          style={{ cursor: view.zoom > 1 ? "grab" : "default" }}
          onDoubleClick={(e) => onDoubleClick(e, 2)}
          {...stageProps}
        >
          {activeRef ? (
            <div ref={frameRef} className="relative shrink-0 overflow-hidden border border-white/15 bg-stage-2 shadow-2xl" style={{ width: viewportW, height: viewportH }}>
              <ReferenceImage
                key={idx}
                src={activeRef.src}
                alt={activeRef.title}
                width={geometry.imageW}
                height={geometry.imageH}
                filter={filter}
                painted={painted}
                x={view.x * viewportW}
                y={view.y * viewportH}
                zoom={view.zoom}
                flip={flip}
                gesturing={gesturing}
              />
              {gridKind !== "none" && <GridOverlay kind={gridKind} dark={start.gridDark} />}
              {guideShown && place && boxAt && pose && (
                <HeadGuide
                  left={boxAt.x}
                  top={boxAt.y}
                  width={boxAt.w}
                  height={boxAt.h}
                  rotation={place.rot * mirror}
                  guide={guide}
                  planes={planes}
                  pose={pose}
                  heads={start.heads}
                  interactive={adjusting}
                />
              )}
              {paperId !== "none" && <span className="pointer-events-none absolute top-2 left-2 rounded bg-black/65 px-2 py-1 text-xs font-semibold text-white">{paperDef.label} · locked crop</span>}
              {fade && remaining <= 5 && <div className="pointer-events-none absolute inset-0 z-10 bg-black" style={{ opacity: ((5 - remaining) / 5) * 0.6 }} />}
            </div>
          ) : (
            <div className="max-w-md text-center">
              <p className="font-display text-5xl">{w("break")}</p>
              <p className="mt-3 text-white/70">{item.tip ?? "Stretch, rest your eyes and look at your drawings from a distance."}</p>
            </div>
          )}
          {banner && <div className="pointer-events-none absolute top-4 left-1/2 z-20 w-max max-w-[min(90%,32rem)] -translate-x-1/2 animate-in rounded-2xl bg-canvas px-5 py-3 text-center text-sm font-medium text-fg shadow-2xl">{banner}</div>}
          {guideShown && place && !adjusting && !paused && (
            <button type="button" className={`${ctl(false)} absolute end-3 bottom-3 z-20 bg-black/75!`} onClick={() => setAdjusting(true)}>
              <Rotate3d className="h-3.5 w-3.5" /> {w("adjustGuide")}
            </button>
          )}
          {paused && !help && (
            // With the guide open the picture stays free, so the guide can be set while the clock waits.
            <button type="button" onClick={() => setPaused(false)} className={guideOpen ? "absolute top-3 left-1/2 z-30 min-h-11 -translate-x-1/2 rounded-full bg-black/80 px-4 text-sm font-semibold whitespace-nowrap" : "absolute inset-0 z-30 flex items-center justify-center bg-black/55"}>
              {guideOpen ? w("pausedTap") : <span className="font-display text-5xl">{w("paused")}</span>}
            </button>
          )}
        </div>
        {guideOpen && place && activeRef && (
          <section aria-label={w("adjustGuideSection")} className="shrink-0 space-y-2 border-white/12 px-4 py-2 text-xs text-white/85 max-lg:landscape:w-72 max-lg:landscape:overflow-y-auto max-lg:landscape:border-s max-lg:portrait:border-t lg:border-t">
            <div className="flex flex-wrap items-center gap-1.5">
              {onFigure ? (
                <button type="button" className={ctl(false)} onClick={() => movePlace(startingPlace(activeRef, true))}>
                  <RotateCcw className="h-3.5 w-3.5" /> Reset
                </button>
              ) : (
                <button type="button" className={ctl(false)} disabled={fitState === "busy"} onClick={() => void fitToFace(activeRef)}>
                  <ScanFace className="h-3.5 w-3.5" /> {fitState === "busy" ? "Finding…" : "Fit to face"}
                </button>
              )}
              {turns && (
                <button type="button" className={ctl(false)} onClick={() => movePlace({ ...place, pose: { ...place.pose, yaw: -place.pose.yaw } })}>
                  <FlipHorizontal2 className="h-3.5 w-3.5" /> Other way
                </button>
              )}
              <button type="button" className={`${ctl(true)} ms-auto`} onClick={() => setAdjusting(false)}>
                <Check className="h-3.5 w-3.5" /> Done
              </button>
            </div>
            <p role="status" className="empty:hidden">
              {fitState === "none" && "No clear face found. Side and back views are hard to find, so turn the guide by hand."}
              {fitState === "failed" && "This picture couldn’t be read, so turn the guide by hand."}
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 max-lg:landscape:grid-cols-1 lg:grid-cols-4">
              <GuideSliders rot={place.rot} pose={place.pose} limit={limit} turns={turns} light={planes} mirrored={flip} onRot={(rot) => movePlace({ ...place, rot })} onPose={(next) => movePlace({ ...place, pose: next })} />
            </div>
          </section>
        )}
      </div>

      <div className="flex shrink-0 items-center justify-between gap-4 px-4 py-3 sm:items-end max-lg:landscape:items-center max-lg:landscape:py-1.5">
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => goTo(idx - 1)} disabled={idx === 0} className="rounded-full bg-white/10 p-3 hover:bg-white/20 disabled:opacity-30" aria-label={w("previous")}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => setPaused((p) => !p)} className="rounded-full bg-white p-3 text-stage hover:bg-white/90" aria-label={paused ? w("resume") : w("pauseLabel")}>
            {paused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
          </button>
          <button type="button" onClick={advance} className="rounded-full bg-white/10 p-3 hover:bg-white/20" aria-label={w("next")}>
            <ChevronRight className="h-5 w-5" />
          </button>
          <span className="ms-2 hidden text-xs text-white/75 md:inline max-lg:landscape:hidden">{w("shortcutsHint")}</span>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className="rounded-lg bg-white/10 p-2 hover:bg-white/20 max-sm:hidden pointer-coarse:p-3" onClick={() => zoomTo(view.zoom / 1.25)} aria-label="Zoom out">
            <Minus className="h-4 w-4" />
          </button>
          <input aria-label={w("timedZoom")} type="range" min={1} max={6} step={0.05} value={view.zoom} onChange={(e) => zoomTo(Number(e.target.value))} className="hidden w-24 sm:block" />
          <button type="button" className="rounded-lg bg-white/10 p-2 hover:bg-white/20 max-sm:hidden pointer-coarse:p-3" onClick={() => zoomTo(view.zoom * 1.25)} aria-label="Zoom in">
            <Plus className="h-4 w-4" />
          </button>
          <span className="w-10 text-end max-sm:hidden text-xs tabular-nums text-white/75">{Math.round(view.zoom * 100)}%</span>
          <div className={`font-display text-5xl tabular-nums sm:text-7xl max-lg:landscape:text-4xl ${remaining <= 5 ? "text-rose" : ""}`} data-testid="clock">
            {formatClock(remaining)}
          </div>
        </div>
      </div>
      {help && <ShortcutsDialog groups={PRACTICE_SHORTCUTS} onClose={closeHelp} />}
    </div>
  );
}
