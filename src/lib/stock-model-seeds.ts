import dims from "./ref-dims.json";
import { defaultNotes } from "./taxonomy";

/**
 * Stock studio portraits of adult models, each licensed free on Pexels and credited to its
 * photographer. Every sitter is dressed; these are used as light, pose and wardrobe references.
 */
type Draft = {
  slug: string;
  title: string;
  description: string;
  file: string;
  page: string;
  photographer: string;
  category: string;
  shot: string;
  angle: string;
  lighting: string;
  difficulty: string;
  tags: string[];
  focus: string;
  landmarks: string[];
};

const both = ["pencil", "watercolor"];
const dimMap = dims as Record<string, number[]>;

const drafts: Draft[] = [
  {
    slug: "stock-side-profile-black-top", title: "Side Profile in Black, Dark Studio",
    description: "A woman in a black fitted top sits in right-facing profile against a near-black studio backdrop, her hands folded in front of her.",
    file: "stock-side-profile-black-top.jpg", page: "https://www.pexels.com/photo/striking-portrait-of-woman-against-dark-background-36169959/", photographer: "ilayda 0700",
    category: "figure", shot: "half-body", angle: "profile", lighting: "dramatic", difficulty: "intermediate",
    tags: ["stock", "studio", "dark", "profile", "black-top", "seated", "folded-hands"],
    focus: "Profile against black: the only edges are the nose, lips, chin and the sweep of hair, so draw those and leave the rest.",
    landmarks: ["The brow-nose-lip line carries most of the likeness", "The shoulder falls away into the dark", "Folded hands make a small, quiet mass low in the frame"],
  },
  {
    slug: "stock-leather-jacket-dark", title: "Leather Jacket and Crop Top, Dark Studio",
    description: "A woman in a black leather jacket over a black crop top stands against a dark backdrop, looking straight into the camera with a steady expression.",
    file: "stock-leather-jacket-dark.jpg", page: "https://www.pexels.com/photo/model-in-black-clothes-on-black-background-20894524/", photographer: "Joerg Blecker",
    category: "figure", shot: "half-body", angle: "front", lighting: "dramatic", difficulty: "intermediate",
    tags: ["stock", "studio", "dark", "leather-jacket", "crop-top", "direct-gaze", "standing"],
    focus: "Leather has hard specular edges and deep matte shadows; place the highlights first and let the dark fill in.",
    landmarks: ["Jacket lapels catch a single hard highlight each", "The crop top's hem marks the waist line", "Hair falls over one shoulder as a dark mass"],
  },
  {
    slug: "stock-looking-down-black", title: "Looking Down in Black Attire",
    description: "A young woman in black clothing looks down in a dark studio, her face lit from one side against a dark backdrop.",
    file: "stock-looking-down-black.jpg", page: "https://www.pexels.com/photo/studio-shot-of-a-young-woman-wearing-black-clothing-26448303/", photographer: "Breno Cardoso",
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "dramatic", difficulty: "advanced",
    tags: ["stock", "studio", "dark", "looking-down", "black-attire", "one-side-light", "lowered-eyes"],
    focus: "Lowered eyes: the lids and the brow read as one shape, so measure the lid crease before the lashes.",
    landmarks: ["The brow ridge throws the eye socket into shadow", "The chin and jaw catch the one light", "The collar line falls as a dark band"],
  },
  {
    slug: "stock-yellow-gown-seated", title: "Seated in a Yellow Gown, White Studio",
    description: "A woman in a flowing yellow gown with ruffled layers sits on the floor of a white studio, one leg bent, her gown spread around her.",
    file: "stock-yellow-gown-seated.jpg", page: "https://www.pexels.com/photo/portrait-of-woman-in-designer-dress-posing-on-white-background-13364870/", photographer: "Cengiz Akturk",
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["stock", "studio", "white-backdrop", "yellow-gown", "ruffles", "seated", "flowing-fabric"],
    focus: "Ruffles are stacked shapes: draw the largest fold first, then the smaller ones tucked under it.",
    landmarks: ["The ruffled hem fans out in layered arcs", "The bent leg makes the central diagonal", "The gown's sheen is one bright band on the top layer"],
  },
  {
    slug: "stock-magenta-wrap-arms-up", title: "Arms Up in a Magenta Wrap Dress",
    description: "A woman in a magenta wrap dress with a deep bow at the waist raises both arms above her head against a white studio backdrop.",
    file: "stock-magenta-wrap-arms-up.jpg", page: "https://www.pexels.com/photo/portrait-of-woman-in-designer-dress-posing-on-white-background-13364870/", photographer: "Cengiz Akturk",
    category: "figure", shot: "half-body", angle: "front", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["stock", "studio", "white-backdrop", "magenta", "wrap-dress", "arms-raised", "bow"],
    focus: "Raised arms stretch the torso: the shoulders and the rib cage become long, clear curves.",
    landmarks: ["Both elbows open out and frame the head", "The bow is a large dark shape at the waist", "The dress's wrap folds run in one direction"],
  },
  {
    slug: "stock-arm-up-grey-dress", title: "Arm Raised in a Dark Dress",
    description: "A woman in a dark dress holds one arm up beside her head, her face turned toward the camera, against a dark studio background with a warm orange-lit corner.",
    file: "stock-arm-up-grey-dress.jpg", page: "https://www.pexels.com/photo/elegant-portrait-of-a-woman-in-studio-31085325/", photographer: "Amar Preciado",
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "dramatic", difficulty: "intermediate",
    tags: ["stock", "studio", "dark-dress", "arm-raised", "warm-backdrop", "gradient", "bob"],
    focus: "A raised arm changes the whole silhouette; the elbow sets the top of the shape and the dress balances it below.",
    landmarks: ["The elbow points up and out beside the head", "The dress's neckline is a plain horizontal", "The warm backdrop glow sits behind the shoulder"],
  },
  {
    slug: "stock-hand-on-neck-grey-dress", title: "Hand on Neck in a Dark Dress",
    description: "A woman in a sleeveless dark dress rests one hand at the side of her neck, looking into the camera against a warm orange-lit backdrop.",
    file: "stock-hand-on-neck-grey-dress.jpg", page: "https://www.pexels.com/photo/elegant-portrait-of-a-woman-in-studio-31085325/", photographer: "Amar Preciado",
    category: "face", shot: "head-shoulders", angle: "front", lighting: "dramatic", difficulty: "intermediate",
    tags: ["stock", "studio", "dark-dress", "hand-on-neck", "warm-backdrop", "direct-gaze", "bob"],
    focus: "A hand at the neck pulls the head forward and lengthens the throat; check how the fingers change the jaw line.",
    landmarks: ["Fingers close at the side of the neck, not the front", "The neckline is a soft U", "Backdrop glow frames the head on one side"],
  },
  {
    slug: "stock-hand-on-cheek-lace", title: "Hand on Cheek in Lace",
    description: "A woman in a beige lace dress rests her hand against her cheek, head tilted, against a soft-focus cream backdrop with pale grasses.",
    file: "stock-hand-on-cheek-lace.jpg", page: "https://www.pexels.com/photo/studio-shot-of-posing-fashion-model-18543148/", photographer: "Amar Preciado",
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["stock", "studio", "beige", "lace", "hand-on-cheek", "soft-focus", "tilted-head"],
    focus: "Soft light and lace: keep the lace texture lighter than the skin shadow so the eye reads the fabric.",
    landmarks: ["The fingers press the cheek and tilt the head", "Lace edge shows as a fine repeating pattern", "The backdrop stays almost flat and pale"],
  },
  {
    slug: "stock-seated-pampas-beige", title: "Seated in Beige Tulle with Pampas Grass",
    description: "A woman in a pale beige tulle dress sits in a soft-lit studio beside pampas grass, one hand on her knee, looking toward the camera.",
    file: "stock-seated-pampas-beige.jpg", page: "https://www.pexels.com/photo/studio-shot-of-posing-fashion-model-18543148/", photographer: "Amar Preciado",
    category: "figure", shot: "half-body", angle: "front", lighting: "soft-studio", difficulty: "beginner",
    tags: ["stock", "studio", "beige", "tulle", "seated", "pampas", "soft-focus", "direct-gaze"],
    focus: "Sheer tulle is a light value over a light value; separate the layers by edge softness, not by darker shading.",
    landmarks: ["Tulle layers blur into each other at the hem", "The hand on the knee anchors the pose", "The pampas make a soft, textured background"],
  },
];

/** The stock studio portraits as library rows, credited to their photographer on Pexels. */
export function makeStockModelReferences() {
  return drafts.map(({ focus, landmarks, page, photographer, ...ref }) => {
    const d = defaultNotes(ref.lighting, ref.category);
    return {
      ...ref,
      gender: "woman",
      ageGroup: "young-adult",
      width: dimMap[ref.file]?.[0] ?? 1024,
      height: dimMap[ref.file]?.[1] ?? 1024,
      mediums: both,
      credit: `Photo by ${photographer} · Pexels (Pexels License)`,
      creditUrl: page,
      notes: { focus, landmarks, pencil: d.pencil, watercolor: d.watercolor },
    };
  });
}
