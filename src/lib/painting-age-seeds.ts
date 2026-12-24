import { muse } from "./muse-seeds";
import type { StudyDraft } from "./study-set-drafts";

/**
 * Painting scenes with every age, from children to great-grandparents. All sitters are invented.
 * Light, dress and arrangement follow a period or school of painting; no picture copies one work.
 * The full list of fifty is in docs/painting-ages-plan.md.
 */
const scene = (name: string, who: NonNullable<StudyDraft["who"]>) => ({ ...muse(name), who, category: "figure" as const });

export const paintingAges: StudyDraft[] = [
  {
    ...scene("elodie-lute", ["woman", "adult"]), title: "The Lute by the Window",
    description: "In a quiet room she stops playing and looks at us, her yellow satin pouring over the chair. Light and floor follow Dutch pictures of the 1600s.",
    view: ["full-body", "three-quarter", "window", "advanced"], tags: ["elodie", "dutch-light", "old-master-light", "lute", "music", "instrument", "seated", "satin", "yellow", "folds", "gown", "linen", "ribbon", "blue", "lemon", "carpet", "checkered-floor", "chair", "footstool", "hands", "looking-back", "direct-gaze", "brown-hair", "interior"],
    focus: "Satin has sharp lights and soft darks. Leave the brightest folds as clean paper, then put the darkest yellow-brown right beside them.",
    landmarks: ["The neck of the lute and the raised knee both point up to the right", "Her head turns to us while the body stays with the lute", "The one lemon repeats the yellow of the dress on the dark side"],
  },
  {
    ...scene("kabir-kite", ["none", "child"]), title: "Kabir's Red Kite",
    description: "On a rooftop above the Ganga a ten-year-old boy leans back with his whole body and laughs at his kite.",
    view: ["full-body", "profile", "golden-hour", "intermediate"], tags: ["child", "boy", "india", "bihar", "ganga", "river", "kite", "action", "movement", "leaning", "arms-raised", "laughing", "looking-up", "kurta", "yellow", "red", "scarf", "wind", "barefoot", "feet", "rooftop", "bricks", "sunset", "outdoor"],
    focus: "Draw one line from the back foot to the raised fist before anything else. If that line leans enough, the kite will pull.",
    landmarks: ["The back foot, hip and raised hand make one long slope", "The scarf flies away from the kite and balances it", "The small red kite and the red scarf are the only two reds"],
  },
  {
    ...scene("kamala-garland", ["woman", "senior"]), title: "Grandmother's Marigold Garland",
    description: "In an old courtyard a grandmother of 68 pulls the thread high while her granddaughter, 8, holds the flowers. Two ages, one string.",
    view: ["full-body", "three-quarter", "window", "advanced"], tags: ["senior", "grandmother", "child", "girl", "two-people", "family", "india", "bihar", "seated", "kneeling", "marigold", "flowers", "garland", "sari", "maroon", "blue", "orange", "brass", "bowl", "silver-hair", "braids", "hands", "working-life", "courtyard", "stone", "low-key"],
    focus: "The garland is the drawing. Set its S-curve in one bright orange stroke, then fit the two people around it.",
    landmarks: ["Raised hand, two heads and bowl make one big triangle", "The child's face is level with the grandmother's shoulder", "Four hands touch the garland or its thread; place them before the fingers"],
  },
  {
    ...scene("juno-crimson", ["woman", "adult"]), title: "Red on Red",
    description: "A crimson silk gown before a crimson curtain, a long back and one look over the shoulder. The mood is that of a grand portrait from the 1890s.",
    view: ["full-body", "three-quarter", "dramatic", "advanced"], tags: ["juno", "grand-portrait", "red", "crimson", "gown", "silk", "train", "folds", "fitted", "standing", "back-view", "over-shoulder", "hand-on-hip", "gloves", "chair", "gold", "curtain", "velvet", "braids", "black-hair", "direct-gaze", "chin-up", "low-key", "limited-palette"],
    focus: "Mix three reds first: orange-red for light, plain red for the middle, wine for shadow. The curtain only gets the last two.",
    landmarks: ["The elbow makes a clear triangle of dark curtain at the waist", "The train is as wide as the gown is tall below the waist", "Black hair, pale face and white glove are the only shapes that are not red or gold"],
  },
  {
    ...scene("honora-velvet", ["woman", "adult"]), title: "Honora: Green Velvet and Pearls",
    description: "At 54 she sits with silver in her braid and a small, clever smile. The dark wall and blue evening window follow portraits from Venice in the 1500s.",
    view: ["half-body", "three-quarter", "soft-studio", "advanced"], tags: ["middle-aged", "renaissance-light", "old-master-light", "seated", "chair", "velvet", "green", "brocade", "gold", "pearls", "linen", "pleats", "gloves", "silver-hair", "braid", "wrinkles", "smile", "direct-gaze", "hands", "low-key", "dark-background"],
    focus: "Velvet works the other way round from satin: dark in the middle of a fold, with a thin soft light along its edge.",
    landmarks: ["The two hands lie almost on one level", "The pearl string bends where it leaves the body and shows its volume", "The two big sleeves are wider than the shoulders"],
  },
  {
    ...scene("tomas-net", ["man", "adult"]), title: "Tomás Hauls the Net",
    description: "A fisherman of 48 drags a heavy wet net out of the surf, bent under the rope, with low sun on the sea behind him.",
    view: ["full-body", "front", "golden-hour", "advanced"], tags: ["middle-aged", "fisherman", "sea", "surf", "water", "net", "rope", "pulling", "action", "gesture", "working-life", "sweater", "wool", "cream", "rust", "blue", "sash", "cap", "beard", "barefoot", "feet", "hands", "looking-down", "backlight", "outdoor"],
    focus: "Show the weight. Push the head and shoulder forward past the front foot, and let the net pull hard the other way.",
    landmarks: ["Both fists meet at the shoulder, close to the beard", "The head sits lower than the raised shoulder", "The net makes a dark triangle behind him down to the water"],
  },
  {
    ...scene("tarini-lamp", ["woman", "adult"]), title: "Lighting the Temple Lamp",
    description: "At blue dusk she rises on her toes to light a hanging lamp, in silk with a red and gold border. The rich color follows Indian oil painting of the 1800s.",
    view: ["full-body", "profile", "dramatic", "advanced"], tags: ["tarini", "india", "temple", "pillars", "stone", "lamp", "flame", "firelight", "warm-cool", "standing", "tiptoe", "arm-raised", "reaching", "sari", "silk", "peacock-blue", "crimson", "gold", "belt", "brass", "braid", "jasmine", "barefoot", "feet", "anklet", "looking-up", "low-key"],
    focus: "Two lights, two colors. Keep warm gold only on what the flame can see, and let everything else go blue.",
    landmarks: ["The line runs from the back heel through the hip to the flame", "The flame is the brightest and warmest point; nothing else may reach it", "The long braid hangs straight and shows how far the body leans"],
  },
  {
    ...scene("consuelo-shawl", ["woman", "senior"]), title: "Consuelo at Seventy-Two",
    description: "An old flamenco dancer arches back and opens her shawl like a wing, lit from the floor, with her own shadow dancing behind her.",
    view: ["full-body", "profile", "dramatic", "advanced"], tags: ["senior", "spain", "flamenco", "dance", "dancer", "movement", "backbend", "arm-raised", "chin-up", "shawl", "fringe", "embroidery", "ivory", "black", "red", "ruffles", "train", "fitted", "silver-hair", "bun", "flower", "wrinkles", "stage", "footlights", "low-light", "cast-shadow", "low-key"],
    focus: "Make the shawl with a big loaded brush in one go: a light wing first, then folds from the shoulder outward, fringe last.",
    landmarks: ["The body is one long backward curve from chin to train", "The shawl leaves the shoulder and opens to the right like a sail", "The wall shadow repeats the raised arm, larger and softer"],
  },
  {
    ...scene("emil-fencer", ["none", "child"]), title: "Emil After the Lesson",
    description: "A fifteen-year-old fencer rests in an empty hall, mask under his arm, foil to the floor. Cream, white and gray in quiet window light.",
    view: ["full-body", "three-quarter", "window", "intermediate"], tags: ["teen", "boy", "fencer", "sport", "standing", "contrapposto", "resting", "foil", "mask", "gloves", "jacket", "breeches", "stockings", "white", "cream", "gray", "curly-hair", "looking-away", "hands", "interior", "wooden-floor", "limited-palette", "high-key"],
    focus: "White clothes are never white. Compare: warm cream in the light, cool gray in the shadow, and only one or two spots of real white.",
    landmarks: ["The foil makes a long diagonal from the hand to the floor", "The round mask is the darkest shape and sits on the hip", "His face and the front of the jacket turn to the window"],
  },
];
