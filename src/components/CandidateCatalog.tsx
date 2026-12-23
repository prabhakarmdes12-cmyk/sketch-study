"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ExternalLink, ImageOff, Search, ShieldCheck } from "lucide-react";
import { ALL_CANDIDATES, CANDIDATE_GROUPS, CANDIDATE_SOURCES, type CandidateSource } from "@/lib/candidate-sources";
import { AGE_GROUPS, ANGLES, DIFFICULTIES, GENDERS, MEDIUMS, SHOTS, type Option } from "@/lib/taxonomy";

type Review = {
  sourceUrl: string;
  width: string;
  height: string;
  shot: string;
  gender: string;
  ageGroup: string;
  difficulty: string;
  mediums: string[];
  credit: string;
  notes: string;
  status: "needs-url" | "needs-rights" | "ready";
};

const emptyReview = (): Review => ({
  sourceUrl: "", width: "", height: "", shot: "head-shoulders", gender: "woman", ageGroup: "adult",
  difficulty: "intermediate", mediums: ["pencil", "watercolor"], credit: "", notes: "", status: "needs-url",
});

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: Option[] }) {
  return <label><span className="label">{label}</span><select className="field" value={value} onChange={(e) => onChange(e.target.value)}>{options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select></label>;
}

function validUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:";
  } catch {
    return false;
  }
}

export default function CandidateCatalog() {
  const [reviews, setReviews] = useState<Record<string, Review>>({});
  const [openId, setOpenId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem("gw-candidate-reviews-v1");
        if (saved) setReviews(JSON.parse(saved) as Record<string, Review>);
      } catch {
        // A malformed local cache should not block the discovery catalog.
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const update = (id: string, patch: Partial<Review>) => {
    setReviews((current) => {
      const next = { ...current, [id]: { ...(current[id] ?? emptyReview()), ...patch } };
      try {
        window.localStorage.setItem("gw-candidate-reviews-v1", JSON.stringify(next));
      } catch {
        // Review state still works for this session if storage is unavailable.
      }
      return next;
    });
  };

  const filtered = useMemo(() => ALL_CANDIDATES.filter((item) => {
    const matchesGroup = group === "all" || item.groupId === group || (group === "3d" && item.groupId === "3d");
    const matchesQuery = !query.trim() || `${item.title} ${item.creator} ${item.license}`.toLowerCase().includes(query.toLowerCase());
    return matchesGroup && matchesQuery;
  }), [group, query]);

  const repeatedTitles = useMemo(() => {
    const counts = new Map<string, number>();
    ALL_CANDIDATES.forEach((item) => counts.set(item.title.toLowerCase(), (counts.get(item.title.toLowerCase()) ?? 0) + 1));
    return new Set([...counts.entries()].filter(([, count]) => count > 1).map(([title]) => title));
  }, []);

  const reviewFor = (item: CandidateSource): Review => reviews[item.id] ?? { ...emptyReview(), sourceUrl: item.sourceUrl ?? "", credit: item.creator ? `${item.creator} · ${item.license}` : "", status: item.kind === "photo-candidate" ? "needs-url" : item.sourceUrl ? "needs-rights" : "needs-url" };

  return (
    <div className="space-y-8">
      <div className="grid gap-4 rounded-2xl border border-ochre/30 bg-ochre/10 p-5 text-sm text-graphite sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <p className="font-semibold text-ink">Discovery only — no photos imported</p>
          <p className="mt-1 max-w-3xl leading-relaxed">
            The brief contains {ALL_CANDIDATES.length} supplied titles ({CANDIDATE_SOURCES.length} photo-title candidates + 5 3D assets), while its headline count says 173. Review that count before importing. Source pages are not image sources; no CDN addresses have been guessed. Candidate angle and lighting are unconfirmed until the actual image is inspected.
          </p>
        </div>
        <ShieldCheck className="hidden h-8 w-8 text-sienna sm:block" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-graphite" />
          <input className="field pl-9" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search titles, creators or licenses..." aria-label="Search candidate sources" />
        </div>
        <select className="field sm:w-64" value={group} onChange={(e) => setGroup(e.target.value)} aria-label="Filter candidate group">
          <option value="all">All groups</option>
          {CANDIDATE_GROUPS.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}
          <option value="3d">3D render sources</option>
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => {
          const review = reviewFor(item);
          const open = openId === item.id;
          const repeated = repeatedTitles.has(item.title.toLowerCase());
          return (
            <article key={item.id} className="card flex flex-col p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex h-16 w-14 shrink-0 items-center justify-center rounded-xl bg-paper-2 text-graphite"><ImageOff className="h-6 w-6" /></div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap gap-1">
                    <span className="chip">{item.category === "hands" ? "Hands" : item.category === "figure" ? "Figure" : "Face"}</span>
                    {item.kind !== "photo-candidate" && <span className="chip border-ultramarine/30 text-ultramarine">3D asset</span>}
                    {repeated && <span className="chip border-ochre/40 text-sienna">Repeated title</span>}
                  </div>
                  <h3 className="mt-2 font-display text-lg leading-snug">{item.title}</h3>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1 text-[11px] text-graphite">
                <span className="rounded-full bg-paper-2 px-2 py-0.5">Candidate angle: {item.candidateAngle} · unconfirmed</span>
                <span className="rounded-full bg-paper-2 px-2 py-0.5">Candidate light: {item.candidateLighting} · unconfirmed</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                <span className={`rounded-full px-2 py-0.5 font-semibold ${review.status === "ready" ? "bg-emerald-100 text-emerald-800" : "bg-paper-2 text-graphite"}`}>
                  {review.status === "ready" ? "Review fields saved" : review.status === "needs-rights" ? "Rights review needed" : "Source URL needed"}
                </span>
                {item.sourceUrl && <a href={item.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-ultramarine hover:underline">Source page <ExternalLink className="h-3 w-3" /></a>}
              </div>
              {item.kind === "3d-verified" && <p className="mt-2 text-xs text-graphite">{item.creator} · {item.license}. Not a photograph; verify before rendering.</p>}
              {item.kind === "3d-pending" && <p className="mt-2 text-xs text-sienna">Sketchfab ID supplied, but the exact model page and license still need verification.</p>}
              <button type="button" className="btn-outline mt-4 w-full" onClick={() => setOpenId(open ? null : item.id)}>
                {open ? "Close review" : item.kind === "photo-candidate" ? "Review source & rights" : "Review 3D source"}
              </button>
              {open && (
                <div className="mt-4 space-y-3 border-t border-ink/10 pt-4">
                  <label className="block"><span className="label">Individual source page URL</span><input type="url" className="field" value={review.sourceUrl} onChange={(e) => update(item.id, { sourceUrl: e.target.value })} placeholder="https://... (required before import)" /></label>
                  {review.sourceUrl && !validUrl(review.sourceUrl) && <p className="text-xs text-red-700">Enter a complete https:// source page URL.</p>}
                  <div className="grid grid-cols-2 gap-2">
                    <label><span className="label">Actual width</span><input type="number" min={1} className="field" value={review.width} onChange={(e) => update(item.id, { width: e.target.value })} placeholder="px" /></label>
                    <label><span className="label">Actual height</span><input type="number" min={1} className="field" value={review.height} onChange={(e) => update(item.id, { height: e.target.value })} placeholder="px" /></label>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Select label="Framing" value={review.shot} onChange={(shot) => update(item.id, { shot })} options={SHOTS} />
                    <Select label="Sitter" value={review.gender} onChange={(gender) => update(item.id, { gender })} options={GENDERS} />
                    <Select label="Age group" value={review.ageGroup} onChange={(ageGroup) => update(item.id, { ageGroup })} options={AGE_GROUPS} />
                    <Select label="Difficulty" value={review.difficulty} onChange={(difficulty) => update(item.id, { difficulty })} options={DIFFICULTIES} />
                  </div>
                  <div>
                    <span className="label">Mediums</span>
                    <div className="flex gap-3 text-sm">
                      {MEDIUMS.map((medium) => <label key={medium.value} className="flex items-center gap-1.5"><input type="checkbox" checked={review.mediums.includes(medium.value)} onChange={(e) => update(item.id, { mediums: e.target.checked ? [...review.mediums, medium.value] : review.mediums.filter((m) => m !== medium.value) })} />{medium.value === "pencil" ? "Pencil" : "Watercolor"}</label>)}
                    </div>
                  </div>
                  <label className="block"><span className="label">Creator / credit</span><input className="field" value={review.credit} onChange={(e) => update(item.id, { credit: e.target.value })} placeholder="Photographer, artist or rights holder" /></label>
                  <label className="block"><span className="label">Study notes</span><textarea className="field min-h-20" value={review.notes} onChange={(e) => update(item.id, { notes: e.target.value })} placeholder="Observed angle, light, anatomy, rights notes..." /></label>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" className="btn-sienna" onClick={() => update(item.id, { status: review.sourceUrl && review.credit ? "ready" : "needs-rights" })}>Save review</button>
                    {validUrl(review.sourceUrl) && <a href={review.sourceUrl} target="_blank" rel="noreferrer" className="btn-outline">Open source <ExternalLink className="h-4 w-4" /></a>}
                  </div>
                  <p className="text-xs text-graphite">Saving records review fields locally only. It does not import the image or clear redistribution rights.</p>
                </div>
              )}
            </article>
          );
        })}
      </div>
      {filtered.length === 0 && <p className="card p-8 text-center text-graphite">No candidates match this search.</p>}

      <section className="rounded-2xl border border-ink/10 bg-paper-2/50 p-5">
        <h2 className="font-display text-2xl">Original turnaround sheets still required</h2>
        <p className="mt-2 max-w-4xl text-sm leading-relaxed text-graphite">
          Do not combine unrelated people. Each sheet needs one adult model, five views (front, 45°, 90°, 135°, rear), identical scale and camera, one soft directional light, neutral expression, hair pulled back and opaque modest clothing. Validate identity consistency. The 3D assets below are not photographic turnaround sheets.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {["Indian woman", "Indian man", "Senior woman", "Senior man", "Curly-haired woman", "Dark-skinned man"].map((label) => (
            <div key={label} className="rounded-xl border border-ink/10 bg-white/60 p-4">
              <p className="font-display text-lg">{label}</p>
              <p className="mt-1 text-xs text-graphite">Original photographic sheet not produced. Commission or generate with a consistent licensed model.</p>
              <Link href="/sources" className="mt-2 inline-block text-xs font-semibold text-sienna hover:underline">Open source tools →</Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
