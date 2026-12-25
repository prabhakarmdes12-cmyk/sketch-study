import { muse } from "./muse-seeds";
import type { StudyDraft } from "./study-set-drafts";

/**
 * One invented model in many poses, as if she sat for a live painting class: first in the studio,
 * then outdoors. Drawing the same person again and again teaches a likeness better than twenty faces do.
 */
const pose = (name: string) => ({ ...muse(`vesna-${name}`), who: ["woman", "adult"] as ["woman", "adult"] });
const HER = ["red-hair", "braids", "fringe", "freckles"];
/** Plain cloth without pattern, worn so that the figure and the folds carry the picture. */
const DRAPE = ["plain-drape", "drapery", "linen", "minimal-dress"];

export const vesna: StudyDraft[] = [
  {
    ...pose("stool"), title: "Vesna: First Sitting", category: "figure",
    description: "On a stool on the model stand, a woman with long red braids folds her hands in her lap and looks calmly out, in a green linen dress.",
    view: ["full-body", "three-quarter", "window", "beginner"], tags: [...HER, "studio", "seated", "green", "linen", "hands", "direct-gaze", "drapery", "calm"],
    focus: "Start here to learn her face. The fringe makes a straight line across the forehead, so use it to check the tilt of the head.",
    landmarks: ["The folded hands are the middle of the pose", "The braids fall straight and frame the body like two curtains", "The near thigh is shortened because it points toward us"],
  },
  {
    ...pose("standing"), title: "Vesna: Weight on One Leg", category: "figure",
    description: "Standing barefoot on the model stand, one hand on her hip, she looks toward a tall window in a rust-red linen dress.",
    view: ["full-body", "three-quarter", "window", "intermediate"], tags: [...HER, "studio", "standing", "contrapposto", "hand-on-hip", "barefoot", "feet", "linen", "warm-palette", "drapery"],
    focus: "Drop a plumb line from the pit of the neck. It lands on the foot that carries her weight, and the other foot only touches the floor.",
    landmarks: ["The hip is higher on the side that carries the weight", "The bent elbow leaves a clear triangle of background", "Her height is about seven and a half heads"],
  },
  {
    ...pose("chaise"), title: "Vesna: On the Teal Couch", category: "figure",
    description: "She lies along an old velvet couch with her head on one hand, in a cream dress with a wine-red sash.",
    view: ["full-body", "three-quarter", "window", "advanced"], tags: [...HER, "studio", "reclining", "couch", "teal", "barefoot", "feet", "sash", "drapery", "rug", "direct-gaze", "interior"],
    focus: "Find one long wave from the head, over the hip, down to the feet. Draw that wave before any fold or face.",
    landmarks: ["The hip is almost as high as the shoulder", "The arm under the head makes a firm upright post", "The cloth hangs from the knees to the lowest point of the picture"],
  },
  {
    ...pose("chair"), title: "Vesna: Backwards on a Chair", category: "figure",
    description: "She sits the wrong way round on a bentwood chair, chin on her folded arms, in a gray jumper and mustard trousers.",
    view: ["full-body", "front", "window", "beginner"], tags: [...HER, "studio", "seated", "chair", "knitwear", "corduroy", "clogs", "symmetry", "direct-gaze", "smile", "negative-space"],
    focus: "The pose is almost the same on both sides. Draw the shapes of wall between the legs and the chair, and the legs will come out right.",
    landmarks: ["The folded arms make a level bar under the chin", "Both knees sit at the height of the chair seat", "The feet are set wider than the elbows"],
  },
  {
    ...pose("back"), title: "Vesna: Over the Shoulder in Blue",
    description: "Seen from behind in a blue silk robe, she turns her face to the side with lowered eyes, and her braids hang down her back like ropes.",
    view: ["half-body", "profile", "dramatic", "advanced"], tags: [...HER, "studio", "from-behind", "turned-away", "silk", "robe", "blue", "low-key", "dark-background", "hands", "looking-down", "drapery"],
    focus: "One light, one dark side. Paint the robe in three blues, and keep the lightest one for the shoulder and the ridges of the folds.",
    landmarks: ["The face is a clean edge against the dark", "The braids follow the curve of the back", "The hand on the bench is the second light after the face"],
  },
  {
    ...pose("bouquet"), title: "Vesna: Laughing with Roses", category: "figure",
    description: "Cross-legged on a white sheet, she laughs out loud and hugs a basket of roses, thistles and red berries.",
    view: ["full-body", "front", "soft-studio", "intermediate"], tags: [...HER, "studio", "seated", "cross-legged", "laughing", "smile", "teeth", "flowers", "roses", "basket", "pink", "high-key", "shawl", "hands"],
    focus: "In a laugh the cheeks push up and the eyes become curves. Draw the teeth as one light shape and leave out the lines between them.",
    landmarks: ["The knees make the widest line of the picture", "The basket hides the whole waist", "The corners of the mouth are below the outer corners of the eyes"],
  },
  {
    ...pose("meadow"), title: "Vesna: Sun in the Meadow", category: "figure",
    description: "In a golden autumn field she crouches with her arms round her knees and lifts her face to the sun, eyes closed, in a black beret.",
    view: ["full-body", "profile", "hard-sun", "intermediate"], tags: [...HER, "outdoor", "crouching", "meadow", "beret", "autumn", "blue-sky", "knitwear", "pleats", "eyes-closed", "chin-up", "warm-and-cool"],
    focus: "Blue against gold does the work here. Paint the sky and the field as two flat washes and leave her jumper as white paper.",
    landmarks: ["The whole body fits in one egg shape", "The face is level with the tops of the grass and trees", "The skirt pleats all point to the knee"],
  },
  {
    ...pose("wind"), title: "Vesna: Storm Wind", category: "figure",
    description: "On a grassy hill above the sea she stands in profile and holds a green cloak closed, while her braids fly out behind her.",
    view: ["full-body", "profile", "soft-studio", "advanced"], tags: [...HER, "outdoor", "standing", "sea", "storm", "wind", "cloak", "green", "clouds", "movement", "gesture", "landscape"],
    focus: "Everything soft shows the wind: hair, cloak and grass all lean the same way. Put in those lines first with a quick, loose arm.",
    landmarks: ["The horizon crosses her at the waist", "The cloak makes one long triangle down to the grass", "The brightest strip of sky is right behind her"],
  },
  {
    ...pose("blossom"), title: "Vesna: Under the Apple Tree", category: "figure",
    description: "She reaches up to a branch of white blossom and looks into the flowers, with spots of sun on her face and blue blouse.",
    view: ["half-body", "three-quarter", "hard-sun", "advanced"], tags: [...HER, "outdoor", "standing", "blossom", "spring", "dappled-light", "embroidery", "chin-up", "arms-up", "hands", "white-skirt", "green"],
    focus: "Save the white flowers by painting the darks between them. Do the same with the spots of sun on her blouse.",
    landmarks: ["The raised arm goes straight up from the shoulder", "The red belt marks the waist and its tilt", "The skirt is the biggest calm area, so keep it empty"],
  },
  {
    ...pose("river"), title: "Vesna: Wading in Red", category: "figure",
    description: "With the evening sun behind her she steps through a shallow river, lifting a red skirt with both hands.",
    view: ["full-body", "front", "golden-hour", "intermediate"], tags: [...HER, "outdoor", "standing", "walking", "river", "water", "reflection", "red", "rim-light", "looking-down", "hands", "barefoot", "stones"],
    focus: "The red skirt and its broken reflection carry the picture. Paint the reflection a little darker and with wavy edges.",
    landmarks: ["The head hangs forward, so the face looks short", "Both hands sit at the same height beside the hips", "The feet are hidden, so the water line shows where she stands"],
  },
  {
    ...pose("statue"), title: "Vesna: Like a Greek Statue", category: "figure",
    description: "She stands on the model stand in one length of plain cream cloth pinned at the shoulder, with her hand resting on a white plinth.",
    view: ["full-body", "three-quarter", "window", "beginner"], tags: [...HER, ...DRAPE, "studio", "standing", "contrapposto", "cream", "barefoot", "feet", "hands", "looking-down", "plinth"],
    focus: "Draw the body first as a simple standing figure, then hang the cloth on it. Folds start at the shoulder pin and at the belt.",
    landmarks: ["The belt shows the waist and its small tilt", "The straight plinth is a ruler for checking her lean", "Below the belt the folds fall almost straight down"],
  },
  {
    ...pose("floor"), title: "Vesna: Rays on Green", category: "figure",
    description: "Seen from above, she lies on a dark green cloth in a plain linen drape, her red braids spread round her head like the rays of a sun.",
    view: ["full-body", "front", "window", "intermediate"], tags: [...HER, ...DRAPE, "studio", "lying", "from-above", "green", "cream", "barefoot", "feet", "hands", "direct-gaze", "pattern"],
    focus: "Red against green, light against dark. Block in the cream shape of the dress first and leave it as white paper.",
    landmarks: ["The face is the center of the fan of braids", "The bent arm makes a triangle beside the head", "The raised knees pull the cloth into a dome above the feet"],
  },
  {
    ...pose("twist"), title: "Vesna: The Spiral", category: "figure",
    description: "Seated on a white cube in a charcoal draped dress, she turns her shoulders one way and her knees the other.",
    view: ["full-body", "three-quarter", "hard-sun", "advanced"], tags: [...HER, ...DRAPE, "studio", "seated", "twist", "gray", "gesture", "barefoot", "feet", "hands", "cube", "cast-shadow"],
    focus: "Draw one line through the shoulders and one through the hips. They point in different directions, and that is the whole pose.",
    landmarks: ["The folds wind round the waist like a rope", "The straight arm behind her carries the weight", "The nearer foot stands on its toes"],
  },
  {
    ...pose("braiding"), title: "Vesna: Tying Up Her Braids", category: "figure",
    description: "Kneeling on a red cushion in a plain sand-colored drape, she lifts both arms and ties her braids into a knot.",
    view: ["full-body", "front", "soft-studio", "intermediate"], tags: [...HER, ...DRAPE, "studio", "kneeling", "arms-up", "sand", "teal", "red", "hands", "eyes-closed", "symmetry", "calm"],
    focus: "The arms make a wide diamond round the head. Draw the blue-green shapes inside the diamond before you draw the arms.",
    landmarks: ["The elbows are the widest points and sit about level with the eyes", "The cord pulls the cloth in at the waist", "Two round knees rest close together on the cushion"],
  },
  {
    ...pose("window"), title: "Vesna: Quiet at the Window", category: "figure", mono: true,
    description: "In black and white, she sits sideways on a deep window sill in a long pale dress and looks out into the bright day.",
    view: ["full-body", "profile", "window", "intermediate"], tags: [...HER, ...DRAPE, "studio", "seated", "window-sill", "looking-away", "silhouette", "barefoot", "feet", "hands", "interior", "calm"],
    focus: "Only three values are needed: white window, gray dress, dark wall. Set them down before any fold.",
    landmarks: ["The profile is a clear edge against the bright glass", "The raised knee is almost as high as the elbow", "The cloth hangs below the sill in one long curve"],
  },
  {
    ...pose("steps"), title: "Vesna: Ochre on Stone Steps", category: "figure",
    description: "In hard midday sun she sits on old garden steps in a plain ochre dress, her chin on her hand, with leaf shadows across her skirt.",
    view: ["full-body", "three-quarter", "hard-sun", "intermediate"], tags: [...HER, ...DRAPE, "outdoor", "seated", "stairs", "ochre", "garden", "chin-in-hand", "sandals", "feet", "hands", "cast-shadow", "dappled-light"],
    focus: "Paint the whole dress in one warm yellow wash and let it dry. Then lay the leaf shadows on top with a single darker brown.",
    landmarks: ["The steps are level lines that show how much she leans", "The elbow, knee and chin stack into one support", "The hanging arm is straight and relaxed"],
  },
  {
    ...pose("birch"), title: "Vesna: Plum Cloth, White Birches", category: "figure",
    description: "Wrapped in one big plum-colored cloth, she leans against a birch trunk among yellow autumn leaves.",
    view: ["full-body", "three-quarter", "soft-studio", "beginner"], tags: [...HER, ...DRAPE, "outdoor", "standing", "leaning", "forest", "birch", "autumn", "plum", "yellow", "boots", "mist"],
    focus: "She is one tall leaning shape. Get its slope against the upright trunk right, and the pose will feel relaxed.",
    landmarks: ["Only the shoulders and one foot touch the tree", "The folded arms bring all the folds to one point", "The trunks get paler and thinner with distance"],
  },
  {
    ...pose("dock"), title: "Vesna: Gray Cloth at Dawn", category: "figure",
    description: "At the end of a jetty on a misty pink lake she holds a long pale cloth round her shoulders, and it trails behind her on the planks.",
    view: ["full-body", "profile", "soft-studio", "intermediate"], tags: [...HER, ...DRAPE, "outdoor", "standing", "lake", "mist", "dawn", "pastel", "from-behind", "looking-away", "barefoot", "landscape", "negative-space"],
    focus: "Almost everything is pale, so the braids are the only strong dark. Keep them for last and use them once.",
    landmarks: ["The cloth makes one long line from the shoulder to the ground", "The far bank crosses behind her head and shoulders", "More than half of the picture is empty water and sky"],
  },
  {
    ...pose("rain"), title: "Vesna: Red Umbrella", category: "figure",
    description: "On a wet cobbled street she holds a red umbrella, stretches out her hand to feel the rain and smiles.",
    view: ["full-body", "front", "soft-studio", "intermediate"], tags: [...HER, "outdoor", "walking", "standing", "rain", "umbrella", "red", "camel", "coat", "street", "wet-ground", "reflection", "smile", "hands", "boots", "mist"],
    focus: "Paint the street with a lot of water and pale grays first. When it is dry, add the umbrella as the one strong red.",
    landmarks: ["The umbrella pole stands almost upright beside the face", "The belt divides the coat into a short top and a long skirt", "The red shows again, soft and broken, on the wet stones"],
  },
  {
    ...pose("lantern"), title: "Vesna: Lantern at Dusk", category: "figure",
    description: "On a garden path in blue evening light she holds up a brass lantern and shields its warm glow with her hand.",
    view: ["full-body", "three-quarter", "dramatic", "advanced"], tags: [...HER, "outdoor", "night", "standing", "lantern", "velvet", "fitted", "boots", "hands", "looking-down", "low-key", "warm-and-cool", "fireflies", "garden"],
    focus: "Two lights, two colors. Paint a pale orange glow round the lantern first, then bring the deep blues up to it while it is damp.",
    landmarks: ["The lantern hangs at the height of her chest", "Only the side of the face near the lantern is warm", "The body is one tall dark shape with a clear edge"],
  },
  {
    ...pose("pointe"), title: "Vesna: On Her Toes in Green Velvet", category: "figure",
    description: "On the tips of her pointe shoes, she lifts one arm toward the light while her long red braids swing the other way.",
    view: ["full-body", "three-quarter", "dramatic", "advanced"], tags: [...HER, "dance-study", "dance", "dancer", "ballet", "standing", "on-pointe", "leotard", "velvet", "green", "embroidery", "fitted", "movement", "hands", "feet", "looking-down", "warm-palette", "painterly"],
    focus: "Both arms make one long slope from top right to bottom left. Draw it in a single stroke, then add the braids against it.",
    landmarks: ["The high hand is about level with the top of the head", "The head tips toward the low arm", "The legs cross just above the knees"],
  },
  {
    ...pose("wall"), title: "Vesna: Leaning on a Blue Wall", category: "figure",
    description: "By a window she stands on one pointe shoe, back to an old blue wall, with crossed wrists above her head.",
    view: ["full-body", "front", "window", "advanced"], tags: [...HER, "dance-study", "dance", "dancer", "ballet", "indoor", "leaning", "arms-raised", "one-leg", "on-pointe", "leotard", "gray", "leg-warmers", "fitted", "hands", "feet", "looking-down", "blue", "cast-shadow"],
    focus: "Look at the empty shapes: the window between the arms, and the triangle inside the bent leg. Draw those holes first.",
    landmarks: ["The elbows frame the head at different heights", "The standing foot lies straight under the hip", "The bent knee points out to the side, just below hip height"],
  },
  {
    ...pose("reach"), title: "Vesna: Reaching Up, Rust and Blue", category: "figure",
    description: "In a long open step she stretches one arm up with closed eyes, her braids falling straight down behind her.",
    view: ["full-body", "profile", "dramatic", "intermediate"], tags: [...HER, "dance-study", "dance", "dancer", "ballet", "standing", "arms-raised", "practice-wear", "rust", "fitted", "anatomy", "muscles", "hands", "feet", "eyes-closed", "chin-up", "blue", "complementary-colors"],
    focus: "The braids fall like a plumb line. Measure how far the back bends away from them before you shade anything.",
    landmarks: ["The raised hand is almost straight above the front hip", "The front leg slopes from hip to toe in one line", "The back heel is lifted and the foot bends at the toes"],
  },
  {
    ...pose("shore"), title: "Vesna: Watching the Sea", category: "figure",
    description: "On a rocky beach at low tide a fisherwoman carries a wicker basket and shades her eyes to look out to sea.",
    view: ["full-body", "three-quarter", "hard-sun", "intermediate"], tags: [...HER, "outdoor", "standing", "sea", "beach", "rocks", "basket", "apron", "waistcoat", "blue", "linen", "wool", "boots", "hands", "looking-away", "historical", "working-life", "story", "landscape"],
    focus: "Tell the story with the outline alone: raised arm, basket, heavy skirt. If the silhouette is clear, the details can stay loose.",
    landmarks: ["The raised elbow is about level with the chin", "The basket pulls that side down, so the body leans a little", "The horizon runs just below the chin"],
  },
  {
    ...pose("drape"), title: "Vesna: Cream Silk on Dark Blue",
    description: "Seen from behind in warm light, she bows her head and lifts a fold of a cream silk gown with looped drapes.",
    view: ["half-body", "profile", "rembrandt", "advanced"], tags: [...HER, "indoor", "standing", "from-behind", "gown", "silk", "cream", "drapery", "folds", "back", "shoulder-blades", "bun", "pearls", "hands", "looking-down", "low-key", "dark-background", "old-master-mood"],
    focus: "Hanging folds have the shape of a smile. Draw each loop between its two holding points, wide at the bottom, tight at the ends.",
    landmarks: ["The clasp marks the middle of the back", "The profile is a light edge on the dark blue", "The lifted fold makes a second slope beside the arm"],
  },
  {
    ...pose("archway"), title: "Vesna: White Dress in the Archway",
    description: "In an old stone archway she stands with her back to us and head bowed, in a long white dress with an open back.",
    view: ["half-body", "profile", "window", "advanced"], tags: [...HER, "outdoor", "standing", "from-behind", "archway", "stone", "white", "silk", "drapery", "folds", "fitted", "back", "shoulder-blades", "spine", "anatomy", "bun", "looking-down", "high-key"],
    focus: "The back has very soft shadows. Use only three close values, and keep the darkest one for the line of the spine.",
    landmarks: ["The spine runs from the neck down to the silver clasp", "The folds open from the clasp like a fan", "The two straps show the slope of the shoulders"],
  },
];
