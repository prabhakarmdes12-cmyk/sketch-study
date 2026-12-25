import dims from "./ref-dims.json";
import { defaultNotes } from "./taxonomy";

/**
 * Style-study references: license-free photographs chosen to practise the lighting and
 * approach of well-known portrait photographers, plus public-domain portraits by Russian
 * and Indian masters. No copyrighted portfolio images are stored here.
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
const px = (name: string) => `${name} · Pexels (Pexels License)`;
const pxUrl = (slug: string) => `https://www.pexels.com/photo/${slug}/`;
const pd = (artist: string) => `${artist} · Wikimedia Commons (Public domain)`;
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

// Shared approach notes per style family.
const NL_PENCIL = [
  "One soft window means long, gentle gradients: build them with HB–2B layers, not outlines",
  "Keep skin texture: suggest pores and freckles with light stippling over a finished tone",
  "The eye nearest the window gets the brightest catchlight; keep the far eye quieter",
];
const NL_WATER = [
  "First wash very dilute and warm; let the paper do the work in the lit cheek",
  "Drop a cooler mix into the shadow side while the wash is still damp for a soft turn",
  "Add freckles and lashes only after everything is completely dry",
];
const TP_PENCIL = [
  "Block the turban or veil as one big shape before any fold",
  "Describe weathered skin with grouped halftones; draw only the creases that cast a shadow",
  "Beard: lay a mid-tone, then lift light strands with a kneaded eraser",
];
const TP_WATER = [
  "Let saturated cloth carry the colour: one clean wash, then a darker glaze in the fold valleys",
  "Sun-weathered skin: Burnt Sienna + Raw Sienna, deepened with Burnt Umber, cooled with Ultramarine",
  "White beard and cloth: reserve the paper and paint only blue-gray shadows",
];

const drafts: Draft[] = [
  // ---------- Natural window light (study alongside Sean Archer's approach) ----------

  // ---------- Travel portraits of India (study alongside Steve McCurry, Raghu Rai, Raghubir Singh) ----------
  {
    slug: "pushkar-elder-maroon-turban", title: "Pushkar Elder, Maroon Turban",
    description: "A weathered face with a white beard and a patterned maroon turban, looking straight into the lens.",
    file: "tp-pushkar-elder-maroon-turban.jpg", category: "face", shot: "head-shoulders", angle: "front", lighting: "window", gender: "man", ageGroup: "senior", difficulty: "intermediate",
    tags: ["travel-portrait", "india", "turban", "beard", "age-lines", "direct-gaze"],
    credit: px("Aju Bhuvanendran"), creditUrl: pxUrl("elderly-man-in-turban-14684597"),
    focus: "Direct eye contact in open shade: soft light, strong colour and nothing between you and the sitter.",
    landmarks: ["The turban adds almost half a head of height: find the skull underneath first", "Deep brow ridge shadows the eyes", "The beard hides the jaw; place the chin from the nose-to-chin third"],
    pencil: TP_PENCIL, watercolor: TP_WATER,
  },
  {
    slug: "sadhu-ash-and-marigolds", title: "Sadhu with Ash and Marigolds",
    description: "A holy man with an ash-covered face, painted forehead marks, a long gray beard and marigold garlands.",
    file: "tp-sadhu-ash-marigold.jpg", category: "face", shot: "head-shoulders", angle: "front", lighting: "window", gender: "man", ageGroup: "senior", difficulty: "advanced",
    tags: ["ai-generated", "travel-portrait", "india", "sadhu", "beard", "face-paint", "marigold"],
    credit: "Graphite & Wash study model (AI-generated)",
    focus: "Ash flattens the skin's colour, so the form shows through value alone. The orange marigolds are the only strong colour.",
    landmarks: ["Painted marks follow the curve of the forehead", "The beard falls in long strands that part at the chin", "Garlands circle the head like a crown"],
    pencil: TP_PENCIL,
    watercolor: ["Ash-gray skin: Ultramarine + Burnt Sienna, very dilute, over a warm underwash", "Marigolds: Quinacridone Gold with touches of Light Red, dropped in wet", "Beard: reserve paper, paint blue-gray gaps"],
  },
  {
    slug: "sadhu-saffron-turban", title: "Sadhu in a Saffron Turban",
    description: "A bearded holy man in orange robes and a striped turban, looking down in a crowded street.",
    file: "tp-sadhu-orange-turban.jpg", category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "warm-ambient", gender: "man", ageGroup: "senior", difficulty: "intermediate",
    tags: ["travel-portrait", "india", "sadhu", "saffron", "beard", "downward-gaze"],
    credit: px("AJAY KUMAR"), creditUrl: pxUrl("elderly-sadhu-with-a-gray-beard-18798424"),
    focus: "A downward gaze changes everything: the upper lids become wide planes and the brow hides the eyes.",
    landmarks: ["The head tilts forward, so the turban's top plane shows", "Lowered lids follow the eyeball's curve", "Orange cloth reflects warm light into the beard"],
    pencil: TP_PENCIL, watercolor: TP_WATER,
  },
  {
    slug: "red-veil-nose-ring", title: "Red Veil and Gold Nose Ring",
    description: "A woman in a deep red veil with a large gold nose ring and bead necklaces, half in shadow.",
    file: "tp-red-veil-nose-ring.jpg", category: "face", shot: "head-shoulders", angle: "front", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["travel-portrait", "india", "veil", "nose-ring", "jewelry", "rajasthan", "red"],
    credit: px("Virendra Singh"), creditUrl: pxUrl("woman-wearing-a-veil-19124331"),
    focus: "The veil shades the upper face, so the eyes sit in deep halftone while the nose ring catches a hard glint.",
    landmarks: ["The veil's edge crosses the forehead and drops past both cheeks", "The nose ring hangs from the nostril wing and overlaps the lips", "Red cloth throws warm reflected light into the shadows"],
    pencil: TP_PENCIL, watercolor: TP_WATER,
  },

  // ---------- Staged, cinematic scenes ----------

  // ---------- Fine-art beauty (study alongside Kseniya Vetrova, Katerina Plotnikova) ----------

  // ---------- Public-domain Russian masters ----------
  {
    slug: "kramskoi-unknown-woman", title: "Ivan Kramskoi, Portrait of an Unknown Woman, 1883",
    description: "The famous painting of a woman in a dark fur-trimmed coat and feathered hat, seated in an open carriage on a wintry St Petersburg street.",
    file: "pdm-kramskoi-unknown-woman.jpg", category: "face", shot: "half-body", angle: "three-quarter", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["russian-masters", "painting", "public-domain", "kramskoi", "fur", "hat", "winter"],
    credit: pd("Ivan Kramskoi (1837–1887)"), creditUrl: commons("Kramskoy_Portrait_of_a_Woman.jpg"),
    focus: "A dark figure against a pale, misty city: the silhouette reads instantly. The gaze looks down at the viewer from the carriage.",
    landmarks: ["The head tilts slightly back; the eyes look down past the cheek", "Hat, hair and coat form one dark shape", "The background is high-key and soft-edged"],
    watercolor: ["Pale, cool background washes first: Cobalt + a touch of Rose and Ochre", "Coat and hat: Ultramarine + Burnt Umber, with lifted highlights on satin ribbon", "Face: small, warm and precise against the dark"],
  },
  {
    slug: "kramskoi-leo-tolstoy", title: "Ivan Kramskoi, Portrait of Leo Tolstoy, 1873",
    description: "Tolstoy seated in a dark smock, hands folded, with an intense direct gaze against a brown ground.",
    file: "pdm-kramskoi-tolstoy.jpg", category: "figure", shot: "half-body", angle: "front", lighting: "dramatic", gender: "man", ageGroup: "adult", difficulty: "advanced",
    tags: ["russian-masters", "painting", "public-domain", "kramskoi", "beard", "direct-gaze", "hands"],
    credit: pd("Ivan Kramskoi (1837–1887)"), creditUrl: commons("Ivan_Nikolayevich_Kramskoi_-_Portrait_of_Leo_Tolstoy_(1873).jpg"),
    focus: "Two light areas in a dark picture: the face and the hands. Everything else is kept quiet so the gaze dominates.",
    landmarks: ["Deep-set eyes under a heavy brow", "The beard widens the lower face", "Hands rest together low in the frame"],
  },
  {
    slug: "repin-mussorgsky", title: "Ilya Repin, Portrait of Modest Mussorgsky, 1881",
    description: "Repin's loose, vivid portrait of the composer in a green robe with a crimson collar, painted days before his death.",
    file: "pdm-repin-mussorgsky.jpg", category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "window", gender: "man", ageGroup: "adult", difficulty: "advanced",
    tags: ["russian-masters", "painting", "public-domain", "repin", "brushwork", "beard", "expression"],
    credit: "Ilya Repin (1844–1930) · photo Pierre André Leclercq · Wikimedia Commons (Public domain)", creditUrl: commons("Moscou,_galerie_Tretiakov_Mussorgsky_by_Ilya_Repin.jpg"),
    focus: "Fast, confident brushwork on a light ground. Repin states the head with broken strokes and leaves the robe almost unfinished.",
    landmarks: ["Tousled hair breaks the skull's outline", "Eyes look away and up", "Crimson collar against green robe: a complementary pair"],
    watercolor: ["Light bluish ground first, left to dry", "Face in warm broken strokes; let brushmarks show", "Robe: loose Viridian + Burnt Sienna, collar in Alizarin"],
  },
  {
    slug: "repin-pavel-tretyakov", title: "Ilya Repin, Portrait of Pavel Tretyakov, 1883",
    description: "The collector seated in his gallery, arms crossed, turned in near-profile before gilt-framed paintings.",
    file: "pdm-repin-tretyakov.jpg", category: "figure", shot: "half-body", angle: "three-quarter", lighting: "window", gender: "man", ageGroup: "adult", difficulty: "advanced",
    tags: ["russian-masters", "painting", "public-domain", "repin", "hands", "seated", "crossed-arms"],
    credit: pd("Ilya Repin (1844–1930)"), creditUrl: commons("Ilja_Jefimowitsch_Repin_-_Portrait_of_Pavel_Mikha%C3%AFlovitch_Tr%C3%A9tiakov.jpg"),
    focus: "The long, pale hand against a black coat is the painting's second portrait. Study its tapering fingers and the bend at each knuckle.",
    landmarks: ["Arms cross at the chest; one hand rests on the opposite sleeve", "The head turns away from the body's direction", "Gold frames behind are suggested, not detailed"],
  },
  {
    slug: "serov-yermolova", title: "Valentin Serov, Portrait of Maria Yermolova, 1905",
    description: "The actress standing full length in a black dress in an empty gray room, seen from slightly below.",
    file: "pdm-serov-yermolova.jpg", category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["russian-masters", "painting", "public-domain", "serov", "full-body", "black-dress", "silhouette"],
    credit: pd("Valentin Serov (1865–1911)"), creditUrl: commons("Yermolova.jpg"),
    focus: "A monumental silhouette: the low viewpoint and long black dress make the figure a single tall shape. Almost no colour is needed.",
    landmarks: ["The dress forms a column that widens into a train", "Hands clasp low at the waist", "The head is small and high in the frame, seen from below"],
    watercolor: ["Gray room: Ultramarine + Burnt Sienna in pale washes", "Dress: one rich dark, with only two or three lifted folds", "Keep the face small and simple"],
  },
  {
    slug: "tropinin-lacemaker", title: "Vasily Tropinin, The Lacemaker, 1823",
    description: "A young lacemaker looks up from her work with a slight smile, bobbins in hand.",
    file: "pdm-tropinin-lacemaker.jpg", category: "figure", shot: "half-body", angle: "three-quarter", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["russian-masters", "painting", "public-domain", "tropinin", "hands", "smile", "work"],
    credit: pd("Vasily Tropinin (1776–1857)"), creditUrl: commons("Tropinin_lacemaker.jpg"),
    focus: "A glance over the shoulder with busy hands: head, shoulders and hands each turn a different way.",
    landmarks: ["The head turns toward the viewer while the body faces the work", "Fingers hold the bobbins delicately; note each knuckle's angle", "Soft light from the upper left models the face and forearm"],
  },

  // ---------- Public-domain Indian masters ----------
  {
    slug: "ravi-varma-maharashtrian-lady", title: "Raja Ravi Varma, The Maharashtrian Lady",
    description: "A woman in a red-and-gold sari carries a tray of fruit, painted in Ravi Varma's blend of Indian subject and European oil technique.",
    file: "pdm-ravi-varma-maharashtrian.jpg", category: "figure", shot: "half-body", angle: "three-quarter", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["indian-masters", "painting", "public-domain", "ravi-varma", "sari", "fruit", "jewelry"],
    credit: pd("Raja Ravi Varma (1848–1906)"), creditUrl: commons("Raja_Ravi_Varma,_The_Maharashtrian_Lady.jpg"),
    focus: "Study how the sari wraps the figure: the drape runs diagonally from hip to shoulder, and gold borders describe every turn of the cloth.",
    landmarks: ["The raised arm supports the tray at shoulder height", "The sari's border traces a long S-curve", "Jewelry at the ear, nose, neck and wrist gives small bright accents"],
    watercolor: ["Sari: Alizarin Crimson + Burnt Sienna, borders in Quinacridone Gold", "Skin: Burnt Sienna + Raw Sienna, cooled with Ultramarine in shadow", "Background foliage: loose Sap Green + Burnt Sienna washes"],
  },
  {
    slug: "lala-deen-dayal-portrait", title: "Raja Lala Deen Dayal, Studio Portrait",
    description: "A 19th-century photograph of the pioneering Indian photographer in a white turban, with a full gray beard, seen in near-profile.",
    file: "pdm-deen-dayal-portrait.jpg", category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", gender: "man", ageGroup: "senior", difficulty: "intermediate",
    mediums: ["pencil"],
    tags: ["indian-masters", "archival-photograph", "public-domain", "turban", "beard", "19th-century"],
    credit: pd("Lala Deen Dayal studio"), creditUrl: commons("Raja_Lala_Deen_Dayal.jpg"),
    focus: "A large white turban above a dark coat: three clear value shapes. The near-profile shows the nose, brow and beard line cleanly.",
    landmarks: ["The turban's bulk sits well back from the forehead", "The beard follows the jaw and squares off below the chin", "The ear is partly covered by the turban's lower edge"],
  },
  {
    slug: "ravi-varma-shakuntala", title: "Raja Ravi Varma, Shakuntala, 1870",
    description: "Shakuntala bends as if to pull a thorn from her foot, but is really stealing a glance back for Dushyanta - her companions and the forest behind her.",
    file: "pdm-ravi-varma-shakuntala.jpg", category: "figure", shot: "full-body", angle: "three-quarter", lighting: "hard-sun", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["indian-masters", "painting", "public-domain", "ravi-varma", "forest", "mythology", "sari"],
    credit: pd("Raja Ravi Varma (1848–1906)"), creditUrl: commons("Ravi_Varma-Shakuntala_stops_to_look_back.jpg"),
    focus: "One pose doing two things: the body bends to the foot while the head turns back. Keep the S-curve from the raised shoulder through the waist to the planted foot.",
    landmarks: ["The head turns far further than the shoulders - the neck must show it", "The arm reaching down makes a long triangle against the thigh", "The sari's gold border follows the bend and tells you where the form turns"],
    watercolor: ["Sari: warm Vermilion + Burnt Sienna, borders lifted to the paper white", "Forest: Sap Green + a little Burnt Sienna, kept loose behind the figure", "Skin in sun: Raw Sienna wash, cooler shadow under the jaw and arm"],
  },
  {
    slug: "ravi-varma-shakuntala-thoughts", title: "Raja Ravi Varma, Shakuntala Lost in Thoughts, 1901",
    description: "Shakuntala seated under a palmyrah tree, lost in contemplation - a sun-bleached landscape with a tiny hermit in the middle distance setting the scale.",
    file: "pdm-ravi-varma-shakuntala-thoughts.jpg", category: "figure", shot: "scene", angle: "three-quarter", lighting: "hard-sun", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["indian-masters", "painting", "public-domain", "ravi-varma", "landscape", "mythology", "sari"],
    credit: pd("Raja Ravi Varma (1848–1906)"), creditUrl: commons("Raja_Ravi_Varma,_Shakuntala_lost_in_thoughts_(1901).jpg"),
    focus: "One light key runs the whole picture: the near grass, the seated figure and the far hills are the same sun drained by distance. Study how saturation falls as shapes recede.",
    landmarks: ["The gold-yellow sari is the brightest warm mass in the frame", "The palmyrah trunk frames her on one side; the horizon sits low", "The staff-bearing hermit is tiny - use him to check your scale"],
    watercolor: ["Hills: one very dilute wash, barely tinted - let the paper stay light", "Sari: New Gamboge + a touch of Burnt Sienna, glazed twice only in the folds", "Near grass: Sap Green dragged dry over textured paper"],
  },
  {
    slug: "ravi-varma-kadambari", title: "Raja Ravi Varma, Kadambari",
    description: "A lady named Kadambari seated with a sitar, painted by Ravi Varma with his brother C. Raja Raja Varma - a quiet interior in warm light.",
    file: "pdm-ravi-varma-kadambari.jpg", category: "figure", shot: "half-body", angle: "three-quarter", lighting: "warm-ambient", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["indian-masters", "painting", "public-domain", "ravi-varma", "music", "sitar", "jewelry"],
    credit: pd("Raja Ravi Varma (1848–1906)"), creditUrl: commons("Raja_Ravi_Varma,_Kadambari.jpg"),
    focus: "The sitar cuts a long diagonal across the body - block that instrument in first, then let the hands and the face arrive on top of it.",
    landmarks: ["The neck of the sitar points out of the frame and sets the composition's angle", "Both hands sit on the strings: simple wedge shapes before any finger detail", "Jewelry at the ear and neck gives the small bright accents against warm skin"],
    watercolor: ["Background: one warm Burnt Sienna + Ultramarine wash, kept dark and simple", "Sari: rich crimson glazes, deeper in the fold valleys", "Skin: Raw Sienna with a cool reflected edge along the shadow side"],
  },
];

const dimMap = dims as Record<string, number[]>;

export function makeMastersReferences() {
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
