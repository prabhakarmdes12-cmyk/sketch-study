"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { BookOpen, Box, ExternalLink, ImageOff, Search, ShieldCheck } from "lucide-react";
import { ALL_CANDIDATES, CANDIDATE_GROUPS, CANDIDATE_SOURCES, MODEL_SOURCES, type CandidateSource } from "@/lib/candidate-sources";
import { AGE_GROUPS, ANGLES, CATEGORIES, DIFFICULTIES, GENDERS, LIGHTINGS, MEDIUMS, SHOTS, labelFor, type Option } from "@/lib/taxonomy";

type Review = {
  angle: string;
  lighting: string;
  width: string;
  height: string;
  shot: string;
  gender: string;
  ageGroup: string;
  difficulty: string;
  mediums: string[];
  tags: string;
  credit: string;
  notes: string;
  rights: string;
  rejected: string;
};

const EMPTY: Review = { angle: "", lighting: "", width: "", height: "", shot: "", gender: "", ageGroup: "", difficulty: "", mediums: ["pencil", "watercolor"], tags: "", credit: "", notes: "", rights: "", rejected: "" };

const RIGHTS: Option[] = [
  { value: "permission", label: "Written permission from the photographer" },
  { value: "open", label: "Public domain or suitable CC license" },
  { value: "original", label: "Replaced by original or commissioned image" },
];

const REJECT_REASONS: Option[] = [
  { value: "cranium", label: "Cropped cranium" },
  { value: "eyes", label: "Eyes obstructed" },
  { value: "background", label: "Distracting background" },
  { value: "anatomy", label: "Distorted anatomy" },
  { value: "duplicate", label: "Looks like one we already have" },
  { value: "rights", label: "Rights can’t be cleared" },
];

const STORAGE_KEY = "gw-candidate-reviews-v1";
const photoId = (item: CandidateSource) => item.sourceUrl.match(/-(\d+)\/$/)?.[1];

/** What still has to be filled in before this photo could join the library. */
function missing(r: Review): string[] {
  const checks: [string, boolean][] = [
    ["angle", Boolean(r.angle)],
    ["lighting", Boolean(r.lighting)],
    ["dimensions", Number(r.width) > 0 && Number(r.height) > 0],
    ["framing", Boolean(r.shot)],
    ["sitter", Boolean(r.gender)],
    ["age group", Boolean(r.ageGroup)],
    ["difficulty", Boolean(r.difficulty)],
    ["mediums", r.mediums.length > 0],
    ["tags", Boolean(r.tags.trim())],
    ["photographer credit", Boolean(r.credit.trim())],
    ["study notes", Boolean(r.notes.trim())],
    ["hosting rights", Boolean(r.rights)],
  ];
  return checks.filter(([, done]) => !done).map(([label]) => label);
}

type Status = "new" | "progress" | "ready" | "rejected";
const STATUS_LABELS: Record<Status, string> = { new: "Not reviewed", progress: "In progress", ready: "Review complete", rejected: "Rejected" };
const STATUS_TINT: Record<Status, string> = { new: "bg-surface-2 text-muted", progress: "bg-amber/20 text-fg", ready: "bg-success/15 text-success", rejected: "bg-error/10 text-error" };

function statusOf(review: Review | undefined): Status {
  if (!review) return "new";
  if (review.rejected) return "rejected";
  return missing(review).length ? "progress" : "ready";
}

function Select({ label, value, onChange, options, empty = "Choose…" }: { label: string; value: string; onChange: (v: string) => void; options: Option[]; empty?: string }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <select className="field-sm" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{empty}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function SourceLink({ item }: { item: CandidateSource }) {
  return (
    <a href={item.sourceUrl} target="_blank" rel="noreferrer" className="btn-outline flex-1">
      {item.kind === "3d" ? "Open model" : "Open photo page"} <ExternalLink className="h-4 w-4" />
    </a>
  );
}

function ReviewForm({ item, review, onChange }: { item: CandidateSource; review: Review; onChange: (patch: Partial<Review>) => void }) {
  const left = missing(review);
  return (
    <div className="mt-4 space-y-3 border-t border-fg/10 pt-4">
      <p className="text-xs text-muted">Look at the full photo first. Fill in what you see, not what the title says.</p>
      <Select label="Reject this photo?" value={review.rejected} onChange={(rejected) => onChange({ rejected })} options={REJECT_REASONS} empty="No, keep reviewing" />
      {!review.rejected && (
        <>
          <div className="grid grid-cols-2 gap-2">
            <Select label="Angle you see" value={review.angle} onChange={(angle) => onChange({ angle })} options={ANGLES} />
            <Select label="Light you see" value={review.lighting} onChange={(lighting) => onChange({ lighting })} options={LIGHTINGS} />
            <label>
              <span className="label">Width (px)</span>
              <input type="number" min={1} className="field-sm" value={review.width} onChange={(e) => onChange({ width: e.target.value })} />
            </label>
            <label>
              <span className="label">Height (px)</span>
              <input type="number" min={1} className="field-sm" value={review.height} onChange={(e) => onChange({ height: e.target.value })} />
            </label>
            <Select label="Framing" value={review.shot} onChange={(shot) => onChange({ shot })} options={SHOTS} />
            <Select label="Sitter" value={review.gender} onChange={(gender) => onChange({ gender })} options={GENDERS} />
            <Select label="Age group" value={review.ageGroup} onChange={(ageGroup) => onChange({ ageGroup })} options={AGE_GROUPS} />
            <Select label="Difficulty" value={review.difficulty} onChange={(difficulty) => onChange({ difficulty })} options={DIFFICULTIES} />
          </div>
          <fieldset>
            <legend className="label">Mediums</legend>
            <div className="flex flex-wrap gap-3 text-sm">
              {MEDIUMS.map((m) => (
                <label key={m.value} className="flex items-center gap-1.5">
                  <input type="checkbox" checked={review.mediums.includes(m.value)} onChange={(e) => onChange({ mediums: e.target.checked ? [...review.mediums, m.value] : review.mediums.filter((x) => x !== m.value) })} />
                  {m.label}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="block">
            <span className="label">Tags</span>
            <input className="field-sm" value={review.tags} onChange={(e) => onChange({ tags: e.target.value })} placeholder="sari, jewelry, dark background" />
          </label>
          <label className="block">
            <span className="label">Photographer credit</span>
            <input className="field-sm" value={review.credit} onChange={(e) => onChange({ credit: e.target.value })} placeholder="Name on the photo page" />
          </label>
          <label className="block">
            <span className="label">Study notes</span>
            <textarea className="field-sm min-h-20" value={review.notes} onChange={(e) => onChange({ notes: e.target.value })} placeholder="What does this photo teach?" />
          </label>
          <Select label="Right to host in this library" value={review.rights} onChange={(rights) => onChange({ rights })} options={RIGHTS} empty="Not cleared: link only" />
          <p className="text-xs text-muted">{left.length ? `Still needed: ${left.join(", ")}.` : "Everything is filled in. This photo can be prepared for the library."}</p>
        </>
      )}
      <Link href={`/learn/${item.guideSlug}`} className="inline-flex items-center gap-1 text-xs font-semibold text-brand-ink hover:underline">
        <BookOpen className="h-3.5 w-3.5" /> Matching study guide
      </Link>
      <p className="text-xs text-muted">Your answers save in this browser only. Nothing is imported.</p>
    </div>
  );
}

export default function CandidateCatalog() {
  const [reviews, setReviews] = useState<Record<string, Review>>({});
  const [openId, setOpenId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");
  const [status, setStatus] = useState<Status | "all">("all");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}") as Record<string, Partial<Review>>;
        // Reviews saved by the earlier form lack the newer fields.
        setReviews(Object.fromEntries(Object.entries(saved).map(([id, r]) => [id, { ...EMPTY, ...r }])));
      } catch {
        // A malformed local cache should not block the discovery catalog.
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const update = (id: string, patch: Partial<Review>) => {
    const next = { ...reviews, [id]: { ...(reviews[id] ?? EMPTY), ...patch } };
    setReviews(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Review state still works for this session if storage is unavailable.
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_CANDIDATES.filter(
      (item) =>
        (group === "all" || item.groupId === group) &&
        // The card being edited stays put even when its status changes under the filter.
        (status === "all" || item.id === openId || (item.kind === "photo" && statusOf(reviews[item.id]) === status)) &&
        (!q || `${item.title} ${item.creator} ${item.license} ${photoId(item) ?? ""}`.toLowerCase().includes(q)),
    );
  }, [group, query, status, reviews, openId]);

  const counts = useMemo(() => {
    const c: Record<Status, number> = { new: 0, progress: 0, ready: 0, rejected: 0 };
    for (const item of CANDIDATE_SOURCES) c[statusOf(reviews[item.id])]++;
    return c;
  }, [reviews]);

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-6 rounded-xl border border-amber/30 bg-amber/10 p-5 text-sm text-muted">
        <div className="max-w-3xl space-y-1 leading-relaxed">
          <p className="font-semibold text-fg">
            {CANDIDATE_SOURCES.length} photo pages and {MODEL_SOURCES.length} 3D models to review. None are imported.
          </p>
          <p>
            Angle and light are guesses for a whole group until someone looks at the photo. The{" "}
            <a href="https://www.pexels.com/license/" target="_blank" rel="noreferrer" className="font-semibold text-brand-ink hover:underline">
              Pexels license
            </a>{" "}
            allows normal website use but restricts redistribution on stock-like platforms, so get permission or use an original image before hosting one here.
          </p>
        </div>
        <ShieldCheck className="hidden h-8 w-8 shrink-0 text-brand-ink sm:block" />
      </div>

      <div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
            <input className="field-sm ps-9" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search titles, creators or photo IDs" aria-label="Search candidate sources" />
          </div>
          <select className="field-sm sm:w-64" value={group} onChange={(e) => setGroup(e.target.value)} aria-label="Filter candidate group">
            <option value="all">All groups</option>
            {CANDIDATE_GROUPS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label} ({g.photos.length})
              </option>
            ))}
            <option value="3d">3D models ({MODEL_SOURCES.length})</option>
          </select>
          <select className="field-sm sm:w-52" value={status} onChange={(e) => setStatus(e.target.value as Status | "all")} aria-label="Filter by review status">
            <option value="all">Any status</option>
            {(Object.keys(STATUS_LABELS) as Status[]).map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]} ({counts[s]})
              </option>
            ))}
          </select>
        </div>
        <p className="mt-2 text-xs text-muted" role="status">
          Showing {filtered.length} of {ALL_CANDIDATES.length}
        </p>
      </div>

      <div className="grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => {
          const review = reviews[item.id];
          const state = statusOf(review);
          const open = openId === item.id;
          const model = item.kind === "3d";
          return (
            <article key={item.id} className="card p-4" data-testid="candidate">
              <div className="flex items-start gap-3">
                <div className="flex h-14 w-12 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-muted">{model ? <Box className="h-6 w-6" /> : <ImageOff className="h-5 w-5" />}</div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-lg leading-snug">{item.title}</h3>
                  <p className="mt-1 text-xs text-muted">{model ? `${item.creator} · ${item.license}` : `${labelFor(CATEGORIES, item.category)} · Pexels ${photoId(item)}`}</p>
                </div>
              </div>
              {model ? (
                <p className="mt-3 text-xs text-muted">A 3D model, not a photo. Creator and license checked. Credit the creator on anything you render.</p>
              ) : (
                <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
                  <span className={`rounded-full px-2 py-0.5 font-semibold ${STATUS_TINT[state]}`}>
                    {STATUS_LABELS[state]}
                    {state === "rejected" && `: ${labelFor(REJECT_REASONS, review.rejected).toLowerCase()}`}
                  </span>
                  <span className="text-muted">
                    {review?.angle ? labelFor(ANGLES, review.angle) : `${labelFor(ANGLES, item.candidateAngle)}?`} · {review?.lighting ? labelFor(LIGHTINGS, review.lighting) : `${labelFor(LIGHTINGS, item.candidateLighting)}?`}
                  </span>
                </div>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                <SourceLink item={item} />
                {!model && (
                  <button type="button" className="btn-ghost" aria-expanded={open} onClick={() => setOpenId(open ? null : item.id)}>
                    {open ? "Close review" : "Review"}
                  </button>
                )}
              </div>
              {open && <ReviewForm item={item} review={review ?? EMPTY} onChange={(patch) => update(item.id, patch)} />}
            </article>
          );
        })}
      </div>
      {filtered.length === 0 && <p className="card p-8 text-center text-muted">No candidates match these filters.</p>}

      <section className="rounded-xl border border-fg/10 bg-surface-2/50 p-5">
        <h2 className="font-display text-2xl">Original images still needed</h2>
        <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted">
          Turnaround sheets need one adult model in five views (front, 45°, 90°, 135°, rear) with the same scale, camera and single soft light. Neutral expression, hair pulled back, opaque modest clothing. Never combine different people, and check that every view shows the same person. The 3D models above can stand in for form studies, but not for a photographic sheet.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {["Indian woman", "Indian man", "Senior woman", "Senior man", "Curly-haired woman", "Dark-skinned man"].map((label) => (
            <li key={label} className="rounded-xl border border-fg/10 bg-surface p-4">
              <p className="font-display text-lg">{label}</p>
              <p className="mt-1 text-xs text-muted">Five-view turnaround sheet</p>
            </li>
          ))}
          {[
            { label: "Butterfly light", text: "Key light high and in front, with a clear shadow under the nose" },
            { label: "Warm ambient light", text: "Tungsten or candle warmth, clearly readable on the face" },
          ].map((x) => (
            <li key={x.label} className="rounded-xl border border-fg/10 bg-surface p-4">
              <p className="font-display text-lg">{x.label}</p>
              <p className="mt-1 text-xs text-muted">{x.text}</p>
            </li>
          ))}
        </ul>
        <Link href="/sources" className="mt-4 inline-block text-sm font-semibold text-brand-ink hover:underline">
          Open the image tools →
        </Link>
      </section>
    </div>
  );
}
