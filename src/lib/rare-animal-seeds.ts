import { muse } from "./muse-seeds";
import type { StudyDraft } from "./study-set-drafts";

/**
 * Invented models with rare birds and animals. Dress and pose repeat the animal's shape, pattern or
 * color, so each picture reads as one design. The meetings are imagined: these are wild species.
 * Red List status checked in December 2026 (BirdLife DataZone, IUCN, International Crane Foundation).
 */
const scene = (name: string) => ({ ...muse(name), who: ["woman", "adult"] as ["woman", "adult"], category: "figure" as const });

export const rareAnimals: StudyDraft[] = [
  {
    ...scene("tarini-sarus"), title: "Dance with a Sarus Crane",
    description: "On a flooded rice field at sunrise a dancer and a sarus crane take the same pose, each on one leg. The sarus lives in India's wetlands and is listed as Vulnerable.",
    view: ["full-body", "profile", "golden-hour", "advanced"], tags: ["tarini", "sarus-crane", "bird", "animal", "wings", "vulnerable-species", "india", "dance", "dancer", "one-leg", "arms-raised", "sari", "pleats", "gray", "red", "barefoot", "feet", "ankle-bells", "reflection", "water", "silhouette", "movement"],
    focus: "Fill both figures with one flat gray first, like two shadows. If the dance is clear without any detail, the drawing will work.",
    landmarks: ["Her arms and the bird's wing slope outward in opposite directions", "Both stand on one straight leg", "The fan of pleats sits exactly under the lifted knee"],
  },
  {
    ...scene("juno-pigeon"), title: "Face to Face with a Crowned Pigeon",
    description: "A Victoria crowned pigeon stands on her arm, and her lace collar opens like its crest. This very large pigeon from New Guinea is Near Threatened.",
    view: ["half-body", "profile", "soft-studio", "intermediate"], tags: ["juno", "victoria-crowned-pigeon", "bird", "animal", "feathers", "crest", "near-threatened-species", "studio", "standing", "blue", "maroon", "lace", "collar", "pleats", "velvet", "fitted", "braids", "black-hair", "hands", "arm-raised", "hand-on-hip", "plain-background"],
    focus: "Crest and collar are two open fans. Draw their outer curve first, then a few ribs, and only at the end the lacy tips.",
    landmarks: ["The beak and the nose almost meet, at the same height", "The two elbows and the head make a triangle", "The arm is lowest at the wrist and carries the bird in its middle"],
  },
  {
    ...scene("vesna-leopard"), title: "The Snow Leopard's Ledge",
    description: "On a slanting rock in falling snow a woman and a snow leopard rest in one line and look at us. The snow leopard of the high Asian mountains is listed as Vulnerable.",
    view: ["full-body", "three-quarter", "soft-studio", "advanced"], tags: ["vesna", "snow-leopard", "cat", "animal", "fur", "spots", "tail", "vulnerable-species", "mountains", "snow", "winter", "reclining", "rock", "wool", "gray", "cape", "embroidery", "fitted", "boots", "braids", "red-hair", "direct-gaze", "hands", "outdoor"],
    focus: "Shade the leopard as a plain gray cat first. Add the spots last, and let them get narrow where the body turns away.",
    landmarks: ["Rock, woman and leopard share one falling slope", "Her face is right above the leopard's face", "The tail curls back and closes the composition"],
  },
  {
    ...scene("vesna-vulture"), title: "The Bearded Vulture Lands",
    description: "On a mountain ridge she braces in a deep lunge while a bearded vulture opens its wings on her glove. The bird colors its own feathers orange with iron-rich mud and is Near Threatened.",
    view: ["full-body", "three-quarter", "golden-hour", "advanced"], tags: ["vesna", "bearded-vulture", "bird", "animal", "wings", "feathers", "near-threatened-species", "mountains", "lunge", "arm-raised", "action", "movement", "wool", "orange", "scarf", "wind", "glove", "boots", "braids", "red-hair", "looking-up", "silhouette", "diagonal", "outdoor"],
    focus: "One line runs from the back foot through her body and arm up into the bird. Draw it in one long stroke before anything else.",
    landmarks: ["The wings are wider than her whole step", "The low hand balances the high one", "The front knee is bent and stands over the foot"],
  },
  {
    ...scene("elodie-okapi"), title: "The Okapi's Stripes",
    description: "In a dark rainforest she lays a hand on an okapi's cheek, and the skirt repeats its stripes. The okapi is the giraffe's closest relative, lives wild only in the Congo and is Endangered.",
    view: ["full-body", "profile", "window", "advanced"], tags: ["elodie", "okapi", "animal", "stripes", "endangered-species", "rainforest", "standing", "from-behind", "back", "gown", "satin", "velvet", "train", "brown", "cream", "fitted", "barefoot", "hands", "bun", "brown-hair", "looking-down", "low-key", "contrapposto"],
    focus: "Use stripes to show form. Each one bends round the hip or the leg like a rubber band, so check its curve, not its edge.",
    landmarks: ["Her S-curve stands in front of the straight body of the animal", "The two heads lean together and make a pointed arch", "The skirt and the hind leg have the same light and dark rhythm"],
  },
  {
    ...scene("elodie-quetzal"), title: "The Quetzal's Long Tail",
    description: "On a mossy branch in a cloud forest she lifts a resplendent quetzal on her hand. This bird of Central America has long green tail feathers and is Near Threatened.",
    view: ["full-body", "three-quarter", "soft-studio", "advanced"], tags: ["elodie", "quetzal", "bird", "animal", "feathers", "near-threatened-species", "cloud-forest", "tree", "branch", "moss", "orchid", "seated", "arm-raised", "gown", "silk", "green", "red", "sash", "fitted", "barefoot", "feet", "hands", "looking-up", "brown-hair", "long-hair", "mist", "smile"],
    focus: "Let three long curves fall side by side: the tail, the leg and the cloth. Draw them slowly, each with one breath.",
    landmarks: ["The branch and the trunk make a big cross that holds everything", "The tail is much longer than the bird", "The stretched foot is the lowest point of her body"],
  },
  {
    ...scene("haruka-crane"), title: "Bowing to the Red-Crowned Crane",
    description: "In fresh snow a woman in a white and black kimono and a red-crowned crane bow to each other. This crane of East Asia is listed as Vulnerable.",
    view: ["full-body", "profile", "soft-studio", "intermediate"], tags: ["haruka", "red-crowned-crane", "bird", "animal", "wings", "vulnerable-species", "japan", "kimono", "silk", "sleeves", "obi", "black-and-white", "red", "snow", "winter", "bowing", "standing", "bun", "black-hair", "hands", "looking-down", "high-key", "negative-space", "ink-mood", "minimal"],
    focus: "Leave most of the paper empty. Try it with a brush and black ink: the dark neck, sleeves and hem are enough to tell the story.",
    landmarks: ["The two bows leave an open, round space between them", "Every black area is an end: wing, sleeve, hem", "The open hand points at the crane's red crown"],
  },
  {
    ...scene("wanjiru-shoebill"), title: "The Queen and the Shoebill",
    description: "Among papyrus at first light a tall woman and a shoebill face each other without moving. This bird of African swamps has a huge bill and is listed as Vulnerable.",
    view: ["full-body", "profile", "dramatic", "intermediate"], tags: ["wanjiru", "shoebill", "bird", "animal", "vulnerable-species", "africa", "papyrus", "water", "reflection", "mist", "standing", "staff", "gown", "silk", "pleats", "blue", "gold", "fitted", "shaved-head", "hands", "silhouette", "cool-palette", "statuesque"],
    focus: "Draw three uprights first: woman, staff, bird. The spaces between them matter as much as the figures.",
    landmarks: ["The top of the bird is at the height of her chest", "The pointed shoulder looks like a folded wing", "The staff divides the picture in the middle"],
  },
  {
    ...scene("suhani-bustard"), title: "The Great Indian Bustard Walks By",
    description: "At sunset in the Thar grassland she kneels with her veil in the wind as a great Indian bustard passes. Rajasthan's state bird is Critically Endangered: a survey in 2024 and 2025 estimated about 130 there.",
    view: ["full-body", "profile", "golden-hour", "intermediate"], tags: ["suhani", "great-indian-bustard", "godawan", "bird", "animal", "critically-endangered-species", "india", "rajasthan", "thar", "desert", "grassland", "kneeling", "arm-raised", "veil", "odhni", "wind", "transparent", "yellow", "ghagra", "block-print", "mirror-work", "silver-jewellery", "braid", "barefoot", "hands", "looking-down", "backlight"],
    focus: "The veil is a bright sail with thin, straight folds that all start at the raised hand. Keep the color clean and the edges sharp.",
    landmarks: ["Raised hand, back knee and bird make a wide triangle", "The front thigh is level like a shelf", "The low hand leads the eye to the bird's neck"],
  },
];
