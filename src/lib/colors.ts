// Client-safe color utilities: palette extraction, watercolor mix matching,
// value → pencil grade + paint consistency mapping.

export type RGB = [number, number, number];
export type Lab = [number, number, number];

export function hexToRgb(hex: string): RGB {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex([r, g, b]: RGB): string {
  return (
    "#" +
    [r, g, b]
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0"))
      .join("")
  );
}

function toLinear(c: number): number {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

export function rgbToLab([r, g, b]: RGB): Lab {
  const R = toLinear(r);
  const G = toLinear(g);
  const B = toLinear(b);
  let x = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047;
  let y = R * 0.2126 + G * 0.7152 + B * 0.0722;
  let z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  x = f(x);
  y = f(y);
  z = f(z);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

export function deltaE(a: Lab, b: Lab): number {
  return Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2);
}

export function lightness(hex: string): number {
  return rgbToLab(hexToRgb(hex))[0];
}

export function grayHex(hex: string): string {
  // Perceptual gray with the same L* value
  const L = lightness(hex);
  const y = L > 8 ? Math.pow((L + 16) / 116, 3) : L / 903.3;
  const s = y <= 0.0031308 ? 12.92 * y : 1.055 * Math.pow(y, 1 / 2.4) - 0.055;
  const v = Math.round(s * 255);
  return rgbToHex([v, v, v]);
}

export function sortByLightness(hexes: string[]): string[] {
  return [...hexes].sort((a, b) => lightness(b) - lightness(a));
}

/** Deterministic k-means over RGBA pixel data. Returns hex colors ordered light → dark. */
export function kmeansPalette(data: Uint8ClampedArray, k = 7, sampleStep = 1): string[] {
  const px: RGB[] = [];
  for (let i = 0; i < data.length; i += 4 * sampleStep) {
    if (data[i + 3] < 128) continue;
    px.push([data[i], data[i + 1], data[i + 2]]);
  }
  if (px.length === 0) return [];
  const lum = (p: RGB) => p[0] * 0.299 + p[1] * 0.587 + p[2] * 0.114;
  const sorted = [...px].sort((a, b) => lum(a) - lum(b));
  let centers: RGB[] = Array.from({ length: k }, (_, i) => {
    const p = sorted[Math.floor(((i + 0.5) / k) * sorted.length)];
    return [p[0], p[1], p[2]] as RGB;
  });
  const assign = new Array<number>(px.length).fill(0);
  for (let iter = 0; iter < 14; iter++) {
    const sums = centers.map(() => [0, 0, 0, 0]);
    for (let i = 0; i < px.length; i++) {
      const p = px[i];
      let best = 0;
      let bestD = Infinity;
      for (let j = 0; j < centers.length; j++) {
        const c = centers[j];
        const d = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2;
        if (d < bestD) {
          bestD = d;
          best = j;
        }
      }
      assign[i] = best;
      const s = sums[best];
      s[0] += p[0];
      s[1] += p[1];
      s[2] += p[2];
      s[3]++;
    }
    centers = centers.map((c, j) =>
      sums[j][3] ? ([sums[j][0] / sums[j][3], sums[j][1] / sums[j][3], sums[j][2] / sums[j][3]] as RGB) : c,
    );
  }
  const counts = centers.map((_, j) => assign.filter((a) => a === j).length);
  return centers
    .map((c, j) => ({ c, n: counts[j] }))
    .filter((o) => o.n > px.length * 0.02)
    .sort((a, b) => lum(b.c) - lum(a.c))
    .map((o) => rgbToHex(o.c));
}

// ---------- Watercolor pigments & recipes ----------

export const PIGMENTS: Record<string, { code?: string; hex: string }> = {
  "Yellow Ochre": { code: "PY43", hex: "#c99b3b" },
  "Raw Sienna": { code: "PBr7", hex: "#c0813b" },
  "Burnt Sienna": { code: "PBr7", hex: "#a0522d" },
  "Burnt Umber": { code: "PBr7", hex: "#5c3a21" },
  "Light Red": { code: "PR101", hex: "#b5523b" },
  "Quinacridone Rose": { code: "PV19", hex: "#d0416f" },
  "Quinacridone Gold": { hex: "#c8901f" },
  "Alizarin Crimson": { hex: "#9e1b32" },
  "French Ultramarine": { code: "PB29", hex: "#2f3f9e" },
  "Cobalt Blue": { code: "PB28", hex: "#2f5fb3" },
  Cerulean: { code: "PB35", hex: "#2a7ab8" },
  "Phthalo Blue": { code: "PB15", hex: "#0f3a7a" },
  "Phthalo Green": { code: "PG7", hex: "#0b6e58" },
  "Cobalt Teal": { code: "PG50", hex: "#1aa79c" },
  Viridian: { code: "PG18", hex: "#2f7d6b" },
  "Sap Green": { hex: "#4f6b22" },
  "Naples Yellow": { hex: "#ecd7a0" },
  "Dioxazine Violet": { code: "PV23", hex: "#4b2a6b" },
};

export type Recipe = {
  id: string;
  name: string;
  family: "paper" | "skin" | "shadow" | "flush" | "hair" | "eyes" | "jewelry" | "fabric" | "background";
  pigments: string[];
  hex: string;
  note: string;
};

export const RECIPES: Recipe[] = [
  { id: "paper", name: "Paper white", family: "paper", pigments: [], hex: "#f8f5ee", note: "Reserve the paper (or use masking fluid). Don't paint it." },
  { id: "skin-porcelain", name: "Porcelain highlight", family: "skin", pigments: ["Yellow Ochre", "Quinacridone Rose"], hex: "#f4dccb", note: "A whisper of each, mostly water." },
  { id: "skin-fair", name: "Very fair skin", family: "skin", pigments: ["Raw Sienna", "Light Red"], hex: "#ebc2a6", note: "Dilute Raw Sienna with a touch of Light Red." },
  { id: "skin-light", name: "Light warm skin", family: "skin", pigments: ["Yellow Ochre", "Quinacridone Rose"], hex: "#e3b28f", note: "Classic first wash for light complexions." },
  { id: "skin-peach", name: "Light–medium skin", family: "skin", pigments: ["Raw Sienna", "Light Red", "French Ultramarine"], hex: "#d9a07a", note: "Raw Sienna + Light Red 2:1, a tiny touch of blue to neutralize." },
  { id: "skin-medium", name: "Medium skin", family: "skin", pigments: ["Burnt Sienna", "Raw Sienna"], hex: "#c58560", note: "Roughly 1:1. Add blue only in the shadows." },
  { id: "skin-olive", name: "Olive midtone", family: "skin", pigments: ["Raw Sienna", "Burnt Sienna", "Cobalt Blue"], hex: "#b58c62", note: "A hint of Cobalt cools the orange toward olive." },
  { id: "skin-tan", name: "Golden brown skin", family: "skin", pigments: ["Burnt Sienna", "Yellow Ochre", "French Ultramarine"], hex: "#a86e4c", note: "The blue keeps it skin, not pumpkin." },
  { id: "skin-medium-deep", name: "Medium-deep skin", family: "skin", pigments: ["Burnt Sienna", "Raw Sienna", "French Ultramarine"], hex: "#8e5840", note: "Burnt Sienna dominant. Deepen with more blue." },
  { id: "skin-deep", name: "Deep skin", family: "skin", pigments: ["Burnt Umber", "Burnt Sienna"], hex: "#6b4433", note: "Warm yellow accents in the lights." },
  { id: "skin-very-deep", name: "Very deep skin", family: "skin", pigments: ["Burnt Umber", "French Ultramarine"], hex: "#45302a", note: "Near-equal parts. Burnt Sienna glaze in lit areas." },
  { id: "shadow-cool", name: "Cool halftone", family: "shadow", pigments: ["Quinacridone Rose", "Cobalt Blue", "Yellow Ochre"], hex: "#c2a3a0", note: "The turning edge on light skin. Keep it transparent." },
  { id: "shadow-warm", name: "Warm skin shadow", family: "shadow", pigments: ["Burnt Sienna", "French Ultramarine", "Quinacridone Rose"], hex: "#96645a", note: "The rose keeps the shadow alive instead of going gray." },
  { id: "shadow-violet", name: "Violet shadow (deep skin)", family: "shadow", pigments: ["Burnt Umber", "Dioxazine Violet"], hex: "#5a3f48", note: "For deeper complexions, violet instead of Ultramarine." },
  { id: "flush", name: "Cheek, ear & nose flush", family: "flush", pigments: ["Quinacridone Rose", "Light Red"], hex: "#e2a0a0", note: "Drop in wet-in-wet while the skin wash is damp." },
  { id: "lips-rose", name: "Rosy lips", family: "flush", pigments: ["Quinacridone Rose", "Burnt Sienna"], hex: "#c46a6e", note: "Upper lip usually darker: it faces down, away from light." },
  { id: "lips-deep", name: "Deep lips", family: "flush", pigments: ["Alizarin Crimson", "Burnt Umber"], hex: "#8a3a3e", note: "Darkest accent on the line where the lips meet." },
  { id: "hair-platinum", name: "Platinum / pale blonde", family: "hair", pigments: ["Naples Yellow"], hex: "#ede3c8", note: "Or very dilute Yellow Ochre. Shadows in violet-gray." },
  { id: "hair-blonde", name: "Golden blonde", family: "hair", pigments: ["Raw Sienna", "Yellow Ochre"], hex: "#c9a066", note: "Leave paper for the sheen band." },
  { id: "hair-auburn", name: "Auburn / copper", family: "hair", pigments: ["Burnt Sienna", "Quinacridone Gold"], hex: "#9c5530", note: "Cool the shadows with Ultramarine." },
  { id: "hair-brown", name: "Chestnut brown", family: "hair", pigments: ["Burnt Umber", "Burnt Sienna"], hex: "#5e4030", note: "Wet-in-wet, then dry-brush strands at the edges." },
  { id: "hair-black", name: "Blue-black hair", family: "hair", pigments: ["French Ultramarine", "Burnt Umber"], hex: "#1f2128", note: "Thick mix. Lift a sheen band with a thirsty brush." },
  { id: "hair-silver", name: "Silver / gray hair", family: "hair", pigments: ["French Ultramarine", "Burnt Sienna"], hex: "#b7b6b8", note: "Very dilute neutral. Mostly paper." },
  { id: "eyes-blue", name: "Blue iris", family: "eyes", pigments: ["Cerulean", "Cobalt Blue"], hex: "#7ea6c8", note: "Darker Ultramarine ring at the iris edge." },
  { id: "eyes-hazel", name: "Hazel / green iris", family: "eyes", pigments: ["Sap Green", "Raw Sienna"], hex: "#7e7a45", note: "Warm gold around the pupil." },
  { id: "gold-light", name: "Gold (lit)", family: "jewelry", pigments: ["Quinacridone Gold", "Raw Sienna"], hex: "#cfa23f", note: "Reserve sharp white glints next to the darkest darks." },
  { id: "gold-shadow", name: "Gold (shadow)", family: "jewelry", pigments: ["Burnt Umber", "Quinacridone Gold"], hex: "#6f5426", note: "Metal is high contrast: go darker than you think." },
  { id: "turquoise", name: "Turquoise / teal", family: "jewelry", pigments: ["Phthalo Blue", "Cobalt Teal"], hex: "#1f8a8a", note: "Transparent and staining: plan before you paint." },
  { id: "emerald", name: "Emerald", family: "jewelry", pigments: ["Phthalo Green", "Burnt Sienna"], hex: "#24614a", note: "Gems glow on the side away from the light." },
  { id: "sapphire", name: "Sapphire", family: "jewelry", pigments: ["French Ultramarine", "Phthalo Blue"], hex: "#263d8c", note: "Dark core, bright facet highlight." },
  { id: "burgundy", name: "Burgundy / wine", family: "fabric", pigments: ["Alizarin Crimson", "French Ultramarine"], hex: "#5e1e2e", note: "Velvet: light at the edges, darkest where it faces you." },
  { id: "sage", name: "Sage green", family: "fabric", pigments: ["Sap Green", "Burnt Sienna"], hex: "#9aa582", note: "Plenty of water, soft edges." },
  { id: "denim", name: "Denim / soft blue", family: "fabric", pigments: ["French Ultramarine", "Burnt Sienna"], hex: "#5874a0", note: "Mostly blue with a touch of Burnt Sienna to calm it." },
  { id: "sky", name: "Pale blue", family: "fabric", pigments: ["Cerulean"], hex: "#b5d0e6", note: "Dilute, one even wash." },
  { id: "lavender", name: "Lavender", family: "fabric", pigments: ["French Ultramarine", "Quinacridone Rose"], hex: "#a99ac9", note: "Clean violet from a cool red + warm blue." },
  { id: "amber", name: "Amber glow", family: "background", pigments: ["Quinacridone Gold", "Burnt Sienna"], hex: "#c7792e", note: "Wet-in-wet for glowing backdrops." },
  { id: "warm-gray", name: "Warm gray backdrop", family: "background", pigments: ["Yellow Ochre", "Cobalt Blue"], hex: "#cbc2b0", note: "Granulating, airy neutral." },
  { id: "cool-gray", name: "Cool gray backdrop", family: "background", pigments: ["French Ultramarine", "Burnt Sienna"], hex: "#9ca2ac", note: "Lean blue for cool, lean sienna for warm." },
  { id: "teal-gray", name: "Teal gray", family: "background", pigments: ["Viridian", "Burnt Sienna"], hex: "#5e7473", note: "Complementary pair: a living gray-green." },
  { id: "charcoal", name: "Warm near-black", family: "background", pigments: ["French Ultramarine", "Burnt Umber"], hex: "#2f2b29", note: "A chromatic black: no tube black needed." },
];

const RECIPE_LABS = RECIPES.map((r) => rgbToLab(hexToRgb(r.hex)));

export function nearestRecipe(hex: string): Recipe {
  const lab = rgbToLab(hexToRgb(hex));
  let best = 0;
  let bestD = Infinity;
  RECIPE_LABS.forEach((l, i) => {
    const d = deltaE(lab, l);
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  });
  return RECIPES[best];
}

export function pencilGrade(L: number): string {
  if (L >= 90) return "Paper white";
  if (L >= 78) return "2H – H";
  if (L >= 65) return "HB";
  if (L >= 52) return "2B";
  if (L >= 40) return "4B";
  if (L >= 28) return "6B";
  return "8B";
}

export function consistency(L: number): { label: string; note: string } {
  if (L >= 90) return { label: "Paper", note: "Leave the paper untouched" };
  if (L >= 75) return { label: "Tea", note: "Mostly water, a trace of pigment" };
  if (L >= 55) return { label: "Milk", note: "Even water and pigment" };
  if (L >= 35) return { label: "Cream", note: "More pigment than water" };
  return { label: "Butter", note: "Thick, straight from the pan" };
}

export function temperature(hex: string): "warm" | "cool" | "neutral" {
  const [, a, b] = rgbToLab(hexToRgb(hex));
  if (Math.hypot(a, b) < 6) return "neutral";
  if (b < -2 || (a < -4 && b < 8)) return "cool";
  return "warm";
}

export type ColorAnalysis = {
  hex: string;
  L: number;
  valueStep: number; // 1 (white) → 9 (black)
  grade: string;
  consistency: { label: string; note: string };
  temperature: "warm" | "cool" | "neutral";
  recipe: Recipe;
};

export function analyzeColor(hex: string): ColorAnalysis {
  const L = lightness(hex);
  return {
    hex,
    L,
    valueStep: Math.min(9, Math.max(1, 10 - Math.round(L / 11.11) - 0)),
    grade: pencilGrade(L),
    consistency: consistency(L),
    temperature: temperature(hex),
    recipe: nearestRecipe(hex),
  };
}
