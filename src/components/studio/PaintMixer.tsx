"use client";

import { RotateCcw } from "lucide-react";
import { DEFAULT_TUNE, PIGMENTS, VALUE_STEPS, tuneText, type PaintTune, type TuneSlider } from "@/lib/paint-tune";
import { Segmented } from "../Segmented";

/** Name of each slider and what its two ends do. */
const VALUE_SLIDERS: [TuneSlider, string, string, string][] = [
  ["dark", "Light or dark", "Lighter", "Darker"],
  ["contrast", "Contrast", "Gentle", "Strong"],
];
const PAINT_SLIDERS: [TuneSlider, string, string, string][] = [
  ["water", "Water", "Dry brush", "Very wet"],
  ["detail", "Detail", "Big shapes", "Fine detail"],
  ["warm", "Temperature", "Cooler", "Warmer"],
  ["color", "Color strength", "Quiet", "Vivid"],
  ["grain", "Paper", "Smooth", "Rough"],
  ["line", "Drawing line", "No line", "Strong line"],
];
const STEP_HINTS: Record<PaintTune["steps"], string> = {
  2: "Only light and dark. If the picture works like this, it will work in paint.",
  3: "Light, middle, dark. The usual plan for a small value sketch.",
  4: "Enough to turn a face, still simple.",
  5: "A full painting plan, one wash for each step.",
  0: "As many as the picture needs.",
};

/** Hand controls for the painted view: values for both media, and paint, water and paper for watercolor. */
export function PaintMixer({ medium, tune, onChange }: { medium: "charcoal" | "watercolor" | "oilpastel" | "pen"; tune: PaintTune; onChange: (tune: PaintTune) => void }) {
  const set = (change: Partial<PaintTune>) => onChange({ ...tune, ...change });
  const slider = ([key, label, low, high]: [TuneSlider, string, string, string]) => (
    <label key={key} className="block text-xs">
      <span className="flex justify-between">
        <span className="font-semibold">{label}</span>
        <span className="text-muted tabular-nums">{tune[key] > 0 ? `+${tune[key]}` : tune[key]}</span>
      </span>
      <input type="range" min={-100} max={100} step={5} value={tune[key]} onChange={(e) => set({ [key]: Number(e.target.value) })} className="w-full" />
      <span className="flex justify-between text-muted" aria-hidden>
        <span>{low}</span>
        <span>{high}</span>
      </span>
    </label>
  );
  return (
    <div className="space-y-3">
      <div className="space-y-3 rounded-xl bg-surface-2/70 p-3">
        <div className="flex min-h-7 items-center justify-between">
          <p className="label mb-0">Values</p>
          {tuneText(tune) && (
            <button type="button" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-ink pointer-coarse:min-h-11" onClick={() => onChange(DEFAULT_TUNE)}>
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          )}
        </div>
        {VALUE_SLIDERS.map(slider)}
        {medium === "watercolor" && (
          <div>
            <p className="mb-1 text-xs font-semibold">How many values</p>
            <Segmented label="How many values" value={tune.steps} onChange={(steps) => set({ steps })} options={VALUE_STEPS} />
            <p className="mt-1.5 text-xs text-muted">{STEP_HINTS[tune.steps]}</p>
          </div>
        )}
      </div>
      {medium === "watercolor" && (
        <details className="rounded-xl bg-surface-2/70 p-3">
          <summary className="cursor-pointer text-sm font-semibold pointer-coarse:min-h-8">Paint, water and paper</summary>
          <div className="mt-3 space-y-3">
            <label className="block text-xs">
              <span className="font-semibold">Colors on the palette</span>
              <select className="field-sm mt-1" value={tune.pigments} onChange={(e) => set({ pigments: e.target.value as PaintTune["pigments"] })}>
                {PIGMENTS.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
              <span className="mt-1.5 block text-muted">{PIGMENTS.find((p) => p.value === tune.pigments)?.hint}.</span>
            </label>
            {PAINT_SLIDERS.map(slider)}
          </div>
        </details>
      )}
    </div>
  );
}
