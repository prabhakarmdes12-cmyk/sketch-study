import dims from "./ref-dims.json";
import { defaultNotes } from "./taxonomy";

/**
 * Original study crops/tonal grades of Pexels-licensed photographs. These are edited
 * photographs, not new AI generations and not copies of any premium studio portfolio.
 */
type SoftDraft = {
  slug: string;
  title: string;
  description: string;
  id: string;
  photographer: string;
  sourceSlug: string;
  category: "face" | "figure";
  shot: "close-up" | "head-shoulders" | "half-body";
  angle: "front" | "three-quarter" | "profile";
  lighting: "window" | "dramatic" | "soft-studio" | "warm-ambient";
  difficulty: "beginner" | "intermediate" | "advanced";
  tags: string[];
  focus: string;
  landmarks: string[];
  pencil?: string[];
  watercolor?: string[];
};

const drafts: SoftDraft[] = [
  {
    slug: "atelier-ivory-downturned-gaze",
    title: "Ivory Blouse, Downturned Gaze",
    description: "A quiet head-and-shoulders portrait: ivory lace, dark hair and a pensive downward tilt against a deep green-black ground.",
    id: "10050738", photographer: "Rodion Ivanov", sourceSlug: "young-woman-wearing-white-blouse",
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "dramatic", difficulty: "intermediate",
    tags: ["lace", "downturned-gaze", "dark-background", "ivory", "soft-shadow"],
    focus: "Let the white blouse be the lightest mass, the hair the darkest, and the face sit between. Her downward gaze is carried by the lids, not just the pupils.",
    landmarks: ["The head tilts toward the near shoulder, so the eye line slopes with it", "The upper lids cover the top of the irises", "Dark hair overlaps the cheek and blouse at different depths"],
    pencil: ["Block the entire hair mass with 4B before detailing the face", "Keep the blouse close to paper white with only delicate fold shadows", "Let the jaw dissolve softly into the dark hair"],
    watercolor: ["Lay a dark green-black ground around the silhouette first", "Skin: dilute Yellow Ochre + Rose with a cool halftone under the cheek", "Lace: paper white with sparse cool gray accents"],
  },
  {
    slug: "atelier-knitted-sweater-window",
    title: "Knit Sweater by the Window",
    description: "A seated adult woman in a cream knit sweater, softly side-lit, with hands resting beneath her chin.",
    id: "11446779", photographer: "Ilya Komov", sourceSlug: "a-woman-wearing-a-knitted-sweater",
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "window", difficulty: "beginner",
    tags: ["knit", "seated", "hands", "soft-window-light", "cream"],
    focus: "The hands, sleeves and jaw make one compact gesture. Study the warm window side against a cooler, quieter shadow side.",
    landmarks: ["The wrist bends as the hand props the chin", "The sweater sleeves bunch at the elbows", "The far eye narrows slightly in the three-quarter turn"],
    pencil: ["Draw the head, arms and knees as one envelope before the knit texture", "Use broad HB layers for the soft skin gradation", "A few broken strokes are enough to suggest the sweater"],
    watercolor: ["Keep the cream sweater almost paper white", "Drop Raw Sienna into the lit skin wash and a little Cobalt into the shadow", "Knit shadows: neutral gray in loose, broken marks"],
  },
  {
    slug: "atelier-white-silk-drape",
    title: "White Silk and Cool Shadow",
    description: "An adult woman in a white dress turns away into soft bluish shadow; curling hair and the draped fabric echo one another.",
    id: "12069103", photographer: "Максим", sourceSlug: "woman-in-white-spaghetti-strap-dress-posing-at-the-camera-while-looking-down",
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "window", difficulty: "intermediate",
    tags: ["silk", "fabric-drape", "curls", "cool-shadow", "seated"],
    focus: "Draw the sweep from head through shoulder to folded forearm. The white dress has real values: paper highlights, blue-gray folds and warm reflected light.",
    landmarks: ["The near shoulder turns away while the head turns down", "The forearm crosses the draped dress diagonally", "Hair ringlets echo the S-curve of the pose"],
    pencil: ["Map the whole dress as one light shape before adding folds", "Show satin with crisp narrow highlights and rapid value changes", "Use soft, broken strokes for the hair"],
    watercolor: ["White silk: reserve paper, glaze pale Cobalt with a touch of Rose in fold shadows", "Skin: dilute Raw Sienna + Rose with cooler shadow on the far shoulder", "Let edges of dress and background disappear into each other"],
  },
  {
    slug: "atelier-curly-hair-umber",
    title: "Curly Hair on an Umber Ground",
    description: "A curly-haired adult woman in a dark blouse, with warm highlights emerging from a quiet brown backdrop.",
    id: "15037718", photographer: "Waldir Évora", sourceSlug: "a-woman-in-black-blouse-with-curly-hair",
    category: "face", shot: "head-shoulders", angle: "front", lighting: "dramatic", difficulty: "intermediate",
    tags: ["curly-hair", "warm-umber", "low-key", "dark-blouse", "portrait"],
    focus: "The face, warm curls and blouse share close values. Make the cheek, nose and a handful of curls readable; allow everything else to merge.",
    landmarks: ["The mass of curls extends beyond the skull", "Eyes sit almost halfway between crown and chin", "The warmest light catches the front curl and cheek"],
    pencil: ["Draw hair as a silhouette with lit clumps, not individual ringlets", "Keep the blouse and background close in value", "Save 6B for eye, nostril and hair-gap accents"],
    watercolor: ["Background: a dilute Burnt Umber + Ultramarine neutral", "Hair: Burnt Sienna + Raw Sienna, dropping darks wet-in-wet", "Skin shadows: cooler and deeper than the warm highlight wash"],
  },
  {
    slug: "atelier-through-teal-curtain",
    title: "Face Through a Teal Curtain",
    description: "A contemplative adult woman seen through translucent teal voile in cool window light.",
    id: "19563545", photographer: "Yusuf Çelik", sourceSlug: "face-of-a-woman-behind-a-curtain",
    category: "face", shot: "close-up", angle: "three-quarter", lighting: "window", difficulty: "advanced",
    tags: ["veil", "translucency", "cool-teal", "lost-edges", "atmosphere"],
    focus: "The curtain lowers contrast across the face. Treat the image as overlapping planes: crisp fabric edges in front, softened eyes and mouth behind.",
    landmarks: ["The near eye is clearest; the far eye recedes behind the voile", "Vertical curtain folds divide the face into light and shadow bands", "The bridge of the nose remains readable through translucent fabric"],
    pencil: ["Draw a soft, low-contrast face first", "Add the curtain folds as a separate transparent layer of vertical tone", "Keep one edge sharp and allow the rest to dissolve"],
    watercolor: ["Paint a normal warm face wash and let it dry", "Glaze a very dilute Cobalt + Viridian veil over the face", "Lift selective eye and lip edges where the curtain is thinnest"],
  },
  {
    slug: "atelier-plum-blouse-side-light",
    title: "Plum Blouse in Side Light",
    description: "A woman with long dark hair in a plum blouse, turned gently toward soft indoor daylight.",
    id: "29692131", photographer: "Alexander Mass", sourceSlug: "portrait-of-a-thoughtful-woman-by-window-light",
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "window", difficulty: "beginner",
    tags: ["plum-fabric", "long-hair", "side-light", "natural-light", "soft-focus"],
    focus: "A simple, useful reference for getting the big shapes right. Hair creates one dark mass, the plum sleeve a midtone, and the face the lightest note.",
    landmarks: ["The head turns away from the body's direction", "The near shoulder rises slightly toward the chin", "The hair falls in long straight ribbons behind the neck"],
    pencil: ["Start with three masses: face, hair and blouse", "Use the side light to separate the near and far cheek planes", "Only add strands after the hair mass reads correctly"],
    watercolor: ["Blouse: Quinacridone Rose + Ultramarine, cooled in the shadows", "Warm first wash on face, then one soft Cobalt glaze for the far cheek", "Leave the window-lit cheek as the lightest skin plane"],
  },
  {
    slug: "atelier-dotted-ivory-light",
    title: "Dotted Ivory in Window Light",
    description: "A soft portrait of an adult East Asian woman in a high-necked white dotted dress, one hand raised to her hair.",
    id: "33794585", photographer: "Đan Thy Nguyễn Mai", sourceSlug: "pensive-young-woman-by-a-window-in-soft-light",
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "window", difficulty: "intermediate",
    tags: ["ivory-dress", "raised-hand", "hair", "window-light", "delicate"],
    focus: "The lowered gaze and raised hand make a graceful S-curve. The small dress dots should stay a texture, not become the focal point.",
    landmarks: ["The hand enters from above and touches the hairline", "The far cheek is partly hidden by the dark hair mass", "The eye line tilts down with the head"],
    pencil: ["Draw the hand as a single wedge before splitting the fingers", "Separate black hair from white dress with one clear contour", "Add only a few dress dots after the values are stable"],
    watercolor: ["Keep the ivory dress as paper with very pale Cobalt-gray folds", "Skin: a light Raw Sienna + Rose wash", "Paint the hair as one connected dark, then lift a sheen band"],
  },
  {
    slug: "atelier-auburn-bob-warm",
    title: "Auburn Bob, Warm Evening Room",
    description: "An adult woman with a softly curled auburn bob and a draped cream blouse in warm interior light.",
    id: "36742720", photographer: "Guilherme Simão", sourceSlug: "warm-portrait-of-a-woman-in-elegant-attire",
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "warm-ambient", difficulty: "intermediate",
    tags: ["auburn-hair", "draped-blouse", "warm-light", "portrait", "soft-shadow"],
    focus: "A short bob frames the cheek, while warm light glows on the shoulder and nose. Let the far hair and backdrop blend into one quiet shadow.",
    landmarks: ["The bob rounds around the jaw and ends above the shoulder", "The chin turns toward the near shoulder", "The draped neckline creates soft descending folds"],
    pencil: ["Shape the hair as a rounded wedge, not individual curls", "Keep the visible shoulder a broad light plane", "Lift narrow highlights along the nose and lip"],
    watercolor: ["Hair: Burnt Sienna + Quinacridone Gold, with Ultramarine in the shadows", "Skin: Yellow Ochre + Rose, lightly glazed", "Keep the cream cloth nearly white"],
  },
  {
    slug: "atelier-teal-seated-turn",
    title: "Seated Turn on a Teal Ground",
    description: "A dark-haired woman turns back toward the camera in a softly lit interior with a deep teal wall.",
    id: "39129667", photographer: "Ronger Hashi", sourceSlug: "elegant-woman-posing-in-soft-lighting-indoors",
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "dramatic", difficulty: "intermediate",
    tags: ["seated", "teal-background", "turned-shoulders", "long-hair", "low-key"],
    focus: "The torso faces away and the head turns back: follow the twist through the neck and shoulders. Cool teal behind warm skin makes the face advance.",
    landmarks: ["The near shoulder sits below the chin", "One bent arm forms a triangle against the torso", "The head's centerline curves toward the near eye"],
    pencil: ["Block the seated silhouette and the negative space under the arm", "Keep the teal wall as a middle value, the hair darker", "Choose one sharp cheek edge; let the far shoulder dissolve"],
    watercolor: ["Teal ground: Viridian + Cobalt Blue, softened toward the edges", "Warm skin: Burnt Sienna + Raw Sienna", "Hair: rich Ultramarine + Burnt Umber in one connected wash"],
  },
  {
    slug: "atelier-candlelit-profile",
    title: "Candlelit Turn, Shadow and Amber",
    description: "A quiet adult sitter glances up into warm lamplight against a dark brown interior.",
    id: "39165174", photographer: "Diego Betiato", sourceSlug: "dramatic-portrait-of-woman-in-low-light",
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "dramatic", difficulty: "advanced",
    tags: ["candlelight", "amber", "chiaroscuro", "lost-edges", "film-mood"],
    focus: "The face emerges from brown-black shadow through only a few lit planes. Find the cheekbone, nose bridge and fingers; do not outline the dark side.",
    landmarks: ["The head turns toward the light while the shoulders turn away", "The cheekbone is the brightest facial plane", "The background and hair meet in lost edges"],
    pencil: ["Begin by toning the whole page to a middle gray", "Lift the lit cheek and forehead with a kneaded eraser", "Darken only the eye socket and the shadow side of the nose"],
    watercolor: ["Ground: Burnt Umber + Ultramarine, dark around the figure", "Warm lights: very dilute Quinacridone Gold + Rose", "Preserve three small highlights rather than lighting the whole face"],
  },
  {
    slug: "atelier-floral-dress-window",
    title: "Floral Dress at the Window",
    description: "An adult woman in a floral dress sits at a bright window, framed by a sheer curtain and warm afternoon light.",
    id: "8305926", photographer: "Vika Glitter", sourceSlug: "a-woman-in-floral-dress-sitting-near-the-window",
    category: "figure", shot: "half-body", angle: "front", lighting: "window", difficulty: "intermediate",
    tags: ["floral-dress", "window-light", "seated", "hands", "soft-interior"],
    focus: "A large bright window and a patterned dress compete for attention. Simplify both and make the face the sharpest place.",
    landmarks: ["The raised arms hold the window frame on either side", "The dress pattern follows torso and waist, not a flat grid", "Hardest edge: the near cheek against the dark interior"],
    pencil: ["Mark the window's vertical first to check the pose", "Group the flowers into dark and light clusters, not individual petals", "Keep the lit curtain nearly paper white"],
    watercolor: ["Dress: pale Rose + Sap Green marks over an ivory wash", "Window: reserve the lightest paper, soften the curtain edge", "Skin: Yellow Ochre + a touch of Quinacridone Rose"],
  },
  {
    slug: "atelier-hijab-behind-voile",
    title: "Portrait Behind White Voile",
    description: "An adult woman in a headscarf stands behind pale curtains; the light fabric softens her face and clothing into an atmospheric composition.",
    id: "8748722", photographer: "Anastasia Shuraeva", sourceSlug: "woman-standing-behind-the-white-curtains",
    category: "face", shot: "half-body", angle: "front", lighting: "window", difficulty: "advanced",
    tags: ["headscarf", "voile", "translucency", "high-key", "window-light"],
    focus: "High-key veil study: the curtain is an active layer, not empty white. Let the figure emerge through a few dark contours and a small focal area around the eyes.",
    landmarks: ["The headscarf frames the face in a long oval", "The curtain divides the frame into almost-white vertical bands", "The eye and brow shapes are the clearest features behind the voile"],
    pencil: ["Work from the dark eye and scarf edge outward to the nearly white curtain", "Keep the veil in 2H, never a hard black outline", "Let some face edges disappear completely"],
    watercolor: ["Leave curtain highlights as bare paper", "Figure: dilute neutral gray with a little warm Raw Sienna in the face", "Glaze one pale Cobalt veil over the dry portrait"],
  },
];

const sizeMap = dims as Record<string, number[]>;

export function makeSoftAtelierReferences() {
  return drafts.map(({ focus, landmarks, pencil, watercolor, id, photographer, sourceSlug, ...ref }) => {
    const file = `soft-atelier-${id}.jpg`;
    const [width, height] = sizeMap[file] ?? [1000, 1250];
    const defaults = defaultNotes(ref.lighting, ref.category);
    return {
      ...ref,
      file,
      width,
      height,
      gender: "woman",
      ageGroup: "adult",
      mediums: ["pencil", "watercolor"],
      featured: true,
      tags: ["soft-light-atelier", "edited-stock-photo", ...ref.tags],
      credit: `${photographer} · Pexels License · edited study crop`,
      creditUrl: `https://www.pexels.com/photo/${sourceSlug}-${id}/`,
      notes: {
        focus,
        landmarks,
        pencil: pencil ?? defaults.pencil,
        watercolor: watercolor ?? defaults.watercolor,
      },
    };
  });
}
