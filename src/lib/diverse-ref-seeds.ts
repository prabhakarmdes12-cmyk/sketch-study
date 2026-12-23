import dims from "./ref-dims.json";
import { defaultNotes } from "./taxonomy";

/**
 * Different faces and body types, model-portfolio poses, and freely licensed portraits of
 * two screen icons. Sitters are named only where the source archive names them.
 * Sources: Pexels (Pexels License) and Wikimedia Commons (public domain / Creative Commons).
 */
type Draft = {
  slug: string;
  title: string;
  description: string;
  file: string;
  category: string;
  shot: string;
  angle: string;
  lighting: string;
  gender: string;
  ageGroup: string;
  difficulty: string;
  mediums?: string[];
  tags: string[];
  credit: string;
  creditUrl?: string;
  focus: string;
  landmarks: string[];
  pencil?: string[];
  watercolor?: string[];
};

const both = ["pencil", "watercolor"];
const AI = "Graphite & Wash study model (AI-generated)";
const P = (id: string, creator: string, slug: string) => ({
  file: `dv-${id}.jpg`,
  credit: `${creator} · Pexels (Pexels License)`,
  creditUrl: `https://www.pexels.com/photo/${slug}-${id}/`,
});
const C = (file: string, credit: string, page: string) => ({
  file,
  credit,
  creditUrl: `https://commons.wikimedia.org/wiki/File:${page}`,
});

const BODY_PENCIL = [
  "Gesture first: one line of action, then head, ribcage and pelvis as three simple masses",
  "Measure widths at shoulders, waist and hips: every body differs, so compare rather than assume",
  "Clothing folds pull from tension points at the shoulder, elbow, waist and knee",
];
const BODY_WATER = [
  "Block in the figure's big value shapes with one wash before any detail",
  "Keep skin mixes to three pigments and cool the shadow side",
  "Clothing: one flat wash, then a single darker glaze in the folds",
];
const FACE_PENCIL = [
  "Place the eye line, nose base and mouth before any shading",
  "Group the shadows into one connected shape, then add halftones",
  "Save the darkest accents for pupils, nostrils and the line between the lips",
];
const EXPRESSION_PENCIL = [
  "Draw the expression as a whole-face event: brows, eyes, cheeks and mouth all move together",
  "Mark the new positions of the mouth corners and brow ends first",
  "Wrinkles appear at right angles to the pull of the muscle underneath",
];

const drafts: Draft[] = [
  // ---------- Screen icons (freely licensed) ----------
  {
    slug: "marilyn-monroe-publicity-1953", title: "Marilyn Monroe, Studio Publicity Portrait, 1953",
    description: "The classic black-and-white Hollywood glamour portrait: head tilted back, lowered lids, drop earrings and white fur.",
    ...C("icon-monroe-publicity-1953.jpg", "Frank Powolny, 20th Century Fox publicity still · Wikimedia Commons (Public domain)", "Monroe_1953_publicity.jpg"),
    category: "face", shot: "head-shoulders", angle: "front", lighting: "butterfly", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["screen-icon", "public-domain", "hollywood", "glamour-lighting", "monochrome", "1950s"],
    focus: "Hollywood glamour lighting: a high frontal key gives a small shadow under the nose, bright cheekbones and glowing hair. The head tilts back, so you see slightly under the chin and nose.",
    landmarks: ["With the head tipped back the eye line rises above the halfway mark", "Lowered upper lids cover the top third of each iris", "The beauty mark sits on the left cheek, level with the nose base"],
    pencil: ["Keep the skin almost paper-white; model it with the lightest HB tone", "Lips, lashes and brows carry the darks", "Draw the curls as large soft rolls with one highlight band each"],
  },
  {
    slug: "marilyn-monroe-photoplay-1953", title: "Marilyn Monroe, Photoplay Portrait, 1953",
    description: "A colour magazine portrait with red lips, a diamond necklace and white fur against red and white stripes.",
    ...C("icon-monroe-photoplay-1953.jpg", "Studio publicity still, Photoplay 1953 · Wikimedia Commons (Public domain)", "Marilyn_Monroe,_Photoplay_1953.jpg"),
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["screen-icon", "public-domain", "hollywood", "red-lips", "fur", "1950s", "colour"],
    focus: "A limited palette: platinum hair, pale skin, red lips, white fur. The reds of lips and stripes are the only strong colour.",
    landmarks: ["The head turns over the near shoulder", "Fur frames the shoulders as one soft white mass", "The necklace follows the curve of the neck's base"],
    watercolor: ["Hair: pale Naples Yellow with violet-gray shadows", "Lips: Alizarin Crimson + a touch of Quinacridone Rose, one clean shape", "Fur: paper white with soft blue-gray edges, wet-in-wet"],
  },
  {
    slug: "marilyn-monroe-red-gown", title: "Marilyn Monroe in a Red Gown, 1953",
    description: "A colour publicity photograph for “How to Marry a Millionaire”: reclining in red satin against a red ground.",
    ...C("icon-monroe-red-gown.jpg", "Publicity still, “How to Marry a Millionaire” (1953) · Wikimedia Commons (Public domain)", "Marilyn_Monroe_in_How_to_Marry_a_Millionaire.jpg"),
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["screen-icon", "public-domain", "hollywood", "red", "satin", "1950s", "colour"],
    focus: "Red on red: the figure separates from the background by value and edge, not hue. Satin gives sharp highlights; the backdrop stays matte.",
    landmarks: ["The body reclines on a diagonal; the head tilts the opposite way", "Pale skin is the lightest shape in a dark red field", "Earrings and necklace add small cool glints"],
  },
  {
    slug: "marilyn-monroe-niagara-wardrobe", title: "Marilyn Monroe, Wardrobe Test for “Niagara”, 1952",
    description: "A full-length wardrobe photograph in a red dress, one hand at the head, beside a costume slate.",
    ...C("icon-monroe-niagara.jpg", "20th Century Fox studio still · Wikimedia Commons (Public domain)", "Marilyn_Monroe_in_Niagara.jpg"),
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["screen-icon", "public-domain", "hollywood", "full-body", "red-dress", "contrapposto", "1950s"],
    focus: "A classic pin-up contrapposto: weight on one leg, hip pushed out, shoulders tilted the other way, one arm raised to complete the S-curve.",
    landmarks: ["The raised elbow is the highest point of the pose", "Hip and shoulder lines tilt in opposite directions", "The fitted dress shows the turn of the waist clearly"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "angelina-jolie-2014-portrait", title: "Angelina Jolie, London, 2014",
    description: "A close three-quarter portrait in a black jacket against an orange backdrop, hair swept back.",
    ...C("icon-jolie-2014.jpg", "Foreign and Commonwealth Office · Wikimedia Commons (CC BY 2.0, resized)", "Angelina_Jolie_2_June_2014_(cropped).jpg"),
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["screen-icon", "creative-commons", "three-quarter", "cheekbones", "likeness"],
    focus: "A strongly structured face: high cheekbones, a defined jaw and full lips. Likeness depends on the angles between those landmarks.",
    landmarks: ["The cheekbone catches the light, with a soft hollow beneath", "The far eye sits close to the nose bridge in this turn", "The jaw line runs in an almost straight diagonal to the chin"],
    pencil: FACE_PENCIL,
  },
  {
    slug: "angelina-jolie-venice-closeup", title: "Angelina Jolie, Venice Film Festival, 2024",
    description: "A head-and-shoulders portrait with long blonde hair, red lips and a fur stole in flat festival light.",
    ...C("icon-jolie-closeup.jpg", "Harald Krichel · Wikimedia Commons (CC BY-SA 4.0, resized)", "Angelina_Jolie-643531.jpg"),
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["screen-icon", "creative-commons", "long-hair", "red-lips", "fur", "likeness"],
    focus: "Flat, even light hides the form, so structure must come from drawing. Use the hair's long verticals to frame the face.",
    landmarks: ["Hair falls in two long curtains past the shoulders", "The fur stole makes a soft horizontal base", "Red lips are the single strongest accent"],
    pencil: FACE_PENCIL,
  },
  {
    slug: "angelina-jolie-venice-fur-stole", title: "Angelina Jolie, Over the Shoulder, 2024",
    description: "A half-length red-carpet pose looking back over a bare shoulder, in a draped gown and fur stole.",
    ...C("icon-jolie-fur-stole.jpg", "Harald Krichel · Wikimedia Commons (CC BY-SA 4.0, resized)", "Angelina_Jolie-643521.jpg"),
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["screen-icon", "creative-commons", "over-shoulder", "fur", "gown", "red-carpet"],
    focus: "The body faces away while the head turns back: a twist through the neck and shoulders. Fur, hair and satin are three different textures to describe.",
    landmarks: ["The near shoulder sits forward of the chin", "The neck's sternomastoid shows the direction of the turn", "Draped fabric gathers at the hip"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },

  // ---------- Body types: women ----------
  {
    slug: "plus-size-maroon-dress-standing", title: "Maroon Dress, Standing Three-Quarter",
    description: "The same model stands in three-quarter view, hands at her sides, on a warm orange ground.",
    ...P("4689903", "Konstantin Mishchenko", "a-woman-in-maroon-dress-standing-and-posing"),
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "warm-ambient", gender: "woman", ageGroup: "adult", difficulty: "beginner",
    tags: ["body-type", "plus-size", "dress", "standing", "red", "fashion-portfolio"],
    focus: "A calm standing pose for proportion study. Notice how the dress hangs from the bust and falls straight to the hem.",
    landmarks: ["In three-quarter view the far shoulder is foreshortened", "The hem gives a clear horizontal to measure against", "Weight rests evenly on both feet"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },

  // ---------- Model-portfolio poses ----------

  // ---------- Body types: men ----------
  {
    slug: "man-on-stool-white-tee", title: "Bearded Man on a Stool",
    description: "A bearded man in a white T-shirt and black trousers sits on a tall stool, elbow on knee.",
    ...P("7643772", "Вальдемар", "brutal-man-in-trendy-wear-on-stool"),
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", gender: "man", ageGroup: "adult", difficulty: "intermediate",
    tags: ["body-type", "male-figure", "seated", "stool", "beard", "full-body"],
    focus: "A seated male figure with one foot on the rung: knee, elbow and shoulder stack into a zigzag.",
    landmarks: ["One heel hooks the stool's rung", "The forearm rests across the raised thigh", "The back rounds forward"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },

  // ---------- Face types and expressions ----------
  {
    slug: "face-vitiligo-hand-at-chin", title: "Vitiligo, Hand at the Chin",
    description: "A low-key monochrome portrait of a woman with vitiligo, turned to the light with her hand at her chin.",
    file: "dv-19481975.jpg", credit: AI,
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "advanced", mediums: ["pencil"],
    tags: ["ai-generated", "face-type", "vitiligo", "monochrome", "hand", "low-key"],
    focus: "A strong key light from one side over patterned skin. Keep the light's logic consistent across the lighter and darker areas.",
    landmarks: ["The hand rests under the chin, fingers curled", "Hair is pulled back, showing the full skull shape", "The far cheek falls into shadow"],
    pencil: FACE_PENCIL,
  },

  // ---------- Mature faces ----------
  {
    slug: "senior-woman-long-hair-profile", title: "Long Silver Hair in Profile",
    description: "An older woman in pure profile with straight silver hair to her shoulders, against a dusty mauve wall.",
    file: "dv-7450279.jpg", credit: AI,
    category: "face", shot: "head-shoulders", angle: "profile", lighting: "soft-studio", gender: "woman", ageGroup: "senior", difficulty: "beginner",
    tags: ["ai-generated", "face-type", "mature", "silver-hair", "profile", "long-hair"],
    focus: "A clean profile of an older face: note the softened jaw line and the longer distance from nose to chin.",
    landmarks: ["Forehead, nose and chin fall on a gentle arc", "The ear is hidden; hair falls as one smooth sheet", "The neck angles forward from the shoulders"],
    pencil: FACE_PENCIL,
  },
];

const dimMap = dims as Record<string, number[]>;

export function makeDiverseReferences() {
  return drafts.map(({ focus, landmarks, pencil, watercolor, mediums, ...ref }) => {
    const d = defaultNotes(ref.lighting, ref.category);
    const [width, height] = dimMap[ref.file] ?? [1067, 1600];
    return {
      ...ref,
      width,
      height,
      mediums: mediums ?? both,
      featured: true,
      notes: { focus, landmarks, pencil: pencil ?? d.pencil, watercolor: watercolor ?? d.watercolor },
    };
  });
}
