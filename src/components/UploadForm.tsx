"use client";

/* eslint-disable @next/next/no-img-element */
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Camera, ImagePlus, Loader2, Sparkles } from "lucide-react";
import { kmeansPalette } from "@/lib/colors";
import {
  AGE_GROUPS,
  ANGLES,
  CATEGORIES,
  DIFFICULTIES,
  GENDERS,
  LIGHTINGS,
  MEDIUMS,
  SHOTS,
  SOURCE_TYPES,
  type Option,
} from "@/lib/taxonomy";
import { fileToJpeg, readPixels } from "./client-bits";

type Prepared = { dataUrl: string; width: number; height: number; palette: string[] };

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: Option[] }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <select className="field" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

const lines = (s: string) =>
  s
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

export default function UploadForm() {
  const router = useRouter();
  const [img, setImg] = useState<Prepared | null>(null);
  const [preparing, setPreparing] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("face");
  const [shot, setShot] = useState("head-shoulders");
  const [angle, setAngle] = useState("front");
  const [lighting, setLighting] = useState("soft-studio");
  const [gender, setGender] = useState("woman");
  const [ageGroup, setAgeGroup] = useState("adult");
  const [difficulty, setDifficulty] = useState("intermediate");
  const [mediums, setMediums] = useState<string[]>(["pencil", "watercolor"]);
  const [tags, setTags] = useState("");
  const [sourceType, setSourceType] = useState("own-photo");
  const [creator, setCreator] = useState("");
  const [licenseLabel, setLicenseLabel] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [rightsConfirmed, setRightsConfirmed] = useState(false);
  const [focus, setFocus] = useState("");
  const [pencil, setPencil] = useState("");
  const [watercolor, setWatercolor] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("source");
    if (!requested || !SOURCE_TYPES.some((o) => o.value === requested)) return;
    const timer = window.setTimeout(() => setSourceType(requested), 0);
    return () => window.clearTimeout(timer);
  }, []);

  async function prepare(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }
    setError(null);
    setPreparing(true);
    try {
      const j = await fileToJpeg(file, 1800, 0.88);
      const px = await readPixels(j.dataUrl, 200);
      setImg({ ...j, palette: kmeansPalette(px.data, 7, 1) });
      if (!title) setTitle(file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").slice(0, 80));
      const ratio = j.width / j.height;
      if (ratio > 0.95 && ratio < 1.05) setShot("sheet");
    } catch {
      setError("Could not read that image.");
    } finally {
      setPreparing(false);
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!img) {
      setError("Add an image first.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/refs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          category,
          shot,
          angle,
          lighting,
          gender,
          ageGroup,
          difficulty,
          mediums,
          tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
          sourceType,
          creator,
          licenseLabel,
          sourceUrl,
          rightsConfirmed,
          palette: img.palette,
          notes: { focus, pencil: lines(pencil), watercolor: lines(watercolor) },
          width: img.width,
          height: img.height,
          image: img.dataUrl,
        }),
      });
      const data = (await res.json()) as { slug?: string; error?: string };
      if (!res.ok || !data.slug) throw new Error(data.error ?? "Upload failed");
      router.push(`/library/${data.slug}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
      setSaving(false);
    }
  }

  const lightingInfo = LIGHTINGS.find((l) => l.value === lighting);

  return (
    <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
      <div className="space-y-3">
        <label
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            void prepare(e.dataTransfer.files?.[0]);
          }}
          className={`card flex min-h-[360px] cursor-pointer flex-col items-center justify-center overflow-hidden border-2 border-dashed p-3 text-center transition ${
            dragOver ? "border-sienna bg-sienna/5" : "border-ink/15"
          }`}
        >
          {preparing ? (
            <Loader2 className="h-8 w-8 animate-spin text-sienna" />
          ) : img ? (
            <img src={img.dataUrl} alt="Preview" className="max-h-[520px] w-auto rounded-xl" />
          ) : (
            <>
              <ImagePlus className="h-10 w-10 text-sienna" />
              <p className="mt-3 font-display text-xl">Drop a reference image</p>
              <p className="mt-1 text-sm text-graphite">Tap to pick from your photos, or use the camera below. JPEG, PNG or WebP, resized to 1800 px in your browser.</p>
            </>
          )}
          <input type="file" accept="image/*" className="hidden" onChange={(e) => void prepare(e.target.files?.[0])} />
        </label>
        <div className="flex gap-2">
          <label className="btn-outline flex-1 cursor-pointer">
            <Camera className="h-4 w-4" /> Use camera
            <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => void prepare(e.target.files?.[0])} />
          </label>
          <label className="btn-outline flex-1 cursor-pointer">
            <ImagePlus className="h-4 w-4" /> Choose from gallery
            <input type="file" accept="image/*" className="hidden" onChange={(e) => void prepare(e.target.files?.[0])} />
          </label>
        </div>
        {img && (
          <div className="card p-3">
            <p className="label flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-sienna" /> Extracted palette
            </p>
            <div className="flex h-8 overflow-hidden rounded-lg ring-1 ring-ink/10">
              {img.palette.map((c, i) => (
                <span key={`${c}-${i}`} className="flex-1" style={{ background: c }} title={c} />
              ))}
            </div>
            <p className="mt-2 text-xs text-graphite">
              {img.width} × {img.height}px · click the image to replace it
            </p>
          </div>
        )}
        <p className="text-xs leading-relaxed text-graphite">
          Upload only an image you made, generated yourself under its service terms, or have the right to <b>republish</b>. Images in this atelier&apos;s library are visible to other visitors. Public AI galleries and search results are not automatically royalty-free.
        </p>
      </div>

      <div className="card space-y-5 p-5">
        <label className="block">
          <span className="label">Title *</span>
          <input className="field" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Turnaround: blonde space buns, soft window light" required maxLength={120} />
        </label>
        <label className="block">
          <span className="label">Description</span>
          <textarea className="field min-h-16" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What makes this reference useful to study?" maxLength={600} />
        </label>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Select label="Subject" value={category} onChange={setCategory} options={CATEGORIES} />
          <Select label="Framing" value={shot} onChange={setShot} options={SHOTS} />
          <Select label="Angle" value={angle} onChange={setAngle} options={ANGLES} />
          <Select label="Lighting" value={lighting} onChange={setLighting} options={LIGHTINGS} />
          <Select label="Sitter" value={gender} onChange={setGender} options={GENDERS} />
          <Select label="Age group" value={ageGroup} onChange={setAgeGroup} options={AGE_GROUPS} />
          <Select label="Difficulty" value={difficulty} onChange={setDifficulty} options={DIFFICULTIES} />
          <div>
            <span className="label">Good for</span>
            <div className="flex gap-3 pt-2 text-sm">
              {MEDIUMS.map((m) => (
                <label key={m.value} className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={mediums.includes(m.value)}
                    onChange={(e) => setMediums((ms) => (e.target.checked ? [...ms, m.value] : ms.filter((x) => x !== m.value)))}
                  />
                  {m.value === "pencil" ? "Pencil" : "Watercolor"}
                </label>
              ))}
            </div>
          </div>
          <label className="block sm:col-span-2 lg:col-span-1">
            <span className="label">Tags</span>
            <input className="field" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="jewelry, hair, satin" />
          </label>
        </div>
        {lightingInfo && <p className="rounded-xl bg-paper-2/70 px-3 py-2 text-xs text-graphite"><b className="text-ink">{lightingInfo.label}:</b> {lightingInfo.description}</p>}

        <div className="space-y-3 border-t border-ink/10 pt-4">
          <div className="flex items-end justify-between gap-2">
            <div><p className="font-display text-lg">Source &amp; credit</p><p className="text-xs text-graphite">People can see these details beside your study reference.</p></div>
            <a href="/sources" className="shrink-0 text-xs font-semibold text-sienna underline">Source guide</a>
          </div>
          <Select label="Where did this image come from?" value={sourceType} onChange={setSourceType} options={SOURCE_TYPES} />
          <div className="grid gap-3 sm:grid-cols-2">
            <label>
              <span className="label">Creator {sourceType === "open-license" || sourceType === "permission" ? "*" : "(optional)"}</span>
              <input className="field" value={creator} onChange={(e) => setCreator(e.target.value)} maxLength={100} placeholder={sourceType === "own-photo" ? "Your name or artist credit" : "Photographer / creator name"} required={sourceType === "open-license" || sourceType === "permission"} />
            </label>
            {sourceType === "open-license" && (
              <label>
                <span className="label">License name *</span>
                <input className="field" value={licenseLabel} onChange={(e) => setLicenseLabel(e.target.value)} maxLength={80} placeholder="e.g. CC BY 4.0 or Public domain" required />
              </label>
            )}
            {sourceType !== "own-photo" && (
              <label className={sourceType === "open-license" ? "sm:col-span-2" : ""}>
                <span className="label">Source page URL {sourceType === "open-license" ? "*" : "(optional)"}</span>
                <input className="field" type="url" value={sourceUrl} onChange={(e) => setSourceUrl(e.target.value)} maxLength={1000} placeholder="https://..." required={sourceType === "open-license"} />
              </label>
            )}
          </div>
          {(sourceType === "midjourney" || sourceType === "leonardo") && (
            <p className="rounded-xl border border-ochre/30 bg-ochre/10 px-3 py-2 text-xs text-graphite">
              A public Explore/community image is not automatically yours to repost. Upload only your own generation or an image whose creator explicitly permitted republication.
            </p>
          )}
        </div>

        <div className="border-t border-ink/10 pt-4">
          <p className="font-display text-lg">Study notes <span className="text-sm font-normal text-graphite">(optional: smart defaults are added for you)</span></p>
          <label className="mt-3 block">
            <span className="label">Study focus</span>
            <input className="field" value={focus} onChange={(e) => setFocus(e.target.value)} placeholder="e.g. Compare how the profile and front view share the same landmark lines" />
          </label>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="label">Pencil tips (one per line)</span>
              <textarea className="field min-h-24" value={pencil} onChange={(e) => setPencil(e.target.value)} />
            </label>
            <label className="block">
              <span className="label">Watercolor tips (one per line)</span>
              <textarea className="field min-h-24" value={watercolor} onChange={(e) => setWatercolor(e.target.value)} />
            </label>
          </div>
        </div>

        <label className="flex cursor-pointer items-start gap-2 rounded-xl border border-sienna/20 bg-sienna/5 p-3 text-xs leading-relaxed text-graphite">
          <input type="checkbox" checked={rightsConfirmed} onChange={(e) => setRightsConfirmed(e.target.checked)} className="mt-0.5" required />
          <span>I created this image or have the rights and permissions needed to share it in a public study library. I will not upload someone else&apos;s public-gallery image without permission or imply a sitter endorses this site.</span>
        </label>
        {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <button type="submit" className="btn-sienna w-full py-3 text-base" disabled={saving || preparing || !img || !rightsConfirmed}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
          {saving ? "Uploading…" : "Add to library & open study"}
        </button>
      </div>
    </form>
  );
}
