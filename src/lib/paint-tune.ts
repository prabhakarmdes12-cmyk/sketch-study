import { clamp } from "./paint-kit";

export type Pigments = "photo" | "light" | "earth" | "two" | "sepia" | "indigo";

export const PIGMENTS: { value: Pigments; label: string; hint: string }[] = [
  { value: "photo", label: "As in the photo", hint: "The colors you see" },
  { value: "light", label: "Warm light, cool shadow", hint: "Lights lean to yellow ochre and shadows to blue-violet. This makes a form look round" },
  { value: "earth", label: "Earth colors", hint: "Ochre, red and black only, as Anders Zorn painted skin. Blues and greens turn gray" },
  { value: "two", label: "Two paints", hint: "Only burnt sienna and ultramarine. The best first palette to buy" },
  { value: "sepia", label: "One brown", hint: "A single sepia wash, so you think about value and not about color" },
  { value: "indigo", label: "One blue", hint: "A single indigo wash, good for night, rain and calm moods" },
];

/** What the painter changes by hand. Sliders run from -100 to 100, where 0 is the style as it comes. */
export type PaintTune = {
  dark: number;
  contrast: number;
  /** How many separate values are painted, counting the bare paper. 0 is as many as needed. */
  steps: 0 | 2 | 3 | 4 | 5;
  water: number;
  detail: number;
  color: number;
  warm: number;
  grain: number;
  line: number;
  pigments: Pigments;
};

export const DEFAULT_TUNE: PaintTune = { dark: 0, contrast: 0, steps: 0, water: 0, detail: 0, color: 0, warm: 0, grain: 0, line: 0, pigments: "photo" };
export const VALUE_STEPS: { value: PaintTune["steps"]; label: string }[] = [
  { value: 2, label: "2" },
  { value: 3, label: "3" },
  { value: 4, label: "4" },
  { value: 5, label: "5" },
  { value: 0, label: "All" },
];

const SLIDERS = ["dark", "contrast", "water", "detail", "color", "warm", "grain", "line"] as const;
export type TuneSlider = (typeof SLIDERS)[number];

/** Short text for links and for remembering finished pictures. Empty when nothing was changed. */
export function tuneText(t: PaintTune): string {
  if (SLIDERS.every((k) => !t[k]) && !t.steps && t.pigments === "photo") return "";
  return [...SLIDERS.map((k) => t[k]), t.steps, t.pigments].join("_");
}

export function readTune(text: string): PaintTune {
  const parts = text.split("_");
  if (parts.length !== SLIDERS.length + 2) return DEFAULT_TUNE;
  const tune = { ...DEFAULT_TUNE };
  SLIDERS.forEach((k, i) => (tune[k] = clamp(Math.round(Number(parts[i])) || 0, -100, 100)));
  tune.steps = VALUE_STEPS.find((s) => String(s.value) === parts[SLIDERS.length])?.value ?? 0;
  tune.pigments = PIGMENTS.find((p) => p.value === parts[SLIDERS.length + 1])?.value ?? "photo";
  return tune;
}
