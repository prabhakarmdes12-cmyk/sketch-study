import dims from "./ref-dims.json";
import { defaultNotes } from "./taxonomy";

/**
 * Drawn and painted editions of AI-generated Graphite & Wash references. The first eight are digital
 * re-renderings of the base image. Those marked `redrawn` were made again by an image generator from
 * it. The source slug links back to the base image.
 */
type InterpretationDraft = {
  slug: string;
  title: string;
  description: string;
  file: string;
  originalSlug: string;
  originalTitle: string;
  redrawn?: boolean;
  category: "face" | "figure" | "hands";
  shot: "close-up" | "head-shoulders" | "half-body" | "full-body" | "sheet";
  angle: "front" | "three-quarter" | "multi";
  lighting: "warm-ambient" | "butterfly" | "soft-studio" | "hard-sun" | "rembrandt" | "golden-hour" | "dramatic" | "window";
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
  {
    slug: "charcoal-edition-naina",
    title: "Naina · Charcoal Drawing",
    description: "The Charcoal Light portrait as a finished charcoal drawing on warm paper: rubbed midtones, black hair and a shawl that opens into loose strokes.",
    file: "edition-naina-charcoal.jpg", originalSlug: "muse-naina", originalTitle: "Naina: Charcoal Light", redrawn: true,
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "intermediate", medium: "graphite",
    tags: ["charcoal", "india", "shawl", "hands", "drapery", "lost-edges"],
    focus: "Compare it with the photograph and list what was left out. The wall became a few rubbed strokes and the shawl five or six folds, yet the likeness holds.",
    landmarks: ["The strongest darks are kept for the hair, the neck shadow and the wall shadow", "The brightest skin is bare paper", "The lines get longer and looser toward the bottom"],
    pencil: ["Rub a light grey over the background and face first, then lift out the forehead, nose and cheek with a kneaded eraser", "Place the hair and neck shadow as one black shape with compressed charcoal or 6B", "Finish the eyes, nose shadow and hand, and stop while the shawl is still open"],
    watercolor: ["One mix only: Burnt Umber + French Ultramarine", "Leave dry paper for the lit side of the face and shawl", "Drop the darkest mix into the damp hair so it runs into the wall shadow"],
  },
  {
    slug: "wash-edition-padma",
    title: "Padma · Lotus Pond Watercolour",
    description: "The Lotus Pond figure as a transparent watercolour: a wet pink and turquoise sky, simple lotus leaves and a sari made mostly of white paper.",
    file: "edition-padma-watercolour.jpg", originalSlug: "muse-padma", originalTitle: "Padma: Lotus Pond at Dusk", redrawn: true,
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "golden-hour", gender: "woman", ageGroup: "adult", difficulty: "advanced", medium: "watercolor",
    tags: ["india", "sari", "seated", "lotus", "jewelry", "landscape", "white-paper"],
    focus: "Look at how little paint is on the sari. Pale lavender and ochre shadows describe every fold, and the paper does the rest.",
    landmarks: ["Skin and hair are the darkest warm shapes, so the eye goes there first", "The leaves lose detail as they go back", "The gold border is one mid tone with small white gaps"],
    pencil: ["Draw the big triangle of the pose lightly in HB", "Mark only the edges of the fold shadows, not every fold", "Keep the pond to a few flat ovals that get thinner with distance"],
    watercolor: ["Sky: wet the paper, then touch in Quinacridone Rose, a little Naples Yellow and Cobalt Teal, and leave it alone", "Skin: Burnt Sienna + Quinacridone Gold, with Ultramarine Violet in the second wash", "Sari: weak Ultramarine Violet for cool folds and Yellow Ochre for warm ones, on dry white paper"],
  },
  {
    slug: "graphite-edition-isolde",
    title: "Isolde · Graphite Drawing",
    description: "The Rosehip Crown portrait in pencil: fine hatching on the face, solid darks in the hair and a sweater left unfinished.",
    file: "edition-isolde-graphite.jpg", originalSlug: "muse-isolde", originalTitle: "Isolde: Rosehip Crown", redrawn: true,
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "intermediate", medium: "graphite",
    tags: ["graphite", "hatching", "flower-crown", "turtleneck", "wisps", "unfinished-edges"],
    focus: "See where the drawing stops. The face is complete, the crown fades at the back and the sweater ends in open lines, so your eye stays on the eyes.",
    landmarks: ["The leaves are light shapes cut out of dark hair", "The hatching on the face follows each plane", "Each loose curl is one line that gets thicker and thinner"],
    pencil: ["Lay the skin with 2H in short strokes that follow the form", "Draw the leaves first, then darken the hair around them with 4B", "Hatch the sweater quickly with 6B and stop before the bottom edge"],
    watercolor: ["One grey: French Ultramarine + Burnt Sienna", "Paint the dark hair around the dry leaves", "Leave the lower half of the sweater as a few loose brush marks"],
  },
  {
    slug: "wash-edition-maren",
    title: "Maren · Windblown Watercolour",
    description: "Maren in transparent watercolour: violet shadows on sunlit skin, ribbons of hair and a blouse that is mostly white paper.",
    file: "edition-maren-watercolour.jpg", originalSlug: "muse-maren", originalTitle: "Maren: Wind from the West", redrawn: true,
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "golden-hour", gender: "woman", ageGroup: "adult", difficulty: "advanced", medium: "watercolor",
    tags: ["windblown-hair", "violet-shadows", "linen", "white-paper", "mountains"],
    focus: "The sun on the skin is almost bare paper. The violet shadow shapes on the cheek, neck and collarbones make it look bright.",
    landmarks: ["The neck shadow has one crisp edge and one soft edge", "The hair is broad ribbons with light gaps between them", "The hills have no hard edges beside the face"],
    pencil: ["Outline the shadow shapes on the face and neck like countries on a map", "Draw the hair as ribbons, not strands", "Leave the blouse as a few fold lines"],
    watercolor: ["Skin: one pale wash of Yellow Ochre + Quinacridone Rose, then let it dry fully", "Shadows: Ultramarine Violet + a little Burnt Sienna in one clean stroke", "Hills: Cobalt Blue + Sap Green, wet-in-wet, kept away from the lit cheek"],
  },
  {
    slug: "wash-edition-vaidehi",
    title: "Vaidehi · Teal and Rust Watercolour",
    description: "Vaidehi in layered transparent washes: glowing brown skin, blue-black hair, and teal against rust on a loose grey ground.",
    file: "edition-vaidehi-watercolour.jpg", originalSlug: "muse-vaidehi", originalTitle: "Vaidehi: Berries and Crossandra", redrawn: true,
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "advanced", medium: "watercolor",
    tags: ["india", "deep-skin-tone", "sari", "layered-washes", "blue-black-hair", "complementary-colour"],
    focus: "Deep skin is painted in layers and never with black. The first warm wash still shows through in the lights of the finished face.",
    landmarks: ["The shadow side of the face turns violet, not grey", "The hair is one blue-black shape with a few lighter passages", "The grey ground stops short, so white paper frames the figure"],
    pencil: ["Model the face from the middle tone out, and lift the highlights with an eraser", "Keep the hair darker than the darkest skin shadow", "Use a softer pencil and fewer strokes on the sari"],
    watercolor: ["First wash: Burnt Sienna + Quinacridone Gold over the whole face, highlights left dry", "Second and third washes: add Quinacridone Rose, then Ultramarine Violet on the shadow side", "Hair: Indigo + Burnt Umber in one wet shape, with loose curls pulled out by the tip of the brush"],
  },
  {
    slug: "wash-edition-suhani",
    title: "Suhani · Veil and Sun Watercolour",
    description: "The Veil Against the Sun as a transparent watercolour: one yellow glaze over a softly shaded face, a rose blouse in loose washes, the stone arches dropped to grey.",
    file: "edition-suhani-watercolour.jpg", originalSlug: "muse-suhani", originalTitle: "Suhani: Veil Against the Sun", redrawn: true,
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "golden-hour", gender: "woman", ageGroup: "adult", difficulty: "advanced", medium: "watercolor",
    tags: ["veil", "backlight", "yellow-glaze", "sheer-fabric", "india", "rajasthan", "rose-blouse", "arches"],
    focus: "Paint the face first, a little softer than usual, then lay the veil over it as one clear yellow glaze — the cloth is a filter, not a surface.",
    landmarks: ["The veil is brightest where only one layer meets the sun", "The face behind the cloth keeps no hard edges", "The rose blouse is the second-warmest wash and anchors the yellow"],
    pencil: ["Map where the veil crosses the face before shading anything", "Keep the eyes softer than the veil's edge", "Block the arches as two flat greys behind her"],
    watercolor: ["Face first: Raw Sienna + Quinacridone Rose with every edge kept soft", "Veil: one glaze of New Gamboge with a touch of Quinacridone Rose once the face is dry", "Arches: a single Neutral Tint wash, dropped in wet and left alone"],
  },
  {
    slug: "wash-edition-revathi",
    title: "Revathi · Coral Sari Watercolour",
    description: "The Coral Sari figure as a transparent watercolour: the flying pallu as one confident stroke, coral folds over a walking body, dawn sky and wet sand in pale washes.",
    file: "edition-revathi-watercolour.jpg", originalSlug: "muse-revathi", originalTitle: "Revathi: Coral Sari, Sea Wind", redrawn: true,
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "golden-hour", gender: "woman", ageGroup: "adult", difficulty: "advanced", medium: "watercolor",
    tags: ["sari", "coral", "beach", "wind", "walking", "reflection", "pallu", "sunrise", "india"],
    focus: "The flying cloth is one curve from her hand. Draw that single stroke first; every fold branches from the point where she holds it.",
    landmarks: ["The weight sits on the front foot with the reflection directly below", "Hair and cloth blow the same way", "The coral reads strongest where the cloth is doubled over itself"],
    pencil: ["Lay the big curve of the pallu in one light line before anything else", "Mark only the shadow edges of the sari folds, not every fold", "Keep the horizon and reflection as two soft horizontal guides"],
    watercolor: ["Sky and sand: wet-in-wet New Gamboge + a touch of Quinacridone Rose, left pale", "Sari: Quinacridone Rose + Burnt Sienna, strongest where the cloth doubles", "Reflection: drag the same coral down into damp sand, softer and cooler"],
  },
  {
    slug: "wash-edition-haruka",
    title: "Haruka · Magnolia Wash Edition",
    description: "The White Magnolia portrait as a high-key watercolour: the petals drawn by the grey behind them, the robe almost bare paper, the hair one blue-black wet shape.",
    file: "edition-haruka-watercolour.jpg", originalSlug: "muse-haruka", originalTitle: "Haruka: White Magnolia", redrawn: true,
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "intermediate", medium: "watercolor",
    tags: ["high-key", "magnolia", "kimono", "white-on-white", "japan", "looking-down", "blue-black-hair"],
    focus: "Everything is lighter than it looks. The petals exist only because the grey behind them says so, and the one dark in the picture is the hair.",
    landmarks: ["The lowered lids are long soft curves with no lash lines", "The robe crosses left over right in a clear pale V", "The hair is one continuous wet shape, darkest at the nape"],
    pencil: ["Keep every grey lighter than instinct says — check values against the white paper", "Draw the petal gaps, not the petals", "Outline the hair mass once, then fill it evenly"],
    watercolor: ["Background and robe: the weakest grey mix on the palette, edges kept wet-soft", "Petals: leave them as bare paper and paint only the shadows behind", "Hair: Indigo + Burnt Umber laid in one wet shape, curls pulled out with the brush tip"],
  },
  {
    slug: "charcoal-edition-bhanwar",
    title: "Bhanwar · Charcoal Turban",
    description: "The Saffron Turban portrait as charcoal on warm paper: rubbed planes across the face, black beard and turban folds, the ground left as open scribbled strokes.",
    file: "edition-bhanwar-charcoal.jpg", originalSlug: "muse-bhanwar", originalTitle: "Bhanwar: Saffron Turban", redrawn: true,
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "dramatic", gender: "man", ageGroup: "adult", difficulty: "intermediate", medium: "graphite",
    tags: ["charcoal", "turban", "beard", "moustache", "side-light", "india", "rajasthan", "strong-planes", "warm-paper"],
    focus: "Flat planes, not lines: forehead, side of the nose, cheekbone. Give each plane one rubbed tone and let the light carve the rest.",
    landmarks: ["The turban is nearly as tall as the face and wraps one egg shape", "The beard and moustache hold the darkest darks in the drawing", "The lit profile edge stays crisp while the shadow side dissolves into the ground"],
    pencil: ["Rub a midtone over the whole face, then lift the lit planes with a kneaded eraser", "Place the beard and turban core shadows as one connected dark", "Leave the shoulders and background as open strokes that stop early"],
    watercolor: ["One mix only: French Ultramarine + Burnt Umber on warm paper", "Keep dry paper for the lit cheek and brow", "Drop the darkest mix into the beard while the turban shadow is still damp"],
  },
  {
    slug: "graphite-edition-margarethe",
    title: "Margarethe · Graphite and Lace",
    description: "The Pearl and Velvet portrait in graphite: directional hatching that follows each plane of the face, velvet as deep soft darks, lace and silver hair mostly bare paper.",
    file: "edition-margarethe-graphite.jpg", originalSlug: "muse-margarethe", originalTitle: "Margarethe: Pearl and Velvet", redrawn: true,
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "window", gender: "woman", ageGroup: "senior", difficulty: "advanced", medium: "graphite",
    tags: ["graphite", "hatching", "silver-hair", "velvet", "lace", "pearl", "older-woman", "wrinkles", "window-light"],
    focus: "Draw only the three or four lines that carry her expression; model everything else with tone so she reads alive, not old. The velvet is the darkest thing here.",
    landmarks: ["The smile lifts the lower lids a little — those two curves matter most", "The silver hair is mostly paper with a few grey shapes", "The lace is one light band first, holes added only after"],
    pencil: ["Hatch the face with 2H in strokes that follow each plane", "Lay the velvet with 6B in dense even passes, then burnish", "Draw the lace band as a flat light shape and punch the holes last"],
    watercolor: ["A grey of French Ultramarine + Burnt Sienna for the shadow side only", "Keep the hair and lace as dry paper", "Soften the background hatching into a flat middle tone"],
  },
];

const sizeMap = dims as Record<string, number[]>;

/** A reference and its drawn or painted edition, base image first. Empty when there is only one. */
export function editionsOf(slug: string): string[] {
  const draft = drafts.find((d) => d.slug === slug || d.originalSlug === slug);
  return draft ? [draft.originalSlug, draft.slug] : [];
}

export function makeInterpretationReferences() {
  return drafts.map(({ focus, landmarks, pencil, watercolor, originalSlug, originalTitle, medium, redrawn, ...ref }) => {
    const [width, height] = sizeMap[ref.file] ?? [900, 1200];
    const defaults = defaultNotes(ref.lighting, ref.category);
    return {
      ...ref,
      width,
      height,
      mediums: ["pencil", "watercolor"],
      featured: true,
      tags: ["interpreted-ai-study", redrawn ? "ai-generated" : "ai-derived", medium === "graphite" ? "graphite-edition" : "wash-edition", ...ref.tags],
      credit: redrawn
        ? `Graphite & Wash · AI-generated ${medium === "graphite" ? "drawing" : "painting"} made from our own AI portrait “${originalTitle}”`
        : `Graphite & Wash · digitally re-rendered from original AI reference “${originalTitle}”`,
      creditUrl: `/library/${originalSlug}`,
      notes: { focus, landmarks, pencil: pencil ?? defaults.pencil, watercolor: watercolor ?? defaults.watercolor },
    };
  });
}
