import { muse } from "./muse-seeds";
import type { StudyDraft } from "./study-set-drafts";

/**
 * Myths and legends played by the invented models, as realistic scenes. The scenes and costumes
 * are imagined, not reconstructions; each description says in a line what happens in the story.
 */
const scene = (name: string) => ({ ...muse(name), who: ["woman", "adult"] as ["woman", "adult"], category: "figure" as const });

export const myths: StudyDraft[] = [
  {
    ...scene("tarini-shakuntala"), title: "Shakuntala: Letter on a Lotus Leaf",
    description: "In Kalidasa's play, Shakuntala writes to King Dushyanta on a lotus leaf with her fingernail. Here she lies on a mossy rock by a forest pond, with a deer resting behind her.",
    view: ["full-body", "three-quarter", "window", "advanced"], tags: ["tarini", "india", "kalidasa", "lying", "lotus", "leaf", "pond", "forest", "deer", "animal", "sari", "cotton", "green", "flowers", "jasmine", "braid", "barefoot", "feet", "hands", "looking-down", "dappled-light"],
    focus: "A lying figure is one long low wedge. Draw the line of shoulder, hip and knee first, then let the crossed feet rise from it.",
    landmarks: ["Head and feet are the two high points, the hip is lower", "The elbows carry the upper body", "The leaf is a flat oval that shows the slope of the rock"],
  },
  {
    ...scene("tarini-damayanti"), title: "Damayanti and the Swan",
    description: "In the Mahabharata a swan tells Princess Damayanti about Nala, and she falls in love before she ever sees him. She listens on a palace terrace in a crimson and gold silk sari.",
    view: ["full-body", "profile", "golden-hour", "intermediate"], tags: ["tarini", "india", "mahabharata", "standing", "leaning", "swan", "bird", "animal", "sari", "silk", "red", "gold", "pleats", "jewellery", "braid", "jasmine", "barefoot", "hands", "palace", "architecture", "lake", "contrapposto"],
    focus: "The curve of the swan's neck answers the curve of her body. Draw both as two letters S, and the scene is already there.",
    landmarks: ["Her face and the swan's head are level", "The weight hangs between the hip on the rail and one foot", "The gold border runs down the body and shows its turn"],
  },
  {
    ...scene("juno-medusa"), title: "Medusa Sees Herself",
    description: "In the Greek myth one look from Medusa turns people to stone. In this quiet retelling she sits among her statues and sees her own face in a bronze shield.",
    view: ["full-body", "three-quarter", "dramatic", "advanced"], tags: ["juno", "greek-myth", "seated", "bending", "snakes", "animal", "braids", "black-hair", "shield", "bronze", "reflection", "statue", "ruins", "column", "green", "pleats", "fitted", "sandals", "hands", "looking-down", "low-key"],
    focus: "Draw the braids as quick, thinning S-curves, all from one center. Vary the length, and leave clear dark gaps between them.",
    landmarks: ["The shield is a near circle and half as tall as she is", "Back, neck and head make one bowed curve toward it", "The reflection is softer and darker than the real face"],
  },
  {
    ...scene("juno-ariadne"), title: "Ariadne and the Red Thread",
    description: "Ariadne gives Theseus a ball of thread so he can find his way out of the labyrinth. She waits at the entrance and listens, while the thread runs into the dark.",
    view: ["full-body", "profile", "hard-sun", "intermediate"], tags: ["juno", "greek-myth", "standing", "leaning", "arm-raised", "thread", "red", "labyrinth", "stone", "architecture", "linen", "stripes", "fitted", "belt", "braids", "black-hair", "barefoot", "feet", "hands", "cast-shadow", "looking-away", "story"],
    focus: "Keep the whole picture cream and black. The thread is the only pure red, so paint it last with a thin brush in one go.",
    landmarks: ["The straight arm and the leaning body make a wide triangle with the door", "The stripes of the skirt curve round the legs", "The dark doorway gives her profile a hard, clean edge"],
  },
  {
    ...scene("vesna-freyja"), title: "Freyja's Falcon Cloak",
    description: "The Norse goddess Freyja owns a cloak of falcon feathers that lets its wearer fly. High above a fjord she opens it to the wind.",
    view: ["full-body", "three-quarter", "golden-hour", "advanced"], tags: ["vesna", "norse-myth", "standing", "arms-raised", "cloak", "feathers", "wings", "wool", "green", "belt", "boots", "amber", "necklace", "braids", "red-hair", "wind", "mountains", "fjord", "clouds", "chin-up", "looking-away", "landscape"],
    focus: "Group the feathers. Draw the outer edge of each wing and three or four rows, and give real detail to only a few feathers.",
    landmarks: ["The arms slope down from the shoulders, a little like a roof", "The wings spread almost as wide as she is tall", "The body is one calm upright between two moving shapes"],
  },
  {
    ...scene("vesna-selkie"), title: "The Selkie Looks Home",
    description: "In Scottish and Irish legends a selkie is a seal who takes off her skin and becomes a woman. With the skin in her arm she looks out at the sea, and two seals look back.",
    view: ["full-body", "profile", "soft-studio", "intermediate"], tags: ["vesna", "celtic-legend", "seated", "sea", "rocks", "seal", "animal", "sealskin", "fur", "gray", "wool", "fitted", "braids", "red-hair", "barefoot", "feet", "hands", "looking-away", "water", "mist", "cool-palette", "story"],
    focus: "Everything here is gray, but not the same gray. Mix a warm one for the fur, a blue one for the dress and a green one for the sea.",
    landmarks: ["The straight arm behind her holds the weight", "Back, hip and leg make one long slope down to the water", "The spots on the fur bend with every fold"],
  },
  {
    ...scene("elodie-persephone"), title: "Persephone Between Two Worlds",
    description: "Persephone eats pomegranate seeds in the underworld, so she must return there for part of every year. She sits where the cave ends, with spring on one side and lamplight on the other.",
    view: ["full-body", "front", "split", "advanced"], tags: ["elodie", "greek-myth", "seated", "throne", "crown", "wheat", "pomegranate", "fruit", "velvet", "wine-red", "black", "cave", "daffodil", "flowers", "lamp", "direct-gaze", "hands", "crossed-legs", "warm-and-cool", "brown-hair"],
    focus: "Split the paper in two before you draw: cool and light on the left, warm and dark on the right. Then set her exactly on the border.",
    landmarks: ["The pomegranate sits on the middle line, under the chin", "The seat frames her with two strong uprights", "The top leg points at us, so the thigh looks short"],
  },
  {
    ...scene("elodie-penelope"), title: "Penelope Undoes Her Weaving",
    description: "Penelope promises to marry again when her cloth is finished, and secretly undoes it every night while she waits for Odysseus. By lamplight she pulls out a thread and listens for steps.",
    view: ["full-body", "three-quarter", "dramatic", "intermediate"], tags: ["elodie", "greek-myth", "standing", "arm-raised", "loom", "weaving", "thread", "craft", "linen", "yellow", "belt", "bun", "barefoot", "feet", "hands", "night", "moon", "lamp", "indoor", "warm-and-cool", "looking-away", "story"],
    focus: "One warm light and one cool window. Mix an orange and a blue that make a clean gray together, and paint the whole room with them.",
    landmarks: ["Raised arm, side and back leg make one long line", "The loom leans, so check its slope against the wall", "The lamp lights the cloth from below, so folds are bright underneath"],
  },
  {
    ...scene("elodie-daphne"), title: "Daphne Becomes a Laurel Tree",
    description: "Daphne runs from the god Apollo and is turned into a laurel tree. She looks back in the middle of a step, with leaves already on her arms and bark-brown bands on her legs.",
    view: ["full-body", "three-quarter", "golden-hour", "advanced"], tags: ["elodie", "greek-myth", "running", "movement", "twist", "arms-raised", "laurel", "leaves", "forest", "roots", "silk", "green", "fitted", "barefoot", "feet", "hands", "looking-back", "backlight", "gesture", "brown-hair", "long-hair"],
    focus: "Start with one fast S from the raised hand down to the front foot. Lose the outline where leaves cover it: there she becomes the tree.",
    landmarks: ["The body goes one way and the face looks the other", "The back foot is up on its toes", "Hair and shoulders have a thin bright edge from the sun behind"],
  },
  {
    ...scene("apsara-v2-tribhanga"), title: "Apsara in Tribhanga, Full Adornment",
    description: "A celestial dancer stands in the three-bend tribhanga pose in a fully covered gold-embroidered costume, with layered necklaces, armlets, a jewelled choker and a tall crown.",
    view: ["full-body", "three-quarter", "soft-studio", "intermediate"], tags: ["apsara", "india", "classical-dance", "jewellery", "jewelled-choker", "layered-necklaces", "armlets", "anklets", "nose-ring", "forehead-ornament", "tall-crown", "kundal", "bangles", "long-sleeves", "high-neck", "covered", "standing", "tribhanga", "gold-embroidery", "flower-motif"],
    focus: "Tribhanga is three bends at the head, chest and hip. Draw the bends first, then the jewellery in layers.",
    landmarks: ["The head, chest and hip each bend to a different side", "The skirt falls straight from the bent hip", "The layered necklaces stack down the chest"],
  },
  {
    ...scene("apsara-v2-lotus"), title: "Apsara with a Lotus, Full Adornment",
    description: "A celestial dancer holds a pink lotus near her chest, head turned to one side, in a fully covered gold-embroidered bodice with layered pearl necklaces and a tall jewelled crown.",
    view: ["half-body", "three-quarter", "warm-ambient", "beginner"], tags: ["apsara", "india", "classical-dance", "jewellery", "jewelled-choker", "layered-necklaces", "armlets", "anklets", "nose-ring", "forehead-ornament", "tall-crown", "kundal", "bangles", "long-sleeves", "high-neck", "covered", "standing", "lotus", "flower", "gold-embroidery", "pearls"],
    focus: "The lotus is the one bright colour; keep the gold in warm, quieter values.",
    landmarks: ["The lotus sits in both hands at chest height", "The head turns away from the hands", "The pearl strings fall in layers across the chest"],
  },
  {
    ...scene("apsara-v2-veena"), title: "Apsara with a Veena, Full Adornment",
    description: "A celestial musician sits holding a veena, looking to one side, in a fully covered gold-embroidered bodice with layered necklaces, armlets and a tall jewelled crown.",
    view: ["half-body", "profile", "window", "intermediate"], tags: ["apsara", "india", "classical-dance", "jewellery", "jewelled-choker", "layered-necklaces", "armlets", "anklets", "nose-ring", "forehead-ornament", "tall-crown", "kundal", "bangles", "long-sleeves", "high-neck", "covered", "seated", "veena", "instrument", "gold-embroidery", "pearls"],
    focus: "The veena is a long diagonal; find it before the hands and the crown.",
    landmarks: ["The neck of the veena runs diagonally from the shoulder", "The hand rests on the strings", "The head faces away from the instrument"],
  },
  {
    ...scene("apsara-red-tribhanga"), title: "Apsara in Red, Tribhanga",
    description: "A celestial dancer in a fully covered deep-red embroidered dress stands in the three-bend tribhanga pose, with layered necklaces, armlets and a tall gold crown.",
    view: ["full-body", "three-quarter", "soft-studio", "intermediate"], tags: ["apsara", "india", "classical-dance", "red-dress", "gold-embroidery", "jewellery", "jewelled-choker", "layered-necklaces", "armlets", "bangles", "nose-ring", "forehead-ornament", "tall-crown", "kundal", "long-sleeves", "high-neck", "covered", "standing", "tribhanga", "red", "gold-border"],
    focus: "Tribhanga is three bends at the head, chest and hip. Draw the bends first, then the gold border along the skirt.",
    landmarks: ["The head, chest and hip each bend to a different side", "The red skirt falls from the bent hip", "The gold border runs down the length of the skirt"],
  },
  {
    ...scene("apsara-red-lotus"), title: "Apsara in Red with a Lotus",
    description: "A celestial dancer in a fully covered deep-red embroidered bodice holds a pink lotus near her chest, her head turned to one side, with layered pearls and a tall jewelled crown.",
    view: ["half-body", "three-quarter", "warm-ambient", "beginner"], tags: ["apsara", "india", "classical-dance", "red-dress", "gold-embroidery", "jewellery", "jewelled-choker", "layered-necklaces", "armlets", "bangles", "nose-ring", "forehead-ornament", "tall-crown", "kundal", "long-sleeves", "high-neck", "covered", "standing", "lotus", "red", "pearls"],
    focus: "The lotus is the one cool colour; keep the red and gold in warm, quieter values.",
    landmarks: ["The lotus sits in both hands at chest height", "The head turns away from the hands", "The pearl strings fall in layers across the chest"],
  },
  {
    ...scene("apsara-red-veena"), title: "Apsara in Red with a Veena",
    description: "A celestial musician in a fully covered deep-red embroidered dress holds a veena, looking to one side, with layered necklaces, armlets and a tall gold crown.",
    view: ["half-body", "profile", "window", "intermediate"], tags: ["apsara", "india", "classical-dance", "red-dress", "gold-embroidery", "jewellery", "jewelled-choker", "layered-necklaces", "armlets", "bangles", "nose-ring", "forehead-ornament", "tall-crown", "kundal", "long-sleeves", "high-neck", "covered", "seated", "veena", "red", "gold-embroidery"],
    focus: "The veena is a long diagonal; find it before the hands and the crown.",
    landmarks: ["The neck of the veena runs diagonally from the shoulder", "The hand rests on the strings", "The head faces away from the instrument"],
  },
];
