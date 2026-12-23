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
  creditUrl: string;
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
  {
    slug: "window-freckles-warm-closeup", title: "Warm Close-Up, Freckles & Catchlights",
    description: "A tight natural-light face with freckles, amber eyes and a warm glow. Ideal for practising soft single-source modelling.",
    file: "nl-warm-freckles-closeup.jpg", category: "face", shot: "close-up", angle: "front", lighting: "warm-ambient", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["natural-light-study", "freckles", "close-up", "catchlight", "warm-skin"],
    credit: px("Nina zeynep güler"), creditUrl: pxUrl("close-up-portrait-of-a-young-brunette-15684963"),
    focus: "A close crop removes the hair and shoulders, so the likeness rests on eye spacing, the nose base and the mouth. Measure those three before shading.",
    landmarks: ["One eye-width sits between the eyes", "The nose base falls about halfway between brow and chin", "Freckles scatter across the cheeks and nose bridge, thinning toward the jaw"],
    pencil: NL_PENCIL, watercolor: NL_WATER,
  },
  {
    slug: "window-brunette-hand-at-neck", title: "Hand at the Neck, Quiet Daylight",
    description: "A dark-haired woman looks straight at the viewer with one hand resting at her neck, lit by soft daylight against a dim room.",
    file: "nl-brunette-hand-neck.jpg", category: "face", shot: "head-shoulders", angle: "front", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["natural-light-study", "freckles", "hand", "direct-gaze", "dark-hair"],
    credit: px("ahmed akeri"), creditUrl: pxUrl("woman-with-freckles-on-face-24735911"),
    focus: "A plain wall, one window and a direct gaze: the classic natural-light portrait recipe. The hand adds a second, softer focal point.",
    landmarks: ["The fingers rest along the side of the neck below the jaw hinge", "Loose strands of hair frame and partly cover the temples", "The far side of the face turns gradually into shadow with no hard edge"],
    pencil: NL_PENCIL, watercolor: NL_WATER,
  },
  {
    slug: "window-copper-curls", title: "Copper Curls in Window Light",
    description: "Loose copper curls, pale freckled skin and blue eyes in flat, gentle daylight.",
    file: "nl-copper-curls.jpg", category: "face", shot: "head-shoulders", angle: "front", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["natural-light-study", "red-hair", "curls", "freckles", "pale-skin"],
    credit: px("Monstera Production"), creditUrl: pxUrl("young-woman-with-red-hair-5303010"),
    focus: "Warm hair against cool pale skin. Design the curls as a few large ribbons with a light side and a shadow side.",
    landmarks: ["The curl mass is wider than the skull on both sides", "Pale skin keeps even the shadows light: stay in the top half of your value scale", "The eyes are the coolest notes in a warm picture"],
    pencil: ["Draw the hair silhouette first, then three or four big curl ribbons", "Keep skin values high; use H and HB only", "Darkest accents: pupils, lash line and the gaps between curls"],
    watercolor: ["Hair: Burnt Sienna + Quinacridone Gold, deepened with a touch of Ultramarine in the gaps", "Skin: a whisper of Yellow Ochre + Rose, mostly paper", "Irises: Cerulean with a darker rim"],
  },
  {
    slug: "window-pale-crossed-arms", title: "High-Key Portrait, Arms Crossed",
    description: "A fair, strawberry-blonde sitter with arms folded across her shoulders against a pale sky-coloured ground.",
    file: "nl-pale-crossed-arms.jpg", category: "face", shot: "head-shoulders", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["natural-light-study", "high-key", "freckles", "hands", "pale-skin"],
    credit: px("Anna Shvets"), creditUrl: pxUrl("woman-in-black-spaghetti-strap-top-4672286"),
    focus: "A high-key picture: nearly everything sits in the light family. The crossed forearms make a frame below the face.",
    landmarks: ["Hands rest on opposite shoulders, forearms crossing at the collarbones", "Eyebrows and lashes are light, so the eyes carry the contrast", "The background is only slightly darker than the skin"],
    pencil: NL_PENCIL, watercolor: NL_WATER,
  },
  {
    slug: "freckle-profile-macro", title: "Freckled Profile, Extreme Close-Up",
    description: "A very tight side view of an eye, nose and cheek covered in freckles: a features study at large scale.",
    file: "nl-freckle-profile-macro.jpg", category: "face", shot: "close-up", angle: "profile", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["natural-light-study", "freckles", "eye", "profile", "features-study"],
    credit: px("Angela Roma"), creditUrl: pxUrl("woman-with-freckles-on-blue-eyes-7479645"),
    focus: "At this scale you can see the eye as a sphere under the lids, the thickness of the lower lid, and how lashes grow from the lid edge.",
    landmarks: ["In profile the iris is an ellipse, not a circle", "The cornea bulges forward of the lid line", "The nostril wing and the tear duct sit on roughly the same vertical"],
    pencil: ["Draw the lids as bands with thickness wrapping a ball", "Lashes: short curved strokes that start thick and flick thin", "Freckles vary in size and darkness; cluster them"],
    watercolor: NL_WATER,
  },
  {
    slug: "sun-hat-light-pattern", title: "Straw Hat, Woven Light Pattern",
    description: "Sunlight through a woven hat brim scatters small points of light across the face.",
    file: "nl-sun-hat-light-pattern.jpg", category: "face", shot: "close-up", angle: "three-quarter", lighting: "hard-sun", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["natural-light-study", "straw-hat", "dappled-light", "cast-shadows", "summer"],
    credit: px("Hanna Pad"), creditUrl: pxUrl("woman-wearing-white-sun-hat-8058568"),
    focus: "The face is in the hat's shadow, broken by dots of sun. Paint the shadow first; the light spots are the exception.",
    landmarks: ["The brim's shadow edge crosses the forehead and cheek", "Light dots stretch into ovals where the surface turns away", "The lips and chin sit below the shadow in fuller light"],
    pencil: ["Tone the whole shadowed face, then lift the light dots with a pointed eraser", "Follow the form: dots become ellipses on the cheek's curve"],
    watercolor: ["Mask or reserve the light dots before the first wash", "Shadow skin: the same warm mix plus a little Cobalt", "Hat: Raw Sienna with dry-brush weave marks"],
  },
  {
    slug: "sun-hat-eyes-closed", title: "Eyes Closed Under a Straw Brim",
    description: "A downward-tilted face with closed eyes, speckled with sunlight through a straw hat.",
    file: "nl-straw-hat-dappled.jpg", category: "face", shot: "close-up", angle: "three-quarter", lighting: "hard-sun", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["natural-light-study", "straw-hat", "closed-eyes", "dappled-light", "head-tilt"],
    credit: px("Julia Creative"), creditUrl: pxUrl("portrait-of-a-woman-wearing-a-hat-15036276"),
    focus: "With the head tilted down, the brow, lid and mouth lines curve like smiles around the head. Closed lids show the full curve of the eyeball.",
    landmarks: ["The closed lid is a soft dome with the lash line at its lower edge", "The nose tip overlaps the upper lip from this angle", "The brim cuts a diagonal across the top of the frame"],
    pencil: NL_PENCIL, watercolor: NL_WATER,
  },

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
    slug: "peach-turban-moustache", title: "Peach Turban & White Moustache",
    description: "An elderly man in a peach turban and shawl with a curled white moustache, standing by carved stone.",
    file: "tp-peach-turban-moustache.jpg", category: "face", shot: "head-shoulders", angle: "front", lighting: "window", gender: "man", ageGroup: "senior", difficulty: "beginner",
    tags: ["travel-portrait", "india", "turban", "moustache", "rajasthan"],
    credit: px("Himanshu Kumawat"), creditUrl: pxUrl("portrait-of-old-man-in-traditional-turban-14707128"),
    focus: "A calm frontal portrait with clear shapes: turban, face, shawl. Good for a first travel-portrait study.",
    landmarks: ["The turban's folds spiral from a point above one temple", "The moustache curls upward past the mouth corners", "The shawl makes a V that leads up to the face"],
    pencil: TP_PENCIL, watercolor: TP_WATER,
  },
  {
    slug: "green-turban-street", title: "Green Turban on a Market Street",
    description: "A man in white with a lime-green turban and yellow scarf sits in a busy street.",
    file: "tp-green-turban-street.jpg", category: "figure", shot: "half-body", angle: "front", lighting: "window", gender: "man", ageGroup: "senior", difficulty: "intermediate",
    tags: ["travel-portrait", "india", "turban", "street", "seated", "colour"],
    credit: px("Swastik Arora"), creditUrl: pxUrl("man-in-turban-and-scarf-10892567"),
    focus: "A figure against a busy background. Keep the street as soft, simple shapes so the bright turban and scarf hold the eye.",
    landmarks: ["Seated weight settles into the hips; the shoulders slope forward", "The scarf hangs in two long verticals", "White clothing picks up warm bounce light from the ground"],
    pencil: TP_PENCIL, watercolor: TP_WATER,
  },
  {
    slug: "striped-turban-evening-smoke", title: "Striped Turban, Evening Light",
    description: "An elderly man in a striped turban draws on a cigarette in low, golden evening light.",
    file: "tp-striped-turban-smoke.jpg", category: "figure", shot: "half-body", angle: "front", lighting: "golden-hour", gender: "man", ageGroup: "senior", difficulty: "advanced",
    tags: ["travel-portrait", "india", "turban", "hands", "golden-hour", "gesture"],
    credit: px("Saurabh Shukla"), creditUrl: pxUrl("portrait-of-elderly-man-in-colorful-turban-outdoors-31207140"),
    focus: "The hand covers the lower face, so the eyes and the hand tell the story. Low sun warms every light plane.",
    landmarks: ["The hand cups the mouth: knuckles form an arc in front of the chin", "Crossed forearms make a stable base", "Warm light on top planes, cool sky colour in the shadows"],
    pencil: TP_PENCIL, watercolor: TP_WATER,
  },
  {
    slug: "white-turban-moustache-mono", title: "White Turban, Hand to Moustache",
    description: "A black-and-white portrait of an elderly man in a white turban and shirt, twisting his moustache.",
    file: "tp-white-turban-mono.jpg", category: "figure", shot: "half-body", angle: "three-quarter", lighting: "window", gender: "man", ageGroup: "senior", difficulty: "intermediate",
    mediums: ["pencil"],
    tags: ["travel-portrait", "india", "monochrome", "turban", "hands", "high-key"],
    credit: px("Om Dixit"), creditUrl: pxUrl("grayscale-portrait-of-an-elderly-man-28219424"),
    focus: "White on white: the turban, shirt and background are separated only by soft gray shadows. The dark face and hand become the focus.",
    landmarks: ["The raised hand sits in front of the mouth and chin", "Turban folds wrap in overlapping bands", "The face is the darkest large shape in the picture"],
    pencil: ["Leave most of the paper white; draw the cloth with pale shadow shapes only", "Put your full value range into the face and hand", "Wrinkles follow the direction of the smile and brow"],
  },
  {
    slug: "sadhu-ash-and-marigolds", title: "Sadhu with Ash and Marigolds",
    description: "A holy man with an ash-covered face, painted forehead marks, a long gray beard and marigold garlands.",
    file: "tp-sadhu-ash-marigold.jpg", category: "face", shot: "head-shoulders", angle: "front", lighting: "window", gender: "man", ageGroup: "senior", difficulty: "advanced",
    tags: ["travel-portrait", "india", "sadhu", "beard", "face-paint", "marigold"],
    credit: px("Chalta Phirta"), creditUrl: pxUrl("indian-man-with-white-powdered-face-16114307"),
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
    slug: "sadhu-varanasi-mono", title: "Varanasi Sadhu, Monochrome",
    description: "A black-and-white street portrait of a long-bearded sadhu with beads and layered cloth.",
    file: "tp-sadhu-varanasi-mono.jpg", category: "figure", shot: "half-body", angle: "front", lighting: "dramatic", gender: "man", ageGroup: "senior", difficulty: "advanced",
    mediums: ["pencil"],
    tags: ["travel-portrait", "india", "sadhu", "monochrome", "beard", "street"],
    credit: px("snehasish ganguly"), creditUrl: pxUrl("captivating-portrait-of-a-hindu-sadhu-in-varanasi-32930463"),
    focus: "Documentary black and white in the tradition of Indian street photography: texture everywhere, held together by a strong central figure.",
    landmarks: ["The beard and hair merge into one pale mass against dark cloth", "Bead necklaces hang in overlapping arcs", "Background figures stay small and soft"],
    pencil: TP_PENCIL,
  },
  {
    slug: "sadhu-seated-blessing", title: "Seated Sadhu, Raised Hand",
    description: "A sadhu in bright orange robes sits cross-legged against a whitewashed wall with one hand raised.",
    file: "tp-sadhu-seated-blessing.jpg", category: "figure", shot: "full-body", angle: "front", lighting: "window", gender: "man", ageGroup: "senior", difficulty: "intermediate",
    tags: ["travel-portrait", "india", "sadhu", "seated", "cross-legged", "gesture", "saffron"],
    credit: px("Mahmut Yılmaz"), creditUrl: pxUrl("colorful-portrait-of-a-hindu-sadhu-in-varanasi-36880287"),
    focus: "A cross-legged figure fits a triangle: head at the apex, knees at the base corners. The raised palm faces the viewer in full foreshortening.",
    landmarks: ["Knees spread wider than the shoulders", "The raised palm is roughly the size of the face", "Robes fall in folds from the shoulders and pool at the crossed ankles"],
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
  {
    slug: "red-sari-tilak", title: "Red Sari and Saffron Tilak",
    description: "A woman in a red embroidered veil with a long saffron tilak from hairline to nose, by the water's edge.",
    file: "tp-red-sari-tilak.jpg", category: "face", shot: "head-shoulders", angle: "front", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["travel-portrait", "india", "sari", "tilak", "veil", "red", "festival"],
    credit: px("AJAY KUMAR"), creditUrl: pxUrl("traditional-woman-in-red-sari-with-bindi-41101945"),
    focus: "The tilak marks the face's center line exactly. Use it to check the tilt and turn of the head.",
    landmarks: ["The tilak runs from the hair parting down the nose bridge", "The veil's embroidered border frames the face on both sides", "Soft overcast light leaves gentle shadows under the brow and chin"],
    pencil: TP_PENCIL, watercolor: TP_WATER,
  },
  {
    slug: "saffron-veil-elder", title: "Elder in a Saffron Veil",
    description: "An older woman in an orange veil and bead necklace looks past the camera in strong daylight.",
    file: "tp-elder-woman-saffron-veil.jpg", category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "hard-sun", gender: "woman", ageGroup: "senior", difficulty: "intermediate",
    tags: ["travel-portrait", "india", "veil", "age-lines", "saffron", "sunlight"],
    credit: px("Dagerotip"), creditUrl: pxUrl("portrait-of-a-sad-elderly-woman-18048165"),
    focus: "Sunlight through thin orange cloth tints the skin. Look for the warm glow on the forehead and the cooler shadow under the jaw.",
    landmarks: ["The gaze turns away, so the far eye narrows", "Cheekbones are prominent, with hollows beneath", "The veil rests on the crown and falls behind the shoulders"],
    pencil: TP_PENCIL, watercolor: TP_WATER,
  },
  {
    slug: "purple-veil-smile", title: "Purple Veil, Knowing Smile",
    description: "A smiling older woman in a violet veil rests her cheek on her hand against a worn wall.",
    file: "tp-purple-veil-smile.jpg", category: "face", shot: "head-shoulders", angle: "front", lighting: "window", gender: "woman", ageGroup: "senior", difficulty: "intermediate",
    tags: ["travel-portrait", "india", "veil", "smile", "hands", "age-lines", "purple"],
    credit: px("Himesh Mehta"), creditUrl: pxUrl("photo-of-woman-wearing-purple-hijab-3104713"),
    focus: "A real smile lifts the cheeks, narrows the eyes and deepens the folds beside the mouth. The hand under the cheek pushes the skin upward.",
    landmarks: ["Cheeks bunch under the eyes", "The hand supports the jaw; bangles mark the wrist", "Violet cloth cools the shadows around the face"],
    pencil: TP_PENCIL, watercolor: TP_WATER,
  },
  {
    slug: "rajasthani-elder-jewelry", title: "Rajasthani Elder in Gold and Yellow",
    description: "An elderly woman in a yellow-and-red veil with heavy traditional jewelry stands in a village lane.",
    file: "tp-rajasthani-elder-jewelry.jpg", category: "figure", shot: "half-body", angle: "front", lighting: "window", gender: "woman", ageGroup: "senior", difficulty: "advanced",
    tags: ["travel-portrait", "india", "rajasthan", "jewelry", "veil", "pattern", "age-lines"],
    credit: px("Yogendra Singh"), creditUrl: pxUrl("woman-in-red-and-gold-sari-7807005"),
    focus: "Pattern on pattern: printed cloth, jewelry and a busy background. Decide what stays sharp (the face) and simplify the rest.",
    landmarks: ["The forehead ornament hangs on the center line", "Necklaces lie in arcs over the chest", "The printed veil follows the shoulders' slope"],
    pencil: TP_PENCIL, watercolor: TP_WATER,
  },

  // ---------- Staged, cinematic scenes ----------
  {
    slug: "rotary-phone-noir", title: "Rotary Phone, Film-Noir Interior",
    description: "A black-and-white staged scene: a woman in 1940s styling at a desk with a rotary telephone and typewriter.",
    file: "cs-rotary-phone-noir.jpg", category: "figure", shot: "half-body", angle: "three-quarter", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    mediums: ["pencil"],
    tags: ["cinematic-scene", "film-noir", "telephone", "monochrome", "interior", "storytelling"],
    credit: px("cottonbro studio"), creditUrl: pxUrl("photo-of-woman-sitting-beside-counter-using-a-rotary-phone-7322122"),
    focus: "A staged picture tells a story with props and light. Notice how the lamp, phone and typewriter lead the eye to the face.",
    landmarks: ["The receiver, forearm and shoulder form a triangle", "A single hard light models the face and throws the room into shadow", "Desk objects overlap to create depth"],
  },
  {
    slug: "noir-bar-profile", title: "Profile at the Bar",
    description: "A woman in a leather coat sits in profile at a dark wooden bar with a glass, lit from one side.",
    file: "cs-noir-bar-profile.jpg", category: "figure", shot: "half-body", angle: "profile", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["cinematic-scene", "film-noir", "profile", "leather", "interior", "storytelling"],
    credit: px("cottonbro studio"), creditUrl: pxUrl("side-view-photo-of-a-sophisticated-woman-in-black-leather-coat-7319473"),
    focus: "A profile against a dark room: the lit edge of the face is the whole drawing. Leather gives hard, narrow highlights.",
    landmarks: ["Victory-roll hair adds a shape above the forehead", "The forearm rests on the bar and leads to the glass", "Leather folds show as sharp light lines on black"],
  },
  {
    slug: "vintage-tv-glow", title: "Resting on a Glowing Television",
    description: "A woman leans her head on an old television whose screen throws green light into a dark room.",
    file: "cs-vintage-tv-glow.jpg", category: "figure", shot: "half-body", angle: "front", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["cinematic-scene", "coloured-light", "television", "mood", "interior", "storytelling"],
    credit: px("Diyar Shahbaz"), creditUrl: pxUrl("woman-leaning-on-vintage-tv-17792521"),
    focus: "Two light colours: warm lamp light on the figure and cool green from the screen. Paint each light's territory separately.",
    landmarks: ["The head rests sideways on folded arms", "The screen is the brightest shape in the frame", "Most of the picture is dark; shapes are found by their lit edges"],
  },
  {
    slug: "wicker-chair-interior", title: "Wicker Chair Among House Plants",
    description: "A woman in a lace dress sits in a rattan chair in a sunlit, plant-filled room with a retro feel.",
    file: "cs-wicker-chair-interior.jpg", category: "figure", shot: "full-body", angle: "three-quarter", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["cinematic-scene", "interior", "seated", "plants", "retro", "storytelling"],
    credit: px("Becca Correia"), creditUrl: pxUrl("vintage-inspired-indoor-portrait-of-relaxed-woman-31095874"),
    focus: "An environmental figure: she occupies a small part of the frame. Compose the room first, then place the figure in it.",
    landmarks: ["The chair's round back frames the head and shoulders", "Plants overlap the figure on both sides", "Window light enters from one side and falls off across the room"],
  },

  // ---------- Fine-art beauty (study alongside Kseniya Vetrova, Katerina Plotnikova) ----------
  {
    slug: "chrysanthemum-veil", title: "Marigold Blooms Under a Veil",
    description: "A face framed by orange flowers pressed beneath a sheer black veil, with flowers in the hair.",
    file: "fa-chrysanthemum-veil.jpg", category: "face", shot: "head-shoulders", angle: "front", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["fine-art-beauty", "flowers", "veil", "orange", "concept-portrait"],
    credit: px("Beyzanur K."), creditUrl: pxUrl("portrait-of-woman-with-chrysanthemums-and-veil-30432702"),
    focus: "A concept portrait: flowers and veil are as important as the face. Sheer fabric lowers contrast wherever it covers the skin.",
    landmarks: ["Flowers cluster at the jaw and temple", "The veil softens edges and darkens the skin by one value", "The head tilts back; the chin leads"],
  },
  {
    slug: "red-veil-and-roses", title: "Red Veil and Roses",
    description: "A figure in profile wrapped in translucent red fabric, holding roses against a black ground.",
    file: "fa-red-veil-roses.jpg", category: "figure", shot: "half-body", angle: "profile", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["fine-art-beauty", "veil", "roses", "red", "translucent", "concept-portrait"],
    credit: px("Sachith Ravishka Kodikara"), creditUrl: pxUrl("dramatic-portrait-of-woman-in-red-veil-with-roses-39927372"),
    focus: "One colour, many values: the red veil runs from near-black folds to glowing lit edges. The profile shows through the cloth.",
    landmarks: ["The veil drapes from the crown over the raised arm", "Layers of fabric darken where they overlap", "Roses sit at the lower edge as a second accent"],
    watercolor: ["Glaze Alizarin Crimson in layers; overlap washes where the fabric doubles", "Background: Ultramarine + Burnt Umber, dark and flat", "Lift the lit fabric edges with a damp brush"],
  },
  {
    slug: "sunset-bouquet-profile", title: "Bouquet at Sunset",
    description: "A woman in a pale dress holds a bouquet in profile against a painted sunset sky and pampas grass.",
    file: "fa-sunset-bouquet.jpg", category: "figure", shot: "half-body", angle: "profile", lighting: "golden-hour", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["fine-art-beauty", "flowers", "sunset", "profile", "romantic", "dress"],
    credit: px("Hoài Nguyễn"), creditUrl: pxUrl("romantic-portrait-of-woman-in-dreamy-sunset-33192820"),
    focus: "A romantic, painting-like arrangement: warm orange ground, pale figure, soft edges. A natural subject for wet-in-wet watercolor.",
    landmarks: ["Head bows toward the bouquet", "The pale dress is the lightest large shape", "Grasses repeat the figure's vertical"],
    watercolor: ["Sky: wet-in-wet Quinacridone Gold into Burnt Sienna and a little Rose", "Dress: reserved paper with pale warm shadows", "Flowers: small wet-on-dry touches last"],
  },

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
