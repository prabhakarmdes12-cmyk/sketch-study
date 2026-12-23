import dims from "./ref-dims.json";
import { defaultNotes } from "./taxonomy";

/**
 * Original AI-generated portraits. Each borrows the pose, light or palette of a painter,
 * not a specific painting's sitter. None of them shows a real person.
 */
type PaintedDraft = {
  slug: string;
  title: string;
  description: string;
  after: string;
  category: "face" | "figure";
  shot: "head-shoulders" | "half-body" | "full-body";
  angle: "front" | "three-quarter" | "profile";
  lighting: "butterfly" | "window" | "soft-studio" | "dramatic" | "warm-ambient";
  ageGroup?: "young-adult";
  difficulty: "beginner" | "intermediate" | "advanced";
  tags: string[];
  focus: string;
  landmarks: string[];
  watercolor: string[];
};

const drafts: PaintedDraft[] = [
  {
    slug: "painted-indigo-turban", title: "Indigo Turban and Pearl", after: "Vermeer",
    description: "A Senegalese woman glances back over her shoulder in an indigo and ochre headwrap, with one pearl catching the light.",
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "window", ageGroup: "young-adult", difficulty: "intermediate",
    tags: ["senegalese", "headwrap", "pearl", "over-the-shoulder"],
    focus: "The back faces us while the face turns round, so the twist happens in the neck. Keep the pearl as the only near-white accent.",
    landmarks: ["The chin sits almost directly over the near shoulder", "The pearl hangs level with the mouth", "The wrap's tail continues the line of the back"],
    watercolor: ["Wrap: Ultramarine + a little Burnt Umber, bands in Yellow Ochre", "Skin: Burnt Sienna + Ultramarine, keeping cool light on the cheek", "Ground: Burnt Umber + Ultramarine, darkest behind the lit cheek"],
  },
  {
    slug: "painted-kerala-veena", title: "Kerala Musician with Veena", after: "Raja Ravi Varma",
    description: "A woman in an ivory and gold Kerala sari plays by a window, jasmine in her hair, eyes lowered to the strings.",
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "window", difficulty: "advanced",
    tags: ["indian", "kerala", "sari", "musician", "hands", "jasmine"],
    focus: "The long neck of the instrument is the main diagonal and both hands sit on it. Place that line first and measure the figure from it. The instrument itself is simplified, so check a real veena before drawing its details.",
    landmarks: ["The gaze falls on the left hand", "The gold border crosses the torso against the instrument", "Elbow, knee and jasmine form a large triangle"],
    watercolor: ["Sari: leave paper white, shade with diluted Raw Sienna + Cobalt", "Border: Yellow Ochre, then Burnt Sienna in the folds", "Blouse: Quinacridone Violet + Ultramarine"],
  },
  {
    slug: "painted-celadon-kimono", title: "Celadon Kimono and Cranes", after: "Whistler",
    description: "A Japanese woman stands in a trailing celadon kimono lined with apricot, before a faded screen of cranes.",
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", difficulty: "advanced",
    tags: ["japanese", "kimono", "cranes", "fan", "drapery"],
    focus: "The robe makes one long S-curve from collar to train. Keep the screen in a narrow value range so the apricot lining stays the brightest note.",
    landmarks: ["Head to floor is about seven heads, not counting the train", "The back of the collar stands away from the neck", "The hands meet at the waist, holding the fan"],
    watercolor: ["Robe: Viridian + a touch of Burnt Sienna, much diluted", "Lining: Cadmium Orange + Yellow Ochre", "Screen: one warm grey wash, cranes lifted out"],
  },
  {
    slug: "painted-emerald-gown", title: "Emerald Gown in Profile", after: "Sargent",
    description: "A Black woman with cropped hair stands in emerald velvet, head in clean profile, fingertips resting on a marble table.",
    category: "figure", shot: "full-body", angle: "profile", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["black-woman", "gown", "velvet", "standing-pose", "neck-and-shoulders"],
    focus: "The body faces us while the head turns to the side, which lengthens the neck. Velvet is darkest where it faces you and light along its edges.",
    landmarks: ["The supporting arm runs straight from shoulder to table", "The waist seam sits under three heads down", "The hem spreads to about twice the shoulder width"],
    watercolor: ["Gown: Viridian + Alizarin Crimson for the darks, purer Viridian on the sheen", "Skin: Burnt Sienna, then Burnt Umber + Ultramarine", "Ground: Raw Umber, lighter behind the profile"],
  },
  {
    slug: "painted-copper-hair", title: "Copper Hair and Honeysuckle", after: "Rossetti",
    description: "A freckled Scottish woman lowers her eyes and gathers a lock of copper hair, in sea-green velvet beside honeysuckle.",
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "window", ageGroup: "young-adult", difficulty: "advanced",
    tags: ["scottish", "red-hair", "freckles", "hands", "velvet", "flowers"],
    focus: "Orange hair against blue-green velvet is the whole colour idea. Mass the hair into five or six ribbons before drawing any strands.",
    landmarks: ["Lowered lids form two downward arcs", "The raised hand sits level with the mouth", "The hair is more than twice the width of the face"],
    watercolor: ["Hair: Burnt Sienna + Cadmium Orange, darks in Burnt Umber", "Velvet: Viridian + Ultramarine, lifting the sheen", "Skin: pale Raw Sienna + Rose; freckles last, on dry paper"],
  },
  {
    slug: "painted-persian-pomegranate", title: "Persian Pomegranate", after: "Persian court portraiture",
    description: "A Persian woman faces us squarely in a teal veil and embroidered rose coat, an opened pomegranate in her hands.",
    category: "face", shot: "half-body", angle: "front", lighting: "butterfly", difficulty: "beginner",
    tags: ["persian", "veil", "pomegranate", "hands", "direct-gaze", "symmetry"],
    focus: "Almost perfect symmetry makes this ideal for practising a frontal head. Look for the small shadow directly under the nose.",
    landmarks: ["Brow, nose and mouth are centred on one axis", "The veil frames the face as a tall arch", "The fruit is about as wide as the face"],
    watercolor: ["Veil and wall: Phthalo Turquoise, greyed for the wall", "Coat: Quinacridone Rose + Burnt Sienna", "Seeds: Alizarin Crimson, leaving tiny paper highlights"],
  },
  {
    slug: "painted-ethiopian-netela", title: "White Netela", after: "Zurbarán",
    description: "An Ethiopian woman steps forward in a white cotton shawl with a woven red border, bright against near-black.",
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "dramatic", difficulty: "intermediate",
    tags: ["ethiopian", "white-cloth", "drapery", "standing-pose"],
    focus: "Shade the white cloth with only three greys. The red border is your guide to how the fabric travels round the body.",
    landmarks: ["The front foot sits below the leading hand", "The cloth swings back to twice the body's width", "The border falls as one unbroken curve"],
    watercolor: ["Cloth: bare paper, shadows in Cobalt + Burnt Sienna", "Border: Cadmium Red + Alizarin Crimson, touches of ochre", "Ground: Ultramarine + Burnt Umber in two strong washes"],
  },
  {
    slug: "painted-quechua-candle", title: "Quechua Candlelight", after: "Georges de La Tour",
    description: "A Quechua woman shelters a candle in her hands. The flame lights her face from below and warms a magenta shawl.",
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "warm-ambient", difficulty: "advanced",
    tags: ["quechua", "andean", "candlelight", "hands", "braids"],
    focus: "Light from below reverses the usual shadows: the chin and lower cheek are bright and the brow falls away. Every value depends on distance from the flame.",
    landmarks: ["The candle sits below the outer eye", "Both braids lead down towards the hands", "The hat brim fades out before its edge"],
    watercolor: ["First wash: Yellow Ochre glow spreading from the flame", "Shawl: Quinacridone Magenta + Ultramarine", "Darks: Burnt Umber + Ultramarine, softened into the face"],
  },
  {
    slug: "painted-hanbok-moon-jar", title: "Hanbok and Moon Jar", after: "quiet Korean interiors",
    description: "A Korean woman sits on the floor in an ivory jacket and persimmon skirt, beside a large white moon jar.",
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "window", ageGroup: "young-adult", difficulty: "beginner",
    tags: ["korean", "hanbok", "seated-pose", "still-life", "negative-space"],
    focus: "Two round shapes, skirt and jar, share a large empty wall. Judge the spaces between them as carefully as the forms.",
    landmarks: ["The head sits above the middle of the skirt", "The jar's rim is level with the waist", "The skirt spreads to just over four heads wide"],
    watercolor: ["Skirt: Cadmium Orange + Burnt Sienna", "Wall: Cobalt + Rose + a little ochre, very dilute", "Jar: paper white, one soft grey turning shadow"],
  },
  {
    slug: "painted-mongolian-profile", title: "Steppe Profile", after: "Piero della Francesca",
    description: "A Mongolian woman in strict profile against a pale sky, with a silver, coral and turquoise headdress over a deep blue deel.",
    category: "face", shot: "head-shoulders", angle: "profile", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["mongolian", "headdress", "jewelry", "landscape"],
    focus: "A pure profile in the manner of a Renaissance medal. Draw the edge from hairline to collar as one line, then simplify the silver into three values.",
    landmarks: ["The nose, lips and chin step back in even stages", "The headdress adds half a head of height", "The ear sits behind the hanging chains"],
    watercolor: ["Sky: very pale Cobalt, warmed at the horizon", "Deel: Ultramarine + a touch of Alizarin", "Beads: Cadmium Red and Cobalt Turquoise, each with one highlight"],
  },
];

const dimMap = dims as Record<string, number[]>;

export function makePaintedPoseReferences() {
  return drafts.map(({ focus, landmarks, watercolor, after, tags, ageGroup, ...ref }) => {
    const file = `${ref.slug}.jpg`;
    const defaults = defaultNotes(ref.lighting, ref.category);
    const [width, height] = dimMap[file];
    return {
      ...ref,
      file,
      width,
      height,
      gender: "woman",
      ageGroup: ageGroup ?? "adult",
      mediums: ["pencil", "watercolor"],
      tags: ["painted-pose", "ai-generated", ...tags],
      credit: `Graphite & Wash study model (AI-generated) · pose and light inspired by ${after}`,
      // Generated here, so there is no source page to link.
      creditUrl: null,
      featured: true,
      notes: { focus, landmarks, pencil: defaults.pencil, watercolor },
    };
  });
}
