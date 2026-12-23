"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CircleAlert, ArrowRight, ExternalLink, ImagePlus, Loader2, ShieldCheck, Sparkles, X } from "lucide-react";
import { generatePerchancePortrait, type PerchanceResult } from "@/lib/perchance-client";
import { ANGLES, CATEGORIES, LIGHTINGS, SHOTS } from "@/lib/taxonomy";
import { saveRequest } from "@/lib/browser-store";

const IDEAS = [
  {
    label: "Window-light face",
    prompt: "Fine-art portrait drawing reference photograph of an adult woman with warm brown skin and curly hair, wearing a high-necked cream linen blouse, chest-up three-quarter view, one hand near her cheek, single large soft window from the left, subtle light and shadow families, natural features, muted plaster background, respectful editorial composition",
    category: "face",
  },
  {
    label: "Painterly figure",
    prompt: "Full-length fine-art figure drawing reference photograph of an adult model in a long flowing indigo linen dress, elegant balanced contrapposto, visible hands and feet, side-lit in a quiet studio, warm wall and cool drapery, natural anatomical proportions, painterly composition, sophisticated colour",
    category: "figure",
  },
  {
    label: "Watercolor mood",
    prompt: "Original watercolor-style portrait study of an adult woman in a modest embroidered sari, shoulders and neck covered, three-quarter head turn, soft golden late afternoon light, transparent washes of burnt sienna and ultramarine, delicate facial planes, textured paper, thoughtful quiet expression",
    category: "face",
  },
  {
    label: "Character study",
    prompt: "Fine-art portrait drawing reference photograph of an older adult man with kind weathered face and silver beard, wearing a simple dark wool jacket, Rembrandt window lighting, three-quarter head and shoulders, expressive eyes, visible skin texture, dark warm neutral background, respectful editorial photography",
    category: "face",
  },
];

export default function PerchanceStudio() {
  const router = useRouter();
  const [provider, setProvider] = useState<"perchance" | "pollinations">("perchance");
  const [prompt, setPrompt] = useState(IDEAS[0].prompt);
  const [category, setCategory] = useState("face");
  const [shot, setShot] = useState("head-shoulders");
  const [angle, setAngle] = useState("three-quarter");
  const [lighting, setLighting] = useState("window");
  const [resolution, setResolution] = useState<"512x768" | "768x768" | "768x512">("512x768");
  const [title, setTitle] = useState("Window-light portrait study");
  const [result, setResult] = useState<PerchanceResult | null>(null);
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [ack, setAck] = useState(false);
  const [error, setError] = useState("");
  const controller = useRef<AbortController | null>(null);

  useEffect(() => () => controller.current?.abort(), []);

  async function generate() {
    if (!prompt.trim()) return;
    setError("");
    setResult(null);
    setAck(false);
    setGenerating(true);
    controller.current?.abort();
    const ctrl = new AbortController();
    controller.current = ctrl;
    try {
      let output: PerchanceResult;
      if (provider === "perchance") {
        output = await generatePerchancePortrait(prompt, resolution, ctrl.signal);
      } else {
        const response = await fetch("/api/gallery/pollinations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt, resolution, safe: true }),
          signal: ctrl.signal,
        });
        const data = (await response.json()) as { dataUrl?: string; imageUrl?: string; seed?: number; error?: string; retryAfter?: number };
        if (!response.ok || !data.dataUrl || !data.imageUrl) {
          const retry = data.retryAfter ? ` Retry in ${data.retryAfter} seconds.` : "";
          throw new Error(`${data.error || "Pollinations could not generate an image."}${retry}`);
        }
        output = { dataUrl: data.dataUrl, url: data.imageUrl, seed: data.seed };
      }
      if (ctrl.signal.aborted) return;
      setResult(output);
    } catch (e) {
      if (!ctrl.signal.aborted) setError(e instanceof Error ? e.message : "We didn’t get an image back from the generator. It may be busy. Try again, or switch generator.");
    } finally {
      if (!ctrl.signal.aborted) setGenerating(false);
    }
  }

  async function save() {
    if (!result || !ack) return;
    setSaving(true);
    setError("");
    try {
      const response = await saveRequest("/api/gallery/perchance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider,
          imageUrl: result.url,
          dataUrl: result.dataUrl,
          prompt,
          title,
          category,
          shot,
          angle,
          lighting,
          rightsConfirmed: true,
        }),
      });
      const data = (await response.json()) as { slug?: string; error?: string };
      if (!response.ok || !data.slug) throw new Error(data.error || "We couldn’t save this image because the server did not respond. Wait a moment and try again.");
      router.push(`/library/${data.slug}`);
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "We couldn’t save this image because the server did not respond. Try again; the image is still here.");
      setSaving(false);
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="card space-y-4 p-5">
        <div className="inline-flex rounded-xl bg-surface-2 p-1">
          {(["perchance", "pollinations"] as const).map((id) => (
            <button
              key={id}
              type="button"
              className={`min-h-9 rounded-lg px-3 text-sm pointer-coarse:min-h-11 ${provider === id ? "bg-raised font-semibold text-fg shadow-sm" : "text-muted"}`}
              onClick={() => {
                controller.current?.abort();
                setProvider(id);
                setResult(null);
                setError("");
                setGenerating(false);
                setAck(false);
              }}
            >
              {id === "perchance" ? "Perchance" : "Pollinations"}
            </button>
          ))}
        </div>
        <div className="flex items-start gap-3">
          <span className="rounded-xl bg-brand/10 p-2 text-brand-ink"><Sparkles className="h-5 w-5" /></span>
          <div>
            <h2 className="font-display text-2xl">Try {provider === "perchance" ? "Perchance" : "Pollinations"} in your browser</h2>
            <p className="mt-1 text-sm text-muted">
              {provider === "perchance"
                ? "Optional browser-based image generation. No API key or server proxy. You review each result before adding it to the shared study library."
                : "Optional free classic API generation. No account is required, but anonymous requests are limited to one image every 45 seconds per network and include a small provider logo. You review each result before saving it."}
            </p>
          </div>
        </div>
        <div>
          <span className="label">Start with a study prompt</span>
          <div className="flex flex-wrap gap-1.5">
            {IDEAS.map((idea) => (
              <button
                key={idea.label}
                type="button"
                className="chip cursor-pointer hover:border-brand hover:text-brand-ink"
                onClick={() => {
                  setPrompt(idea.prompt);
                  setCategory(idea.category);
                  setTitle(idea.label);
                  setShot(idea.category === "figure" ? "full-body" : "head-shoulders");
                }}
              >
                {idea.label}
              </button>
            ))}
          </div>
        </div>
        <label className="block">
          <span className="label">Describe your portrait or figure</span>
          <textarea
            className="field min-h-32 resize-y"
            value={prompt}
            maxLength={1200}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="An adult sitter, clothing, pose, light direction, background, mood..."
          />
        </label>
        <div className="flex flex-wrap items-end gap-3">
          <label>
            <span className="label">Image shape</span>
            <select value={resolution} className="field w-auto" onChange={(e) => setResolution(e.target.value as typeof resolution)}>
              <option value="512x768">Portrait · 2:3</option>
              <option value="768x768">Square · 1:1</option>
              <option value="768x512">Landscape · 3:2</option>
            </select>
          </label>
          <button type="button" className="btn-primary px-5 py-2.5" disabled={generating || !prompt.trim()} onClick={() => void generate()}>
            {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {generating ? `Waiting for ${provider === "perchance" ? "Perchance" : "Pollinations"}…` : "Generate one image"}
          </button>
          {generating && <button type="button" className="btn-ghost" onClick={() => { controller.current?.abort(); setGenerating(false); }}><X className="h-4 w-4" /> Cancel</button>}
        </div>
        <p className="text-xs leading-relaxed text-muted">
          {provider === "perchance"
            ? "Perchance is a third-party service for adults (18+). We append adult, fully clothed, non-explicit instructions. Its browser embed may require you to open Perchance in another tab for verification or may be blocked by your browser. No image is saved until you choose to add it."
            : "Pollinations is a third-party service for adults (18+). We append adult, fully clothed, non-explicit instructions and enable its safety filter. Its free classic API is best effort, rate-limited and includes a small logo. If the limit is reached, retry later or open Pollinations directly. No image is saved until you choose to add it."}
        </p>
        {error && <p role="alert" className="notice-error"><CircleAlert className="mt-0.5 h-4 w-4 shrink-0" /> {error}</p>}
        <div className="flex flex-wrap gap-2">
          <a className="btn-outline" href={provider === "perchance" ? "https://perchance.org/ai-text-to-image-generator" : "https://pollinations.ai/"} target="_blank" rel="noreferrer">Open {provider === "perchance" ? "Perchance" : "Pollinations"} directly <ExternalLink className="h-4 w-4" /></a>
          <Link href={`/upload?source=${provider}`} className="btn-ghost">Upload a saved image <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>

      <aside className="card p-4">
        {result ? (
          <>
            <div className="flex max-h-[460px] items-center justify-center overflow-hidden rounded-xl bg-surface-2">
              <img src={result.dataUrl || result.url} alt={`New ${provider} portrait to review`} className="max-h-[460px] max-w-full object-contain" />
            </div>
            <p className="mt-3 text-sm font-semibold">Review your result</p>
            <p className="mt-1 text-xs text-muted">Only share adult, fully clothed portraits you are comfortable making visible to everyone on this site. If anatomy is wrong, generate another or upload a different image.</p>
            <label className="mt-3 block"><span className="label">Study title</span><input className="field" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} /></label>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <label><span className="label">Subject</span><select className="field" value={category} onChange={(e) => setCategory(e.target.value)}>{CATEGORIES.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select></label>
              <label><span className="label">Framing</span><select className="field" value={shot} onChange={(e) => setShot(e.target.value)}>{SHOTS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select></label>
              <label><span className="label">Angle</span><select className="field" value={angle} onChange={(e) => setAngle(e.target.value)}>{ANGLES.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select></label>
              <label><span className="label">Lighting</span><select className="field" value={lighting} onChange={(e) => setLighting(e.target.value)}>{LIGHTINGS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select></label>
            </div>
            <label className="mt-3 flex cursor-pointer gap-2 rounded-xl bg-surface-2/70 p-3 text-xs leading-relaxed text-muted">
              <input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} className="mt-0.5" />
              <span>I created and reviewed this result. It depicts adults, is suitable for a public art-study library, and I have the right to share it. The prompt and image will be public.</span>
            </label>
            <button type="button" onClick={() => void save()} disabled={!ack || saving} className="btn-primary mt-3 w-full">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
              {saving ? "Saving…" : "Add result to library"}
            </button>
            {result.url && <a className="mt-2 block text-center text-xs text-brand-ink underline" href={result.url} target="_blank" rel="noreferrer">View or download the original result</a>}
          </>
        ) : (
          <div className="flex min-h-[360px] flex-col items-center justify-center rounded-xl border border-dashed border-fg/15 bg-surface-2/50 p-6 text-center">
            <div className="rounded-full bg-brand/10 p-4 text-brand-ink"><ImagePlus className="h-8 w-8" /></div>
            <h3 className="mt-4 font-display text-xl">Your portrait will appear here</h3>
            <p className="mt-2 max-w-xs text-sm text-muted">Generate one image, review it, then decide whether it belongs in your study library.</p>
          </div>
        )}
      </aside>
    </div>
  );
}
