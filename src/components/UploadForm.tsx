"use client";

/* eslint-disable @next/next/no-img-element */
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useEffect, useEffectEvent, useRef, useState, type FormEvent } from "react";
import { Camera, CircleAlert, Crop, ImagePlus, Loader2, Sparkles } from "lucide-react";
import { kmeansPalette } from "@/lib/colors";
import {
  AGE_GROUPS,
  ANGLES,
  CATEGORIES,
  DIFFICULTIES,
  GENDERS,
  LIGHTINGS,
  MEDIUMS,
  PRIVATE_SOURCE,
  SHOTS,
  SOURCE_TYPES,
  type Option,
} from "@/lib/taxonomy";
import { takeOver, type CameraPhoto } from "@/lib/camera-photo";
import { errorPulse } from "@/lib/feedback";
import { CropTool, WHOLE, type CropArea } from "./CropTool";
import { cropToJpeg, fileToJpeg, readPixels } from "./client-bits";
import { saveRequest } from "@/lib/browser-store";

const PainterCamera = dynamic(() => import("./camera/PainterCamera"), { ssr: false });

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

const UPLOAD_FAILED = "We couldn’t add this image because the server did not respond. Your details are still here. Check your connection and try again.";

const PRIVATE_FIRST = [PRIVATE_SOURCE, ...SOURCE_TYPES];

const lines = (s: string) =>
  s
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

export default function UploadForm({ shared }: { shared: boolean }) {
  const router = useRouter();
  const sources = shared ? SOURCE_TYPES : PRIVATE_FIRST;
  const [img, setImg] = useState<Prepared | null>(null);
  // The picture before cropping. It stays on this device.
  const [whole, setWhole] = useState<{ dataUrl: string; width: number; height: number } | null>(null);
  const [area, setArea] = useState<CropArea>(WHOLE);
  const [cropping, setCropping] = useState(false);
  const preview = useRef<HTMLDivElement>(null);
  const [camera, setCamera] = useState(false);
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
    if (!requested || !sources.some((o) => o.value === requested)) return;
    const timer = window.setTimeout(() => setSourceType(requested), 0);
    return () => window.clearTimeout(timer);
  }, [sources]);

  /** A photo from the painter's camera comes with its framing already chosen. */
  async function fromCamera(photo: CameraPhoto) {
    setCamera(false);
    const blob = await (await fetch(photo.url)).blob();
    await prepare(new File([blob], "", { type: blob.type }));
    setTitle((old) => old || photo.title);
    setCategory(photo.category);
    setShot(photo.shot);
    setAngle(photo.angle);
    setSourceType("own-photo");
    preview.current?.scrollIntoView({ block: "center" });
  }
  const receive = useEffectEvent(() => {
    const photo = takeOver();
    if (photo) void fromCamera(photo);
  });
  useEffect(() => {
    const timer = window.setTimeout(() => receive(), 0);
    return () => window.clearTimeout(timer);
  }, []);

  const paste = useEffectEvent((e: ClipboardEvent) => {
    const file = [...(e.clipboardData?.files ?? [])].find((f) => f.type.startsWith("image/"));
    if (!file) return;
    e.preventDefault();
    void prepare(file);
  });
  useEffect(() => {
    const listen = (e: ClipboardEvent) => paste(e);
    window.addEventListener("paste", listen);
    return () => window.removeEventListener("paste", listen);
  }, []);

  function fail(text: string) {
    setError(text);
    errorPulse();
  }

  /** Makes the picture that will be saved from the chosen part of the original. */
  async function take(original: { dataUrl: string; width: number; height: number }, part: CropArea) {
    const cut = await cropToJpeg(original.dataUrl, part);
    const px = await readPixels(cut.dataUrl, 200);
    setImg({ ...cut, palette: kmeansPalette(px.data, 7, 1) });
    setWhole(original);
    setArea(part);
    return cut;
  }

  async function crop(part: CropArea) {
    if (!whole) return;
    try {
      await take(whole, part);
      setCropping(false);
    } catch {
      fail("We couldn’t crop this picture. Choose the file again and retry.");
    }
  }

  async function prepare(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      fail("We couldn’t use that file because it isn’t an image. Choose a JPEG, PNG or WebP file.");
      return;
    }
    setError(null);
    setPreparing(true);
    try {
      const original = await fileToJpeg(file, 3000, 0.92);
      const j = await take(original, WHOLE);
      setCropping(false);
      if (!title) setTitle(file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").slice(0, 80));
      const ratio = j.width / j.height;
      if (ratio > 0.95 && ratio < 1.05) setShot("sheet");
    } catch {
      fail("We couldn’t open that image. It may be damaged or in a format this browser can’t read, such as HEIC. Save it as a JPEG and try again.");
    } finally {
      setPreparing(false);
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!img) {
      fail("There is no image to add yet. Choose one on the left, then try again.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const res = await saveRequest("/api/refs", {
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
      if (!res.ok || !data.slug) throw new Error(data.error ?? UPLOAD_FAILED);
      router.push(`/library/${data.slug}`);
      router.refresh();
    } catch (err) {
      fail(err instanceof Error && !(err instanceof TypeError) ? err.message : UPLOAD_FAILED);
      setSaving(false);
    }
  }

  const needsCreator = sourceType === "open-license" || sourceType === "permission" || sourceType === PRIVATE_SOURCE.value;
  const lightingInfo = LIGHTINGS.find((l) => l.value === lighting);

  return (
    <>
      {camera && <PainterCamera shared={shared} onUse={(photo) => void fromCamera(photo)} onClose={() => setCamera(false)} />}
      <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
        <div ref={preview} className="space-y-3">
          {cropping && whole && <CropTool src={whole.dataUrl} width={whole.width} height={whole.height} start={area} onDone={(part) => void crop(part)} onCancel={() => setCropping(false)} />}
          <label
            hidden={cropping}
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
              dragOver ? "border-brand bg-brand/5" : "border-fg/15"
            }`}
          >
            {preparing ? (
              <div role="status" aria-busy="true" aria-label="Preparing your image" className="skeleton h-80 w-full" />
            ) : img ? (
              <img src={img.dataUrl} alt="Preview" className="max-h-[520px] w-auto rounded-xl" />
            ) : (
              <>
                <ImagePlus className="h-10 w-10 text-brand-ink" />
                <p className="mt-3 font-display text-xl">Add a reference image</p>
                <p className="mt-1 text-sm text-muted">Drop a file here, paste a copied picture, or choose one from your photos. You can crop it next. JPEG, PNG or WebP, resized to 1800 px in your browser.</p>
              </>
            )}
            <input type="file" accept="image/*" aria-label="Choose a reference image" className="sr-only" onChange={(e) => void prepare(e.target.files?.[0])} />
          </label>
          <div className="flex flex-wrap gap-2">
            {img && !cropping && (
              <button type="button" className="btn-primary w-full" onClick={() => setCropping(true)}>
                <Crop className="h-4 w-4" /> Crop the picture
              </button>
            )}
            <button type="button" className="btn-outline flex-1" onClick={() => setCamera(true)}>
              <Camera className="h-4 w-4" /> Take a photo
            </button>
            <label className="btn-outline flex-1 cursor-pointer">
              <ImagePlus className="h-4 w-4" /> Choose from gallery
              <input type="file" accept="image/*" className="sr-only" onChange={(e) => void prepare(e.target.files?.[0])} />
            </label>
          </div>
          {img && (
            <div className="card p-3">
              <p className="label flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-brand-ink" /> Extracted palette
              </p>
              <div className="flex h-8 overflow-hidden rounded-lg ring-1 ring-fg/10">
                {img.palette.map((c, i) => (
                  <span key={`${c}-${i}`} className="flex-1" style={{ background: c }} title={c} />
                ))}
              </div>
              <p className="mt-2 text-xs text-muted">
                {img.width} × {img.height}px · click the image to replace it
              </p>
            </div>
          )}
          <p className="text-xs leading-relaxed text-muted">
            {shared ? (
              <>Upload only an image you made, generated yourself under its service terms, or have the right to <b>republish</b>. Every visitor can see it. Public AI galleries and search results are not automatically royalty-free.</>
            ) : (
              <>It is saved in this browser, where only you can see it. That makes this the place for pictures you saved from Instagram, Pinterest or DeviantArt to practise from. Pick “{PRIVATE_SOURCE.label}” as the source and name the artist.</>
            )}
          </p>
        </div>

        <div className="card space-y-6 p-6 sm:p-8">
          <label className="block">
            <span className="label">Title *</span>
            <input className="field" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Turnaround: blonde space buns, soft window light" required maxLength={120} />
          </label>
          <label className="block">
            <span className="label">Description</span>
            <textarea className="field min-h-16" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What makes this reference useful to study?" maxLength={600} />
          </label>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
          {lightingInfo && <p className="rounded-xl bg-surface-2/70 px-3 py-2 text-xs text-muted"><b className="text-fg">{lightingInfo.label}:</b> {lightingInfo.description}</p>}

          <div className="space-y-3 border-t border-fg/10 pt-4">
            <div className="flex items-end justify-between gap-2">
              <div><p className="font-display text-lg">Source &amp; credit</p><p className="text-xs text-muted">{shared ? "People can see these details beside your study reference." : "Shown beside your study reference, so you can find the original again."}</p></div>
              <a href="/sources" className="shrink-0 text-xs font-semibold text-brand-ink underline">Source guide</a>
            </div>
            <Select label="Where did this image come from?" value={sourceType} onChange={setSourceType} options={sources} />
            <div className="grid gap-3 sm:grid-cols-2">
              <label>
                <span className="label">Creator {needsCreator ? "*" : "(optional)"}</span>
                <input className="field" value={creator} onChange={(e) => setCreator(e.target.value)} maxLength={100} placeholder={sourceType === "own-photo" ? "Your name or artist credit" : "Photographer / creator name"} required={needsCreator} />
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
              <p className="rounded-xl border border-amber/30 bg-amber/10 px-3 py-2 text-xs text-muted">
                A public Explore/community image is not automatically yours to repost. Upload only your own generation or an image whose creator explicitly permitted republication.
              </p>
            )}
          </div>

          <div className="border-t border-fg/10 pt-4">
            <p className="font-display text-lg">Study notes <span className="text-sm font-normal text-muted">(optional: smart defaults are added for you)</span></p>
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

          <label className="flex cursor-pointer items-start gap-2 rounded-xl border border-brand/20 bg-brand/5 p-3 text-xs leading-relaxed text-muted">
            <input type="checkbox" checked={rightsConfirmed} onChange={(e) => setRightsConfirmed(e.target.checked)} className="mt-0.5" required />
            <span>
              {sourceType === PRIVATE_SOURCE.value
                ? "This is someone else’s picture. I am keeping it in this browser for my own practice, and I won’t publish or sell the picture or a copy of it without the artist’s permission."
                : <>I created this image or have the rights and permissions needed to {shared ? "share it in a public study library" : "use it for my studies"}. I will not upload someone else&apos;s public-gallery image without permission or imply a sitter endorses this site.</>}
            </span>
          </label>
          {error && (
            <p role="alert" className="notice-error">
              <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" /> {error}
            </p>
          )}
          <button type="submit" className="btn-primary min-h-14 w-full text-base" disabled={saving || preparing || cropping || !img || !rightsConfirmed}>
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
            {saving ? "Uploading…" : "Add to library & open study"}
          </button>
        </div>
      </form>
    </>
  );
}
