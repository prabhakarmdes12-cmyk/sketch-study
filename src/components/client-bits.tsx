"use client";

import { optionText, type TaxonomyGroup } from "@/lib/taxonomy-hi";
import { studioWord, type StudioWordKey } from "@/lib/studio-words";
import { useRouter } from "next/navigation";
import { memo, useState, useTransition } from "react";
import { Heart, Search, Trash2, X } from "lucide-react";
import {
  ANGLES,
  CATEGORIES,
  DIFFICULTIES,
  AGE_GROUPS,
  GENDERS,
  LIGHTINGS,
  MEDIUMS,
  SHOTS,
  type Option,
} from "@/lib/taxonomy";
import { AiSwitch } from "@/components/AiSwitch";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { errorPulse } from "@/lib/feedback";
import { saveRequest } from "@/lib/browser-store";

// ---------- Favorite toggle ----------

export function FavoriteButton({ refId, initial }: { refId: number; initial: boolean }) {
  const [fav, setFav] = useState(initial);
  // Saved work kept in the browser arrives after the first render.
  const [known, setKnown] = useState(initial);
  if (known !== initial) {
    setKnown(initial);
    setFav(initial);
  }
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function toggle() {
    const before = fav;
    setBusy(true);
    setError("");
    setFav(!before);
    const res = await saveRequest("/api/favorites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refId }),
    }).catch(() => null);
    const data = (await res?.json().catch(() => null)) as { favorite?: boolean; error?: string } | null;
    setBusy(false);
    if (res?.ok && typeof data?.favorite === "boolean") {
      setFav(data.favorite);
      router.refresh();
    } else {
      setFav(before);
      setError(data?.error ?? "We couldn’t update your favorites. Check your connection and try again.");
      errorPulse();
    }
  }

  return (
    <>
      <button type="button" disabled={busy} onClick={() => void toggle()} className={`btn-outline ${fav ? "border-rose/50 bg-rose/10 text-rose" : ""}`} aria-pressed={fav}>
        <Heart className={`h-4 w-4 ${fav ? "fill-rose" : ""}`} />
        {fav ? "Favorited" : "Favorite"}
      </button>
      {error && (
        <span role="alert" className="text-xs text-error">
          {error}
        </span>
      )}
    </>
  );
}

// ---------- Delete button ----------

export function DeleteButton({
  url,
  title,
  confirmText,
  label = "Delete",
  redirectTo,
  lang = "en",
}: {
  url: string;
  /** What is being deleted, as a question. */
  title: string;
  confirmText: string;
  label?: string;
  redirectTo?: string;
  lang?: "en" | "hi";
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function remove() {
    setBusy(true);
    setError("");
    const res = await saveRequest(url, { method: "DELETE" }).catch(() => null);
    setBusy(false);
    // A 404 means it is already gone, which is what was asked for.
    if (!res?.ok && res?.status !== 404) {
      setError(studioWord("deleteFailed", lang));
      errorPulse();
      return;
    }
    setOpen(false);
    if (redirectTo) router.push(redirectTo);
    router.refresh();
  }

  return (
    <>
      <button
        type="button"
        className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-muted transition hover:bg-error/10 hover:text-error pointer-coarse:min-h-11"
        onClick={() => {
          setError("");
          setOpen(true);
        }}
      >
        <Trash2 className="h-3.5 w-3.5" /> {label}
      </button>
      {open && <ConfirmDialog title={title} body={confirmText} action={label} busy={busy} error={error} onConfirm={() => void remove()} onClose={() => setOpen(false)} lang={lang} />}
    </>
  );
}

// ---------- Library filters ----------

export type FilterValues = Record<string, string>;

const SELECTS: { key: string; label: string; options: Option[] }[] = [
  { key: "angle", label: "Angle", options: ANGLES },
  { key: "lighting", label: "Lighting", options: LIGHTINGS },
  { key: "shot", label: "Framing", options: SHOTS },
  { key: "difficulty", label: "Level", options: DIFFICULTIES },
  { key: "medium", label: "Medium", options: MEDIUMS },
  { key: "gender", label: "Sitter", options: GENDERS },
  { key: "ageGroup", label: "Age", options: AGE_GROUPS },
];

/** The label a visitor sees for a filter value, not the stored key. */
const filterLabel = (key: string, value: string, lang: "en" | "hi") => {
  const option = [{ key: "category", options: CATEGORIES }, ...SELECTS].find((s) => s.key === key)?.options.find((o) => o.value === value);
  return option ? optionText(key as TaxonomyGroup, value, option.label, lang) : value;
};

/** The word a filter group is named by, in each language. */
const GROUP_WORD: Record<string, StudioWordKey> = { angle: "angle", lighting: "lighting", shot: "framing", difficulty: "level", medium: "medium", gender: "sitter", ageGroup: "age" };

export function LibraryFilters({ values, total, noAi, lang = "en" }: { values: FilterValues; total: number; noAi: boolean; lang?: "en" | "hi" }) {
  const w = (key: StudioWordKey) => studioWord(key, lang);
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [q, setQ] = useState(values.q ?? "");
  // A collection chip or the back button changes the search from outside this box.
  const [seen, setSeen] = useState(values.q ?? "");
  if (seen !== (values.q ?? "")) {
    setSeen(values.q ?? "");
    setQ(values.q ?? "");
  }

  const push = (patch: FilterValues) => {
    const next = new URLSearchParams();
    const merged = { ...values, ...patch };
    Object.entries(merged).forEach(([k, v]) => {
      if (v) next.set(k, v);
    });
    startTransition(() => router.push(`/library${next.toString() ? `?${next}` : ""}`, { scroll: false }));
  };

  const active = Object.entries(values).filter(([k, v]) => v && k !== "sort");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => push({ category: "" })}
          aria-pressed={!values.category}
          className={`tool-btn rounded-full px-4 py-2 text-sm ${!values.category ? "tool-btn-on" : ""}`}
        >
          {w("allSubjects")}
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.value}
            type="button"
            onClick={() => push({ category: values.category === c.value ? "" : c.value })}
            aria-pressed={values.category === c.value}
          className={`tool-btn rounded-full px-4 py-2 text-sm ${values.category === c.value ? "tool-btn-on" : ""}`}
          >
            {c.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            const on = values.difficulty === "beginner";
            // Starting out means the easy references come first, so the order follows the same choice.
            push({ difficulty: on ? "" : "beginner", sort: on ? "" : "difficulty" });
          }}
          aria-pressed={values.difficulty === "beginner"}
          title={w("beginnerTitle")}
          className={`tool-btn rounded-full px-4 py-2 text-sm ${values.difficulty === "beginner" ? "tool-btn-on" : ""}`}
        >
          {w("newToDrawing")} {w("startHere")}
        </button>
        <button
          type="button"
          onClick={() => push({ favorites: values.favorites ? "" : "1" })}
          aria-pressed={Boolean(values.favorites)}
          className={`tool-btn rounded-full px-4 py-2 text-sm ${values.favorites ? "tool-btn-on" : ""}`}
        >
          <Heart className="h-3.5 w-3.5" /> {studioWord("favorites", lang)}
        </button>
        <AiSwitch on={noAi} lang={lang} />
      </div>

      <div className="card grid gap-3 p-4">
        <form
          role="search"
          className="relative"
          onSubmit={(e) => {
            e.preventDefault();
            push({ q: q.trim() });
          }}
        >
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            type="search"
            enterKeyHint="search"
            aria-label={w("searchRefs")}
            placeholder={w("searchPlaceholder")}
            className="field-sm ps-9"
          />
        </form>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-8">
          {SELECTS.map((s) => (
            <select
              key={s.key}
              aria-label={w(GROUP_WORD[s.key])}
              value={values[s.key] ?? ""}
              onChange={(e) => push({ [s.key]: e.target.value })}
              className="field-sm"
            >
              <option value="">{`${w(GROUP_WORD[s.key])}: ${w("any")}`}</option>
              {s.options.map((o) => (
                <option key={o.value} value={o.value}>
                  {optionText(s.key as TaxonomyGroup, o.value, o.label, lang)}
                </option>
              ))}
            </select>
          ))}
          <select
            aria-label={w("sort")}
            value={values.sort ?? ""}
            onChange={(e) => push({ sort: e.target.value })}
            className="field-sm"
          >
            <option value="">{w("sortCurated")}</option>
            <option value="newest">{w("sortNewest")}</option>
            <option value="difficulty">{w("sortEasiest")}</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
        <span role="status" aria-busy={pending} className={pending ? "opacity-60" : ""}>
          {pending ? w("updating") : lang === "hi" ? `${total} ${w("refsWord")}` : `${total} reference${total === 1 ? "" : "s"}`}
        </span>
        {active.map(([k, v]) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              if (k === "q") setQ("");
              push({ [k]: "" });
            }}
            className="chip hover:border-brand hover:text-brand-ink"
          >
            <span className="sr-only">{w("removeFilter")}</span>
            {k === "favorites" ? w("favorites") : filterLabel(k, v, lang)} <X className="h-3 w-3" />
          </button>
        ))}
        {active.length > 0 && (
          <button
            type="button"
            className="text-xs underline hover:text-brand-ink"
            onClick={() => {
              setQ("");
              startTransition(() => router.push("/library", { scroll: false }));
            }}
          >
            {w("clearAll")}
          </button>
        )}
      </div>
    </div>
  );
}

// ---------- Viewer helpers (shared by study view + practice player) ----------

export const PosterizeDefs = memo(function PosterizeDefs({ id, levels, shift = 0 }: { id: string; levels: number; shift?: number }) {
  const table =
    levels <= 2 ? "0.1 0.96" : levels === 3 ? "0.1 0.55 0.96" : levels === 4 ? "0.1 0.4 0.7 0.96" : "0.08 0.3 0.52 0.74 0.96";
  return (
    <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden>
      <filter id={id} colorInterpolationFilters="sRGB">
        <feColorMatrix
          type="matrix"
          values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"
        />
        <feComponentTransfer>
          <feFuncR type="linear" slope="1" intercept={shift} />
          <feFuncG type="linear" slope="1" intercept={shift} />
          <feFuncB type="linear" slope="1" intercept={shift} />
        </feComponentTransfer>
        <feComponentTransfer>
          <feFuncR type="discrete" tableValues={table} />
          <feFuncG type="discrete" tableValues={table} />
          <feFuncB type="discrete" tableValues={table} />
        </feComponentTransfer>
      </filter>
    </svg>
  );
});

export const GridOverlay = memo(function GridOverlay({
  divisions,
  kind,
  diagonals = false,
  dark = false,
}: {
  divisions?: number;
  kind?: string;
  diagonals?: boolean;
  dark?: boolean;
}) {
  const stroke = dark ? "rgba(20,18,16,0.7)" : "rgba(255,255,255,0.75)";
  const n = kind && /^[0-9]+$/.test(kind) ? Number(kind) : divisions;
  let lines: number[] = [];
  if (kind === "thirds") lines = [100 / 3, 200 / 3];
  else if (kind === "golden") lines = [38.2, 61.8];
  else if (kind === "cross") lines = [50];
  else if (n && n > 1) lines = Array.from({ length: n - 1 }, (_, i) => ((i + 1) * 100) / n);
  const showDiag = diagonals || kind === "diag";
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
      {lines.map((p) => (
        <g key={p}>
          <line x1={p} y1={0} x2={p} y2={100} stroke={stroke} strokeWidth={1} vectorEffect="non-scaling-stroke" />
          <line x1={0} y1={p} x2={100} y2={p} stroke={stroke} strokeWidth={1} vectorEffect="non-scaling-stroke" />
        </g>
      ))}
      {showDiag && (
        <g>
          <line x1={0} y1={0} x2={100} y2={100} stroke={stroke} strokeWidth={1} strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
          <line x1={100} y1={0} x2={0} y2={100} stroke={stroke} strokeWidth={1} strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
        </g>
      )}
      <rect x={0} y={0} width={100} height={100} fill="none" stroke={stroke} strokeWidth={1} vectorEffect="non-scaling-stroke" />
    </svg>
  );
});

type AudioCtor = typeof AudioContext;

export function beep(freq = 880, duration = 0.15, volume = 0.12) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { AudioContext?: AudioCtor; webkitAudioContext?: AudioCtor };
  const Ctor = w.AudioContext ?? w.webkitAudioContext;
  if (!Ctor) return;
  try {
    const ctx = new Ctor();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
    osc.onended = () => void ctx.close();
  } catch {
    /* audio not available */
  }
}

function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Image failed to load"));
    img.src = src;
  });
}

/** Loads a photo for on-screen comparison, scaled down so a 12-megapixel phone shot stays smooth. */
export async function fileToPreview(file: File, maxDim = 1800): Promise<{ url: string; w: number; h: number }> {
  const original = URL.createObjectURL(file);
  try {
    const img = await loadImg(original);
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    if (scale === 1) return { url: original, w: img.naturalWidth, h: img.naturalHeight };
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.9));
    if (!blob) return { url: original, w: img.naturalWidth, h: img.naturalHeight };
    URL.revokeObjectURL(original);
    return { url: URL.createObjectURL(blob), w: canvas.width, h: canvas.height };
  } catch (err) {
    URL.revokeObjectURL(original);
    throw err;
  }
}

/** Resize an image file to a JPEG data URL (max dimension), keeping aspect ratio. */
export async function fileToJpeg(file: File, maxDim = 1600, quality = 0.86) {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImg(url);
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);
    return { dataUrl: canvas.toDataURL("image/jpeg", quality), width, height };
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Cuts part of a picture out (the area is in percent) as a JPEG data URL no larger than `maxDim`. */
export async function cropToJpeg(src: string, area: { x: number; y: number; w: number; h: number }, maxDim = 1800, quality = 0.88) {
  const img = await loadImg(src);
  const [w, h] = [(img.naturalWidth * area.w) / 100, (img.naturalHeight * area.h) / 100];
  const scale = Math.min(1, maxDim / Math.max(w, h));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(w * scale));
  canvas.height = Math.max(1, Math.round(h * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  ctx.drawImage(img, (img.naturalWidth * area.x) / 100, (img.naturalHeight * area.y) / 100, w, h, 0, 0, canvas.width, canvas.height);
  return { dataUrl: canvas.toDataURL("image/jpeg", quality), width: canvas.width, height: canvas.height };
}

/** Draw an image (same-origin URL) into a canvas and return its pixels. */
export async function readPixels(src: string, maxDim = 420) {
  const img = await loadImg(src);
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
  const width = Math.max(1, Math.round(img.naturalWidth * scale));
  const height = Math.max(1, Math.round(img.naturalHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("Canvas unavailable");
  ctx.drawImage(img, 0, 0, width, height);
  return ctx.getImageData(0, 0, width, height);
}
