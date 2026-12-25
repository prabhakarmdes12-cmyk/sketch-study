import dims from "./ref-dims.json";
import { defaultNotes } from "./taxonomy";

/**
 * Prabhakar's Perspective — the studio's own photography page on Facebook. These are the
 * owner's photographs, exported from the page and kept local in `public/refs/pp-*.jpg`
 * (the same 355×352 preview size as the rest of the library). One credit line covers
 * every entry; each row links back to the page that published it.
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
  focus: string;
  landmarks: string[];
  pencil?: string[];
  watercolor?: string[];
};

const both = ["pencil", "watercolor"];

const drafts: Draft[] = [
  {
    slug: "grey-sweater-seated",
    title: "Seated in Grey on White Fur",
    description: "A soft high-key studio portrait: a young woman in a loose grey sweater kneels on white fur, hands folded, looking straight at the camera.",
    file: "pp-grey-sweater-seated.jpg",
    category: "figure", shot: "half-body", angle: "front", lighting: "soft-studio",
    gender: "woman", ageGroup: "young-adult", difficulty: "beginner",
    tags: ["prabhakar", "studio", "sweater", "seated", "white-fur", "soft-light", "direct-gaze", "high-key"],
    focus: "Light on light: the grey sweater sits a step darker than the white fur — separate them by edge and temperature, never by outline.",
    landmarks: [
      "The hood collar frames the face as the brightest shape around it",
      "Folded hands close the base of the pose's triangle",
      "The fur loses its edges at the bottom of the frame — let it",
    ],
  },
  {
    slug: "dark-standing",
    title: "Standing in Black, Studio Dark",
    description: "A low-key studio frame: a woman in a black outfit stands against near-black, one hand at her waist, the body reading as a single silhouette.",
    file: "pp-dark-standing.jpg",
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "dramatic",
    gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["prabhakar", "studio", "black", "standing", "low-key", "silhouette", "rim-light"],
    focus: "Dark on dark: find the rim along the arm and hip before drawing anything — the shape is the portrait.",
    landmarks: [
      "The lit arm edge is the only line separating figure from ground",
      "One hand at the waist breaks the silhouette and sets the rhythm",
      "The hair merges into the background — keep that merge soft",
    ],
  },
  {
    slug: "windblown-hair",
    title: "Hair Across the Face",
    description: "A dramatic close-up: wind blows a curtain of hair across the face, with lips and one eye pushing through the strands.",
    file: "pp-windblown-hair.jpg",
    category: "face", shot: "close-up", angle: "front", lighting: "dramatic",
    gender: "woman", ageGroup: "young-adult", difficulty: "advanced",
    tags: ["prabhakar", "wind", "hair", "close-up", "drama", "strands"],
    focus: "Draw the hair as ribbons first, the face second — the strands decide where the light breaks.",
    landmarks: [
      "The visible eye sits between two hair ribbons and anchors the face",
      "Lips are the only warm, saturated shape in the frame",
      "Strand directions radiate from one parting above the frame",
    ],
  },
  {
    slug: "chin-on-hand",
    title: "Chin on Hand, Green Room",
    description: "A quiet portrait against a green-grey wall: chin resting on the back of a hand, elbow out, eyes to camera.",
    file: "pp-chin-on-hand.jpg",
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio",
    gender: "woman", ageGroup: "adult", difficulty: "beginner",
    tags: ["prabhakar", "chin-rest", "hand", "portrait", "green-wall", "soft-light"],
    focus: "The hand carries the head's weight — draw the contact point (chin to knuckle) before the features.",
    landmarks: [
      "The supporting hand reads as one wedge under the chin",
      "The far cheek turns away with only a soft edge",
      "The green wall stays one flat value behind everything",
    ],
  },
  {
    slug: "scarf-portrait",
    title: "Grey Knit Scarf",
    description: "Head-and-shoulders portrait in a chunky grey knit scarf against a dark background, direct gaze.",
    file: "pp-scarf-portrait.jpg",
    category: "face", shot: "head-shoulders", angle: "front", lighting: "soft-studio",
    gender: "woman", ageGroup: "young-adult", difficulty: "beginner",
    tags: ["prabhakar", "scarf", "knit", "direct-gaze", "texture", "dark-background"],
    focus: "Two textures, one value range: knit against skin — let the scarf's bumps catch light while the face stays smooth.",
    landmarks: [
      "The scarf's cast shadow shortens the neck",
      "Both eyes sit level with the same upper-lid weight",
      "The dark background eats the hair edge — keep it soft",
    ],
  },
  {
    slug: "blazer-dark",
    title: "Black Blazer, Maroon Beneath",
    description: "A moody portrait: black blazer over a maroon top, body turned, face back toward the camera, dark studio behind.",
    file: "pp-blazer-dark.jpg",
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "dramatic",
    gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["prabhakar", "blazer", "maroon", "low-key", "turned", "studio"],
    focus: "Two darks in sequence — the blazer's black must read darker than the maroon; find that step first.",
    landmarks: [
      "The lapel line runs shoulder to waist and sets the turn",
      "The lit cheek is the brightest point in the frame",
      "Shoulders overlap: the far one belongs to the background",
    ],
  },
  {
    slug: "turtleneck-stool",
    title: "Black Turtleneck on a Stool",
    description: "Full seated figure in a black turtleneck on a tall stool, dark studio, hands at rest, long vertical composition.",
    file: "pp-turtleneck-stool.jpg",
    category: "figure", shot: "full-body", angle: "front", lighting: "dramatic",
    gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["prabhakar", "stool", "seated", "turtleneck", "full-body", "studio", "vertical"],
    focus: "A vertical stack: head, torso, stool legs — measure the three gaps before drawing the figure.",
    landmarks: [
      "The stool's seat cuts the figure at the hip",
      "The arms make two quiet diagonals ending in the lap",
      "Feet and stool legs anchor the bottom third",
    ],
  },
  {
    slug: "fairy-lights-profile",
    title: "Profile with Fairy Lights",
    description: "A black-and-white profile portrait against a field of fairy-light bokeh.",
    file: "pp-fairy-lights-profile.jpg",
    category: "face", shot: "head-shoulders", angle: "profile", lighting: "dramatic",
    gender: "woman", ageGroup: "young-adult", difficulty: "advanced",
    tags: ["prabhakar", "black-and-white", "profile", "bokeh", "lights", "night"],
    focus: "Profile is all edge: one continuous line from forehead to chin, with the lights kept as pure background texture.",
    landmarks: [
      "The nose–lip–chin rhythm carries the whole likeness",
      "The ear sits at the skull's midpoint behind the jaw",
      "Bokeh circles never touch the face's edge",
    ],
  },
  {
    slug: "redheads-window",
    title: "Two Redheads in White Shirts",
    description: "Two red-haired women in white shirts stand together in bright daylight, arms around each other, warm smiles.",
    file: "pp-redheads-window.jpg",
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "window",
    gender: "woman", ageGroup: "young-adult", difficulty: "beginner",
    tags: ["prabhakar", "duo", "red-hair", "white-shirt", "daylight", "friends"],
    focus: "A pair portrait: keep the two heads on one line and let the shared white shirts make a single bright shape.",
    landmarks: [
      "The arm across the shoulder links the two figures",
      "Hair is the only saturated colour in the upper half",
      "The far figure sits half a step behind in value",
    ],
  },
  {
    slug: "golden-neck-pose",
    title: "Golden Light, Hand to Neck",
    description: "Warm golden light rakes across a woman in a tank top; eyes closed, one hand resting at the throat.",
    file: "pp-golden-neck-pose.jpg",
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "golden-hour",
    gender: "woman", ageGroup: "young-adult", difficulty: "intermediate",
    tags: ["prabhakar", "golden-hour", "warm", "hand-to-neck", "eyes-closed", "tank-top"],
    focus: "One warm key from the side: the shadow family runs down the neck and shoulder — block it before features.",
    landmarks: [
      "The hand casts a small shadow onto the collarbone",
      "Closed lids simplify the eyes to two soft curves",
      "Rim light separates the shoulder from the warm wall",
    ],
  },
  {
    slug: "children-hands",
    title: "Children's Hands at the Wall",
    description: "Two children press their palms together against a white wall — a boy in a white shirt and a girl in pink, seen from the side.",
    file: "pp-children-hands.jpg",
    category: "figure", shot: "half-body", angle: "front", lighting: "soft-studio",
    gender: "none", ageGroup: "child", difficulty: "beginner",
    tags: ["prabhakar", "children", "two-people", "hands", "wall", "everyday"],
    focus: "Small hands, big gesture — the pressed palms are the story; keep both children childlike in proportion (large head, short arms).",
    landmarks: [
      "The touching palms make the focal diamond",
      "The white wall and white shirt share one value — separate with edge",
      "The pink sleeve is the only warm accent",
    ],
  },
  {
    slug: "redheads-two",
    title: "Two Redheads, Second Frame",
    description: "The same pair in bright daylight a moment later — heads closer, expressions softer, shirts blazing white.",
    file: "pp-redheads-two.jpg",
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "window",
    gender: "woman", ageGroup: "young-adult", difficulty: "beginner",
    tags: ["prabhakar", "duo", "red-hair", "white-shirt", "daylight", "friends"],
    focus: "Compare with the first frame: the same light, a new pose — notice what changed and what stayed.",
    landmarks: [
      "The heads tilt toward each other, closing the gap between them",
      "Both shirts still read as one shared bright shape",
      "The background brightness matches the first frame exactly",
    ],
  },
  {
    slug: "bw-duo-sequin",
    title: "Two Profiles, Sequins",
    description: "A black-and-white study of two women nearly in profile, shoulders overlapping, one wearing a sequinned top.",
    file: "pp-bw-duo-sequin.jpg",
    category: "face", shot: "half-body", angle: "profile", lighting: "dramatic",
    gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["prabhakar", "black-and-white", "duo", "sequin", "profile", "moody"],
    focus: "Two heads at different depths: draw the near one sharp and let the far one sink into the dark.",
    landmarks: [
      "The sequinned shoulder is the brightest texture in frame",
      "The two noses form parallel diagonals",
      "Shoulders overlap on one vertical seam",
    ],
  },
  {
    slug: "bride-front",
    title: "Bride in Teal and Pink",
    description: "A bride in a teal and pink lehenga with gold jewellery faces the camera, red dupatta draped low, warm dark background.",
    file: "pp-bride-front.jpg",
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "warm-ambient",
    gender: "woman", ageGroup: "young-adult", difficulty: "advanced",
    tags: ["prabhakar", "bride", "lehenga", "jewellery", "teal", "dupatta", "wedding"],
    focus: "Jewellery sits ON the form: draw the neck and shoulders first, then hang the necklaces on those curves.",
    landmarks: [
      "The maang tikka divides the forehead on the centre line",
      "The dupatta edge runs shoulder to waist and hides the far arm",
      "Gold catches the warm key in small hard dots",
    ],
  },
  {
    slug: "window-arm-raise",
    title: "Arm Raised at the Window",
    description: "A woman in a black top stands at a bright window, arm raised above her head, eyes closed to the light.",
    file: "pp-window-arm-raise.jpg",
    category: "figure", shot: "half-body", angle: "front", lighting: "window",
    gender: "woman", ageGroup: "young-adult", difficulty: "intermediate",
    tags: ["prabhakar", "window-light", "arm-raised", "eyes-closed", "daylight", "standing"],
    focus: "Window light wraps: the raised arm's underside is the shadow — draw the arm as a tube of light first.",
    landmarks: [
      "The elbow makes the highest point of the pose's triangle",
      "The lit side of the face is one clean plane",
      "The window blows out — let it stay paper-white",
    ],
  },
  {
    slug: "green-dress-arm",
    title: "Green Dress, Arm Behind Head",
    description: "A woman in a flowing green dress raises one arm behind her head, the other resting at her hip, plants behind her.",
    file: "pp-green-dress-arm.jpg",
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "window",
    gender: "woman", ageGroup: "young-adult", difficulty: "intermediate",
    tags: ["prabhakar", "green-dress", "arm-raised", "plants", "pose", "standing"],
    focus: "An S-curve from the raised elbow down to the resting hand — trace the gesture line before the drapery.",
    landmarks: [
      "The raised arm opens a window of light beside the face",
      "The dress folds radiate from the hip hand",
      "The plants behind stay a soft mid-tone mass",
    ],
  },
  {
    slug: "water-bw",
    title: "Figure in Dark Water",
    description: "A black-and-white photograph of a figure submerged to the shoulders in dark water, hair wet, surface reflections breaking around them.",
    file: "pp-water-bw.jpg",
    category: "figure", shot: "half-body", angle: "front", lighting: "dramatic",
    gender: "none", ageGroup: "adult", difficulty: "advanced",
    tags: ["prabhakar", "black-and-white", "water", "reflection", "submerged", "dramatic"],
    focus: "Water is a value mirror: the surface line cuts the body — draw what's above it crisp, what's below as broken bands.",
    landmarks: [
      "The waterline crosses at the collarbone",
      "Reflections make horizontal stripes on the skin",
      "Wet hair slicked back reveals the full skull shape",
    ],
  },
  {
    slug: "bride-arm-up",
    title: "Bride, Arm Adjusting the Dupatta",
    description: "The bride lifts one arm to adjust her dupatta, face turned aside, teal lehenga catching warm light.",
    file: "pp-bride-arm-up.jpg",
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "warm-ambient",
    gender: "woman", ageGroup: "young-adult", difficulty: "advanced",
    tags: ["prabhakar", "bride", "lehenga", "arm-raised", "dupatta", "wedding", "warm"],
    focus: "The raised arm frames the face — draw that negative triangle first, it sets the whole composition.",
    landmarks: [
      "The dupatta's diagonal runs from raised wrist to far hip",
      "Bangles stack as a bright band at the wrist",
      "The far shoulder is lost in the warm dark",
    ],
  },
  {
    slug: "bride-looking-down",
    title: "Bride Looking Down",
    description: "Close portrait of the bride with lowered eyes, teal blouse and heavy necklace, red dupatta at the edge of frame.",
    file: "pp-bride-looking-down.jpg",
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "warm-ambient",
    gender: "woman", ageGroup: "young-adult", difficulty: "intermediate",
    tags: ["prabhakar", "bride", "jewellery", "lowered-gaze", "dupatta", "warm"],
    focus: "Lowered lids are half-circles, not eyes — keep the lashes as one dark comma and let the necklace carry the detail.",
    landmarks: [
      "The tikka chain follows the hair parting",
      "Necklace rows compress where they cross the collarbone",
      "The dupatta edge warms the shadow side of the face",
    ],
  },
  {
    slug: "seated-chin-dark",
    title: "Seated, Hand to Chin",
    description: "A woman sits in near-darkness, black top blending into the background, one hand raised to her chin, lit from the side.",
    file: "pp-seated-chin-dark.jpg",
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "dramatic",
    gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["prabhakar", "low-key", "hand-to-chin", "thinking", "side-light"],
    focus: "Side light carves one cheek plane — everything on the shadow side may sink to black.",
    landmarks: [
      "The hand and jaw share a single lit shape",
      "The far eye is barely there — leave it",
      "The shoulders disappear before the frame edge",
    ],
  },
  {
    slug: "white-dress-path",
    title: "White Dress on the Garden Path",
    description: "Full-length figure in a flowing white dress on a garden path toward the camera, greenery on both sides.",
    file: "pp-white-dress-path.jpg",
    category: "figure", shot: "full-body", angle: "front", lighting: "hard-sun",
    gender: "woman", ageGroup: "young-adult", difficulty: "intermediate",
    tags: ["prabhakar", "white-dress", "garden", "full-body", "walking", "outdoors", "summer"],
    focus: "Full figure under sun: the dress is almost paper — keep two values only and let the path lead the feet.",
    landmarks: [
      "The hem floats a hand-width above the path",
      "The arms hang relaxed with a small gap at the waist",
      "Greenery frames a dark corridor behind her",
    ],
  },
  {
    slug: "white-dress-hips",
    title: "Hands on Hips, Garden",
    description: "The white dress stands planted, both hands on hips, elbows out, chin level, full length against greenery.",
    file: "pp-white-dress-hips.jpg",
    category: "figure", shot: "full-body", angle: "front", lighting: "hard-sun",
    gender: "woman", ageGroup: "young-adult", difficulty: "intermediate",
    tags: ["prabhakar", "white-dress", "hands-on-hips", "power-pose", "garden", "full-body"],
    focus: "The elbows make the widest points of the pose — measure hip-to-elbow against head height first.",
    landmarks: [
      "Both hands sit on the iliac crest, wrists bent",
      "The dress's waist seam marks the body's middle",
      "Elbows and shoulders form two triangles",
    ],
  },
  {
    slug: "white-dress-back",
    title: "Turning Away in White",
    description: "The white dress caught mid-turn, back and shoulder toward the camera, face lost past the profile, garden behind.",
    file: "pp-white-dress-back.jpg",
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "hard-sun",
    gender: "woman", ageGroup: "young-adult", difficulty: "intermediate",
    tags: ["prabhakar", "white-dress", "turning", "back-view", "garden", "movement"],
    focus: "A turning figure: the shoulder line rotates against the hips — draw the twist before the folds.",
    landmarks: [
      "One shoulder blade reads under the fabric",
      "The far arm is hidden by the turn",
      "The skirt flares slightly with the motion",
    ],
  },
  {
    slug: "white-dress-medium",
    title: "White Dress among Greenery",
    description: "Half-length view of the white dress, foliage close behind, face calm to the camera.",
    file: "pp-white-dress-medium.jpg",
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "hard-sun",
    gender: "woman", ageGroup: "young-adult", difficulty: "beginner",
    tags: ["prabhakar", "white-dress", "foliage", "portrait", "half-body", "outdoors"],
    focus: "Green behind, warm skin in front: keep the foliage one cool mid-tone so the face advances.",
    landmarks: [
      "The dress strap line crosses one collarbone",
      "Leaves nearest the shoulder blur to soft shapes",
      "The chin shadow is short — the sun is nearly overhead",
    ],
  },
  {
    slug: "white-dress-crouch",
    title: "Crouching on the Path",
    description: "The white dress crouches low on the garden path, one arm across the knees, gaze up to the camera.",
    file: "pp-white-dress-crouch.jpg",
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "hard-sun",
    gender: "woman", ageGroup: "young-adult", difficulty: "advanced",
    tags: ["prabhakar", "white-dress", "crouching", "garden", "compact-pose"],
    focus: "A compact pose: the body folds into one diamond — find the four corners (head, elbows, knees, feet).",
    landmarks: [
      "The forearm shelf supports the chin's diagonal",
      "Knees push the fabric into fan folds",
      "The path's edge line passes behind the feet",
    ],
  },
  {
    slug: "white-dress-lying",
    title: "Lying in the White Dress",
    description: "Reclining in the white dress on draped fabric, head turned to the camera, a soft smile, warm daylight.",
    file: "pp-white-dress-lying.jpg",
    category: "figure", shot: "half-body", angle: "front", lighting: "golden-hour",
    gender: "woman", ageGroup: "young-adult", difficulty: "beginner",
    tags: ["prabhakar", "white-dress", "reclining", "smile", "fabric", "warm-light"],
    focus: "A reclining head rests on a turned neck — draw the shoulder-to-ear support before the smile.",
    landmarks: [
      "The head's weight compresses one shoulder",
      "Drapery folds radiate outward from the body",
      "One arm lies open along the fabric",
    ],
  },
  {
    slug: "pearl-earring-closeup",
    title: "Pearl Earring Close-up",
    description: "Tight portrait: dark hair, red lips, a pearl earring catching light, white top at the shoulder, green bokeh behind.",
    file: "pp-pearl-earring-closeup.jpg",
    category: "face", shot: "close-up", angle: "three-quarter", lighting: "soft-studio",
    gender: "woman", ageGroup: "young-adult", difficulty: "beginner",
    tags: ["prabhakar", "jewellery", "pearl", "close-up", "red-lips", "bokeh"],
    focus: "A single jewel holds the frame: one hard highlight on the pearl against the soft skin gradients.",
    landmarks: [
      "The pearl sits at the jaw–ear midpoint",
      "The earring's cast shadow touches the neck",
      "The lips are the only fully saturated shape",
    ],
  },
  {
    slug: "floral-rose-hip",
    title: "Floral Dress, Rose in Hair",
    description: "A white floral dress with a red rose pinned in dark hair, one hand on the hip, garden path receding behind.",
    file: "pp-floral-rose-hip.jpg",
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "hard-sun",
    gender: "woman", ageGroup: "young-adult", difficulty: "intermediate",
    tags: ["prabhakar", "floral-dress", "rose", "hand-on-hip", "garden", "full-body"],
    focus: "The red rose is the colour key — then let the dress's prints follow the body's turn across the fabric.",
    landmarks: [
      "The rose marks the head's high point",
      "The planted hand's elbow forms the outer triangle",
      "Floral prints shrink where the fabric turns away",
    ],
  },
  {
    slug: "floral-rocks-lying",
    title: "Lying on the Rocks",
    description: "The floral dress lies across sun-warmed rocks, eyes closed, a red rose beside the hair, one arm overhead.",
    file: "pp-floral-rocks-lying.jpg",
    category: "figure", shot: "half-body", angle: "front", lighting: "hard-sun",
    gender: "woman", ageGroup: "young-adult", difficulty: "intermediate",
    tags: ["prabhakar", "floral-dress", "rocks", "reclining", "rose", "eyes-closed"],
    focus: "The body follows the rock's shelf: the pose is one long shallow curve — trace it from elbow to hem.",
    landmarks: [
      "The overhead arm opens the ribcage",
      "Closed lids keep the eyes as plain soft planes",
      "Rose and lips echo one red",
    ],
  },
  {
    slug: "floral-seated-hand",
    title: "Seated, Hand to Face",
    description: "Seated on a low wall in the floral dress, one hand raised to the cheek, rose in hair, greenery filling the frame.",
    file: "pp-floral-seated-hand.jpg",
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "hard-sun",
    gender: "woman", ageGroup: "young-adult", difficulty: "intermediate",
    tags: ["prabhakar", "floral-dress", "seated", "hand-to-face", "rose", "greenery"],
    focus: "The hand-to-face contact is the pose's hinge — everything else hangs from that elbow.",
    landmarks: [
      "The elbow rests near the hip",
      "The supporting forearm frames the jaw",
      "Greenery compresses to one textured mid-tone",
    ],
  },
  {
    slug: "floral-stairs-arm",
    title: "Arm Raised on Stone Steps",
    description: "The floral dress stands on worn stone steps, one arm lifted above the head against a stone wall, full length.",
    file: "pp-floral-stairs-arm.jpg",
    category: "figure", shot: "full-body", angle: "front", lighting: "hard-sun",
    gender: "woman", ageGroup: "young-adult", difficulty: "advanced",
    tags: ["prabhakar", "floral-dress", "stairs", "arm-raised", "stone", "full-body"],
    focus: "Stairs set the perspective: align the feet to the step rhythm, then run the raised arm as the vertical counter.",
    landmarks: [
      "The lifted arm continues the body's long line toward the frame's top",
      "Steps compress into shallower bands as they rise",
      "One hand touches the stone for balance",
    ],
  },
  {
    slug: "floral-wall-hand",
    title: "By the Wall, Hand Up",
    description: "Leaning beside a plaster wall in the floral dress, one hand raised near the head, rose bright in the hair, half length.",
    file: "pp-floral-wall-hand.jpg",
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "hard-sun",
    gender: "woman", ageGroup: "young-adult", difficulty: "beginner",
    tags: ["prabhakar", "floral-dress", "wall", "hand-up", "rose", "lean"],
    focus: "The lean puts all weight on one leg — the shoulder–hip axis tilts opposite; catch that cant first.",
    landmarks: [
      "The raised hand hovers at the hair's rose",
      "The wall edge gives a clean vertical to measure against",
      "The free hand hangs along the hip's curve",
    ],
  },
  {
    slug: "floral-prayer-hands",
    title: "Prayer Hands in Green",
    description: "The floral dress brings both palms together at the chest among the plants, red rose above, eyes soft to the lens.",
    file: "pp-floral-prayer-hands.jpg",
    category: "figure", shot: "half-body", angle: "front", lighting: "hard-sun",
    gender: "woman", ageGroup: "young-adult", difficulty: "beginner",
    tags: ["prabhakar", "floral-dress", "prayer-hands", "greenery", "rose", "symmetric"],
    focus: "Symmetry with a pulse: the palms are centred, but the head breaks the axis slightly — keep that offset.",
    landmarks: [
      "Elbows drop to frame the waist",
      "The rose sits on the centre line above the brows",
      "The fingers form one pointed arch",
    ],
  },
  {
    slug: "floral-standing-green",
    title: "Standing Portrait in Green",
    description: "Straight standing portrait in the floral dress, hands at ease, dense garden behind, face in full light.",
    file: "pp-floral-standing-green.jpg",
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "hard-sun",
    gender: "woman", ageGroup: "young-adult", difficulty: "beginner",
    tags: ["prabhakar", "floral-dress", "standing", "garden", "portrait", "daylight"],
    focus: "A calm baseline pose — measure the seven-and-a-half heads and the elbow-to-waist gap before the prints.",
    landmarks: [
      "Shoulders sit about a head's width wider than the hips",
      "The dress's vertical seam follows the stance leg",
      "Foliage behind stays under the face's value",
    ],
  },
  {
    slug: "floral-waterfall",
    title: "By the Waterfall",
    description: "The floral dress stands at the water's edge, spray-darkened rocks behind, body angled to the fall, full length.",
    file: "pp-floral-waterfall.jpg",
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "hard-sun",
    gender: "woman", ageGroup: "young-adult", difficulty: "intermediate",
    tags: ["prabhakar", "floral-dress", "water", "rocks", "waterfall", "full-body"],
    focus: "Moving water is a soft vertical blur against the sharp figure — hold the figure's edge and let the fall go painterly.",
    landmarks: [
      "The stance mirrors the rock shelf it stands on",
      "Spray lightens the rocks behind the legs",
      "The hem's pattern distorts where the wind lifts it",
    ],
  },
];

const dimMap = dims as Record<string, number[]>;

/** Every Prabhakar's Perspective photograph as a library row, credited to the page that published it. */
export function makePrabhakarReferences() {
  return drafts.map(({ focus, landmarks, pencil, watercolor, mediums, ...ref }) => {
    const d = defaultNotes(ref.lighting, ref.category);
    const [width, height] = dimMap[ref.file] ?? [355, 352];
    return {
      ...ref,
      width,
      height,
      mediums: mediums ?? both,
      credit: "Photo by Prabhakar's Perspective",
      creditUrl: "https://www.facebook.com/PrabhakarsPerspective",
      notes: { focus, landmarks, pencil: pencil ?? d.pencil, watercolor: watercolor ?? d.watercolor },
    };
  });
}
