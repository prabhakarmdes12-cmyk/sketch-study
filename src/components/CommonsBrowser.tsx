"use client";

/* eslint-disable @next/next/no-img-element */
import { CardGridSkeleton } from "@/components/Skeleton";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CircleAlert, ArrowRight, ExternalLink, Image as ImageIcon, Loader2, Search, ShieldCheck } from "lucide-react";
import type { CommonsItem } from "@/lib/commons";
import { ANGLES, CATEGORIES, LIGHTINGS, SHOTS, GENDERS, AGE_GROUPS, type Option } from "@/lib/taxonomy";
import { saveRequest } from "@/lib/browser-store";

const PRESETS = ["portrait photograph", "vintage studio portrait", "figure drawing model", "hands photograph", "Rembrandt portrait", "Indian portrait"];

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: Option[] }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <select className="field" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}

export default function CommonsBrowser({ shared }: { shared: boolean }) {
  const router = useRouter();
  const [query, setQuery] = useState("portrait photograph");
  const [fileInput, setFileInput] = useState("");
  const [results, setResults] = useState<CommonsItem[]>([]);
  const [selected, setSelected] = useState<CommonsItem | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("face");
  const [shot, setShot] = useState("head-shoulders");
  const [angle, setAngle] = useState("front");
  const [lighting, setLighting] = useState("soft-studio");
  const [gender, setGender] = useState("woman");
  const [ageGroup, setAgeGroup] = useState("adult");
  const [ack, setAck] = useState(false);
  const [searching, setSearching] = useState(false);
  const [importing, setImporting] = useState(false);
  const [error, setError] = useState("");

  async function load(params: string) {
    setSearching(true);
    setError("");
    setSelected(null);
    try {
      const res = await fetch(`/api/gallery/commons?${params}`, { cache: "no-store" });
      const data = (await res.json()) as { results?: CommonsItem[]; error?: string };
      if (!res.ok) throw new Error(data.error || "We couldn’t load images because Wikimedia Commons did not respond. Wait a moment and try again.");
      setResults(data.results ?? []);
      if (!data.results?.length) setError("We found no JPEG, PNG or WebP image with a verified free license. Try a different term, or paste an exact Commons file page URL.");
      if (params.startsWith("title=") && data.results?.[0]) choose(data.results[0]);
    } catch (e) {
      setResults([]);
      setError(e instanceof Error ? e.message : "We couldn’t reach Wikimedia Commons. It may be busy. Wait a moment, or paste an exact file page URL below.");
    } finally {
      setSearching(false);
    }
  }

  function choose(item: CommonsItem) {
    setSelected(item);
    setTitle(item.name.slice(0, 120));
    setAck(false);
    setCategory("face");
    setShot(item.width > item.height * 1.1 ? "half-body" : "head-shoulders");
    setAngle("front");
    setLighting("soft-studio");
    window.setTimeout(() => document.getElementById("commons-import-panel")?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
  }

  async function importSelected() {
    if (!selected || !ack) return;
    setImporting(true);
    setError("");
    try {
      const res = await saveRequest("/api/gallery/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileTitle: selected.title, title, category, shot, angle, lighting, gender, ageGroup, rightsConfirmed: true }),
      });
      const data = (await res.json()) as { slug?: string; error?: string };
      if (!res.ok || !data.slug) throw new Error(data.error || "Import failed.");
      router.push(`/library/${data.slug}`);
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "We couldn’t import this image because the source did not respond. Try again, or choose another image.");
      setImporting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex items-start gap-3">
          <span className="rounded-xl bg-info/10 p-2 text-info"><Search className="h-5 w-5" /></span>
          <div>
            <h2 className="font-display text-2xl">Search Wikimedia Commons</h2>
            <p className="mt-1 max-w-2xl text-sm text-muted">
              Search verified public-domain, CC0, CC BY and CC BY-SA raster images. Every import is re-checked against the file page and credits the artist.
            </p>
          </div>
        </div>
        <form className="mt-5 flex flex-col gap-2 sm:flex-row" onSubmit={(e: FormEvent) => { e.preventDefault(); void load(new URLSearchParams({ q: query }).toString()); }}>
          <input className="field flex-1" aria-label="Search Commons images" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="E.g. portrait photograph, figure, historical studio..." maxLength={90} />
          <button type="submit" className="btn-primary min-h-14 shrink-0" disabled={searching || query.trim().length < 2}>
            {searching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            {searching ? "Searching…" : "Search free images"}
          </button>
        </form>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button key={p} type="button" className="chip hover:border-brand hover:text-brand-ink" onClick={() => { setQuery(p); void load(new URLSearchParams({ q: p }).toString()); }}>{p}</button>
          ))}
        </div>
        <div className="mt-5 border-t border-fg/10 pt-4">
          <p className="label">Or paste an exact Commons file page URL</p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input className="field flex-1" aria-label="Commons file URL" type="text" value={fileInput} onChange={(e) => setFileInput(e.target.value)} placeholder="https://commons.wikimedia.org/wiki/File:..." />
            <button type="button" className="btn-outline min-h-14 shrink-0" disabled={searching || !fileInput.trim()} onClick={() => void load(new URLSearchParams({ title: fileInput }).toString())}>
              Look up file <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-1 text-xs text-muted">Exact-file lookup still works when Commons search is busy. Only use images with an eligible license.</p>
        </div>
        {error && <p role="alert" className="notice-error mt-4"><CircleAlert className="mt-0.5 h-4 w-4 shrink-0" /> {error}</p>}
      </div>

      {searching && <CardGridSkeleton label="Searching Wikimedia Commons" />}

      {selected && (
        <section id="commons-import-panel" className="card scroll-mt-24 p-6">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="h-56 w-full shrink-0 overflow-hidden rounded-xl bg-surface-2 sm:w-40">
              <img src={selected.thumbnailUrl} alt={selected.name} className="h-full w-full object-contain" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="eyebrow flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5" /> License checked</p>
              <h3 className="mt-1 font-display text-xl">{selected.name}</h3>
              <p className="mt-1 text-sm text-muted">By {selected.artist} · <strong>{selected.license}</strong> · {selected.width} × {selected.height}px</p>
              {selected.description && <p className="mt-2 line-clamp-2 text-xs text-muted">{selected.description}</p>}
              {selected.restrictions && <p className="mt-2 text-xs text-brand-ink">Additional Commons note: {selected.restrictions}</p>}
              <a href={selected.pageUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-info hover:underline">
                Check source and license <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <label className="sm:col-span-2 lg:col-span-3">
              <span className="label">Name in your study library</span>
              <input className="field" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} />
            </label>
            <Select label="Subject" value={category} onChange={setCategory} options={CATEGORIES} />
            <Select label="Framing" value={shot} onChange={setShot} options={SHOTS} />
            <Select label="Angle" value={angle} onChange={setAngle} options={ANGLES} />
            <Select label="Lighting" value={lighting} onChange={setLighting} options={LIGHTINGS} />
            <Select label="Sitter" value={gender} onChange={setGender} options={GENDERS} />
            <Select label="Age group" value={ageGroup} onChange={setAgeGroup} options={AGE_GROUPS} />
          </div>
          <label className="mt-4 flex cursor-pointer items-start gap-2 rounded-xl bg-surface-2/60 p-3 text-xs leading-relaxed text-muted">
            <input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} className="mt-0.5" />
            <span>I checked this file&apos;s source and license. I understand that CC BY and CC BY-SA require attribution, and that a freely licensed portrait does not imply the person endorses this website. {shared ? "Every visitor will see this image." : "It is saved in this browser, where only I can see it."}</span>
          </label>
          <button type="button" className="btn-primary mt-4 w-full sm:w-auto" disabled={!ack || importing} onClick={() => void importSelected()}>
            {importing ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImageIcon className="h-4 w-4" />}
            {importing ? "Importing…" : "Add to study library"}
          </button>
          {error && <p role="alert" className="notice-error mt-3"><CircleAlert className="mt-0.5 h-4 w-4 shrink-0" /> {error}</p>}
        </section>
      )}

      {!searching && results.length > 0 && (
        <section>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl">{results.length} eligible images</h3>
            <span className="text-xs text-muted">Choose one to review its license and tags</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {results.map((item) => (
              <button key={item.title} type="button" aria-pressed={selected?.title === item.title} className={`group overflow-hidden rounded-xl border bg-surface text-start transition hover:-translate-y-0.5 hover:border-brand ${selected?.title === item.title ? "border-brand ring-2 ring-brand/20" : "border-fg/10"}`} onClick={() => choose(item)}>
                <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-surface-2">
                  <img src={item.thumbnailUrl} alt={item.name} loading="lazy" className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]" />
                </div>
                <div className="space-y-1 p-3">
                  <p className="line-clamp-2 font-display text-sm leading-snug">{item.name}</p>
                  <p className="truncate text-xs text-muted">{item.artist}</p>
                  <span className="chip text-xs">{item.license}</span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
      <p className="text-xs text-muted">
        Can&apos;t find it here? <a href={`https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(query)}&title=Special:MediaSearch&type=image`} target="_blank" rel="noreferrer" className="text-brand-ink underline">Search Commons directly</a>, then paste a specific file page URL above. For Pexels or other sources, download an image you may use and choose <a href="/upload" className="text-brand-ink underline">Add reference</a>.
      </p>
    </div>
  );
}
