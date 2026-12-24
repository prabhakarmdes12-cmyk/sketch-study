import { muse } from "./muse-seeds";
import type { StudyDraft } from "./study-set-drafts";

/** A second invented model: modern clothes, bare architecture and flat color, for learning big graphic shapes. */
const pose = (name: string) => ({ ...muse(`juno-${name}`), who: ["woman", "young-adult"] as ["woman", "young-adult"], category: "figure" as const });
const HER = ["black-hair", "braids", "fringe", "blue", "modern-fashion", "contemporary-art", "minimal"];

export const juno: StudyDraft[] = [
  {
    ...pose("gallery"), title: "Juno: Blue Coat, Orange Circle",
    description: "In a white gallery a woman with black and blue braids stands in a sculptural cobalt coat before a huge orange circle.",
    view: ["full-body", "front", "soft-studio", "beginner"], tags: [...HER, "gallery", "standing", "coat", "orange", "pink", "direct-gaze", "hand-on-shoulder", "flat-color", "complementary-colors"],
    focus: "Treat it as a cut-paper picture: circle, coat, trousers, floor. Five flat shapes in the right places already look like her.",
    landmarks: ["The head sits inside the lower right of the circle", "The round sleeves are wider than the hips", "The slanted hem points down to one side"],
  },
  {
    ...pose("stairs"), title: "Juno: White Pleats on Concrete",
    description: "She leans back across a wide concrete staircase in a white pleated dress, while a sharp triangle of sun falls on the wall.",
    view: ["full-body", "three-quarter", "hard-sun", "advanced"], tags: [...HER, "architecture", "concrete", "stairs", "reclining", "seated", "white", "pleats", "direct-gaze", "geometric", "hands", "diagonal"],
    focus: "Find the long slope from her head down to the front shoe. The stairs run the same way, so check one against the other.",
    landmarks: ["The triangle of light points above the raised knee", "All pleats of the skirt spread out from the hip", "The elbow behind her rests one step higher than her seat"],
  },
  {
    ...pose("circle"), title: "Juno: Curled in the Circle",
    description: "All in fitted black, she sits curled inside a round opening in a concrete wall, her feet on the curve and pale sky behind her.",
    view: ["full-body", "three-quarter", "soft-studio", "beginner"], tags: [...HER, "architecture", "concrete", "seated", "curled", "fitted", "black", "turtleneck", "barefoot", "feet", "direct-gaze", "circle", "negative-space", "silhouette"],
    focus: "Draw the circle first. Then draw the pieces of sky between her and the wall, and the black shape of the body appears by itself.",
    landmarks: ["Her back and her foot follow the same curve", "The knee comes up almost to the height of the shoulder", "The face is the only light shape inside the dark one"],
  },
  {
    ...pose("chair"), title: "Juno: Sideways on Red",
    description: "In a fitted blue jumpsuit she lounges across a round red armchair in a room that is pink from floor to wall.",
    view: ["full-body", "three-quarter", "soft-studio", "intermediate"], tags: [...HER, "color-block", "seated", "lounging", "chair", "red", "pink", "fitted", "jumpsuit", "hands", "direct-gaze", "flat-color"],
    focus: "Mix just three colors, blue, red and pink, each in a light and a dark version. Six puddles paint the whole picture.",
    landmarks: ["The body leans from upper left to lower right", "One leg lies over the armrest and the other hangs down", "The hanging arm drops straight, like a plumb line"],
  },
  {
    ...pose("corner"), title: "Juno: Big X in Yellow",
    description: "Dressed like a dancer in black, she stretches from wall to wall in a yellow corner and looks up at her high hand.",
    view: ["full-body", "three-quarter", "soft-studio", "beginner"], tags: [...HER, "color-block", "dance", "standing", "stretch", "fitted", "black", "yellow", "gesture", "action-lines", "hands", "barefoot", "feet", "chin-up"],
    focus: "A perfect one-minute gesture. Draw one line from the high hand to the low hand and one line for each leg, then add thickness.",
    landmarks: ["The arms make one straight slanted line through the shoulders", "One knee is bent and the other leg is almost straight", "The corner of the room is an upright line to measure from"],
  },
  {
    ...pose("block"), title: "Juno: Sculpture on a Pink Block",
    description: "She crouches on a big coral cube in fitted green, chin on her hand, and looks straight at us like a statue on its base.",
    view: ["full-body", "front", "hard-sun", "advanced"], tags: [...HER, "color-block", "crouching", "cube", "green", "coral", "pale-blue", "fitted", "ribbed", "hands", "direct-gaze", "chin-in-hand", "cast-shadow", "foreshortening"],
    focus: "The thighs point toward us, so they look very short. Trust what you see and draw them as rounded blocks.",
    landmarks: ["Both knees are wider than the shoulders", "The straight arm drops between the knees to the cube", "The shadow on the wall repeats the pose in a simple shape"],
  },
  {
    ...pose("ring"), title: "Juno: Touching the Light",
    description: "In a black room she stands before a huge ring of white light and lifts one hand to touch it.",
    view: ["full-body", "three-quarter", "dramatic", "advanced"], tags: [...HER, "installation", "standing", "arm-up", "light-ring", "low-key", "dark-background", "rim-light", "silver", "fitted", "chin-up", "reflection", "circle"],
    focus: "Keep the ring as untouched paper and paint the dark round it. On her body, use light only on the edges that face the ring.",
    landmarks: ["The raised arm bends at the elbow like a hook", "The black trousers almost melt into the dark", "The ring appears again, upside down, on the shiny floor"],
  },
  {
    ...pose("arch"), title: "Juno: Bent Like a Bow",
    description: "In front of a tall concrete arch she bends backward with both arms stretched, her braids hanging straight down.",
    view: ["full-body", "profile", "soft-studio", "advanced"], tags: [...HER, "architecture", "concrete", "dance", "standing", "backbend", "gesture", "white", "gray", "fitted", "barefoot", "feet", "hands", "chin-up", "arch"],
    focus: "One curve runs from the heel through the hips to the fingertips. Draw it in a single stroke before anything else.",
    landmarks: ["The hips are pushed forward over the toes", "The braids are the only true upright line, so use them as a plumb line", "The arch behind her bends the same way"],
  },
  {
    ...pose("lunge"), title: "Juno: The Long Lunge",
    description: "A dancer in fitted burgundy holds a deep lunge in a white studio, arms stretched in one line before a pale half circle.",
    view: ["full-body", "profile", "soft-studio", "intermediate"], tags: [...HER, "dance", "lunge", "action-pose", "gesture", "burgundy", "fitted", "barefoot", "feet", "hands", "muscles", "looking-away", "circle"],
    focus: "Fitted clothes show the body clearly. Draw the ribs as an egg and the hips as a box, then join them with the bend of the waist.",
    landmarks: ["The front shin stands upright", "The front thigh is level with the floor", "The two arms make one long slope over the shoulders"],
  },
  {
    ...pose("mirror"), title: "Juno: Front and Back",
    description: "In a slim black dress she touches the edge of a leaning mirror, so we see her back and her face at the same time.",
    view: ["full-body", "front", "soft-studio", "advanced"], tags: [...HER, "gallery", "mirror", "reflection", "standing", "from-behind", "black", "fitted", "knit-dress", "hand-on-hip", "direct-gaze", "contrapposto", "boots"],
    focus: "Two views of one pose. Draw the mirror frame first, then compare the heights of the head, elbow and hem in both figures.",
    landmarks: ["The figure in the mirror is smaller because it is farther away", "The touching hands meet exactly at the glass edge", "The dress is one long S-curve seen from behind"],
  },
  {
    ...pose("roof"), title: "Juno: Late Sun on the Roof",
    description: "She leans back on a white roof terrace with one knee up and her head on her hand, while long shadows cross the floor.",
    view: ["full-body", "three-quarter", "golden-hour", "intermediate"], tags: [...HER, "outdoor", "architecture", "rooftop", "seated", "reclining", "cream", "sage-green", "fitted", "ribbed", "looking-away", "hands", "cast-shadow", "warm-palette"],
    focus: "The sun is low, so shadows are long and blue. Paint them in one go with a big brush, before the small folds.",
    landmarks: ["The straight arm, the back and the floor make a triangle", "The elbow rests on the raised knee and holds up the head", "The lower leg lies almost flat along the ground"],
  },
];
