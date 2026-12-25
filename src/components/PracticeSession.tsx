"use client";

import { SafeThumb } from "@/components/SafeImage";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { CircleCheck, Copy, GraduationCap, Pencil, Play, Plus, RotateCcw, Settings2, Target, Timer, Trash2 } from "lucide-react";
import type { StudyRubric } from "@/db/schema";
import { AiSwitch } from "@/components/AiSwitch";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { celebrate, errorPulse } from "@/lib/feedback";
import type { Drill } from "@/lib/drills";
import { orderByNeed, weakSpots, type PracticeProfile } from "@/lib/insights";
import { rubricAverage } from "@/lib/rubric";
import {
  ANGLES,
  CATEGORIES,
  SITTER_CATEGORIES,
  CLASS_PHASES,
  CLASS_PRESETS,
  FIXED_INTERVALS,
  GENDERS,
  GRID_KINDS,
  LIGHTINGS,
  PAPERS,
  formatDuration,
  intervalLabel,
  labelFor,
  presetTotalSeconds,
  type ClassPreset,
  type RefLite,
  type Segment,
  type ViewerPreset,
} from "@/lib/taxonomy";
import { ClassBuilder, NEW_CLASS, type ClassDraft } from "./studio/ClassBuilder";
import PracticePlayer, { type DrawnPose, type QueueItem } from "./studio/PracticePlayer";
import { studioWord, type StudioWordKey } from "@/lib/studio-words";
import { RubricInput } from "./studio/Rubric";
import { saveRequest } from "@/lib/browser-store";

const ALL_CATEGORIES = SITTER_CATEGORIES.map((c) => c.value);
const customId = (id: string) => (id.startsWith("custom-") ? Number(id.slice(7)) : undefined);

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Deals references into the class blocks, reshuffling whenever the pool runs out. */
function buildQueue(segments: Segment[], deal: () => RefLite[], mirror: () => boolean): QueueItem[] {
  let bag = deal();
  let dealt = 0;
  return segments.flatMap((s, seg): QueueItem[] => {
    if (s.kind === "break") return [{ kind: "break", seconds: s.seconds, seg, tip: s.tip }];
    return Array.from({ length: s.count ?? 1 }, () => {
      if (dealt >= bag.length) {
        bag = deal();
        dealt = 0;
      }
      return { kind: "pose", ref: bag[dealt++], seconds: s.seconds, seg, mirrored: mirror(), phase: s.phase, tip: s.tip, view: s.view };
    });
  });
}

const segText = (s: Segment) =>
  s.kind === "break" ? `${intervalLabel(s.seconds)} break` : `${s.phase ? `${labelFor(CLASS_PHASES, s.phase)} ` : ""}${s.count ?? 1} × ${intervalLabel(s.seconds)}`;

/** Rates a timed drill as one set, against the drill's own criteria. */
function SessionCritique({ sessionId, drill }: { sessionId: number; drill: Drill }) {
  const [rubric, setRubric] = useState<StudyRubric>({});
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  async function submit() {
    setStatus("saving");
    const res = await saveRequest("/api/sessions", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: sessionId, rubric }) }).catch(() => null);
    setStatus(res?.ok ? "saved" : "error");
  }
  return (
    <section className="card mt-6 max-w-xl p-5">
      <h2 className="font-display text-xl">Rate the set</h2>
      <p className="mt-1 mb-4 text-sm text-muted">Optional. Judge the drawings as a group; your weakest line shapes what the journal suggests next.</p>
      <RubricInput
        value={rubric}
        criteria={drill.criteria}
        onChange={(r) => {
          setRubric(r);
          setStatus("idle");
        }}
      />
      <div className="mt-4 flex items-center gap-3">
        <button type="button" className="btn-primary" disabled={status === "saving" || !rubricAverage(rubric)} onClick={() => void submit()}>
          {status === "saving" ? "Saving…" : "Save ratings"}
        </button>
        <span role="status" className={`text-sm ${status === "error" ? "text-error" : "text-success"}`}>
          {status === "saved" ? "Ratings saved" : status === "error" ? "We couldn’t save your ratings. Check your connection and save again." : ""}
        </span>
      </div>
    </section>
  );
}

type Run = { items: QueueItem[]; label: string; mode: "fixed" | "class" };

export default function PracticeSession({
  lang = "en",
  refs,
  favoriteIds,
  profile,
  savedPresets,
  drill,
  archive,
  noAi,
  initialPreset,
  initialCategory,
  initialAngle = "",
  initialLighting = "",
  initialFocus = false,
  initialRefSlug,
  initialView,
}: {
  /** The language of the labels on this screen. */
  lang?: "en" | "hi";
  refs: RefLite[];
  favoriteIds: number[];
  profile: PracticeProfile;
  savedPresets: ClassPreset[];
  /** A timed curriculum drill. `refs` already contains only references that suit it. */
  drill?: Drill;
  /** Set when `refs` was dealt from the museum archive instead of the library. */
  archive?: { total: number; label: string; query: string };
  noAi: boolean;
  initialPreset?: string;
  initialCategory?: string;
  initialAngle?: string;
  initialLighting?: string;
  initialFocus?: boolean;
  initialRefSlug?: string;
  initialView?: ViewerPreset;
}) {
  const w = (key: StudioWordKey) => studioWord(key, lang);
  const favSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);
  const pinnedRef = useMemo(() => refs.find((r) => r.slug === initialRefSlug), [refs, initialRefSlug]);

  // ----- setup -----
  const [phase, setPhase] = useState<"setup" | "running" | "review">("setup");
  const [cats, setCats] = useState<string[]>(initialCategory ? [initialCategory] : ALL_CATEGORIES);
  const [angle, setAngle] = useState(initialAngle);
  const [lighting, setLighting] = useState(initialLighting);
  const [gender, setGender] = useState("");
  const [onlyFav, setOnlyFav] = useState(false);
  const [focus, setFocus] = useState(initialFocus);
  const [mode, setMode] = useState<"fixed" | "class">(initialPreset ? "class" : "fixed");
  const [intervalSec, setIntervalSec] = useState(60);
  const [customMin, setCustomMin] = useState("");
  const [count, setCount] = useState(initialRefSlug ? 1 : 10);
  const [customPresets, setCustomPresets] = useState(savedPresets);
  const [presetId, setPresetId] = useState([...CLASS_PRESETS, ...savedPresets].some((p) => p.id === initialPreset) ? (initialPreset as string) : CLASS_PRESETS[1].id);
  const [builder, setBuilder] = useState<ClassDraft | null>(null);
  const [presetError, setPresetError] = useState("");
  const [doomed, setDoomed] = useState<ClassPreset | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [sound, setSound] = useState(true);
  const [fade, setFade] = useState(true);
  const [randomFlip, setRandomFlip] = useState(false);
  const [startGray, setStartGray] = useState(initialView?.gray ?? false);

  // ----- session -----
  const [run, setRun] = useState<Run | null>(null);
  const [drawn, setDrawn] = useState<DrawnPose[]>([]);
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [saved, setSaved] = useState<"idle" | "saving" | "saved" | "error">("idle");

  const pool = useMemo(
    () =>
      drill || archive
        ? refs
        : refs.filter(
            (r) =>
              (pinnedRef ? r.id === pinnedRef.id : true) &&
              cats.includes(r.category) &&
              (!angle || r.angle === angle) &&
              (!lighting || r.lighting === lighting) &&
              (!gender || r.gender === gender) &&
              (!onlyFav || favSet.has(r.id)),
          ),
    [refs, drill, archive, cats, angle, lighting, gender, onlyFav, favSet, pinnedRef],
  );
  const spots = useMemo(() => weakSpots(profile, pool), [profile, pool]);

  const customSec = customMin ? Math.round(Number(customMin) * 60) : 0;
  const fixedSec = customSec > 0 ? customSec : intervalSec;
  const fixedCount = count || pool.length;
  const presets = [...CLASS_PRESETS, ...customPresets];
  const preset = presets.find((p) => p.id === presetId) ?? CLASS_PRESETS[0];
  const plan: { label: string; segments: Segment[]; mode: "fixed" | "class" } = drill?.segments
    ? { label: `Drill: ${drill.title}`, segments: drill.segments, mode: "class" }
    : mode === "class"
      ? { label: preset.label, segments: preset.segments, mode }
      : { label: `${fixedCount} × ${intervalLabel(fixedSec)}`, segments: [{ count: fixedCount, seconds: fixedSec }], mode };
  const poseCount = plan.segments.reduce((n, s) => n + (s.kind === "break" ? 0 : (s.count ?? 1)), 0);
  const focusOn = focus && !pinnedRef;

  function start() {
    if (!pool.length) return;
    const items = buildQueue(
      plan.segments,
      () => (focusOn ? orderByNeed(pool, profile) : shuffle(pool)),
      () => (randomFlip ? Math.random() < 0.5 : (initialView?.flip ?? false)),
    );
    setRun({ items, label: focusOn ? `${plan.label} · weak spots` : plan.label, mode: plan.mode });
    setDrawn([]);
    setSaved("idle");
    setSessionId(null);
    setPhase("running");
  }

  const drillId = drill?.id;
  const save = useCallback(
    async (list: DrawnPose[], session: Run) => {
      setSaved("saving");
      try {
        const res = await saveRequest("/api/sessions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: session.mode,
            label: session.label,
            poses: list.length,
            totalSec: list.reduce((s, d) => s + d.seconds, 0),
            refIds: list.map((d) => d.ref.id),
            drillId,
          }),
        });
        const data = (await res.json().catch(() => ({}))) as { id?: number };
        setSessionId(data.id ?? null);
        setSaved(res.ok ? "saved" : "error");
        if (res.ok) celebrate();
        else errorPulse();
      } catch {
        setSaved("error");
        errorPulse();
      }
    },
    [drillId],
  );

  function onFinish(list: DrawnPose[]) {
    setDrawn(list);
    setPhase("review");
    if (list.length && run) void save(list, run);
  }

  async function removePreset(p: ClassPreset) {
    const id = customId(p.id);
    if (!id) return;
    setDeleting(true);
    setPresetError("");
    const res = await saveRequest(`/api/presets?id=${id}`, { method: "DELETE" }).catch(() => null);
    setDeleting(false);
    if (!res?.ok && res?.status !== 404) {
      setPresetError("We couldn’t delete this class because the server did not respond. Check your connection and try again.");
      errorPulse();
      return;
    }
    setDoomed(null);
    setCustomPresets((ps) => ps.filter((x) => x.id !== p.id));
    if (presetId === p.id) setPresetId(CLASS_PRESETS[1].id);
  }

  const toggleCat = (c: string) => setCats((cs) => (cs.includes(c) ? cs.filter((x) => x !== c) : [...cs, c]));

  // ---------------- RUNNING ----------------
  if (phase === "running" && run) {
    return (
      <PracticePlayer
        lang={lang}
        items={run.items}
        label={run.label}
        isClass={run.mode === "class"}
        pinned={Boolean(pinnedRef)}
        sound={sound}
        fade={fade}
        startGray={startGray || Boolean(drill?.setup.gray)}
        initialView={initialView}
        onFinish={onFinish}
      />
    );
  }

  // ---------------- REVIEW ----------------
  if (phase === "review") {
    const total = drawn.reduce((s, d) => s + d.seconds, 0);
    return (
      <div className="mx-auto max-w-shell px-4 py-10 sm:px-6">
        <div className="card relative overflow-hidden p-6 sm:p-8">
          <div className="wash -top-20 -right-10 h-56 w-56 bg-brand/40" />
          <p className="eyebrow">Session complete</p>
          <h1 className="mt-2 font-display text-4xl">You finished the set</h1>
          <p className="mt-2 text-muted">
            {drawn.length} pose{drawn.length === 1 ? "" : "s"} · {formatDuration(total)} of focused drawing · {run?.label}
          </p>
          <div role="status" className="mt-2 flex items-center gap-1.5 text-sm">
            {saved === "saved" && (
              <span className="flex items-center gap-1.5 text-success">
                <CircleCheck className="h-4 w-4" /> Saved to your journal
              </span>
            )}
            {saved === "saving" && <span className="text-muted">Saving…</span>}
            {saved === "error" && run && (
              <span role="alert" className="flex flex-wrap items-center gap-3 text-error">
                We couldn’t save this session to your journal.
                <button type="button" className="btn-outline" onClick={() => void save(drawn, run)}>
                  Save session again
                </button>
              </span>
            )}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" className="btn-primary" onClick={start}>
              <RotateCcw className="h-4 w-4" /> Practice again
            </button>
            <button type="button" className="btn-outline" onClick={() => setPhase("setup")}>
              <Settings2 className="h-4 w-4" /> Change settings
            </button>
            {drill && (
              <Link href="/learn" className="btn-outline">
                <GraduationCap className="h-4 w-4" /> Next drill
              </Link>
            )}
            <Link href="/journal" className="btn-ghost">
              Open journal →
            </Link>
          </div>
        </div>
        {drill && sessionId !== null && <SessionCritique key={sessionId} sessionId={sessionId} drill={drill} />}
        <h2 className="mt-10 font-display text-2xl">Compare without time pressure</h2>
        <p className="text-sm text-muted">Lay your drawings next to these and look for the biggest differences in angle and proportion first.</p>
        {drawn.length === 0 ? (
          <p className="mt-4 text-sm text-muted">No poses were held long enough to record.</p>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {drawn.map((d, i) => (
              <Link key={`${d.ref.id}-${i}`} href={`/library/${d.ref.slug}`} className="group">
                <div className="overflow-hidden rounded-xl bg-surface-3">
                  <SafeThumb src={d.ref.src} alt={d.ref.title} className="aspect-[3/4] w-full object-cover transition group-hover:scale-105" />
                </div>
                <p className="mt-1.5 truncate text-sm font-medium group-hover:text-brand-ink">{d.ref.title}</p>
                <p className="text-xs text-muted">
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
    <div className="mx-auto grid max-w-shell gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <div className="space-y-6">
        <section className="card p-6">
          <h2 className="font-display text-xl">1 · What to draw</h2>
          {drill ? (
            <div className="mt-4 rounded-xl border border-brand/25 bg-brand/5 p-4">
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-brand-ink uppercase">
                <GraduationCap className="h-4 w-4" /> Curriculum drill
              </p>
              <h3 className="mt-1 font-display text-xl">{drill.title}</h3>
              <p className="mt-1 text-sm text-muted">{drill.why}</p>
              <ol className="mt-3 list-decimal space-y-1 ps-5 text-sm">
                {drill.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              <Link href="/practice" className="mt-3 inline-block text-xs font-semibold text-brand-ink underline">
                Leave the drill and set up your own session
              </Link>
            </div>
          ) : archive ? (
            <div className="mt-4 rounded-xl border border-brand/25 bg-brand/5 p-4">
              <p className="text-xs font-semibold tracking-wide text-brand-ink uppercase">Museum archive</p>
              <h3 className="mt-1 font-display text-xl">{archive.label}</h3>
              <p className="mt-1 text-sm text-muted">
                {archive.total.toLocaleString("en")} work{archive.total === 1 ? "" : "s"} match{archive.total === 1 ? "es" : ""}.
                {archive.total > refs.length && ` Today’s set is ${refs.length} of them, and it changes tomorrow.`}
              </p>
              <p className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-brand-ink underline">
                <Link href={`/archive${archive.query ? `?${archive.query}` : ""}`}>Change the filters</Link>
                <Link href="/practice">Draw from the library instead</Link>
              </p>
            </div>
          ) : pinnedRef ? (
            <div className="mt-4 flex items-center gap-4 rounded-xl border border-brand/25 bg-brand/5 p-3">
              <SafeThumb src={pinnedRef.src} alt={pinnedRef.title} className="h-24 w-20 shrink-0 rounded-xl object-cover" compact />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold tracking-wide text-brand-ink uppercase">Single reference · original view restored</p>
                <h3 className="mt-1 truncate font-display text-xl">{pinnedRef.title}</h3>
                <p className="mt-1 text-xs text-muted">
                  {initialView?.paperId !== "none" ? `${PAPERS.find((p) => p.id === initialView?.paperId)?.label ?? "Paper"} locked crop` : "Original ratio"}
                  {initialView?.gridKind && initialView.gridKind !== "none" ? ` · ${GRID_KINDS.find((g) => g.id === initialView.gridKind)?.label} grid` : ""}
                  {initialView?.media && initialView.media !== "none" ? ` · ${initialView.media}` : ""}
                </p>
                <Link href={`/library/${pinnedRef.slug}`} className="mt-1 inline-block text-xs font-semibold text-brand-ink underline">Return to reference</Link>
              </div>
            </div>
          ) : (
            <>
              <div className="mt-3 flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button key={c.value} type="button" aria-pressed={cats.includes(c.value)} onClick={() => toggleCat(c.value)} className={`tool-btn rounded-full px-3.5 py-2 text-sm ${cats.includes(c.value) ? "tool-btn-on" : ""}`}>
                    {c.label}
                  </button>
                ))}
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <select className="field-sm" value={angle} onChange={(e) => setAngle(e.target.value)} aria-label="Angle">
                  <option value="">Any angle</option>
                  {ANGLES.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
                </select>
                <select className="field-sm" value={lighting} onChange={(e) => setLighting(e.target.value)} aria-label="Lighting">
                  <option value="">Any lighting</option>
                  {LIGHTINGS.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
                </select>
                <select className="field-sm" value={gender} onChange={(e) => setGender(e.target.value)} aria-label="Sitter">
                  <option value="">Any sitter</option>
                  {GENDERS.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
                </select>
                <label className="flex items-center gap-2 rounded-lg border border-fg/20 bg-surface-2 px-3 py-2 text-sm">
                  <input type="checkbox" checked={onlyFav} onChange={(e) => setOnlyFav(e.target.checked)} /> Favorites only
                </label>
              </div>
              <AiSwitch on={noAi} className="mt-3" />
            </>
          )}
          {!pinnedRef && (
            <div className={`mt-4 rounded-xl border p-4 transition ${focus ? "border-brand bg-brand/5" : "border-fg/10 bg-surface"}`}>
              <label className="flex cursor-pointer items-start gap-3">
                <input type="checkbox" className="mt-1" checked={focus} onChange={(e) => setFocus(e.target.checked)} />
                <span>
                  <span className="flex items-center gap-1.5 font-semibold">
                    <Target className="h-4 w-4 text-brand-ink" /> Focus weaknesses
                  </span>
                  <span className="block text-sm text-muted">Deals the angles, lighting and subjects you’ve drawn least or rated lowest first.</span>
                </span>
              </label>
              {focus && spots.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-1.5 ps-7" aria-label="Your weak spots">
                  {spots.map((s) => (
                    <li key={`${s.dimension}-${s.value}`} className="chip">
                      <b className="text-fg">{s.label}</b> {s.reason}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </section>

        {!drill && (
        <section className="card p-6">
          <h2 className="font-display text-xl">2 · {w("howLong")}</h2>
          <div className="mt-3 inline-flex rounded-xl bg-surface-2 p-1">
            {(["fixed", "class"] as const).map((m) => (
              <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className={`min-h-9 rounded-lg px-4 text-sm font-medium pointer-coarse:min-h-11 ${mode === m ? "bg-raised text-fg shadow-sm" : "text-muted"}`}>
                {m === "fixed" ? w("fixedInterval") : w("classMode")}
              </button>
            ))}
          </div>

          {mode === "fixed" ? (
            <div className="mt-4 space-y-4">
              <div>
                <p className="label">{w("timePerPose")}</p>
                <div className="flex flex-wrap gap-2">
                  {FIXED_INTERVALS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={!customMin && intervalSec === s}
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
                    aria-label={w("customMinAria")}
                    placeholder={w("customMin")}
                    value={customMin}
                    onChange={(e) => setCustomMin(e.target.value)}
                    className="field-sm w-32"
                  />
                </div>
              </div>
              <div>
                <p className="label">{w("numberOfPoses")}</p>
                <div className="flex flex-wrap gap-2">
                  {[5, 10, 20, 30, 0].map((n) => (
                    <button key={n} type="button" aria-pressed={count === n} onClick={() => setCount(n)} className={`tool-btn rounded-full px-3 py-1.5 text-sm ${count === n ? "tool-btn-on" : ""}`}>
                      {n === 0 ? `${w("all")} (${pool.length})` : n}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {presets.map((p) => {
                  const id = customId(p.id);
                  return (
                    <div key={p.id} className={`flex flex-col rounded-xl border transition ${presetId === p.id ? "border-brand bg-brand/5 ring-2 ring-brand/20" : "border-fg/10 bg-surface hover:border-fg/30"}`}>
                      <button type="button" aria-pressed={presetId === p.id} onClick={() => setPresetId(p.id)} className="flex-1 p-4 pb-2 text-start">
                        <span className="flex items-center justify-between gap-2">
                          <span className="font-display text-lg">{p.label}</span>
                          <span className="chip shrink-0">{formatDuration(presetTotalSeconds(p))}</span>
                        </span>
                        {p.description && <span className="mt-1 block text-xs text-muted">{p.description}</span>}
                        <span className="mt-2 block text-xs font-medium text-muted">{p.segments.map(segText).join(" → ")}</span>
                      </button>
                      <div className="flex gap-1 px-2 pb-2 text-xs">
                        {id && (
                          <button type="button" className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-muted hover:bg-fg/5 hover:text-fg pointer-coarse:min-h-11" onClick={() => setBuilder({ id, label: p.label, description: p.description, segments: p.segments })}>
                            <Pencil className="h-3.5 w-3.5" /> {w("edit")}
                          </button>
                        )}
                        <button type="button" className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-muted hover:bg-fg/5 hover:text-fg pointer-coarse:min-h-11" onClick={() => setBuilder({ label: `${p.label} (copy)`, description: p.description, segments: p.segments })}>
                          <Copy className="h-3.5 w-3.5" /> {w("customizeCopy")}
                        </button>
                        {id && (
                          <button type="button" className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-muted hover:bg-error/10 hover:text-error pointer-coarse:min-h-11" onClick={() => { setPresetError(""); setDoomed(p); }}>
                            <Trash2 className="h-3.5 w-3.5" /> {w("deleteLabel")}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
                {!builder && (
                  <button type="button" onClick={() => setBuilder(NEW_CLASS)} className="flex min-h-28 flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-fg/25 p-4 text-muted transition hover:border-brand hover:text-brand-ink">
                    <Plus className="h-5 w-5" />
                    <span className="text-sm font-semibold">{w("buildOwnClass")}</span>
                    <span className="text-xs">{w("buildOwnClassSub")}</span>
                  </button>
                )}
              </div>
              {doomed && (
                <ConfirmDialog
                  title={`Delete “${doomed.label}”?`}
                  body="Sessions you already drew with it stay in your journal. This can’t be undone."
                  action="Delete class"
                  busy={deleting}
                  error={presetError}
                  onConfirm={() => void removePreset(doomed)}
                  onClose={() => setDoomed(null)}
                />
              )}
              {builder && (
                <ClassBuilder
                  key={`${builder.id ?? "new"}-${builder.label}`}
                  draft={builder}
                  onCancel={() => setBuilder(null)}
                  onSaved={(p) => {
                    setCustomPresets((ps) => (ps.some((x) => x.id === p.id) ? ps.map((x) => (x.id === p.id ? p : x)) : [...ps, p]));
                    setPresetId(p.id);
                    setBuilder(null);
                  }}
                />
              )}
            </>
          )}
        </section>
        )}

        <section className="card p-6">
          <h2 className="font-display text-xl">{drill ? "2" : "3"} · {w("options")}</h2>
          <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            <label className="flex items-center gap-2"><input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} /> {w("beep")}</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={fade} onChange={(e) => setFade(e.target.checked)} /> {w("fade")}</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={randomFlip} onChange={(e) => setRandomFlip(e.target.checked)} /> {w("randomMirror")}</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={startGray} onChange={(e) => setStartGray(e.target.checked)} /> {w("startGray")}</label>
          </div>
        </section>
      </div>

      <aside className="card h-fit p-5 lg:sticky lg:top-20">
        <p className="eyebrow flex items-center gap-1.5">
          <Timer className="h-3.5 w-3.5" /> {w("sessionSummary")}
        </p>
        <p className="mt-3 font-display text-4xl">{formatDuration(presetTotalSeconds(plan))}</p>
        <p className="text-sm text-muted">{plan.segments.map(segText).join(" → ")}</p>
        <div className="mt-4 flex -space-x-3">
          {pool.slice(0, 6).map((r) => (
            <SafeThumb key={r.id} src={r.src} alt="" className="h-12 w-12 rounded-full border-2 border-canvas object-cover" compact />
          ))}
        </div>
        <p className="mt-2 text-sm text-muted">
          {lang === "hi" ? `${pool.length} ${w("matchingRefs")}` : `${pool.length} matching reference${pool.length === 1 ? "" : "s"}`}
          {poseCount > pool.length && pool.length > 0 ? " (repeats will be reshuffled)" : ""}
        </p>
        <button type="button" onClick={start} disabled={!pool.length} className="btn-primary mt-5 w-full py-3 text-base">
          <Play className="h-4 w-4" /> {w("startDrawing")}
        </button>
        {!pool.length && <p className="mt-2 text-xs text-error">{w("noMatch")}</p>}
        <div className="mt-6 rounded-xl bg-surface-2/70 p-4 text-xs leading-relaxed text-muted">
          <p className="font-semibold text-fg">{w("shortPosesTip")}</p>
          <ul className="mt-1 list-disc space-y-1 ps-4">
            <li>{w("tip1")}</li>
            <li>{w("tip2")}</li>
            <li>{w("tip3")}</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
