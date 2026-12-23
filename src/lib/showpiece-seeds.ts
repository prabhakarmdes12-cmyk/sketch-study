import dims from "./ref-dims.json";
import { defaultNotes } from "./taxonomy";

/**
 * Original AI-generated references built to make a finished drawing stand out online:
 * one clear idea, a strong silhouette and unusual light. None of them shows a real person.
 */
type ShowpieceDraft = {
  slug: string;
  title: string;
  description: string;
  category: "face" | "figure" | "hands" | "turnaround";
  shot: "close-up" | "head-shoulders" | "half-body" | "full-body" | "sheet";
  angle: "front" | "three-quarter" | "profile" | "lost-profile" | "multi";
  lighting: "split" | "butterfly" | "hard-sun" | "golden-hour" | "window" | "dramatic" | "warm-ambient";
  gender: "woman" | "man";
  ageGroup: "adult" | "senior";
  difficulty: "beginner" | "intermediate" | "advanced";
  tags: string[];
  focus: string;
  landmarks: string[];
  pencil?: string[];
  watercolor: string[];
};

const drafts: ShowpieceDraft[] = [
  {
    slug: "showpiece-madhubani-window", title: "The Madhubani Painter",
    description: "A woman in a mustard sari paints a red fish on a clay pot, marigolds in her hair and soft window light on her profile.",
    category: "figure", shot: "half-body", angle: "profile", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["indian", "bihar", "madhubani", "sari", "hands", "artist-at-work", "warm-palette"],
    focus: "The gaze, the brush and the fish form one line. Place those three points first, then hang the head, arm and pot on them.",
    landmarks: ["The brow, nose and chin make one clean profile against the pale wall", "The brush hand sits level with the rim of the pot", "The sari border runs from the shoulder to the lap and shows how the body turns"],
    pencil: ["Draw the profile and the pot as two simple outlines before any pattern", "Keep the wall almost white so the face edge stays the sharpest line", "Suggest the border motifs near the hand and let them fade towards the lap"],
    watercolor: ["Sari: Quinacridone Gold + Yellow Ochre, with Burnt Sienna in the folds", "Pot: Burnt Sienna + Light Red, darker on the side away from the window", "Marigolds: small dots of Cadmium Orange, left loose at the edges"],
  },
  {
    slug: "showpiece-amber-turnaround", title: "Amber and Turquoise Turnaround",
    description: "One woman in a saffron coat seen from the front, in three-quarter, in profile and from behind, under a warm key and a turquoise rim light.",
    category: "turnaround", shot: "sheet", angle: "multi", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["turnaround", "rim-light", "colour-light", "proportions", "embroidery"],
    focus: "Rule one line each for the eyes, nose base and chin across all four heads. The silver comb changes shape between views, so choose one version and keep it.",
    landmarks: ["The ear moves towards the middle of the head as it turns to profile", "The bun is hidden from the front and widest from behind", "The turquoise edge stays on the right in every view"],
    watercolor: ["Ground: Dioxazine Violet + Burnt Umber, one even wash", "Coat: New Gamboge, then Burnt Sienna in the folds", "Rim: lay Cobalt Turquoise first and paint the hair up to it"],
  },
  {
    slug: "showpiece-hands-and-wren", title: "Gold Leaf and a Wren",
    description: "An old craftsman's hands, flecked with gold leaf, close around a small wren.",
    category: "hands", shot: "close-up", angle: "front", lighting: "window", gender: "man", ageGroup: "senior", difficulty: "advanced",
    tags: ["hands", "elder", "bird", "gold-leaf", "wrinkles"],
    focus: "The hands form a nest: two big curved shapes around one dark hollow. Draw that hollow first, then the bird, then each finger as a simple cylinder.",
    landmarks: ["The two thumbs cross directly above the wren", "The fingers interlock and step down in three rows", "The bird's eye is the smallest, sharpest dark"],
    pencil: ["Block the hands as two mittens before you separate the fingers", "Shade each finger as a cylinder, then add only the main creases", "Leave the gold as clean paper with a hard dark edge"],
    watercolor: ["Skin: Raw Sienna + Burnt Sienna, cooled with Cobalt on the right", "Creases: Burnt Umber with a rigger, on dry paper", "Gold: Yellow Ochre with paper-white sparks, or real gold gouache"],
  },
  {
    slug: "showpiece-henna-lotus", title: "Henna Hands and Lotus Flame",
    description: "Two hennaed hands cup a glowing lotus above dark water, with gold bangles and saffron silk.",
    category: "hands", shot: "close-up", angle: "front", lighting: "warm-ambient", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["hands", "indian", "henna", "lotus", "candlelight", "symmetry"],
    focus: "The flower is the light source, so the palms facing it are brightest and the wrists fall away. Add henna last, bending each motif around the form.",
    landmarks: ["The thumbs frame the flower on both sides", "The fingertips meet at the lowest point", "The wrists rise and separate like a V"],
    pencil: ["Draw both hands as one bowl shape first", "Keep the flame as the only pure white", "Fade the henna where the hand turns into shadow"],
    watercolor: ["Glow: New Gamboge wet-in-wet, spreading from the flame", "Petals: Quinacridone Rose, thinner near the light", "Ground: Burnt Umber + Ultramarine, two rich washes"],
  },
  {
    slug: "showpiece-winter-falconer", title: "The Winter Falconer",
    description: "A Kazakh falconer stands in blue snow light, cloak lifting, with a golden eagle opening its wings on his glove.",
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "dramatic", gender: "man", ageGroup: "adult", difficulty: "advanced",
    tags: ["kazakh", "eagle", "cloak", "costume", "snow", "heroic-pose"],
    focus: "Cloak and wings make one big diagonal that rises to the upper right. Fill the whole silhouette in one dark tone and check that it reads before adding embroidery.",
    landmarks: ["The glove sits just below chin height", "The eagle's body is about as tall as the man's head and hat together", "The boots stand wide apart under the coat"],
    watercolor: ["Sky and snow: Cobalt + a little Rose, leaving warm paper lights", "Coat: Indigo + Burnt Umber", "Embroidery and feathers: Burnt Sienna and Yellow Ochre, on dry paper"],
  },
  {
    slug: "showpiece-pearl-underwater", title: "Pearl Gown Underwater",
    description: "A woman drifts below the surface in an ivory gown that opens like a jellyfish, crossed by ripples of sunlight.",
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["filipino", "underwater", "gown", "drapery", "caustics", "movement"],
    focus: "A long S-curve runs from the floating hair to the foot. The dress has countless edges: keep about ten and lose the rest in the water.",
    landmarks: ["The arms slope in one line from hand to hand", "The skirt opens from a narrow waist to over four heads wide", "One foot shows and the other is lost in the fabric"],
    watercolor: ["Water: Phthalo Turquoise + Indigo, darker towards the bottom", "Gown: bare paper with Raw Sienna and pale Cobalt shadows", "Light rays: lift with a damp flat brush before the wash dries"],
  },
  {
    slug: "showpiece-crimson-leap", title: "Crimson Leap",
    description: "A dancer hangs above white dunes, her red dress thrown out like wings against a deep blue sky.",
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "hard-sun", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["dancer", "movement", "gesture", "line-of-action", "silk", "dunes"],
    focus: "Red, blue and white, with one silhouette. Start with a single line from the pointed foot to the raised hand. The cast shadow is simplified, so check its shape against your own figure.",
    landmarks: ["The supporting line drops straight from chest to lower foot", "The back foot reaches hip height", "The two wings of cloth are different sizes"],
    pencil: ["Do three 30-second gestures before the long drawing", "Fill the dress as one mid-dark shape", "Keep the shadow on the sand sharp and flat"],
    watercolor: ["Sky: Ultramarine + Phthalo Blue, graded to the horizon", "Dress: Pyrrol Scarlet, with Alizarin Crimson in the folds", "Sand: bare paper, with a cool violet shadow"],
  },
  {
    slug: "showpiece-braided-crown-dusk", title: "Braided Crown at Dusk",
    description: "Seen from behind, a crown of braids threaded with gold wire and small white flowers, with the last sun running along the cheek.",
    category: "face", shot: "head-shoulders", angle: "lost-profile", lighting: "golden-hour", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["black-woman", "braids", "flowers", "back-view", "rim-light", "neck-and-shoulders"],
    focus: "A lost profile is all about skull, ear and jaw. The thin gold edge on the cheek tells the whole story of the face, so guard it.",
    landmarks: ["The ear sits near the middle of the visible head", "Only the lashes and the edge of the lips break the cheek line", "The neck flows into the far shoulder in one curve"],
    watercolor: ["Sky: Cobalt Violet + Rose, wet-in-wet", "Rim: reserve Cadmium Yellow and Orange before the darks", "Hair: Ultramarine + Burnt Umber, flowers left as paper"],
  },
  {
    slug: "showpiece-silver-moths", title: "Silver Hair and Luna Moths",
    description: "A silver-haired woman in her seventies wears pale green luna moths like jewels, against a midnight green ground.",
    category: "face", shot: "head-shoulders", angle: "front", lighting: "butterfly", gender: "woman", ageGroup: "senior", difficulty: "advanced",
    tags: ["elder", "silver-hair", "moths", "silk", "direct-gaze"],
    focus: "Frontal light flattens wrinkles, so describe age with planes: eye sockets, cheekbones and the folds beside the mouth. Keep lines few and light.",
    landmarks: ["The hair adds about half a head above the brow", "A small shadow sits directly under the nose", "The four moths make an uneven diamond around the face"],
    watercolor: ["Moths: Viridian + Lemon Yellow, very dilute", "Hair: paper white with Payne's Grey ribbons", "Ground: Viridian + Alizarin Crimson, mixed almost to black"],
  },
  {
    slug: "showpiece-split-indigo-amber", title: "Amber and Cobalt",
    description: "A man faces us squarely, amber light on one side of his face and cobalt on the other, above a pleated indigo collar.",
    category: "face", shot: "head-shoulders", angle: "front", lighting: "split", gender: "man", ageGroup: "adult", difficulty: "beginner",
    tags: ["south-sudanese", "colour-light", "symmetry", "direct-gaze", "low-key"],
    focus: "This is a two-colour version of split light: each side is lit and the centre of the face stays dark. Paint the warm side, the cool side and the dark core as three shapes.",
    landmarks: ["The dark core runs down the forehead, nose and chin", "The ears align with the brow and the base of the nose", "Collar pleats fan out from the pit of the neck"],
    watercolor: ["Warm side: Quinacridone Gold + Burnt Sienna", "Cool side: Cobalt Blue, straight from the pan", "Core: Burnt Umber + Ultramarine, softened into both sides"],
  },
  {
    slug: "showpiece-jaali-light", title: "Jaali Light",
    description: "Sun through a carved Rajasthani screen scatters stars across a woman's face and vermilion veil. One lands exactly on her eye.",
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "hard-sun", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["indian", "rajasthani", "veil", "pattern-light", "nose-ring", "direct-gaze"],
    focus: "The stars bend with the face, so they work like contour lines. Finish the shadowed head first, then lift or reserve the light shapes over it.",
    landmarks: ["The lit eye is the brightest and sharpest point", "Stars shrink and tilt as the cheek turns away", "The nose ring overlaps the corner of the mouth"],
    pencil: ["Model the whole face as if it sat in shadow", "Lift the stars out with a kneaded eraser", "Sharpen only the shapes around the lit eye"],
    watercolor: ["Mask the stars, or plan them as reserved paper", "Shadow skin: Burnt Sienna + Ultramarine", "Veil: Pyrrol Scarlet, with Alizarin Crimson in the shade"],
  },
];

const dimMap = dims as Record<string, number[]>;

export function makeShowpieceReferences() {
  return drafts.map(({ focus, landmarks, pencil, watercolor, tags, ...ref }) => {
    const file = `${ref.slug}.jpg`;
    const [width, height] = dimMap[file];
    return {
      ...ref,
      file,
      width,
      height,
      mediums: ["pencil", "watercolor"],
      tags: ["showpiece", "ai-generated", ...tags],
      credit: "Graphite & Wash study model (AI-generated)",
      // Generated here, so there is no source page to link.
      creditUrl: null,
      featured: true,
      notes: { focus, landmarks, pencil: pencil ?? defaultNotes(ref.lighting, ref.category).pencil, watercolor },
    };
  });
}
