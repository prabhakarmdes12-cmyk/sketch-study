import { muse } from "./muse-seeds";
import type { StudyDraft } from "./study-set-drafts";

/**
 * Famous paintings, dressed: compositions after famous works and classical art, with every
 * sitter clothed. The pose, line of the body and light come from the famous work; the dress is
 * invented. Three new models — Ottoline, Rafael and Saanvi — join the familiar ones. None of the
 * twenty copies a single work. The full list is in docs/masterworks-plan.md.
 */
const scene = (name: string, who: NonNullable<StudyDraft["who"]>) => ({ ...muse(name), who, category: "figure" as const });

export const masterworks: StudyDraft[] = [
  {
    ...scene("ottoline-garden", ["woman", "young-adult"]), title: "Ottoline: Hollyhocks at the Gate",
    description: "A new model: a young woman of 25 with copper ringlets and freckles in a white blouse and sage skirt at a cottage gate, hollyhocks beside her.",
    view: ["half-body", "three-quarter", "soft-studio", "beginner"], tags: ["ottoline", "portrait", "reference", "new-model", "red-hair", "curly-hair", "ringlets", "freckles", "white-blouse", "sage-skirt", "cottage", "gate", "hollyhocks", "flowers", "overcast", "green", "direct-gaze", "outdoor", "garden", "hands", "english-rose"],
    focus: "Start here to learn her face. The light is flat and kind, so the whole head is one middle value with a small light on the cheek.",
    landmarks: ["The curls make a wide halo twice the width of the face", "The freckles gather across the nose and cheeks", "The hand on the gate points down along the skirt"],
  },
  {
    ...scene("rafael-studio", ["man", "young-adult"]), title: "Rafael: North Light in the Studio",
    description: "A new model: a young man of 28 in a loose white shirt stands among stacked canvases with his hands in his pockets, cool studio light on his face.",
    view: ["half-body", "three-quarter", "window", "beginner"], tags: ["rafael", "portrait", "reference", "new-model", "man", "young-man", "dark-hair", "curly-hair", "white-shirt", "studio", "canvases", "window-light", "north-light", "hands-in-pockets", "direct-gaze", "calm", "interior", "umber", "quiet"],
    focus: "The window lights one side of the face and leaves the other in a soft half-shadow. Keep that second side open, not black.",
    landmarks: ["The collar opens into a small dark triangle under the chin", "The rolled sleeves break the arm at the same height on both sides", "The canvases make leaning lines that echo his stance"],
  },
  {
    ...scene("saanvi-courtyard", ["woman", "young-adult"]), title: "Saanvi: Jasmine on the Courtyard Step",
    description: "A new model: a South Indian woman of 26 in a turquoise cotton saree with jasmine in her long black braid and a small gold nose pin, seated on a courtyard step.",
    view: ["half-body", "three-quarter", "warm-ambient", "beginner"], tags: ["saanvi", "portrait", "reference", "new-model", "india", "saree", "turquoise", "gold-border", "braid", "jasmine", "nose-pin", "gold-jewellery", "courtyard", "step", "morning-light", "folded-hands", "direct-gaze", "warm", "plaster-wall", "seated"],
    focus: "The saree is one turquoise field with a gold edge. Draw the gold border as one ribbon first; every fold branches from it.",
    landmarks: ["The braid falls forward over one shoulder to the lap", "The folded hands sit exactly on the lap's brightest fold", "The jasmine makes a white column beside the dark braid"],
  },
  {
    ...scene("elodie-shell-dawn", ["woman", "adult"]), title: "The Shell at Dawn",
    description: "On a shell-strewn shore at first light she stands in an ivory gauze chiton with a coral cloak, her body in the gentle S-curve of a classical statue, one hand at her collarbone.",
    view: ["full-body", "front", "golden-hour", "intermediate"], tags: ["masterworks", "elodie", "dawn", "shore", "sea", "chiton", "coral-cloak", "ivory", "gauze", "drapery", "classical", "contrapposto", "standing", "barefoot", "seashells", "foam", "pink-sky", "direct-gaze", "chestnut-hair", "long-hair", "freckles", "s-curve", "outdoor", "feet", "hands"],
    focus: "The whole figure is one long S from the head to the weighted foot. Lay that curve in first; the drapery only hangs from it.",
    landmarks: ["The hand at the collarbone makes a small triangle with the chin", "The coral cloak falls down both sides like two parentheses", "The weighted leg and the free leg tilt the hips like a scale"],
  },
  {
    ...scene("vesna-red-curtain", ["woman", "adult"]), title: "The Red Curtain",
    description: "Vesna reclines on a green velvet couch in a crimson silk gown that covers her fully, one arm behind her head, while a deep red curtain hangs close behind her.",
    view: ["full-body", "three-quarter", "window", "advanced"], tags: ["masterworks", "vesna", "reclining", "couch", "velvet", "green-couch", "crimson", "silk", "gown", "train", "red-curtain", "dutch-window", "low-key", "interior", "braids", "copper-fringe", "eyes-closed", "arm-behind-head", "folds", "warm", "hands", "drapery", "carpet"],
    focus: "Two reds and one green. Keep the curtain darker than the gown and let the window light pick out only three or four folds of silk.",
    landmarks: ["The raised arm makes a triangle of shadow at the temple", "The gown's train falls past the couch in one long diagonal", "The green couch is the only cool shape in a warm picture"],
  },
  {
    ...scene("juno-blue-turban", ["woman", "adult"]), title: "The Blue Turban",
    description: "Juno turns her head over her shoulder in a blue-and-gold silk turban with a single pearl earring, the rest of her sinking into a plain dark ground.",
    view: ["half-body", "three-quarter", "soft-studio", "advanced"], tags: ["masterworks", "juno", "turban", "blue", "gold", "pearl", "earring", "silk", "shawl", "dark-ground", "turning-head", "over-shoulder", "direct-gaze", "beauty-mark", "silver-dots", "braids", "black-hair", "half-body", "studio", "low-key", "hands"],
    focus: "The turban is two ribbons of color — ultramarine and gold — wrapping one egg. Draw the egg before the ribbons.",
    landmarks: ["The pearl hangs level with the corner of the mouth", "The gold shawl repeats the gold of the turban", "The three silver dots sit in a straight line under one eye"],
  },
  {
    ...scene("tarini-divan", ["woman", "adult"]), title: "The Divan",
    description: "Tarini reclines on a low divan seen from the side, her back one long curve under a rose muslin robe with a gold edge, her face turned to us over the shoulder.",
    view: ["full-body", "three-quarter", "warm-ambient", "advanced"], tags: ["masterworks", "tarini", "reclining", "divan", "back-view", "over-shoulder", "rose", "muslin", "robe", "gold-trim", "lamp", "warm-ambient", "curtain", "cushion", "long-hair", "black-hair", "direct-gaze", "interior", "low-key", "hands", "drapery"],
    focus: "The back is one unbroken curve from the neck to the hip. Trace it in the air first, then hang the muslin on it.",
    landmarks: ["The face looks back while the body points away", "The gold trim runs the whole length of the robe", "The lamp flame is the only true white in the picture"],
  },
  {
    ...scene("suhani-embroidered-couch", ["woman", "adult"]), title: "The Embroidered Couch",
    description: "Suhani reclines on a striped couch with both hands folded behind her head, wearing a white embroidered dress with a short bolero and an ochre sash, calm and direct.",
    view: ["full-body", "front", "window", "intermediate"], tags: ["masterworks", "suhani", "reclining", "couch", "stripes", "white", "embroidered", "bolero", "ochre-sash", "hands-behind-head", "direct-gaze", "barefoot", "feet", "daylight", "interior", "folded-arms", "black-hair", "bindi", "relaxed", "hands"],
    focus: "The elbows open wide like two wings. Set those two points and the head between them before anything else.",
    landmarks: ["Both elbows and the head make one wide triangle", "The ochre sash is the only warm accent in the whites", "The bare feet cross at the ankles at the bottom edge"],
  },
  {
    ...scene("juno-gold-on-gold", ["woman", "adult"]), title: "Gold on Gold",
    description: "Juno sits upright in a high-collar gown of gold mosaic that covers her completely, hands folded in her lap, against a wall of black.",
    view: ["half-body", "front", "dramatic", "advanced"], tags: ["masterworks", "juno", "gold", "mosaic", "high-collar", "long-sleeves", "black-background", "hard-light", "low-key", "seated", "folded-hands", "blunt-fringe", "braids", "silver-dots", "direct-gaze", "half-body", "gown", "texture", "hands"],
    focus: "Gold on black is a value problem: the gown is one middle value with a hundred small lights. Do not outline any of them.",
    landmarks: ["The braids fall as two dark columns beside the gold", "The folded hands are the brightest skin in the picture", "The high collar cuts the head off like a coin on a stand"],
  },
  {
    ...scene("ottoline-willows", ["woman", "young-adult"]), title: "Among the Willows",
    description: "Ottoline sits on a willow bank beside a slow stream in a cream embroidered dress, poppies and irises gathered in her hands, the willow strands falling all one way.",
    view: ["full-body", "three-quarter", "soft-studio", "intermediate"], tags: ["masterworks", "ottoline", "willow", "stream", "river-bank", "poppy", "iris", "flowers", "cream-dress", "embroidered", "red-hair", "curly-hair", "freckles", "seated", "grass", "overcast", "green", "looking-away", "hands", "outdoor", "meadow", "calm"],
    focus: "The willow strands all fall one way; the figure sits against them. Draw three strands only and let tone do the rest.",
    landmarks: ["The face turns left while the body faces the stream", "The red poppies are the only saturated color", "The cream dress is the biggest light shape in a green picture"],
  },
  {
    ...scene("ottoline-swing", ["woman", "young-adult"]), title: "The Fragonard Swing",
    description: "Ottoline rides a garden swing at the top of its arc in a pink ruffled gown with silk ribbons, one slipper flying off, laughing as the golden light comes through the leaves.",
    view: ["full-body", "three-quarter", "golden-hour", "advanced"], tags: ["masterworks", "ottoline", "swing", "garden", "motion", "mid-air", "pink", "ruffles", "ribbons", "flying-slipper", "laughing", "head-back", "ropes", "ivy", "roses", "golden-hour", "backlight", "green", "red-hair", "curly-hair", "outdoor", "dress", "hands", "feet"],
    focus: "Two ropes, one seat, one diagonal body. Fix the ropes first — they are the only straight lines — then let the ruffles explode around them.",
    landmarks: ["Both arms pull up into a wide V with the ropes", "The bare foot and the flying slipper make two points at different heights", "The ruffles bunch brightest where the light passes through the skirt"],
  },
  {
    ...scene("rafael-white-costume", ["man", "young-adult"]), title: "The White Costume",
    description: "Rafael stands in a white satin clown costume with a wide floppy collar and a black ribbon at the neck, arms hanging loose, gazing quietly at us out of a dim stage light.",
    view: ["full-body", "front", "dramatic", "intermediate"], tags: ["masterworks", "rafael", "pierrot", "clown", "costume", "white-satin", "ruff-collar", "black-ribbon", "standing", "arms-loose", "dim-stage", "dark-background", "theatre", "comedy", "front", "direct-gaze", "quiet", "black-shoes", "satin", "hands"],
    focus: "The costume is one tall white shape on a dim ground. Draw that silhouette first and the folds inside it only where the light bends.",
    landmarks: ["The wide collar is a flat ellipse under the chin", "Both hands hang at the same height beside the thighs", "The black ribbon is the darkest mark in a pale picture"],
  },
  {
    ...scene("vesna-direct-gaze", ["woman", "adult"]), title: "Direct Gaze",
    description: "Vesna reclines propped on white pillows, fully covered by a white satin wrap and sheet drawn to her throat, a thin black ribbon at her neck, one hand resting on the sheet, looking straight at us.",
    view: ["full-body", "three-quarter", "window", "advanced"], tags: ["masterworks", "vesna", "reclining", "bed", "pillows", "white-satin", "wrap", "sheet", "black-ribbon", "choker", "direct-gaze", "hand-on-sheet", "window-light", "plain-wall", "low-key", "braids", "copper-fringe", "pale", "interior", "hands", "foreshortening", "calm"],
    focus: "White on white: separate the satin from the sheet only by the edges of their folds. Save your darkest dark for the ribbon at the throat.",
    landmarks: ["The face is the only warm shape in a field of white", "The resting hand points across the body toward the pillows", "The black ribbon cuts one clean line between face and satin"],
  },
  {
    ...scene("tarini-orange-grove", ["woman", "adult"]), title: "The Orange Grove",
    description: "Tarini sits on a stone bench in an orange grove, a terracotta silk sari with a gold border wrapped across her body, a gold armlet on her upper arm, an orange held in one hand.",
    view: ["full-body", "three-quarter", "golden-hour", "intermediate"], tags: ["masterworks", "tarini", "orange-grove", "stone-bench", "terracotta", "sari", "gold-border", "armlet", "orange-fruit", "seated", "dappled-light", "green-leaves", "direct-gaze", "long-hair", "black-hair", "warm", "outdoor", "summer", "hands", "drape"],
    focus: "The sari is one terracotta field and the gold border is a single ribbon — draw that ribbon first and every fold will branch from it.",
    landmarks: ["The gold armlet circles the upper arm at its brightest point", "The orange in her hand repeats the fruit hanging above her", "The drape falls from shoulder to bench in one long diagonal"],
  },
  {
    ...scene("elodie-boat", ["woman", "adult"]), title: "The Boat Among Reeds",
    description: "Elodie stands at the tiller of a small wooden boat among river reeds in a woven medieval dress of moss green and cream with embroidery at the collar and cuffs, one hand on the rope, gazing ahead.",
    view: ["full-body", "three-quarter", "soft-studio", "intermediate"], tags: ["masterworks", "elodie", "boat", "river", "reeds", "medieval", "woven-dress", "moss-green", "cream", "embroidery", "tiller", "rope", "standing", "mist", "pale-light", "chestnut-hair", "wavy-hair", "looking-away", "outdoor", "water", "hands", "hem"],
    focus: "The dress is two long panels — moss and cream — meeting in one vertical seam; the reeds behind repeat that seam a hundred times.",
    landmarks: ["The rope runs from her hand to the tiller in one taut diagonal", "The embroidered collar frames the face like a shallow bowl", "The boat's gunwale cuts a hard line behind her ankles"],
  },
  {
    ...scene("leela-urvasi-leap", ["woman", "adult"]), title: "Urvashi's Leap",
    description: "Leela dances in a palace hall, one arm lifted high in a mudra, a flowing rose ghagra with gold bells swinging wide mid-turn, a jewelled belt at her waist.",
    view: ["full-body", "front", "warm-ambient", "advanced"], tags: ["masterworks", "leela", "dance", "classical-dance", "mudra", "ghagra", "rose", "gold-bells", "jewelled-belt", "mid-turn", "motion", "palace", "carved-pillars", "arm-raised", "barefoot", "spinning", "india", "hands", "skirt-sweep", "bangles"],
    focus: "The skirt is a spinning cone of rose and gold. Draw the cone first; the bells only ring along its rim.",
    landmarks: ["The lifted arm and the down-swept skirt make one long S", "The jewelled belt sits at the exact centre of the cone", "The bare foot points to the one spot where the skirt nears the floor"],
  },
  {
    ...scene("saree-three-walk", ["woman", "adult"]), title: "Three Drapes, One Walk",
    description: "Three women walk in single file along a sand-colored wall — an Indus-style white wrap to the knee, a Vedic white drape with a shoulder wrap, and a red-and-gold Mauryan sari — each with a long black braid.",
    view: ["scene", "profile", "hard-sun", "beginner"], tags: ["masterworks", "tarini", "saanvi", "suhani", "three-figures", "walking", "profile", "indus", "vedic", "mauryan", "saree", "history", "white-drape", "red-sari", "gold-jewellery", "braids", "barefoot", "sand-wall", "bright-daylight", "outdoor", "flat-light", "procession", "feet"],
    focus: "Three silhouettes, one rhythm — draw the gaps between them first, then treat each wrap as a variation on one rectangle.",
    landmarks: ["All three braids swing at the same angle", "The red sari is the only color in a row of whites", "The sand wall is one flat middle value behind everything"],
  },
  {
    ...scene("saanvi-rati-lotus", ["woman", "adult"]), title: "Rati and the Lotus",
    description: "Saanvi sits at the edge of a lotus pond in a rose-pink lehenga with gold work and a jewelled crown, holding a pink lotus at her heart, two white swans behind her among the lotus flowers.",
    view: ["full-body", "front", "warm-ambient", "intermediate"], tags: ["masterworks", "saanvi", "lotus", "pond", "lehenga", "rose-pink", "gold-work", "crown", "jewellery", "swans", "seated", "pink-glow", "goddess", "direct-gaze", "black-hair", "barefoot", "anklet", "flowers", "outdoor", "water", "hands", "pink-sky"],
    focus: "Rose on rose: separate the lehenga from the pond only with the gold embroidery and one clear value step.",
    landmarks: ["The lotus in her hands sits on the body's centre line", "The two swans make matching white commas behind her", "The crown repeats the lotus shape above the face"],
  },
  {
    ...scene("juno-barre", ["woman", "adult"]), title: "At the Barre",
    description: "Juno rests one leg on a ballet barre in a soft gray rehearsal dress with ankle ribbons, her blunt fringe and long braids above a lifted chin, cool window light on her face.",
    view: ["full-body", "three-quarter", "window", "intermediate"], tags: ["masterworks", "juno", "ballet", "barre", "rehearsal", "gray-dress", "ribbons", "pointe-shoes", "leg-raised", "studio", "window-light", "white-wall", "blunt-fringe", "braids", "long-braids", "black-hair", "upward-gaze", "standing", "indoor", "hands", "feet"],
    focus: "The raised leg and the standing leg make a wide L — fix the L first, then hang the gray dress from the hip.",
    landmarks: ["The blunt fringe cuts a straight line across the forehead", "The barre is one hard horizontal behind her thigh", "The ribbon ankle straps echo each other at both feet"],
  },
  {
    ...scene("ottoline-iris-stream", ["woman", "young-adult"]), title: "The Iris Stream",
    description: "Ottoline lifts her linen skirt to step across a forest stream, a blue bodice over a white blouse, irises and wet stones at her feet, looking down at the water.",
    view: ["full-body", "three-quarter", "soft-studio", "intermediate"], tags: ["masterworks", "ottoline", "stream", "forest", "iris", "stepping", "linen-skirt", "blue-bodice", "white-blouse", "wet-stones", "looking-down", "red-hair", "curly-hair", "freckles", "barefoot-in-shoes", "green", "cool-light", "outdoor", "water", "hands", "lifted-hem", "moss"],
    focus: "Two hands gather the skirt into one bundle of folds; the lifted hem makes the picture's highest diagonal.",
    landmarks: ["The skirt hem rises to a peak between her two hands", "The stepping foot points at the stone it will land on", "The irises repeat the blue of the bodice along the bank"],
  },
  {
    ...scene("galina-mother-gray", ["woman", "senior"]), title: "Mother in Gray",
    description: "Galina, a new model in her sixties, sits in profile on a plain wooden chair in a gray dress with a high collar, hands folded in her lap, against a gray wall.",
    view: ["full-body", "profile", "window", "beginner"], tags: ["masterworks", "galina", "new-model", "senior", "older", "profile", "gray-dress", "high-collar", "folded-hands", "wooden-chair", "gray-wall", "silver-hair", "bun", "window-light", "arrangement-of-grays", "seated", "calm", "indoor", "quiet", "hands", "wrinkles"],
    focus: "Four grays — wall, dress, hair, chair. Order them by value before you draw a single edge.",
    landmarks: ["The profile line runs unbroken from forehead to chin", "The folded hands make one light shape on the dark lap", "The bun pushes the silhouette out at the back of the head"],
  },
  {
    ...muse("saanvi-step-kiss"), category: "figure" as const, title: "Kiss on the Cheek",
    description: "On a stone courtyard step a young woman with a long black braid smiles while a girl of six in an olive bodice and gray skirt kisses her cheek; an orange rests on the step and oleander blooms behind.",
    view: ["full-body", "three-quarter", "warm-ambient", "beginner"], tags: ["masterworks", "saanvi", "two-figures", "child", "girl", "kiss", "cheek", "courtyard", "stone-step", "olive", "gray-skirt", "white-blouse", "orange", "oleander", "pink-flowers", "braid", "smiling", "morning-light", "tender", "outdoor", "plaster-wall", "barefoot", "hands"],
    focus: "Two heads lean into one contact point — draw that point first; the smiles, the braid and the orange all balance around it.",
    landmarks: ["The girl's cheek meets the woman's in one small warm triangle", "The orange sits alone at the bottom right of the step", "The braid falls as one dark rope between the two figures"],
  },
  {
    ...muse("vesna-thistles-meadow"), category: "figure" as const, title: "Thistles in the Meadow",
    description: "Vesna carries a laughing child piggyback through a meadow of thistles and cornflowers — her copper fringe and long braids above a linen blouse and gray skirt, the child barefoot in a cream tunic, her boots striding through the flowers.",
    view: ["full-body", "three-quarter", "golden-hour", "intermediate"], tags: ["masterworks", "vesna", "piggyback", "child", "two-figures", "meadow", "thistle", "cornflower", "linen-blouse", "gray-skirt", "braids", "copper-fringe", "laughing", "walking", "barefoot-child", "brown-boots", "evening-light", "green", "blue-flowers", "full-length", "outdoor", "hands", "sky"],
    focus: "The two bodies read as one column with a small X of arms at the top. Fix that shared silhouette first; the laughing faces come last.",
    landmarks: ["The child's arms wrap the neck into a small triangle above the blouse", "Her two braids fall as dark ropes over the white linen", "The bare feet hang at two different heights on either side of the skirt"],
  },
];
