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
];
