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
  {
    ...scene("bruno-forge", ["man", "adult"]), title: "Bruno's Forge, Father and Son",
    description: "A blacksmith of 42 lifts his hammer while his son, 12, works the bellows. The glowing iron and the fire are the only lights.",
    view: ["full-body", "three-quarter", "dramatic", "advanced"], tags: ["middle-aged", "child", "boy", "two-people", "family", "blacksmith", "forge", "fire", "firelight", "candlelight-painting", "action", "arm-raised", "hammer", "anvil", "tongs", "bellows", "apron", "leather", "linen", "cap", "beard", "hands", "looking-down", "working-life", "low-key", "dark-background"],
    focus: "Start from a dark page. Put in the glowing bar first, then only the edges that face it: forearms, cheeks, apron, sleeves.",
    landmarks: ["Hammer, iron and the boy's head make a triangle", "The light comes from below, so the shadows on the faces go up", "The raised arm and the lowered arm form one long slope"],
  },
  {
    ...scene("maja-geese", ["none", "child"]), title: "Maja and the White Geese",
    description: "A farm girl of eleven runs laughing down an orchard path with a flock of white geese. Broken sun and violet shade, as Nordic painters loved it.",
    view: ["full-body", "three-quarter", "hard-sun", "intermediate"], tags: ["child", "girl", "farm", "geese", "bird", "animal", "wings", "running", "action", "movement", "laughing", "braids", "blonde", "dress", "blue", "apron", "white", "stockings", "clogs", "orchard", "blossom", "dappled-light", "path", "spring", "outdoor"],
    focus: "Paint the shadows on the path before the geese. White birds need that violet and gray around them, or they vanish.",
    landmarks: ["Only one foot is near the ground; the other kicks up behind", "Both arms open wide and keep her balance", "The geese make a loose half circle in front of her"],
  },
  {
    ...scene("lotte-hayloft", ["none", "child"]), title: "Lotte: Lost in a Book",
    description: "A student of seventeen has climbed into the hayloft with an apple and a book, and has forgotten the time.",
    view: ["full-body", "three-quarter", "window", "intermediate"], tags: ["teen", "girl", "reading", "book", "apple", "seated", "hay", "barn", "country-life", "dress", "linen", "knit", "vest", "gray", "red", "kerchief", "socks", "wool", "boots", "looking-down", "hands", "light-beam", "earth-palette", "low-key"],
    focus: "One small red in a brown picture. Keep the kerchief the only strong color and let hay, dress and wood stay quiet neighbors.",
    landmarks: ["Head, book and knees make a closed triangle", "The two feet lie together and point down to the right", "The brightest light sits on the forehead, the apple and the page"],
  },
  {
    ...scene("vesna-bow", ["woman", "adult"]), title: "Vesna Draws the Bow",
    description: "In morning mist she stands like a capital T and holds the arrow at her chin, green wool against rust-red ferns.",
    view: ["full-body", "profile", "soft-studio", "advanced"], tags: ["vesna", "archer", "bow", "arrow", "legend", "standing", "action", "tension", "arms-raised", "tunic", "wool", "green", "cape", "rust", "leather", "leggings", "boots", "belt", "fitted", "braids", "red-hair", "hands", "looking-away", "forest", "mist", "autumn", "fern", "outdoor"],
    focus: "The string shows the strength. Draw the arms as one level line, then the bow as one clean curve that wants to spring back.",
    landmarks: ["Front fist, chin and back elbow are almost on one line", "The feet stand wider than the shoulders", "Trees get paler with distance; only the nearest trunk is dark"],
  },
  {
    ...scene("anselm-storm", ["man", "young-adult"]), title: "Anselm in the Storm",
    description: "A young man of 26 stands on a sea rock and leans into the wind, coat and scarf flying. The sky is as important as he is.",
    view: ["full-body", "three-quarter", "dramatic", "intermediate"], tags: ["man", "standing", "contrapposto", "romantic-painting", "storm", "clouds", "sky", "sea", "waves", "rock", "cliff", "wind", "movement", "coat", "black", "scarf", "cream", "waistcoat", "plum", "boots", "hat", "wavy-hair", "looking-away", "hands", "low-horizon", "silhouette", "outdoor"],
    focus: "Paint the wet sky first and leave a hole of light. The dark figure goes on top at the end, with a sharp edge on the wind side.",
    landmarks: ["The horizon is low, near his knees, so he looks tall", "The front foot is higher and the knee points into the wind", "Scarf and coat tail fly the same way at two heights"],
  },
  {
    ...scene("idris-indigo", ["man", "adult"]), title: "Idris at the Indigo Pit",
    description: "He pulls a heavy wet cloth from a round dye pit, arms blue to the elbow, in the sun of Kano in northern Nigeria, a city known for its indigo pits.",
    view: ["full-body", "three-quarter", "hard-sun", "advanced"], tags: ["idris", "nigeria", "africa", "dyer", "indigo", "blue", "yellow", "warm-cool", "cloth", "wet", "pulling", "action", "gesture", "arms-raised", "wide-stance", "tunic", "headcloth", "beard", "barefoot", "feet", "hands", "looking-down", "cast-shadow", "working-life", "limited-palette", "outdoor"],
    focus: "Two colors do the whole job: ochre and indigo. Mix them for the grays, and the shadows will match both the wall and the cloth.",
    landmarks: ["The cloth hangs straight down while the body leans away from it", "The legs open into a wide triangle over the pit", "The hanging cloths make a calm level band behind the action"],
  },
  {
    ...scene("folake-market", ["woman", "adult"]), title: "Folake, Queen of the Market",
    description: "A trader of 44 stands with a hand on her hip and a basket of red peppers, in orange lace and a great pink head wrap.",
    view: ["full-body", "front", "hard-sun", "beginner"], tags: ["middle-aged", "nigeria", "africa", "market", "standing", "contrapposto", "hand-on-hip", "smile", "direct-gaze", "full-figure", "head-wrap", "gele", "lace", "orange", "pink", "turquoise", "yellow", "pattern", "wrapper", "beads", "coral", "basket", "peppers", "red", "sandals", "hands", "flat-color", "cast-shadow", "bold-colour", "plain-background"],
    focus: "Think in cut paper. Five flat shapes come first: wrap, face, blouse, skirt, basket. Add lace and pattern only where the light falls.",
    landmarks: ["The head wrap is almost as wide as her shoulders", "The bent elbow and the basket balance each other", "The skirt pattern bends round the hip and shows its form"],
  },
  {
    ...scene("suhani-swing", ["woman", "adult"]), title: "Suhani on the Monsoon Swing",
    description: "Under a great mango tree she stands on a swing in light rain, green silk and a saffron veil against a blue-gray sky.",
    view: ["full-body", "front", "soft-studio", "advanced"], tags: ["suhani", "india", "monsoon", "rain", "clouds", "swing", "ropes", "tree", "mango", "standing", "movement", "arms-raised", "smile", "direct-gaze", "skirt", "silk", "green", "gold", "border", "blouse", "crimson", "veil", "saffron", "sheer-fabric", "jasmine", "long-hair", "black-hair", "anklet", "barefoot", "feet", "outdoor"],
    focus: "Tilt the ropes and the plank a little. A swing drawn straight stands still; a small slope makes it fly.",
    landmarks: ["The skirt is a wide bell, about twice the width of the shoulders", "Veil and hair stream to the same side", "Both hands hold the ropes above shoulder height"],
  },
  {
    ...scene("matthias-candle", ["man", "senior"]), title: "Matthias: One Candle, One Book",
    description: "At eighty he follows the line with a finger and protects the flame with his other hand. One small light holds the whole picture together.",
    view: ["half-body", "three-quarter", "warm-ambient", "advanced"], tags: ["senior", "old-master-light", "candle", "candlelight-painting", "flame", "reading", "book", "scholar", "seated", "beard", "white-hair", "wrinkles", "glasses", "robe", "wool", "red", "fur", "hourglass", "walnut", "table", "hands", "looking-down", "low-light", "low-key", "dark-background"],
    focus: "Light gets weaker with every step from the candle. Make the hand by the flame brightest, then the page, the beard, the sleeve, and stop there.",
    landmarks: ["The back makes one big dark hill", "Face, finger and flame form a small triangle of light", "The fingertips by the flame glow red at the edges"],
  },
  {
    ...scene("ruth-walter-dance", ["woman", "senior"]), title: "Ruth and Walter Dance in the Kitchen",
    description: "She is 75, he is 78, the radio is on. Two old people hold each other in the afternoon sun and barely move.",
    view: ["full-body", "three-quarter", "window", "intermediate"], tags: ["senior", "couple", "two-people", "dance", "embrace", "love", "standing", "smile", "eyes-closed", "looking-down", "white-hair", "curly-hair", "bald", "moustache", "dress", "poppies", "red", "cardigan", "green", "shirt", "braces", "slippers", "kitchen", "radio", "checkered-floor", "hands", "cast-shadow", "interior", "everyday-life"],
    focus: "Draw the two as one shape first, like a single tree. Split it into two people only when the outside line feels right.",
    landmarks: ["Her head rests just under his chin", "The joined hands are level with her cheek", "Her lifted heel is the only sign of the dance step"],
  },
];
