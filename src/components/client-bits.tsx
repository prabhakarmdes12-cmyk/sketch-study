"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Heart, Search, Trash2, X } from "lucide-react";
import {
  ANGLES,
  CATEGORIES,
  DIFFICULTIES,
  GENDERS,
  LIGHTINGS,
  MEDIUMS,
  SHOTS,
  type Option,
} from "@/lib/taxonomy";

// ---------- Favorite toggle ----------

export function FavoriteButton({ refId, initial }: { refId: number; initial: boolean }) {
  const [fav, setFav] = useState(initial);
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  return (
    <button
      type="button"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        setFav((f) => !f);
        try {
          const res = await fetch("/api/favorites", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ refId }),
          });
          const data = (await res.json()) as { favorite?: boolean };
          if (typeof data.favorite === "boolean") setFav(data.favorite);
          router.refresh();
        } catch {
          setFav((f) => !f);
        } finally {
          setBusy(false);
        }
      }}
      className={fav ? "btn border border-rose/40 bg-rose/10 text-rose" : "btn-outline"}
      aria-pressed={fav}
    >
      <Heart className={`h-4 w-4 ${fav ? "fill-rose" : ""}`} />
      {fav ? "Favorited" : "Favorite"}
    </button>
  );
}

// ---------- Delete button ----------

export function DeleteButton({
  url,
  confirmText,
  label = "Delete",
  redirectTo,
}: {
  url: string;
  confirmText: string;
  label?: string;
  redirectTo?: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      disabled={busy}
      className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs text-graphite transition hover:bg-red-50 hover:text-red-700"
      onClick={async () => {
        if (!window.confirm(confirmText)) return;
        setBusy(true);
        const res = await fetch(url, { method: "DELETE" });
        setBusy(false);
        if (res.ok) {
          if (redirectTo) router.push(redirectTo);
          router.refresh();
        }
      }}
    >
      <Trash2 className="h-3.5 w-3.5" /> {busy ? "Deleting…" : label}
    </button>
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
];

export function LibraryFilters({ values, total }: { values: FilterValues; total: number }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [q, setQ] = useState(values.q ?? "");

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
          className={`tool-btn rounded-full px-3.5 py-2 text-sm ${!values.category ? "tool-btn-on" : ""}`}
        >
          All subjects
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.value}
            type="button"
            onClick={() => push({ category: values.category === c.value ? "" : c.value })}
            className={`tool-btn rounded-full px-3.5 py-2 text-sm ${values.category === c.value ? "tool-btn-on" : ""}`}
          >
            {c.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => push({ favorites: values.favorites ? "" : "1" })}
          className={`tool-btn rounded-full px-3.5 py-2 text-sm ${values.favorites ? "tool-btn-on" : ""}`}
        >
          <Heart className="h-3.5 w-3.5" /> Favorites
        </button>
      </div>

      <div className="card flex flex-col gap-3 p-3 lg:flex-row lg:items-center">
        <form
          className="relative flex-1"
          onSubmit={(e) => {
            e.preventDefault();
            push({ q: q.trim() });
          }}
        >
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-graphite" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search: jewelry, profile, beard, satin, hands…"
            className="field pl-9"
          />
        </form>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:flex-wrap">
          {SELECTS.map((s) => (
            <select
              key={s.key}
              aria-label={s.label}
              value={values[s.key] ?? ""}
              onChange={(e) => push({ [s.key]: e.target.value })}
              className="field py-1.5 lg:w-auto"
            >
              <option value="">{s.label}: any</option>
              {s.options.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          ))}
          <select
            aria-label="Sort"
            value={values.sort ?? ""}
            onChange={(e) => push({ sort: e.target.value })}
            className="field py-1.5 lg:w-auto"
          >
            <option value="">Sort: curated</option>
            <option value="newest">Sort: newest</option>
            <option value="difficulty">Sort: easiest first</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-sm text-graphite">
        <span className={pending ? "opacity-50" : ""}>
          {total} reference{total === 1 ? "" : "s"}
        </span>
        {active.map(([k, v]) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              if (k === "q") setQ("");
              push({ [k]: "" });
            }}
            className="chip hover:border-sienna hover:text-sienna"
          >
            {k === "favorites" ? "favorites" : v} <X className="h-3 w-3" />
          </button>
        ))}
        {active.length > 0 && (
          <button
            type="button"
            className="text-xs underline hover:text-sienna"
            onClick={() => {
              setQ("");
              startTransition(() => router.push("/library", { scroll: false }));
            }}
          >
            Clear all
          </button>
        )}
      </div>
    </div>
  );
}

// ---------- Viewer helpers (shared by study view + practice player) ----------

export function PosterizeDefs({ id, levels, shift = 0 }: { id: string; levels: number; shift?: number }) {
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
}

export function GridOverlay({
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
}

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
