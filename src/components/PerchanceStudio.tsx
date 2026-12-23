"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, CircleAlert, ClipboardCopy, ExternalLink, ImagePlus, Loader2, RefreshCw, Save, Sparkles, X } from "lucide-react";
import { AVOID, LOOKS, blockedWord, buildPrompt, withSafety, type PromptChoices } from "@/lib/image-prompt";
import { generatePerchanceImage, type GeneratedImage, type Resolution } from "@/lib/perchance-client";
import { AGE_GROUPS, ANGLES, CATEGORIES, LIGHTINGS, SHOTS, type Option } from "@/lib/taxonomy";
import { saveRequest } from "@/lib/browser-store";
import { fileToJpeg } from "./client-bits";

type Provider = "perchance" | "pollinations";
/** One picture on the review shelf, with the choices it was made from. */
type Made = { id: string; provider: Provider; image: GeneratedImage; prompt: string; title: string; choices: PromptChoices; slug?: string };

const START: PromptChoices = { category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "window", gender: "woman", ageGroup: "adult", look: "photo" };

const IDEAS: { label: string; details: string; choices: Partial<PromptChoices>; shape?: Resolution }[] = [
  { label: "Window-light face", details: "Warm brown skin and curly hair, a high-necked cream linen blouse, one hand near her cheek, quiet expression", choices: {} },
  { label: "Rembrandt elder", details: "Weathered kind face, silver beard, simple dark wool jacket, dark warm background", choices: { gender: "man", ageGroup: "senior", lighting: "rembrandt" } },
  { label: "True profile", details: "Strong nose and jaw, hair tied back so the ear shows, plain linen shirt", choices: { angle: "profile", lighting: "soft-studio" } },
  { label: "Standing figure", details: "Long flowing indigo linen dress, weight on one leg, arms relaxed, hands and feet visible, quiet studio", choices: { category: "figure", shot: "full-body", lighting: "split" } },
  { label: "Hands at work", details: "Hands threading a needle, linen cloth on a wooden table", choices: { category: "hands", shot: "close-up", ageGroup: "senior" }, shape: "768x512" },
  { label: "Watercolor sari", details: "Modest embroidered sari, shoulders covered, thoughtful expression, burnt sienna and ultramarine", choices: { look: "watercolor", lighting: "golden-hour" } },
  { label: "Empty room", details: "Old plaster room with a wooden chair beside a tall window", choices: { category: "setting", shot: "scene" }, shape: "768x512" },
];

const SHAPES: (Option & { value: Resolution })[] = [
  { value: "512x768", label: "Tall" },
  { value: "768x768", label: "Square" },
  { value: "768x512", label: "Wide" },
];

const NAMES = { perchance: "Perchance", pollinations: "Pollinations" };
const SITES = { perchance: "https://perchance.org/ai-photo-generator", pollinations: "https://pollinations.ai/" };
const COPY_LIMIT = 3_500_000; // Hosts refuse request bodies over about 4.5 MB.

function Pick({ label, value, options, onChange }: { label: string; value: string; options: Option[]; onChange: (v: string) => void }) {
  return (
    <label className="block min-w-0">
      <span className="label">{label}</span>
      <select className="field-sm w-full" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

async function pollinationsImage(prompt: string, category: string, resolution: Resolution, seed: number, signal: AbortSignal): Promise<GeneratedImage> {
  const response = await fetch("/api/gallery/pollinations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, category, resolution, seed }),
    signal,
  });
  const data = (await response.json().catch(() => ({}))) as { dataUrl?: string; imageUrl?: string; seed?: number; error?: string };
  if (!response.ok || !data.dataUrl) throw new Error(data.error || "Pollinations didn’t send a picture. Wait a moment and try again, or switch to Perchance.");
  return { dataUrl: data.dataUrl, url: data.imageUrl, seed: data.seed };
}

export default function PerchanceStudio({ shared }: { shared: boolean }) {
  const [provider, setProvider] = useState<Provider>("perchance");
  const [details, setDetails] = useState(IDEAS[0].details);
  const [choices, setChoices] = useState<PromptChoices>(START);
  const [resolution, setResolution] = useState<Resolution>("512x768");
  const [count, setCount] = useState(1);
  const [guidance, setGuidance] = useState("7");
  const [seed, setSeed] = useState("");
  const [avoid, setAvoid] = useState("");

  const [run, setRun] = useState<{ total: number; done: number } | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [made, setMade] = useState<Made[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [ack, setAck] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const controller = useRef<AbortController | null>(null);

  useEffect(() => () => controller.current?.abort(), []);
  const running = run !== null;
  useEffect(() => {
    if (!running) return;
    const started = Date.now();
    const timer = window.setInterval(() => setSeconds(Math.floor((Date.now() - started) / 1000)), 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const name = NAMES[provider];
  const place = choices.category === "setting";
  const prompt = withSafety(buildPrompt(details, choices), choices.category);
  const open = made.find((m) => m.id === openId);
  const choose = (change: Partial<PromptChoices>) => setChoices((c) => ({ ...c, ...change }));
  const edit = (change: Partial<Made>) => setMade((all) => all.map((m) => (m.id === openId ? { ...m, ...change } : m)));

  function show(item: Made) {
    setOpenId(item.id);
    setAck(false);
    setSaveError("");
  }

  function add(image: GeneratedImage, words: string) {
    const label = CATEGORIES.find((c) => c.value === choices.category)?.label ?? "Study";
    const title = details.trim().split(/[,.]/)[0].slice(0, 80) || label;
    const item: Made = { id: crypto.randomUUID(), provider, image, prompt: words, title, choices };
    setMade((all) => [item, ...all].slice(0, 12));
    return item;
  }

  /** Says why and returns true when the description asks for something we don't make here. */
  function refused(): boolean {
    const word = blockedWord(details);
    if (word) setError(`Pictures made here show clothed adults only. Take out “${word}”, then try again.`);
    return word !== null;
  }

  async function generate() {
    if (refused()) return;
    controller.current?.abort();
    const ctrl = new AbortController();
    controller.current = ctrl;
    const total = provider === "perchance" ? count : 1;
    const base = /^\d{1,9}$/.test(seed) ? Number(seed) : null;
    const queue = Array.from({ length: total }, (_, i) => (base === null ? Math.floor(Math.random() * 1_000_000_000) : base + i));
    setError("");
    setSeconds(0);
    setRun({ total, done: 0 });
    let shown = false;
    let problem = "";
    const work = async () => {
      for (let next = queue.shift(); next !== undefined; next = queue.shift()) {
        try {
          const image =
            provider === "perchance"
              ? await generatePerchanceImage(prompt, { resolution, guidance: Number(guidance), seed: next, avoid }, ctrl.signal)
              : await pollinationsImage(buildPrompt(details, choices), choices.category, resolution, next, ctrl.signal);
          if (ctrl.signal.aborted) return;
          const item = add(image, prompt);
          if (!shown) show(item);
          shown = true;
        } catch (e) {
          if (ctrl.signal.aborted) return;
          problem = e instanceof TypeError || !(e instanceof Error) ? `We couldn’t reach ${name}. Check your connection and try again.` : e.message;
          // The rest would fail the same way, and each one can take three minutes to say so.
          queue.length = 0;
        }
        setRun((r) => r && { ...r, done: r.done + 1 });
      }
    };
    // Two at a time: Perchance does the work in this browser.
    await Promise.all([work(), work()]);
    if (ctrl.signal.aborted) return;
    setRun(null);
    setError(problem);
  }

  function cancel() {
    controller.current?.abort();
    setRun(null);
  }

  async function copyPrompt() {
    if (refused()) return;
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setError("Your browser didn’t allow copying. Open “See the full prompt”, then select and copy the text there.");
    }
  }

  async function bring(file: File | undefined) {
    if (!file || refused()) return;
    setError("");
    try {
      const { dataUrl } = await fileToJpeg(file, 1600, 0.9);
      show(add({ dataUrl }, prompt));
    } catch {
      setError("We couldn’t open that picture. Save it as a JPEG or PNG, then choose it again.");
    }
  }

  async function save() {
    if (!open || !ack) return;
    setSaving(true);
    setSaveError("");
    const { url, dataUrl } = open.image;
    try {
      const response = await saveRequest("/api/gallery/perchance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...open.choices,
          provider: open.provider,
          imageUrl: url,
          dataUrl: dataUrl && (dataUrl.length < COPY_LIMIT || !url || open.provider === "pollinations") ? dataUrl : undefined,
          prompt: open.prompt,
          title: open.title,
          rightsConfirmed: true,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as { slug?: string; error?: string };
      if (!response.ok || !data.slug) throw new Error(data.error || "We couldn’t save this picture because the server didn’t answer. Try again; the picture is still here.");
      edit({ slug: data.slug });
    } catch (e) {
      setSaveError(e instanceof Error && !(e instanceof TypeError) ? e.message : "We couldn’t save this picture because the server didn’t answer. Try again; the picture is still here.");
    }
    setSaving(false);
  }

  const status = !run
    ? ""
    : `${run.total > 1 ? `${run.done} of ${run.total} ready · ` : ""}${seconds} s · ${
        seconds < 45 ? "most pictures take 10 to 40 seconds" : seconds < 75 ? "slower than usual, still waiting" : "still trying. We stop after three minutes"
      }`;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
      <div className="card space-y-5 p-5">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-xl bg-surface-2 p-1" role="group" aria-label="Image generator">
            {(["perchance", "pollinations"] as const).map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={provider === id}
                disabled={running}
                className={`min-h-9 rounded-lg px-3 text-sm pointer-coarse:min-h-11 ${provider === id ? "bg-raised font-semibold text-fg shadow-sm" : "text-muted"}`}
                onClick={() => {
                  setProvider(id);
                  setError("");
                }}
              >
                {NAMES[id]}
              </button>
            ))}
          </div>
          <p className="min-w-0 flex-1 basis-60 text-sm text-muted">
            {provider === "perchance" ? "Free, with no account or key. It runs in your browser, up to four pictures at a time." : "Free, one picture every 45 seconds for the whole site. Free pictures can carry a small logo."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Ideas to start from">
          {IDEAS.map((idea) => (
            <button
              key={idea.label}
              type="button"
              className="tool-btn rounded-full px-3.5 py-2"
              onClick={() => {
                setDetails(idea.details);
                setChoices({ ...START, ...idea.choices });
                setResolution(idea.shape ?? "512x768");
              }}
            >
              {idea.label}
            </button>
          ))}
        </div>

        <label className="block">
          <span className="label">{place ? "Describe the place" : "Describe the person, clothes and mood"}</span>
          <textarea className="field min-h-24" value={details} onChange={(e) => setDetails(e.target.value)} maxLength={700} />
        </label>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Pick label="Subject" value={choices.category} options={CATEGORIES} onChange={(category) => choose({ category, ...(category === "turnaround" ? { shot: "sheet", angle: "multi" } : {}), ...(category === "setting" ? { shot: "scene" } : {}) })} />
          <Pick label="Lighting" value={choices.lighting} options={LIGHTINGS} onChange={(lighting) => choose({ lighting })} />
          {!place && (
            <>
              <Pick label="Framing" value={choices.shot} options={SHOTS} onChange={(shot) => choose({ shot })} />
              <Pick label="Angle" value={choices.angle} options={ANGLES} onChange={(angle) => choose({ angle })} />
              <Pick label="Sitter" value={choices.gender} options={[{ value: "woman", label: "Woman" }, { value: "man", label: "Man" }]} onChange={(gender) => choose({ gender })} />
              <Pick label="Age" value={choices.ageGroup} options={AGE_GROUPS} onChange={(ageGroup) => choose({ ageGroup })} />
            </>
          )}
          <Pick label="Look" value={choices.look} options={LOOKS} onChange={(look) => choose({ look })} />
          <Pick label="Shape" value={resolution} options={SHAPES} onChange={(v) => setResolution(v as Resolution)} />
        </div>

        <details className="rounded-xl border border-fg/10 px-4 py-3">
          <summary className="cursor-pointer text-sm font-semibold">More control</summary>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="label">Seed (blank for a new picture each time)</span>
              <input className="field" inputMode="numeric" value={seed} onChange={(e) => setSeed(e.target.value.replace(/\D/g, "").slice(0, 9))} placeholder="Random" />
            </label>
            {provider === "perchance" && (
              <>
                <Pick label="Follow the description" value={guidance} options={[{ value: "5", label: "Loosely" }, { value: "7", label: "Normally" }, { value: "11", label: "Closely" }]} onChange={setGuidance} />
                <label className="block sm:col-span-2">
                  <span className="label">Leave out</span>
                  <input className="field" value={avoid} onChange={(e) => setAvoid(e.target.value)} maxLength={200} placeholder="For example: glasses, hat, busy background" />
                </label>
              </>
            )}
          </div>
          <p className="mt-3 text-xs text-muted">The same seed and description give nearly the same picture, so you can change only the light and compare.</p>
        </details>

        <details className="rounded-xl border border-fg/10 px-4 py-3">
          <summary className="cursor-pointer text-sm font-semibold">See the full prompt</summary>
          <p className="mt-3 text-sm leading-relaxed text-muted select-all">{prompt}</p>
          {provider === "perchance" && <p className="mt-2 text-xs text-muted">Always left out: {AVOID}.</p>}
        </details>

        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => void generate()} disabled={running || !details.trim()} className="btn-primary">
            {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {running ? "Making…" : provider === "perchance" && count > 1 ? `Make ${count} pictures` : "Make a picture"}
          </button>
          {running ? (
            <button type="button" onClick={cancel} className="btn-outline">
              <X className="h-4 w-4" /> Cancel
            </button>
          ) : (
            provider === "perchance" && (
              <div className="inline-flex rounded-xl bg-surface-2 p-1" role="group" aria-label="How many pictures">
                {[1, 2, 4].map((n) => (
                  <button key={n} type="button" aria-pressed={count === n} aria-label={`${n} ${n === 1 ? "picture" : "pictures"}`} onClick={() => setCount(n)} className={`min-h-9 min-w-10 rounded-lg px-3 text-sm pointer-coarse:min-h-11 ${count === n ? "bg-raised font-semibold text-fg shadow-sm" : "text-muted"}`}>
                    {n}
                  </button>
                ))}
              </div>
            )
          )}
          {running && <p className="text-sm text-muted tabular-nums">{status}</p>}
        </div>
        <p role="status" className="sr-only">{running ? `Making pictures with ${name}` : ""}</p>

        {error && (
          <p role="alert" className="notice-error">
            <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" /> <span>{error}</span>
          </p>
        )}

        <div className={`rounded-xl border p-4 ${error ? "border-brand/40 bg-brand/5" : "border-fg/10"}`}>
          <h3 className="font-semibold">No picture? Make it on {name} and bring it back</h3>
          <p className="mt-1 text-sm text-muted">Some browsers block {name} inside other sites. This way works everywhere: copy the prompt, paste it there, download the picture you like, then add it here.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className="btn-outline" onClick={() => void copyPrompt()}>
              {copied ? <Check className="h-4 w-4" /> : <ClipboardCopy className="h-4 w-4" />} {copied ? "Prompt copied" : "Copy prompt"}
            </button>
            <a className="btn-outline" href={SITES[provider]} target="_blank" rel="noreferrer">
              Open {name} <ExternalLink className="h-4 w-4" aria-label="(opens in a new tab)" />
            </a>
            <label className="btn-outline cursor-pointer focus-within:ring-2 focus-within:ring-brand">
              <ImagePlus className="h-4 w-4" /> Add the picture
              <input type="file" accept="image/*" className="sr-only" onChange={(e) => { void bring(e.target.files?.[0]); e.target.value = ""; }} />
            </label>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-muted">
          {name} is a separate service for people aged 18 and over. We always ask for clothed adults, and nothing is saved until you choose to.
        </p>
      </div>

      <aside className="card self-start p-4 lg:sticky lg:top-20">
        {made.length > 1 && (
          <div className="mb-3 grid grid-cols-4 gap-2" role="group" aria-label="Pictures made so far">
            {made.map((m, i) => (
              <button key={m.id} type="button" onClick={() => show(m)} aria-pressed={m.id === openId} aria-label={`Picture ${made.length - i}${m.slug ? ", saved" : ""}`} className={`relative overflow-hidden rounded-lg ring-2 ${m.id === openId ? "ring-brand" : "ring-transparent"}`}>
                <img src={m.image.dataUrl || m.image.url} alt="" className="aspect-square w-full object-cover" />
                {m.slug && <Check className="absolute end-1 top-1 h-4 w-4 rounded-full bg-brand p-0.5 text-white" />}
              </button>
            ))}
          </div>
        )}
        {open ? (
          <>
            <div className="flex max-h-[460px] items-center justify-center overflow-hidden rounded-xl bg-surface-2">
              <img src={open.image.dataUrl || open.image.url} alt={`AI-generated picture: ${open.title}`} className="max-h-[460px] max-w-full object-contain" />
            </div>
            {open.slug ? (
              <div className="mt-3">
                <p role="status" className="flex items-center gap-1.5 text-sm font-semibold"><Check className="h-4 w-4 text-success" /> Saved to {shared ? "the library" : "your library in this browser"}</p>
                <Link href={`/library/${open.slug}`} className="btn-primary mt-3 w-full">Draw from it <ArrowRight className="h-4 w-4" /></Link>
              </div>
            ) : (
              <>
                <p className="mt-3 text-sm text-muted">Check the hands, eyes and ears before you save. Generators don’t always follow the angle or light, so correct the labels if they are wrong.</p>
                <label className="mt-3 block"><span className="label">Title</span><input className="field" value={open.title} onChange={(e) => edit({ title: e.target.value })} maxLength={120} /></label>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Pick label="Subject" value={open.choices.category} options={CATEGORIES} onChange={(category) => edit({ choices: { ...open.choices, category } })} />
                  <Pick label="Lighting" value={open.choices.lighting} options={LIGHTINGS} onChange={(lighting) => edit({ choices: { ...open.choices, lighting } })} />
                  <Pick label="Framing" value={open.choices.shot} options={SHOTS} onChange={(shot) => edit({ choices: { ...open.choices, shot } })} />
                  <Pick label="Angle" value={open.choices.angle} options={ANGLES} onChange={(angle) => edit({ choices: { ...open.choices, angle } })} />
                </div>
                <label className="mt-3 flex cursor-pointer gap-2 rounded-xl bg-surface-2/70 p-3 text-xs leading-relaxed text-muted">
                  <input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} className="mt-0.5" />
                  <span>{shared ? "I made this picture and checked it. It shows only clothed adults, and I’m happy for every visitor to see it with its prompt." : "I made this picture and checked it. It shows only clothed adults. It is saved in this browser, where only I can see it."}</span>
                </label>
                {saveError && <p role="alert" className="notice-error mt-3"><CircleAlert className="mt-0.5 h-4 w-4 shrink-0" /> <span>{saveError}</span></p>}
                <button type="button" onClick={() => void save()} disabled={!ack || saving} className="btn-primary mt-3 w-full">
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} {saving ? "Saving…" : "Save to library"}
                </button>
              </>
            )}
            <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs">
              {open.image.seed !== undefined && (
                <button type="button" className="inline-flex items-center gap-1 text-brand-ink underline pointer-coarse:py-2" onClick={() => setSeed(String(open.image.seed).slice(0, 9))}>
                  <RefreshCw className="h-3 w-3" /> {seed === String(open.image.seed) ? "Seed kept for the next picture" : `Keep seed ${open.image.seed}`}
                </button>
              )}
              {open.image.url && <a className="text-brand-ink underline pointer-coarse:py-2" href={open.image.url} target="_blank" rel="noreferrer">Open the original</a>}
            </div>
          </>
        ) : (
          <div className="flex min-h-[360px] flex-col items-center justify-center rounded-xl border border-dashed border-fg/15 bg-surface-2/50 p-6 text-center">
            <div className="rounded-full bg-brand/10 p-4 text-brand-ink"><ImagePlus className="h-8 w-8" /></div>
            <h3 className="mt-4 font-display text-xl">Your pictures appear here</h3>
            <p className="mt-2 max-w-xs text-sm text-muted">Make a few, compare them, and save only the ones worth drawing.</p>
          </div>
        )}
      </aside>
    </div>
  );
}
