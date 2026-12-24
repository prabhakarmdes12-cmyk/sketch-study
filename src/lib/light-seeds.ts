import { muse } from "./muse-seeds";
import { pexels, type StudyDraft } from "./study-set-drafts";

/**
 * Twenty poses chosen for their light: caustics, stained glass, hat-brim dots, two rims, one lantern.
 * Each teaches a lighting setup the rest of the library was short of. Ten are free photographs,
 * ten are original AI-generated pictures of invented people.
 */
const photo = (id: string, by: string) => ({ ...pexels(id), slug: `light-${id}`, credit: `${by} · Pexels (Pexels License)`, featured: true });

const made: StudyDraft[] = [
  {
    ...muse("tarini"), title: "Tarini: Light off the Water", who: ["woman", "adult"], category: "figure",
    description: "On the steps of an old stepwell, a woman in a teal sari touches the water, and ripples of light climb her arm and face.",
    view: ["full-body", "three-quarter", "golden-hour", "advanced"], tags: ["india", "stepwell", "sari", "teal", "water", "caustics", "underlight", "braid", "jasmine", "seated", "looking-down", "hands", "warm-and-cool", "architecture"],
    focus: "The light comes from below. Paint face and arm in their shadow color first, then keep the bright ripple lines thin, broken and curved round the form.",
    landmarks: ["The braid drops straight down like a plumb line", "The reaching arm is as long as the whole torso", "The light lines are wide apart near the water and close together on the face"],
  },
  {
    ...muse("rowena"), title: "Rowena: Stained-Glass Color", who: ["woman", "adult"],
    description: "A red-haired woman turns toward a church window, and patches of red, violet and green light rest on her cheek and collar.",
    view: ["head-shoulders", "three-quarter", "window", "advanced"], tags: ["stained-glass", "colored-light", "red-hair", "freckles", "updo", "loose-strands", "white-shirt", "linen", "looking-away", "dark-background"],
    focus: "Finish the head as a normal light-and-shadow study. Then glaze each color patch over the dry skin, keeping the value underneath the same.",
    landmarks: ["The far eye almost touches the bridge of the nose", "The violet patch covers the nose and the near cheek", "The jaw meets the neck directly under the ear"],
  },
  {
    ...muse("citlali"), title: "Citlali: Sun through a Straw Hat", who: ["woman", "adult"],
    description: "Seen from a little below, a woman with two braids lifts her chin under a woven hat that scatters dots of sun over her face.",
    view: ["head-shoulders", "front", "hard-sun", "advanced"], tags: ["mexico", "straw-hat", "hat", "braids", "patterned-light", "dappled-light", "chin-up", "earrings", "lace", "orange-background", "direct-gaze", "calm"],
    focus: "The whole face sits in the hat's shadow. Mask or save the small sun dots first, then lay one warm shadow wash across everything.",
    landmarks: ["The brim makes a wide oval round the head", "From below, the nose looks short and the nostrils show", "The dots are round in the middle of the cheek and stretch at its edge"],
  },
  {
    ...muse("wanjiru"), title: "Wanjiru: Two Lines of Light", who: ["woman", "adult"],
    description: "A woman with a shaved head and a hammered brass collar, lit only by two narrow lights behind her shoulders.",
    view: ["head-shoulders", "front", "dramatic", "advanced"], tags: ["kenya", "shaved-head", "deep-skin-tone", "rim-light", "brass", "collar", "gold", "earrings", "low-key", "black-background", "symmetry", "direct-gaze"],
    focus: "Work on dark paper, or cover the sheet with charcoal, and pull the two bright edges out with an eraser. The front of the face stays quiet.",
    landmarks: ["The bright edge is widest on the forehead and cheekbone", "One side is cool and the other warm", "The collar is as wide as the head is tall"],
  },
  {
    ...muse("idris"), title: "Idris: One Light Overhead", who: ["man", "senior"], mono: true,
    description: "A black-and-white portrait of a man in his sixties, hands folded under his chin, with one lamp straight above.",
    view: ["half-body", "front", "dramatic", "advanced"], tags: ["top-light", "hands", "folded-hands", "beard", "grey-hair", "wrinkles", "deep-skin-tone", "knitwear", "direct-gaze", "low-key", "black-background", "serious", "charcoal"],
    focus: "Top light carves the skull. Leave the paper bare on the forehead, nose and knuckles, and let both eye sockets fall into shadow.",
    landmarks: ["The nose shadow drops straight down to the lip", "The elbows and head make a wide triangle", "The knuckles step down in two rows"],
  },
  {
    ...muse("rin"), title: "Rin: Lantern in Blue Snow", who: ["woman", "young-adult"], category: "figure",
    description: "Snow falls at dusk while a woman in an indigo kimono holds a paper lantern close, and its warmth lights her face from below.",
    view: ["half-body", "three-quarter", "warm-ambient", "advanced"], tags: ["japan", "lantern", "snow", "winter", "kimono", "indigo", "underlight", "firelight", "warm-and-cool", "hands", "bun", "looking-down", "smile", "night"],
    focus: "Two families of color meet here: orange near the lantern, blue away from it. Mix them on separate sides of the palette and let them meet at the cheek.",
    landmarks: ["The lantern is about as big as the face", "The brightest skin is the lower cheek and fingertips", "The nose shadow points up, not down"],
  },
  {
    ...muse("leela"), title: "Leela: Odissi, Three Bends", who: ["woman", "adult"], category: "figure",
    description: "A dancer inspired by Odissi stands in a triple bend, with ankle bells, red-painted feet and one hand raised in a mudra.",
    view: ["full-body", "three-quarter", "dramatic", "advanced"], tags: ["india", "odissi", "dance", "dancer", "tribhangi", "mudra", "contrapposto", "sari", "pleats", "silver-jewellery", "flowers-in-hair", "feet", "hands", "barefoot", "dark-background", "stage"],
    focus: "Start with three tilts: head one way, chest the other, hips back again. The costume only makes sense once that S is on the paper.",
    landmarks: ["The head, ribs and hips each lean a different way", "The two forearms are nearly parallel", "The pleats open from the waist like a fan"],
  },
  {
    ...muse("anouk"), title: "Anouk: Ribbons, Seen from Above", who: ["woman", "young-adult"], category: "figure",
    description: "From high above, a dancer sits on a worn stage and ties her shoe, with a long shadow stretching the other way.",
    view: ["full-body", "front", "dramatic", "advanced"], tags: ["ballet", "dancer", "high-angle", "foreshortening", "perspective", "cast-shadow", "seated", "tulle", "pointe-shoes", "hands", "feet", "bun", "looking-down", "negative-space"],
    focus: "Seen from above, the head is close and the feet are far. Measure how small the lower legs really are before you trust your eye.",
    landmarks: ["You see the top of the head and hardly any face", "The skirt makes one flat oval on the floor", "The shadow is longer than the figure"],
  },
  {
    ...muse("ines"), title: "Inês: Upside Down", who: ["woman", "adult"],
    description: "Lying on green linen with leaves in her hair, a woman looks up at us with her head toward the bottom of the page.",
    view: ["head-shoulders", "front", "window", "advanced"], tags: ["portugal", "upside-down", "lying-down", "long-hair", "waves", "leaves", "flowers-in-hair", "linen", "green-background", "hands", "direct-gaze", "high-angle", "calm"],
    focus: "Don't turn the page round. Copy shapes and distances as they are, and you will stop drawing what you think a face looks like.",
    landmarks: ["The lips are the highest feature and the brows the lowest", "The hair spreads wider than the shoulders", "The hand runs along the cheek to the hairline"],
  },
  {
    ...muse("veda"), title: "Veda: Rain Outside, Lamp Inside", who: ["woman", "adult"], category: "figure",
    description: "A woman in round glasses reads on a window seat, blue rain light on one side, a small brass lamp on the other, a cat asleep at her feet.",
    view: ["full-body", "three-quarter", "window", "advanced"], tags: ["india", "reading", "book", "glasses", "seated", "barefoot", "feet", "hands", "cat", "rain", "window-light", "warm-and-cool", "shawl", "drapery", "interior", "looking-down", "quiet"],
    focus: "Decide which light is boss. Here the cool window lights the knees and page; the lamp only warms the wall and the edge of the shawl.",
    landmarks: ["The knees are nearly as high as the elbows", "Book, knees and feet make one zigzag", "The cat is about as long as her shin"],
  },
];

const photographs: StudyDraft[] = [
  {
    ...photo("4974360", "cottonbro studio"), title: "Rainbow across a Cheek", who: ["woman", "adult"],
    description: "A freckled, red-haired woman near profile, with a thin band of rainbow light running from brow to chin.",
    view: ["close-up", "profile", "hard-sun", "advanced"], tags: ["rainbow", "colored-light", "freckles", "red-hair", "light-eyes", "sunlight", "brown-background", "looking-away"],
    focus: "The band shows the shape of the face, like a contour line. Watch where it bends at the brow, the cheek and the lip.",
    landmarks: ["The band curves in under the cheekbone", "The brow, nose tip and chin make the outer line", "The far edge of the face is the brightest skin"],
  },
  {
    ...photo("4037207", "Jonaorle"), title: "Head above Still Water", who: ["woman", "adult"],
    description: "Wet hair combed back, a woman rests her chin at the waterline, and her face doubles below in broken ripples.",
    view: ["close-up", "three-quarter", "soft-studio", "advanced"], tags: ["water", "reflection", "wet-hair", "head-tilt", "direct-gaze", "blue", "symmetry", "freckles"],
    focus: "Draw the real face first. The reflection has the same shapes with lower contrast, darker lights and softer edges.",
    landmarks: ["The mouth sits just above the water", "The eye line slants up to the right", "Ripples stretch the reflection sideways"],
  },
  {
    ...photo("11985356", "Максим"), title: "Hands under a Sheer Veil", who: ["woman", "adult"],
    description: "A woman holds her neck with both hands under a thin veil that catches a soft light from the side.",
    view: ["head-shoulders", "three-quarter", "soft-studio", "advanced"], tags: ["veil", "sheer-fabric", "tulle", "bride", "hands", "looking-away", "lost-edges", "blue-background", "make-up"],
    focus: "Draw the face and hands as if the veil were not there. Then lift a few light lines where the cloth folds over itself.",
    landmarks: ["The wrists frame the neck in a V", "The veil is only visible where it folds", "The nose and lips keep the sharpest edges"],
  },
  {
    ...photo("1559487", "Jack Winbow"), title: "Half Red, Half Blue", who: ["man", "young-adult"],
    description: "A man in a black turtleneck faces us, one side of his face red and the other blue, split down the nose.",
    view: ["head-shoulders", "front", "split", "intermediate"], tags: ["red-and-blue", "colored-light", "turtleneck", "direct-gaze", "short-hair", "low-key", "symmetry"],
    focus: "Squint until the color goes. Red and blue here are nearly the same gray, so it is the line between them that shapes the nose and lips.",
    landmarks: ["The colors meet along the ridge of the nose", "Both ears are level with the eyes and nose", "The turtleneck melts into the background"],
  },
  {
    ...photo("14501724", "Oksana Kovtunovych"), title: "Tree Shadow on a Wall", who: ["man", "young-adult"], category: "figure",
    description: "A man sits low against a sunlit wall with a hand at his face, under the huge shadow of a tree.",
    view: ["half-body", "front", "golden-hour", "intermediate"], tags: ["cast-shadow", "tree", "sunlight", "warm-palette", "knitwear", "hand-to-face", "seated", "negative-space", "thoughtful", "composition"],
    focus: "The shadow is the biggest shape in the picture. Place the tree first and fit the small figure into it.",
    landmarks: ["The head is just below the middle of the page", "The raised forearm leads up to the eye", "The trunk shadow slants down toward him"],
  },
  {
    ...photo("8377145", "PNW Production"), title: "Cross-Legged in a Bar of Sun", who: ["man", "adult"], category: "figure",
    description: "A barefoot man leans on a wall with his head tipped back, one hand shading his face, in hard light from a tall window.",
    view: ["full-body", "three-quarter", "hard-sun", "advanced"], tags: ["seated", "cross-legged", "barefoot", "feet", "hands", "locs", "beard", "deep-skin-tone", "white-shirt", "window-light", "cast-shadow", "interior", "high-contrast"],
    focus: "Two values are enough to begin: everything in sun and everything out of it. Join the shirt to the bright wall and the trousers to the floor.",
    landmarks: ["The crossed legs make a wide, low triangle", "The body leans off the vertical toward the wall", "The patches of sun on the floor point to his feet"],
  },
  {
    ...photo("14488150", "Criativa Pix Fotografia"), title: "Low Crouch in Warm Light", who: ["woman", "adult"], category: "figure",
    description: "A woman with cropped hair crouches on her heels, forearms on her knees, and turns her head sharply to the side.",
    view: ["full-body", "profile", "dramatic", "advanced"], tags: ["crouching", "deep-skin-tone", "short-hair", "shaved-head", "sequins", "warm-light", "low-key", "dark-background", "hands", "looking-away", "strong-planes"],
    focus: "Only warm highlights come out of the dark. Draw the shoulder, knees and shins as separate islands of light and connect them in your head.",
    landmarks: ["The knees are nearly as wide apart as the elbows", "The head turns a full quarter away from the chest", "Head, chest and feet stack over one vertical line"],
  },
  {
    ...photo("15326730", "Selina Ballard"), title: "Side Lunge on White", who: ["woman", "adult"], category: "figure",
    description: "On a white studio floor a woman sinks into a deep side lunge, one leg out straight, one hand pulling her ponytail up.",
    view: ["full-body", "front", "soft-studio", "intermediate"], tags: ["lunge", "action-pose", "high-key", "white-background", "ponytail", "barefoot", "feet", "gesture", "balance", "straight-leg", "deep-skin-tone"],
    focus: "Give it thirty seconds: one long line from the raised hand through the body to the far foot. Then find the supporting hand.",
    landmarks: ["The raised hand, head and far foot make one big triangle", "The planted hand sits directly under the shoulder", "The straight leg is longer than the torso and head together"],
  },
  {
    ...photo("19629396", "Osman Arabacı"), title: "Leap through Stage Smoke", who: ["woman", "adult"], category: "figure",
    description: "A dancer flies in a split leap over a wooden stage, arms open, half hidden by cold smoke.",
    view: ["full-body", "three-quarter", "dramatic", "advanced"], tags: ["dance", "dancer", "jump", "action-pose", "movement", "smoke", "mist", "stage", "lost-edges", "warm-and-cool", "low-key"],
    focus: "The smoke decides what stays sharp. Keep crisp edges on the face, hand and front foot, and let the back leg disappear.",
    landmarks: ["Both legs lie close to one level line", "The front arm rises a little above the shoulder", "Empty space under the feet makes the jump read"],
  },
  {
    ...photo("36121680", "atelierbyvineeth"), title: "Bharatanatyam on Stage, Guruvayur", who: ["woman", "adult"], category: "figure",
    description: "A dancer in rose and green silk stretches one arm out and rests her weight on a bent leg, heel to the floor, on a stage in Kerala.",
    view: ["full-body", "three-quarter", "soft-studio", "advanced"], tags: ["india", "kerala", "bharatanatyam", "dance", "dancer", "stage", "mudra", "pleats", "silk", "jewelry", "barefoot", "feet", "hands", "smile", "bold-colour"],
    focus: "Find the diagonal that runs from her pointing hand to the back hip. The pleated fan between the legs shows how far the knees are open.",
    landmarks: ["The outstretched arm is level with the shoulder", "The front heel touches down with the toes lifted", "The waist belt tilts with the hips"],
  },
];

export const lightAndPose: StudyDraft[] = [...made, ...photographs];
