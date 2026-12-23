import dims from "./ref-dims.json";
import { defaultNotes } from "./taxonomy";

/**
 * Digitally re-rendered editions of eight existing AI-generated Graphite & Wash references.
 * These are not fresh AI image-generation outputs. The source slug links back to the base image.
 */
type InterpretationDraft = {
  slug: string;
  title: string;
  description: string;
  file: string;
  originalSlug: string;
  originalTitle: string;
  category: "face" | "figure" | "hands";
  shot: "close-up" | "head-shoulders" | "full-body" | "sheet";
  angle: "front" | "three-quarter" | "multi";
  lighting: "warm-ambient" | "butterfly" | "soft-studio" | "hard-sun" | "rembrandt" | "golden-hour";
  gender: "woman" | "man";
  ageGroup: "young-adult" | "adult" | "senior";
  difficulty: "beginner" | "intermediate" | "advanced";
  medium: "watercolor" | "graphite";
  tags: string[];
  focus: string;
  landmarks: string[];
  pencil?: string[];
  watercolor?: string[];
};

const drafts: InterpretationDraft[] = [
  {
    slug: "wash-edition-kundan-bride",
    title: "Kundan Bride · Warm Wash Edition",
    description: "A warm, wash-toned digital interpretation of our original AI-generated bridal portrait. Use it to study how the face, hand and mirror relate before painting the jewelry.",
    file: "interpretation-kundan-watercolor.jpg", originalSlug: "kundan-bride", originalTitle: "Kundan Bride in Mirror Light",
    category: "face", shot: "head-shoulders", angle: "front", lighting: "warm-ambient", gender: "woman", ageGroup: "adult", difficulty: "advanced", medium: "watercolor",
    tags: ["bridal", "kundan", "jewelry", "mirror", "hands", "warm-wash"],
    focus: "Warm reflected light makes the gold ornaments glow. First organize face, hand and mirror into three big shapes; add jewel highlights only after the values read.",
    landmarks: ["The maang tikka sits on the facial center line", "The hand props the chin; knuckles make a shallow arc", "The reflected face is lower-contrast and warmer than the real face"],
    pencil: ["Draw the face and reflected face from one shared center axis", "Group chains and ornaments into broad darks before adding glints", "Keep the mirror reflection one value softer"],
    watercolor: ["Skin: transparent Raw Sienna + Quinacridone Rose, very dilute in the lights", "Gold: Quinacridone Gold with tiny reserved white glints and Burnt Umber accents", "Mirror: a softer second wash, no sharp edges in the reflected face"],
  },
  {
    slug: "wash-edition-turquoise-jewelry",
    title: "Temple Jewelry · Turquoise Wash Edition",
    description: "A softened turquoise-and-gold interpretation of our AI-generated front-view jewelry portrait.",
    file: "interpretation-turquoise-watercolor.jpg", originalSlug: "temple-jewelry", originalTitle: "Temple Jewelry, Butterfly Light",
    category: "face", shot: "head-shoulders", angle: "front", lighting: "butterfly", gender: "woman", ageGroup: "adult", difficulty: "intermediate", medium: "watercolor",
    tags: ["turquoise", "gold", "saree", "symmetry", "butterfly-light"],
    focus: "A front view with an almost symmetrical jewelry arrangement. The small butterfly shadow under the nose gives the face form while turquoise carries the colour.",
    landmarks: ["Both eyes sit on one horizontal line", "The maang tikka and bindi align with the nose bridge", "The choker curves around the neck cylinder rather than sitting flat"],
    pencil: ["Use a light vertical center line before placing eyes or jewelry", "Build the background dark enough that the warm face separates", "Simplify turquoise beads to one value each"],
    watercolor: ["Turquoise: Phthalo Blue + Cobalt Teal in a clean wet-on-dry pass", "Skin: Burnt Sienna + Raw Sienna, cooled with Ultramarine in the shadow planes", "Gold: Raw Sienna base, Burnt Umber darks, paper-white glints"],
  },
  {
    slug: "wash-edition-platinum-hair",
    title: "Platinum Hair · Cool Wash Edition",
    description: "A high-key, lavender-cool study interpretation of our original AI-generated pale-haired close-up.",
    file: "interpretation-platinum-watercolor.jpg", originalSlug: "platinum-closeup", originalTitle: "Platinum Hair & Pale Eyes",
    category: "face", shot: "close-up", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "young-adult", difficulty: "intermediate", medium: "watercolor",
    tags: ["platinum-hair", "blue-eyes", "freckles", "high-key", "cool-wash"],
    focus: "In a high-key portrait, even the shadows are light. The pale hair is drawn through its shadow strands; reserve paper in the brightest curls and eyes.",
    landmarks: ["The upper lid overlaps the top of the iris", "Freckles cluster across the bridge and cheeks, not uniformly", "Hair falls in broad ribbons along both cheeks"],
    pencil: ["Use 2H–HB for most of the skin; reserve 4B for the eye line", "Draw the spaces between light hair strands", "Keep the background softer than the face"],
    watercolor: ["First wash: almost clear Yellow Ochre + Rose on the cheeks", "Blue eyes: Cerulean with a darker Ultramarine iris rim", "Hair shadow: very dilute Ultramarine + Burnt Sienna with a trace of Rose"],
  },
  {
    slug: "charcoal-edition-window-shadows",
    title: "Window Shadows · Charcoal Edition",
    description: "A monochrome tonal rendering of our AI-generated portrait with hands and hard window-shadow bands.",
    file: "interpretation-window-charcoal.jpg", originalSlug: "dappled-window", originalTitle: "Window Shapes & Framing Hands",
    category: "face", shot: "head-shoulders", angle: "front", lighting: "hard-sun", gender: "woman", ageGroup: "adult", difficulty: "intermediate", medium: "graphite",
    tags: ["charcoal", "cast-shadows", "hands", "value-study", "window-light"],
    focus: "Strong cast shadows make a readable two-value drawing. The grid tool can help track each shadow edge as it bends across the cheek, nose and neck.",
    landmarks: ["The hard shadow bands bend over the planes of the face", "Both hands meet near the jaw and neck", "The brightest light falls across the forehead and upper cheek"],
    pencil: ["Map all cast shadows as a single connected shape before any features", "Keep cast edges sharp and turning-form edges soft", "Lift highlights from a midtone with a kneaded eraser"],
    watercolor: ["Make a monochrome wash from Ultramarine + Burnt Sienna", "Let the first light wash dry, then glaze each hard shadow in one pass", "Leave the sunlit planes as paper"],
  },
  {
    slug: "graphite-edition-rembrandt-elder",
    title: "Rembrandt Elder · Graphite Edition",
    description: "An atmospheric grayscale rendering of our AI-generated white-bearded sitter, emphasizing the classic Rembrandt light triangle.",
    file: "interpretation-rembrandt-graphite.jpg", originalSlug: "rembrandt-elder", originalTitle: "Rembrandt Light, White Beard",
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "rembrandt", gender: "man", ageGroup: "senior", difficulty: "advanced", medium: "graphite",
    tags: ["graphite", "rembrandt-light", "senior", "beard", "chiaroscuro"],
    focus: "The tiny triangle of light on the shadow-side cheek is the key. In shadow, the beard reads as a middle value—not white.",
    landmarks: ["Find the lit triangle below the far eye", "The heavy brow casts into deep eye sockets", "Beard, coat and background form three overlapping value groups"],
    pencil: ["Start from a toned ground or tone the whole page with HB", "Work from broad background darks into the cheek and forehead lights", "Lift beard strands selectively; do not outline every hair"],
    watercolor: ["A monochrome palette of Burnt Umber + French Ultramarine", "Reserve the cheek triangle and beard highlights", "Keep the background and coat connected in the shadows"],
  },
  {
    slug: "wash-edition-garden-satin",
    title: "Garden Satin · Watercolor Palette Edition",
    description: "A softly rendered figure in a long satin gown against a warm, flowering garden, reworked from our AI-generated garden reference.",
    file: "interpretation-garden-watercolor.jpg", originalSlug: "garden-satin", originalTitle: "Satin Gown, Golden Hour Garden",
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "golden-hour", gender: "woman", ageGroup: "adult", difficulty: "advanced", medium: "watercolor",
    tags: ["gown", "satin", "garden", "golden-hour", "figure", "watercolor-palette"],
    focus: "The figure is a narrow vertical among broad garden colour shapes. Satin catches warm rim light while cool lavender gives the scene depth.",
    landmarks: ["The head turns back against the torso's direction", "Dress folds radiate from waist and bent knee", "The path gives a vanishing line and a ground contact"],
    pencil: ["Draw the line of action and full gown silhouette before any garden detail", "Use a few narrow white satin highlights to describe folds", "Keep the background's edges soft"],
    watercolor: ["Paint the garden loosely wet-in-wet with Sap Green and muted violet", "Drop Quinacridone Rose and Cobalt side by side into the damp gown wash", "Reserve the thinnest rim-light along hair and shoulder"],
  },
  {
    slug: "charcoal-edition-contrapposto",
    title: "Contrapposto · Charcoal Figure Edition",
    description: "A grayscale standing male figure derived from our AI-generated studio pose, simplified for proportions and gesture practice.",
    file: "interpretation-figure-charcoal.jpg", originalSlug: "contrapposto-figure", originalTitle: "Contrapposto: Full Figure",
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "man", ageGroup: "adult", difficulty: "beginner", medium: "graphite",
    tags: ["charcoal", "contrapposto", "standing", "proportions", "anatomy"],
    focus: "The standing leg carries the weight; the hip rises on that side and the shoulders counter-tilt. Use the Heads guide to check the 7½–8-head structure.",
    landmarks: ["Draw the line of action from crown through pelvis to supporting foot", "Shoulder and hip lines slope opposite ways", "The relaxed knee falls inward and the torso compresses on the weight-bearing side"],
    pencil: ["30-second pass: gesture and support leg only", "Two-minute pass: torso and pelvis masses", "Long pass: add the arm cylinders and fold shadows after checking head count"],
    watercolor: ["Monochrome: Ultramarine + Burnt Sienna at tea, milk and cream strength", "Leave white paper on the shoulder and upper thigh planes", "Paint the dark trousers as one connected mass"],
  },
  {
    slug: "graphite-edition-hand-gestures",
    title: "Four Hand Gestures · Graphite Edition",
    description: "Four related hand positions rendered in grayscale from our original AI-generated hand-reference sheet.",
    file: "interpretation-hands-graphite.jpg", originalSlug: "hands-four-gestures", originalTitle: "Hands: Four Gestures",
    category: "hands", shot: "sheet", angle: "multi", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate", medium: "graphite",
    tags: ["graphite", "hands", "gesture", "four-views", "anatomy"],
    focus: "Study the same hand in four actions. The knuckles make an arc, each finger tapers, and the thumb originates low on the palm.",
    landmarks: ["The middle finger is roughly as long as the palm", "Knuckles form a shallow arc across the back of the hand", "Gaps between fingers are the darkest accents"],
    pencil: ["Draw each palm as a wedge before adding fingers", "Check the thumb's low origin and its two visible segments", "Use the gaps between fingers for the strongest darks"],
    watercolor: ["Warm knuckles and fingertips: touch of Quinacridone Rose in the first wash", "Shadow the underside of each finger after the base dries", "Keep palm highlights as white paper"],
  },
];

const sizeMap = dims as Record<string, number[]>;

export function makeInterpretationReferences() {
  return drafts.map(({ focus, landmarks, pencil, watercolor, originalSlug, originalTitle, medium, ...ref }) => {
    const [width, height] = sizeMap[ref.file] ?? [900, 1200];
    const defaults = defaultNotes(ref.lighting, ref.category);
    return {
      ...ref,
      width,
      height,
      mediums: ["pencil", "watercolor"],
      featured: true,
      tags: ["interpreted-ai-study", "ai-derived", medium === "graphite" ? "graphite-edition" : "wash-edition", ...ref.tags],
      credit: `Graphite & Wash · digitally re-rendered from original AI reference “${originalTitle}”`,
      creditUrl: `/library/${originalSlug}`,
      notes: { focus, landmarks, pencil: pencil ?? defaults.pencil, watercolor: watercolor ?? defaults.watercolor },
    };
  });
}
