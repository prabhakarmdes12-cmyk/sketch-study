import { muse } from "./muse-seeds";
import type { StudyDraft } from "./study-set-drafts";

/** A third invented model: lace, satin and pearls in soft light, close to nineteenth-century portrait painting. */
const pose = (name: string) => ({ ...muse(`elodie-${name}`), who: ["woman", "young-adult"] as ["woman", "young-adult"] });
const HER = ["dark-hair", "wavy-hair", "freckles", "romantic", "elegant"];

export const elodie: StudyDraft[] = [
  {
    ...pose("garden"), title: "Elodie: Sun Through Her Hair",
    description: "A calm portrait in a pink lace blouse, with a loose dark braid and morning sun glowing in every stray hair.",
    view: ["head-shoulders", "three-quarter", "golden-hour", "intermediate"], tags: [...HER, "outdoor", "garden", "braid", "lace", "pink", "backlight", "rim-light", "loose-strands", "direct-gaze", "hazel-eyes"],
    focus: "Start here to learn her face. It is all in soft shade, so keep it in middle values and save the brightest paper for the edge of the hair.",
    landmarks: ["The parted fringe frames the forehead like a tent", "The braid starts behind the ear and falls over one shoulder", "The mouth is a little wider than the nose"],
  },
  {
    ...pose("pearls"), title: "Elodie: Profile with Pearls",
    description: "In profile before bright curtains she lowers her eyes, with a cream ribbon in her hair and one string of pearls.",
    view: ["half-body", "profile", "window", "beginner"], tags: [...HER, "indoor", "ribbon", "bow", "pearls", "puff-sleeves", "cream", "cotton", "backlight", "looking-down", "calm", "long-neck"],
    focus: "One clean outline does most of the work. Draw forehead, nose, lips and chin as a single slow line against the light.",
    landmarks: ["The ear sits behind the middle of the head", "The neck slopes forward and does not stand straight", "The pearls follow the round form of the neck"],
  },
  {
    ...pose("roses"), title: "Elodie: Among White Roses", category: "figure",
    description: "In an ivory satin gown she stands among white roses, gathers her skirt in one hand and looks back at us.",
    view: ["half-body", "three-quarter", "hard-sun", "advanced"], tags: [...HER, "outdoor", "garden", "standing", "roses", "flowers", "satin", "lace", "ivory", "gown", "over-the-shoulder", "direct-gaze", "hands", "fitted", "dappled-light"],
    focus: "Satin is made of clear, hard-edged light and dark shapes. Copy those shapes exactly and do not blend them.",
    landmarks: ["The body makes a gentle S from the head to the hem", "All skirt folds start at the hand that holds them", "The dark hedge makes the pale shoulder easy to see"],
  },
  {
    ...pose("smoky"), title: "Elodie: Smoky Eyes",
    description: "A bold studio close-up with blue-black eye makeup, loose damp strands across the face and one bare shoulder above black velvet.",
    view: ["head-shoulders", "three-quarter", "hard-sun", "advanced"], tags: [...HER, "studio", "close-up", "makeup", "smoky-eyes", "velvet", "black", "loose-strands", "direct-gaze", "high-contrast", "fashion", "bare-shoulder"],
    focus: "The makeup makes the eye area one dark shape. Lay it in soft first, then cut the bright eye out of it with sharp edges.",
    landmarks: ["The shoulder nearest to us is level with the chin's shadow", "The nose shadow is small and has a hard edge", "The loose strands curve round the face and show its form"],
  },
  {
    ...pose("letter"), title: "Elodie: The Letter", category: "figure",
    description: "By a tall window a woman in a blue dress reads a letter, one hand on her chest, beside a jug of white lilac.",
    view: ["full-body", "three-quarter", "window", "intermediate"], tags: [...HER, "indoor", "seated", "chair", "reading", "letter", "blue", "dress", "ballet-shoes", "lilac", "flowers", "hands", "looking-down", "old-master-mood", "interior", "calm"],
    focus: "Light comes from one window on the left. The letter is the brightest small shape, and it leads the eye to her face.",
    landmarks: ["The head bends toward the letter", "The skirt makes one big triangle down to the floor", "The feet are crossed, with the front shoe lowest"],
  },
  {
    ...pose("ribbon"), title: "Elodie: Tying the Ribbon", category: "figure",
    description: "Seen from behind she lifts both arms and ties a long rose ribbon in her hair, her face in quiet profile.",
    view: ["half-body", "profile", "dramatic", "advanced"], tags: [...HER, "studio", "from-behind", "arms-up", "ribbon", "lace", "ivory", "rose", "dark-background", "hands", "looking-down", "fitted", "low-key"],
    focus: "The raised arms pull the back into a wide V. Paint the lace as one soft light shape and add only a few holes near the edge.",
    landmarks: ["The nearer elbow is much lower than the hand", "The waistband gives a clear line for the tilt of the hips", "The ribbon hangs straight down like a plumb line"],
  },
  {
    ...pose("stairs"), title: "Elodie: On the Marble Stairs", category: "figure",
    description: "On a curved marble staircase she lifts the front of a champagne satin gown and looks back in a beam of golden light.",
    view: ["full-body", "three-quarter", "golden-hour", "advanced"], tags: [...HER, "indoor", "architecture", "stairs", "standing", "satin", "gown", "champagne", "lace", "over-the-shoulder", "direct-gaze", "hands", "fitted", "warm-and-cool"],
    focus: "Warm light on the figure, cool gray around it. Paint the whole staircase in blue-gray first and leave her as dry white paper.",
    landmarks: ["The rail curves down and points to her hand", "One foot is a step higher, so that hip is higher too", "The hem flows over the steps in one long curve"],
  },
  {
    ...pose("floor"), title: "Elodie: The Wide Skirt", category: "figure",
    description: "She sits on a dark studio floor in the middle of a wide cream skirt and lifts her face to the light.",
    view: ["full-body", "three-quarter", "dramatic", "intermediate"], tags: [...HER, "studio", "seated", "floor", "tulle", "cream", "lace", "choker", "dark-background", "low-key", "looking-away", "chin-up", "hands", "old-master-mood"],
    focus: "The skirt is a flat cone. Paint it as one light shape, then darken the side away from the light with one soft wash.",
    landmarks: ["The skirt is more than twice as wide as the body is tall above it", "The long neck joins the lit face to the lit shoulder", "The raised knee makes the highest point of the skirt"],
  },
  {
    ...pose("grass"), title: "Elodie: Daisies and Cornflowers",
    description: "She lies in summer grass with flowers in her dark hair, holding a daisy beside her face.",
    view: ["half-body", "three-quarter", "soft-studio", "intermediate"], tags: [...HER, "outdoor", "lying", "from-above", "grass", "flowers", "daisies", "yellow", "green", "lace", "direct-gaze", "hands", "dappled-light", "calm"],
    focus: "Save the daisies by painting the green around them. Then the dark hair will frame the face without any outline.",
    landmarks: ["The line through the eyes is tilted, so set it first", "The bent arm makes a triangle with the shoulder", "The waistband marks the bottom third of the picture"],
  },
  {
    ...pose("boat"), title: "Elodie: Ripples", category: "figure",
    description: "Leaning over the side of an old wooden boat in a white summer dress, she touches the water with her fingertips.",
    view: ["full-body", "three-quarter", "golden-hour", "advanced"], tags: [...HER, "outdoor", "reclining", "boat", "lake", "water", "water-lilies", "white", "cotton", "straw-hat", "braid", "looking-down", "hands", "barefoot", "feet", "reflection"],
    focus: "The white dress is the only big light shape on dark green. Give its shadow side a light blue and leave the sunlit side as paper.",
    landmarks: ["The body follows the long slope of the boat", "The straight arm leads down to the rings in the water", "The hat covers the place where the body bends"],
  },
  {
    ...pose("cello"), title: "Elodie: Playing the Cello", category: "figure",
    description: "With closed eyes she plays an orange-brown cello in a bare room, in a green velvet dress.",
    view: ["full-body", "three-quarter", "window", "advanced"], tags: [...HER, "indoor", "seated", "chair", "music", "cello", "instrument", "velvet", "green", "fitted", "hands", "eyes-closed", "complementary-colors", "calm"],
    focus: "Draw the cello as a simple long box first, at the right slope. Her arms, knees and head are all placed around it.",
    landmarks: ["The cello and the bow cross almost at a right angle", "The bow arm is long and open, the other arm is folded", "The knees hold the widest part of the cello"],
  },
  {
    ...pose("balcony"), title: "Elodie: Evening Balcony", category: "figure",
    description: "In a sapphire silk gown she leans on a stone balcony and looks out over rooftops at sunset.",
    view: ["half-body", "profile", "golden-hour", "intermediate"], tags: [...HER, "outdoor", "standing", "leaning", "balcony", "sunset", "silk", "gown", "blue", "fitted", "hands", "looking-away", "architecture", "warm-and-cool", "landscape"],
    focus: "A pale orange sky and a strong blue dress are opposites on the color wheel. Keep everything else quiet and gray.",
    landmarks: ["The upper body leans forward and the hips stay back", "Both forearms lie flat along the rail", "The profile stands clear against the sky"],
  },
  {
    ...pose("earring"), title: "Elodie: The Pearl Earring",
    description: "At an old dressing table she fastens a pearl earring, and the oval mirror shows us her face.",
    view: ["half-body", "front", "window", "advanced"], tags: [...HER, "indoor", "seated", "mirror", "reflection", "from-behind", "pearls", "satin", "gray", "lace", "bun", "hands", "peony", "flowers", "fitted", "old-master-mood"],
    focus: "There are two heads to draw. Make the one in the mirror a little softer and lighter, so the near one stays in front.",
    landmarks: ["The oval frame leans slightly, so set its slope first", "The raised elbows are level with the table's edge or just above", "The low bun balances the weight of the mirror"],
  },
  {
    ...pose("swing"), title: "Elodie: On the Swing", category: "figure",
    description: "Laughing in a spring orchard, she leans back on a rope swing with her legs stretched out in front.",
    view: ["full-body", "three-quarter", "hard-sun", "intermediate"], tags: [...HER, "outdoor", "seated", "swing", "movement", "orchard", "spring", "peach", "lace", "smile", "teeth", "hands", "gesture", "dappled-light", "joy"],
    focus: "Head, hips and feet lie on one long slope. Draw that slope and the two ropes, and the swing already moves.",
    landmarks: ["The ropes are almost straight and run off the top", "Each hand holds a rope at about shoulder height", "The skirt hangs behind the legs and shows the wind"],
  },
  {
    ...pose("hat"), title: "Elodie: Light Through Straw",
    description: "Under a wide woven hat she smiles a little, with tiny spots of sun scattered over her face and collar.",
    view: ["head-shoulders", "front", "hard-sun", "advanced"], tags: [...HER, "outdoor", "hat", "straw-hat", "light-pattern", "dappled-light", "terracotta", "white", "smile", "direct-gaze", "hands", "summer"],
    focus: "Paint the shadow over the whole face first and leave the light spots dry. If you lose some, lift them out with a damp brush.",
    landmarks: ["The spots bend with the form of the nose and cheek", "The brim casts one soft edge across the forehead", "The hand at the brim is almost as long as the face"],
  },
  {
    ...pose("candle"), title: "Elodie: One Candle",
    description: "In a burgundy velvet dress she rests her chin on her hand and looks past the flame of a single candle.",
    view: ["half-body", "three-quarter", "dramatic", "intermediate"], tags: [...HER, "indoor", "candle", "candlelight", "low-key", "dark-background", "velvet", "burgundy", "lace", "chin-in-hand", "hands", "looking-away", "old-master-mood", "warm-palette"],
    focus: "Everything gets darker as it moves away from the flame. Test this with five gray steps before you start.",
    landmarks: ["The flame is about as high as the chin", "The hand under the chin holds the weight of the head", "The hair almost disappears into the dark"],
  },
  {
    ...pose("veil"), title: "Elodie: The Dotted Veil",
    description: "A cool fashion portrait: small black hat, dotted veil over the eyes, deep red lips and a high black collar.",
    view: ["head-shoulders", "three-quarter", "soft-studio", "advanced"], tags: [...HER, "studio", "veil", "hat", "black", "red-lips", "fashion", "bun", "long-neck", "chin-up", "gray-background", "fitted", "vintage"],
    focus: "Finish the face completely before the veil. Then add the dots with a dry, sharp brush, smaller where the net turns away.",
    landmarks: ["The veil ends just above the mouth", "The jaw makes a clean line from ear to chin", "The dark collar and dark hat frame the light face"],
  },
  {
    ...pose("ballet"), title: "Elodie: Before the Lesson", category: "figure",
    description: "In a quiet ballet room she bends forward on a bench and ties the ribbon of one pink shoe.",
    view: ["full-body", "profile", "window", "intermediate"], tags: [...HER, "indoor", "ballet", "dance", "seated", "bending", "tulle", "pale-blue", "fitted", "bun", "ribbon", "hands", "feet", "ballet-shoes", "looking-down", "pastel"],
    focus: "The back is one long curve from hip to neck. Find it first, then hang the head and the arms from it.",
    landmarks: ["The head is lower than the top of the back", "Both arms reach straight down to the ankle", "The front leg and the back leg make an open triangle"],
  },
  {
    ...pose("snow"), title: "Elodie: Red Coat in the Snow",
    description: "In a snowy blue forest she turns to look at us, holding the collar of a scarlet coat, with flakes in her dark hair.",
    view: ["half-body", "three-quarter", "soft-studio", "beginner"], tags: [...HER, "outdoor", "winter", "snow", "red", "coat", "gloves", "fur-trim", "forest", "direct-gaze", "over-the-shoulder", "rosy-cheeks", "cool-palette"],
    focus: "Paint the forest wet-in-wet in blue-gray. When it is dry, put in the red coat, and spatter white paint for the last flakes.",
    landmarks: ["The body is seen from the side and only the head turns", "The gloves sit directly under the chin", "The pink of nose and cheeks makes one soft band"],
  },
];
