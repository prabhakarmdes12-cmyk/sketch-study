// Shared, client-safe taxonomy + types for Graphite & Wash.
import type { CharcoalStyle } from "./charcoal";
import type { OilPastelStyle } from "./oilpastel";
import type { PaintStage } from "./paint-kit";
import { DEFAULT_TUNE, type PaintTune } from "./paint-tune";
import type { WashStyle } from "./watercolor";
import { DEFAULT_HEAD_POSE, type HeadPose } from "./planar-head";
import type { HeadFit } from "./head-fit";

export type Option = { value: string; label: string; description?: string };

export const CATEGORIES: Option[] = [
  { value: "face", label: "Faces & Portraits", description: "Heads, features, expressions and jewelry." },
  { value: "figure", label: "Figure & Pose", description: "Full and half figures, gesture, drapery." },
  { value: "turnaround", label: "Turnaround Sheets", description: "Same sitter from several angles, one light." },
  { value: "hands", label: "Hands", description: "Hand structure and gestures." },
  { value: "setting", label: "Settings & Backgrounds", description: "Places without a person, to put behind a figure." },
];

/** Subjects with a person in them: the ones to use for timed poses and practice advice. */
export const SITTER_CATEGORIES = CATEGORIES.filter((c) => c.value !== "setting");

export const SHOTS: Option[] = [
  { value: "close-up", label: "Close-up" },
  { value: "head-shoulders", label: "Head & shoulders" },
  { value: "half-body", label: "Half body" },
  { value: "full-body", label: "Full body" },
  { value: "sheet", label: "Multi-view sheet" },
  { value: "scene", label: "Wide scene" },
];

export const ANGLES: Option[] = [
  { value: "front", label: "Front", description: "Symmetrical: best for learning proportions." },
  { value: "three-quarter", label: "Three-quarter", description: "Center line shifts, far eye narrows." },
  { value: "profile", label: "Profile", description: "Pure side view: angles of brow, nose, lips, chin." },
  { value: "lost-profile", label: "Lost profile", description: "Face turned away: ear, jaw and skull." },
  { value: "multi", label: "Multiple views", description: "Turnarounds and sheets." },
];

export const LIGHTINGS: Option[] = [
  { value: "rembrandt", label: "Rembrandt", description: "Key light ~45° to the side and above. A small triangle of light on the shadow-side cheek." },
  { value: "butterfly", label: "Butterfly", description: "Key light high and in front. A small butterfly-shaped shadow under the nose." },
  { value: "split", label: "Split", description: "Light at 90°. The face divides into a lit half and a shadow half." },
  { value: "window", label: "Window light", description: "Soft, directional daylight with gentle, readable transitions." },
  { value: "hard-sun", label: "Hard sunlight", description: "Crisp cast shadows and high contrast. Perfect for notan studies." },
  { value: "golden-hour", label: "Golden hour", description: "Low warm sun, glowing rim light, strong warm/cool contrast." },
  { value: "soft-studio", label: "Soft studio", description: "Diffused light, low contrast, very clear forms." },
  { value: "dramatic", label: "Dramatic / chiaroscuro", description: "One strong source, deep shadows and lost edges." },
  { value: "warm-ambient", label: "Warm ambient", description: "Tungsten or candle-like warmth with soft bokeh." },
];

export const DIFFICULTIES: Option[] = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

export const MEDIUMS: Option[] = [
  { value: "pencil", label: "Pencil / graphite" },
  { value: "watercolor", label: "Watercolor" },
];

export const GENDERS: Option[] = [
  { value: "woman", label: "Women" },
  { value: "man", label: "Men" },
];

export const AGE_GROUPS: Option[] = [
  { value: "child", label: "Child or teen" },
  { value: "young-adult", label: "Young adult" },
  { value: "adult", label: "Adult" },
  { value: "senior", label: "Senior" },
];

/** The picture generators make adults only. */
export const ADULT_AGES: Option[] = AGE_GROUPS.filter((a) => a.value !== "child");

export const SOURCE_TYPES: Option[] = [
  { value: "own-photo", label: "My photograph", description: "A photo you took and can share." },
  { value: "perchance", label: "My Perchance creation", description: "An image you generated on Perchance." },
  { value: "pollinations", label: "My Pollinations creation", description: "An image you generated through Pollinations." },
  { value: "midjourney", label: "My Midjourney creation", description: "Only an image you created or may republish." },
  { value: "leonardo", label: "My Leonardo creation", description: "Only an image you created or may republish." },
  { value: "open-license", label: "Open-licensed image", description: "An image with a documented public-domain or Creative Commons license." },
  { value: "permission", label: "Used with permission", description: "Written permission from the photographer or rights holder." },
];

/** Someone else's picture. Offered only where uploads stay in the visitor's own browser, never on a shared site. */
export const PRIVATE_SOURCE: Option = { value: "private-study", label: "Someone else’s picture, for my private study", description: "Kept in this browser only." };

export const STUDY_MEDIUMS: Option[] = [
  { value: "pencil", label: "Pencil" },
  { value: "watercolor", label: "Watercolor" },
  { value: "charcoal", label: "Charcoal" },
  { value: "ink", label: "Ink" },
  { value: "mixed", label: "Mixed media" },
  { value: "digital", label: "Digital" },
];

export const STUDY_TYPES: Option[] = [
  { value: "gesture", label: "Gesture" },
  { value: "construction", label: "Construction / block-in" },
  { value: "value", label: "Value study" },
  { value: "features", label: "Features study" },
  { value: "color", label: "Color study" },
  { value: "finished", label: "Finished piece" },
];

export function labelFor(options: Option[], value: string | null | undefined): string {
  if (!value) return "";
  return options.find((o) => o.value === value)?.label ?? value;
}

export function isOption(options: Option[], value: unknown): value is string {
  return typeof value === "string" && options.some((o) => o.value === value);
}

/** Every generated image names AI in its credit line, so the label can never drift from the credit. */
export const isAiCredit = (credit: string | null) => /\bAI\b|Midjourney/.test(credit ?? "");

/** Set to "1" by the "Hide AI pictures" switch. A cookie, because the server builds the pages. */
export const NO_AI_COOKIE = "gw-no-ai";

/** Lightweight reference shape passed to client components. */
export type RefLite = {
  id: number;
  slug: string;
  title: string;
  src: string;
  width: number;
  height: number;
  category: string;
  angle: string;
  lighting: string;
  gender: string;
  shot: string;
  source: string;
  palette: string[];
  /** Where the sitter's head is, when it has been measured. */
  fit?: HeadFit;
};

// ---------- Timed practice ----------

export type ClassPhase = "warmup" | "main" | "cooldown";

export const CLASS_PHASES: { value: ClassPhase; label: string }[] = [
  { value: "warmup", label: "Warm-up" },
  { value: "main", label: "Main study" },
  { value: "cooldown", label: "Cool-down" },
];

export type Segment = {
  kind?: "pose" | "break";
  phase?: ClassPhase;
  count?: number;
  seconds: number;
  tip?: string;
  view?: "values3" | "gray";
};

export type ClassPreset = { id: string; label: string; description: string; segments: Segment[] };

export const CLASS_PRESETS: ClassPreset[] = [
  {
    id: "warmup-15",
    label: "Warm-up · 15 min",
    description: "Quick gestures to loosen the hand before a long study.",
    segments: [
      { count: 10, seconds: 30, tip: "Gesture only: one line of action, then the big silhouette." },
      { count: 5, seconds: 60, tip: "Add the head shape plus the shoulder and hip tilts." },
      { count: 1, seconds: 300, tip: "Block in proportions. No details yet." },
    ],
  },
  {
    id: "portrait-30",
    label: "Portrait class · 30 min",
    description: "Head construction → value block-in → one developed study.",
    segments: [
      { count: 5, seconds: 60, tip: "Head construction: ball, side plane, jaw, center line, brow line." },
      { count: 2, seconds: 300, tip: "Block-in: features on the thirds, then map the shadow shape.", view: "values3" },
      { count: 1, seconds: 900, tip: "Develop values: light family vs shadow family, then halftones." },
    ],
  },
  {
    id: "portrait-60",
    label: "Portrait class · 1 hour",
    description: "A full studio-style hour with a short break.",
    segments: [
      { count: 6, seconds: 30, tip: "Warm-up: capture tilt and silhouette only." },
      { count: 4, seconds: 60, tip: "Head construction only, no features." },
      { count: 2, seconds: 300, tip: "3-value notan study: paper, mid-tone, dark.", view: "values3" },
      { kind: "break", seconds: 180, tip: "Rest your eyes, sharpen pencils, change your water." },
      { count: 1, seconds: 1800, tip: "Long study: refine proportions, then render the focal area." },
    ],
  },
  {
    id: "watercolor-45",
    label: "Watercolor value study · 45 min",
    description: "Monochrome thumbnails first, then one color study.",
    segments: [
      { count: 3, seconds: 300, tip: "Monochrome thumbnail: 3 values with a single neutral mix.", view: "values3" },
      { count: 1, seconds: 1800, tip: "Color study: warm lights, cool shadows, max 3 pigments per mix." },
    ],
  },
  {
    id: "life-2h",
    label: "Life-drawing class · 2 hours",
    description: "Modeled on classic studio sessions: warm-ups, a break, then a 50-minute pose.",
    segments: [
      { count: 6, seconds: 30, tip: "Warm-up gestures. Keep the pencil moving." },
      { count: 3, seconds: 60, tip: "Gesture plus the big masses of head, ribcage and pelvis." },
      { count: 2, seconds: 300, tip: "Proportions: count head-lengths and check the plumb line." },
      { count: 1, seconds: 1200, tip: "Double-check proportions, add basic shading." },
      { kind: "break", seconds: 600, tip: "Break: stretch, step back and review your drawings." },
      { count: 1, seconds: 3000, tip: "Long pose: start like a 30-second gesture, then build up slowly." },
    ],
  },
];

export const FIXED_INTERVALS = [30, 45, 60, 120, 300, 600, 900, 1800];

export function presetTotalSeconds(p: Pick<ClassPreset, "segments">): number {
  return p.segments.reduce((sum, s) => sum + s.seconds * (s.kind === "break" ? 1 : s.count ?? 1), 0);
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.ceil(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  return `${m}:${String(sec).padStart(2, "0")}`;
}

export function formatDuration(totalSeconds: number): string {
  const s = Math.round(totalSeconds);
  if (s < 60) return `${s}s`;
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const rem = m % 60;
  return rem ? `${h}h ${rem}m` : `${h}h`;
}

export function intervalLabel(sec: number): string {
  return sec < 60 ? `${sec} sec` : `${Math.round((sec / 60) * 100) / 100} min`;
}

// ---------- Viewer: grids & paper sizes ----------

export const GRID_KINDS: { id: string; label: string }[] = [
  { id: "none", label: "None" },
  { id: "thirds", label: "Thirds" },
  { id: "3", label: "3×3" },
  { id: "4", label: "4×4" },
  { id: "6", label: "6×6" },
  { id: "8", label: "8×8" },
  { id: "golden", label: "Golden" },
  { id: "diag", label: "Diagonals" },
  { id: "cross", label: "Cross" },
];

export const PAPERS: { id: string; label: string; w: number; h: number; unit?: string }[] = [
  { id: "none", label: "No frame", w: 0, h: 0 },
  { id: "a5", label: "A5", w: 148, h: 210, unit: "mm" },
  { id: "a4", label: "A4", w: 210, h: 297, unit: "mm" },
  { id: "a3", label: "A3", w: 297, h: 420, unit: "mm" },
  { id: "5x7", label: '5 × 7"', w: 5, h: 7, unit: "in" },
  { id: "8x10", label: '8 × 10"', w: 8, h: 10, unit: "in" },
  { id: "9x12", label: '9 × 12"', w: 9, h: 12, unit: "in" },
  { id: "11x14", label: '11 × 14"', w: 11, h: 14, unit: "in" },
  { id: "square", label: "Square 1:1", w: 1, h: 1 },
  { id: "p45", label: "4:5 portrait", w: 4, h: 5 },
  { id: "l32", label: "3:2 landscape", w: 3, h: 2 },
  { id: "p23", label: "2:3 portrait", w: 2, h: 3 },
];

/** "loomis" is the turnable 3D construction; "ratios" is the flat front-view measure. */
export type GuideKind = "none" | "loomis" | "ratios" | "figure";
export type MediaMode = "none" | "charcoal" | "watercolor" | "oilpastel" | "pen";
export type ViewerPreset = {
  gray: boolean;
  levels: 0 | 2 | 3 | 5;
  shift: number;
  blur: number;
  media: MediaMode;
  /** How loosely the watercolour view is painted. */
  wash: WashStyle;
  /** How the charcoal view is handled. */
  coal: CharcoalStyle;
  /** How the oil-pastel view is laid down. */
  pastel: OilPastelStyle;
  /** How far the drawing or painting has got: 1 is the first marks, 4 is finished. */
  stage: PaintStage;
  /** Values, water, pigments and paper, as set on the study page. */
  tune: PaintTune;
  gridKind: string;
  gridDark: boolean;
  paperId: string;
  landscape: boolean;
  flip: boolean;
  zoom: number;
  panX: number;
  panY: number;
  guide: GuideKind;
  /** Asaro-style planes drawn inside the head box, with or without the Loomis lines. */
  planes: boolean;
  headPose: HeadPose;
  /** Percent of the image (not of the crop frame), so the guide follows zoom and pan. */
  guideBox: { x: number; y: number; w: number; h: number };
  guideRotation: number;
  heads: number;
};

export const DEFAULT_VIEWER_PRESET: ViewerPreset = {
  gray: false,
  levels: 0,
  shift: 0,
  blur: 0,
  media: "none",
  wash: "balanced",
  coal: "soft",
  pastel: "bold",
  stage: 4,
  tune: DEFAULT_TUNE,
  gridKind: "none",
  gridDark: false,
  paperId: "none",
  landscape: false,
  flip: false,
  zoom: 1,
  panX: 0,
  panY: 0,
  guide: "none",
  planes: false,
  headPose: DEFAULT_HEAD_POSE,
  guideBox: { x: 0, y: 0, w: 0, h: 0 },
  guideRotation: 0,
  heads: 8,
};

// ---------- Daily challenge ----------

export type ChallengePrompt = { title: string; medium: "pencil" | "watercolor"; minutes: number; text: string };

export const DAILY_PROMPTS: ChallengePrompt[] = [
  { title: "Three-value notan", medium: "pencil", minutes: 10, text: "Switch on the 3-value filter. Map only light, mid and dark shapes: no outlines, no details." },
  { title: "Monochrome wash", medium: "watercolor", minutes: 20, text: "Paint the head using only Burnt Sienna + Ultramarine in three washes: tea, milk, then cream consistency." },
  { title: "Loomis construction", medium: "pencil", minutes: 5, text: "Build the head with ball, side plane, brow, nose and chin lines. Then check it against the Loomis overlay." },
  { title: "Features at scale", medium: "pencil", minutes: 15, text: "Draw only the eyes and nose at twice life size. Watch the thickness of the lids and the planes of the nose." },
  { title: "Squint & silhouette", medium: "watercolor", minutes: 10, text: "Blur the reference with the squint tool and paint only the big shapes in one wet-in-wet pass." },
  { title: "Mirror check", medium: "pencil", minutes: 20, text: "Every 5 minutes, flip the reference (M) and look at your drawing in a mirror to catch asymmetry." },
  { title: "Lost & found edges", medium: "watercolor", minutes: 25, text: "Paint with at least three deliberately lost edges where shadow melts into the background." },
  { title: "Gesture ladder", medium: "pencil", minutes: 6, text: "Draw the pose 6 times: 4 × 30 seconds, then 2 × 2 minutes. Keep the line of action alive." },
  { title: "Warm light, cool shadow", medium: "watercolor", minutes: 30, text: "Lights in Yellow Ochre + Rose, shadows cooled with Cobalt. Never more than three pigments in a mix." },
  { title: "Value scale match", medium: "pencil", minutes: 15, text: "Make a 5-step value scale first, then match every shadow on the face to one step." },
  { title: "Blind contour warm-up", medium: "pencil", minutes: 3, text: "Draw the profile edge without looking at the paper, then do a careful 10-minute version." },
  { title: "Glaze in three", medium: "watercolor", minutes: 30, text: "Strictly three glazes, each fully dry before the next: light wash, midtones, darkest accents." },
];

export function dayNumber(date = new Date()): number {
  return Math.floor(date.getTime() / 86_400_000);
}

export function promptForDay(day: number): ChallengePrompt {
  return DAILY_PROMPTS[(day * 7) % DAILY_PROMPTS.length];
}

// ---------- Default notes for uploaded references ----------

type DefaultNotes = { landmarks: string[]; pencil: string[]; watercolor: string[] };

const PORTRAIT_NOTES: DefaultNotes = {
  landmarks: [
    "Eyes sit near the halfway line of the head",
    "Hairline–brow, brow–nose base, nose base–chin are roughly equal thirds",
    "Ears sit between the brow line and the base of the nose",
  ],
  pencil: [
    "Light construction with 2H, contours with HB",
    "Map the shadow shapes with 2B as one connected mass",
    "Push darks with 4B–6B only at the very end",
  ],
  watercolor: [
    "First wash: dilute and warm, reserve the highlights",
    "Second wash: midtones, wet-on-dry, slightly cooler",
    "Third wash: darkest accents (eyes, nostrils, hair, cast shadows)",
  ],
};

/** Where a subject needs different advice from a portrait. */
const CATEGORY_NOTES: Record<string, Partial<DefaultNotes>> = {
  figure: {
    landmarks: [
      "Find the line of action first: one curve through the whole pose",
      "Check the plumb line from the pit of the neck to the supporting foot",
      "Count head-lengths with the figure overlay (7.5–8 heads)",
    ],
    watercolor: [
      "First wash: one light tone for skin and one for clothes, reserve the highlights",
      "Second wash: join the shadows on body and cloth into one shape",
      "Third wash: darkest accents (hair, deep folds, cast shadows)",
    ],
  },
  hands: {
    landmarks: [
      "Seen from the back, the middle finger is about half the length of the hand",
      "The knuckles lie on an arc, highest at the middle finger",
      "The thumb grows from the wrist side of the palm and points its own way",
    ],
    pencil: [
      "Palm as a block, thumb as a wedge, fingers as one mitten, all in 2H",
      "Divide the fingers with HB, then mark every joint as a small curve",
      "Shade the side planes with 2B and save 4B for the gaps between fingers",
    ],
    watercolor: [
      "First wash: one warm, dilute tone over the whole hand",
      "Second wash: cooler shadow on the side planes, with a little more rose at knuckles and fingertips",
      "Third wash: dark accents only where fingers touch each other or an object",
    ],
  },
  setting: {
    landmarks: [
      "Find the horizon first: it is at the height of the camera",
      "Follow two receding edges to where they meet: that is the vanishing point",
      "Mark how tall a standing person would be, so a figure can be added later",
    ],
    pencil: [
      "Rule the horizon and the main edges with 2H",
      "Give foreground, middle and distance one tone each with HB and 2B",
      "Save 4B for doorways, gaps and the shadow under objects",
    ],
    watercolor: [
      "First wash: sky or wall and ground, wet-into-wet, leaving the sunlit shapes white",
      "Second wash: the big shadow shapes in one cool mix",
      "Third wash: a few sharp darks in the foreground; leave the distance soft",
    ],
  },
};

export function defaultNotes(lighting: string, category: string) {
  const light = LIGHTINGS.find((l) => l.value === lighting);
  return {
    focus: light
      ? `${light.label}: ${light.description} Squint to find the light family and the shadow family before drawing details.`
      : "Squint to separate the light family from the shadow family before drawing details.",
    ...PORTRAIT_NOTES,
    ...CATEGORY_NOTES[category],
  };
}
