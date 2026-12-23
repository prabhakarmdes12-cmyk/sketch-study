"use client";

/* eslint-disable @next/next/no-img-element */
import { CardGridSkeleton } from "@/components/Skeleton";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CircleAlert, ExternalLink, Image as ImageIcon, Loader2, Search, ShieldCheck } from "lucide-react";
import type { GalleryProvider, MuseumItem } from "@/lib/open-access";
import { ANGLES, AGE_GROUPS, CATEGORIES, GENDERS, LIGHTINGS, SHOTS, type Option } from "@/lib/taxonomy";
import { saveRequest } from "@/lib/browser-store";

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: Option[] }) {
  return <label><span className="label">{label}</span><select className="field" value={value} onChange={(e) => onChange(e.target.value)}>{options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select></label>;
}

const PRESETS: Record<GalleryProvider, string[]> = {
  openverse: ["portrait photograph", "vintage face", "figure model", "hands", "Indian portrait"],
  artic: ["portrait", "self-portrait", "woman", "figure painting", "Renaissance portrait"],
};

export default function OpenAccessGallery({ shared }: { shared: boolean }) {
  const router = useRouter();
  const [provider, setProvider] = useState<GalleryProvider>("openverse");
  const [query, setQuery] = useState("portrait photograph");
  const [results, setResults] = useState<MuseumItem[]>([]);
  const [selected, setSelected] = useState<MuseumItem | null>(null);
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

  async function load(nextProvider: GalleryProvider, q: string) {
    setSearching(true);
    setError("");
    setSelected(null);
    try {
      const res = await fetch(`/api/gallery/museums?provider=${nextProvider}&q=${encodeURIComponent(q)}`, { cache: "no-store" });
      const data = (await res.json()) as { results?: MuseumItem[]; error?: string };
      if (!res.ok) throw new Error(data.error || "We couldn’t search this gallery. Try again, or switch gallery.");
      setResults(data.results ?? []);
      if (!data.results?.length) setError("We found no openly licensed images for that search. Try a broader term, or switch gallery.");
    } catch (e) {
      setResults([]);
      setError(e instanceof Error ? e.message : "We couldn’t reach this gallery. Wait a moment and try again, or switch gallery.");
    } finally {
      setSearching(false);
    }
  }

  function choose(item: MuseumItem) {
    setSelected(item);
    setTitle(item.name.slice(0, 120));
    setAck(false);
    setCategory(item.provider === "artic" ? "face" : "face");
    setShot(item.width && item.width > item.height * 1.1 ? "half-body" : "head-shoulders");
    setLighting(item.provider === "artic" ? "soft-studio" : "window");
    window.setTimeout(() => document.getElementById("open-access-import")?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
  }

  async function importSelected() {
    if (!selected || !ack) return;
    setImporting(true);
    setError("");
    try {
      const res = await saveRequest("/api/gallery/museums/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider, id: selected.id, title, category, shot, angle, lighting, gender, ageGroup, rightsConfirmed: true }),
      });
      const data = (await res.json()) as { slug?: string; error?: string };
      if (!res.ok || !data.slug) throw new Error(data.error || "We couldn’t import this image. Try again, or choose another one.");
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
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl">More open galleries</h3>
            <p className="mt-1 text-sm text-muted">Openverse aggregates openly licensed images from many websites. The Art Institute adds CC0 museum artworks. This image search was made with Openverse and is not endorsed or certified by Openverse.</p>
          </div>
          <div className="inline-flex rounded-xl bg-surface-2 p-1">
            {([["openverse", "Openverse"], ["artic", "Art Institute"]] as const).map(([id, label]) => (
              <button key={id} type="button" aria-pressed={provider === id} onClick={() => { setProvider(id); setResults([]); setSelected(null); setError(""); if (id === "artic") { setQuery("portrait"); setLighting("soft-studio"); } else { setQuery("portrait photograph"); setLighting("window"); } }} className={`min-h-9 rounded-lg px-3 text-sm pointer-coarse:min-h-11 ${provider === id ? "bg-raised font-semibold text-fg shadow-sm" : "text-muted"}`}>{label}</button>
            ))}
          </div>
        </div>
        <form className="mt-5 flex flex-col gap-2 sm:flex-row" onSubmit={(e: FormEvent) => { e.preventDefault(); void load(provider, query); }}>
          <input className="field flex-1" aria-label={`Search ${provider === "openverse" ? "Openverse" : "Art Institute"}`} value={query} onChange={(e) => setQuery(e.target.value)} maxLength={90} />
          <button type="submit" className="btn-primary min-h-14 shrink-0" disabled={searching || query.trim().length < 2}>
            {searching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}{searching ? "Searching…" : "Search"}
          </button>
        </form>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {PRESETS[provider].map((p) => <button key={p} type="button" className="chip cursor-pointer hover:border-brand hover:text-brand-ink" onClick={() => { setQuery(p); void load(provider, p); }}>{p}</button>)}
        </div>
        {error && <p role="alert" className="notice-error mt-4"><CircleAlert className="mt-0.5 h-4 w-4 shrink-0" /> {error}</p>}
      </div>

      {searching && <CardGridSkeleton label="Searching open galleries" />}

      {!searching && results.length > 0 && (
        <section>
          <p className="text-sm text-muted">{results.length} eligible images · select one to review</p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {results.map((item) => (
              <button key={`${item.provider}-${item.id}`} type="button" aria-pressed={selected?.id === item.id} className={`group overflow-hidden rounded-xl border bg-surface text-start transition hover:-translate-y-0.5 hover:border-brand ${selected?.id === item.id ? "border-brand ring-2 ring-brand/20" : "border-fg/10"}`} onClick={() => choose(item)}>
                <div className="flex aspect-[4/5] items-center justify-center overflow-hidden bg-surface-2"><img src={item.thumbnailUrl} alt={item.name} loading="lazy" className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]" /></div>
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

      {selected && (
        <section id="open-access-import" className="card scroll-mt-24 p-6">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="flex h-56 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-surface-2 sm:w-40"><img src={selected.thumbnailUrl} alt={selected.name} className="h-full w-full object-contain" /></div>
            <div className="min-w-0 flex-1">
              <p className="eyebrow flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5" /> Open Access · {selected.provider === "openverse" ? "Openverse" : "Art Institute"}</p>
              <h3 className="mt-1 font-display text-xl">{selected.name}</h3>
              <p className="mt-1 text-sm text-muted">By {selected.artist} · <strong>{selected.license}</strong>{selected.width > 0 ? ` · ${selected.width} × ${selected.height}px` : ""}</p>
              {selected.description && <p className="mt-2 line-clamp-3 text-xs text-muted">{selected.description}</p>}
              <div className="mt-2 flex flex-wrap gap-3 text-xs">
                <a href={selected.pageUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-info hover:underline">Source page <ExternalLink className="h-3.5 w-3.5" /></a>
                <a href={selected.licenseUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-info hover:underline">License text <ExternalLink className="h-3.5 w-3.5" /></a>
              </div>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <label className="sm:col-span-2 lg:col-span-3"><span className="label">Name in your study library</span><input className="field" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} /></label>
            <Select label="Subject" value={category} onChange={setCategory} options={CATEGORIES} />
            <Select label="Framing" value={shot} onChange={setShot} options={SHOTS} />
            <Select label="Angle" value={angle} onChange={setAngle} options={ANGLES} />
            <Select label="Lighting" value={lighting} onChange={setLighting} options={LIGHTINGS} />
            <Select label="Sitter" value={gender} onChange={setGender} options={GENDERS} />
            <Select label="Age group" value={ageGroup} onChange={setAgeGroup} options={AGE_GROUPS} />
          </div>
          <label className="mt-4 flex cursor-pointer items-start gap-2 rounded-xl bg-surface-2/60 p-3 text-xs leading-relaxed text-muted">
            <input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} className="mt-0.5" />
            <span>I checked this source and license. {selected.license.includes("BY") ? "I will keep the creator and license credit, including the share-alike terms where applicable. " : ""}The image may be cropped and resized for study. {shared ? "Every visitor will see this image." : "It is saved in this browser, where only I can see it."}</span>
          </label>
          <button type="button" className="btn-primary mt-4 w-full sm:w-auto" disabled={!ack || importing} onClick={() => void importSelected()}>
            {importing ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImageIcon className="h-4 w-4" />}{importing ? "Importing…" : "Add to study library"}
          </button>
          {error && <p role="alert" className="notice-error mt-3"><CircleAlert className="mt-0.5 h-4 w-4 shrink-0" /> {error}</p>}
        </section>
      )}
    </div>
  );
}
