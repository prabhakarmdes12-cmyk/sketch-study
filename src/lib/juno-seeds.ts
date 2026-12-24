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
  {
    ...pose("walk"), title: "Juno: Red Suit, Long Stride",
    description: "In a slim red suit she walks past a white wall in hard sun, and her blue shadow walks along behind her.",
    view: ["full-body", "profile", "hard-sun", "beginner"], tags: [...HER, "outdoor", "architecture", "walking", "movement", "red", "tailored", "fitted", "blue-sky", "looking-away", "cast-shadow", "gesture"],
    focus: "In a walk the arms and legs swing opposite ways. When the left leg goes forward, the right arm does too.",
    landmarks: ["The two legs make a tall upside-down V", "The front foot lands on its heel, the back foot pushes with its toes", "The shadow is the same pose, only pushed to the side"],
  },
  {
    ...pose("jump"), title: "Juno: In the Air",
    description: "Caught in the middle of a high jump, she throws both arms wide and laughs while her braids fly up.",
    view: ["full-body", "front", "soft-studio", "intermediate"], tags: [...HER, "color-block", "dance", "jump", "action-pose", "movement", "arms-up", "smile", "teeth", "orange", "navy", "lilac", "fitted", "barefoot", "feet", "hands", "gesture"],
    focus: "The arms make a big V and the legs fold below it. The soft shadow on the floor, with a gap above it, is what makes her fly.",
    landmarks: ["The hands are the highest and widest points", "Both knees point outward and both heels tuck back", "The gap between feet and shadow shows the height of the jump"],
  },
  {
    ...pose("turn"), title: "Juno: Turning on One Foot",
    description: "A dancer in fitted teal turns on the ball of one foot, arms rounded, her braids swinging out like a carousel.",
    view: ["full-body", "three-quarter", "window", "advanced"], tags: [...HER, "dance", "turn", "balance", "movement", "teal", "fitted", "barefoot", "feet", "hands", "looking-away", "action-pose", "gesture"],
    focus: "Everything balances over one small foot. Draw a plumb line up from it and check that the head sits close to that line.",
    landmarks: ["The lifted knee makes a sideways triangle", "The toes of the lifted foot touch the standing knee", "The braids show the direction of the turn"],
  },
  {
    ...pose("stool"), title: "Juno: On the Tall Stool",
    description: "She sits upright on a steel stool in mustard and brown, smiling a little, in front of a mural of simple shapes.",
    view: ["full-body", "three-quarter", "window", "beginner"], tags: [...HER, "studio", "seated", "stool", "mustard", "brown", "fitted", "ribbed", "smile", "direct-gaze", "hands", "boots", "geometric", "mural"],
    focus: "The straight stool legs and the blue rectangle are ready-made rulers. Check every slope of the body against them.",
    landmarks: ["The straight arm presses down on the seat", "The near thigh is almost level", "One boot is on the bar and the other reaches for the floor"],
  },
  {
    ...pose("floor"), title: "Juno: Side Stretch",
    description: "Sitting on a white painted circle, a dancer in dark gray leans over one long leg and curves her arm above her head.",
    view: ["full-body", "front", "window", "advanced"], tags: [...HER, "color-block", "dance", "seated", "stretch", "gray", "terracotta", "fitted", "barefoot", "feet", "hands", "direct-gaze", "circle", "gesture"],
    focus: "One side of the waist is long and stretched, the other is short and folded. Draw the long side as one clean curve.",
    landmarks: ["The curve runs from the hip through the elbow to the fingers", "The braids hang straight down and show how far the head tips", "The straight leg and the bent leg together make a low, wide base"],
  },
  {
    ...pose("glass"), title: "Juno: Half Behind Glass",
    description: "Half of her stands sharp in the light and half melts into soft color behind a sheet of frosted glass, one palm raised.",
    view: ["half-body", "front", "soft-studio", "intermediate"], tags: [...HER, "installation", "standing", "glass", "blur", "lost-edges", "red", "fitted", "knitwear", "direct-gaze", "hands", "backlight"],
    focus: "Paint the left half wet-in-wet and the right half on dry paper. It is the clearest lesson in soft and hard edges.",
    landmarks: ["The glass edge runs down through the middle of the face", "The eyes stay level on both sides of the edge", "The raised hand is as high as the mouth and chin"],
  },
  {
    ...pose("fabric"), title: "Juno: Between Colored Veils",
    description: "In a slim white dress she steps between long hanging panels of coral and yellow cloth and moves one aside.",
    view: ["full-body", "front", "soft-studio", "intermediate"], tags: [...HER, "installation", "walking", "standing", "fabric", "translucent", "coral", "yellow", "white", "fitted", "knit-dress", "high-key", "hands", "looking-down"],
    focus: "White cloth takes color from what is near it. Paint her sleeve with a very thin coral, and keep the middle of the dress as paper.",
    landmarks: ["The panels are tall upright bands that frame her", "The hand pulls the cloth into folds that all start at the fingers", "One foot is directly in front of the other"],
  },
  {
    ...pose("collar"), title: "Juno: The Paper Collar", category: undefined,
    description: "A close portrait in black, with a big collar of folded white paper standing round her neck like rays.",
    view: ["half-body", "three-quarter", "rembrandt", "intermediate"], tags: [...HER, "studio", "portrait", "paper", "folds", "planes", "black", "fitted", "gray-background", "looking-away", "hands", "sculptural"],
    focus: "Folded paper is the best model for planes. Each side of a fold has one flat value, so practice there before you shade the face.",
    landmarks: ["All folds point to the middle of the neck", "The braids cross the paper as dark upright lines", "The fingertips only just touch the edge"],
  },
  {
    ...pose("silver"), title: "Juno: Silver Coat at Night",
    description: "On a wet plaza at night she looks back over her shoulder in a belted silver coat that catches pink and turquoise light.",
    view: ["full-body", "three-quarter", "dramatic", "advanced"], tags: [...HER, "outdoor", "night", "city", "standing", "silver", "magenta", "cyan", "fitted", "belt", "reflection", "over-the-shoulder", "direct-gaze", "boots", "low-key"],
    focus: "Silver has no color of its own. Paint only what it mirrors: pink on one side, turquoise on the other, with hard edges between.",
    landmarks: ["The belt marks the waist", "The legs stand wide like an open pair of scissors", "The reflections run straight down below each light"],
  },
];
