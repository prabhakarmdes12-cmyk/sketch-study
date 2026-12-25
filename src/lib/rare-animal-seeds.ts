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
  {
    ...scene("juno-oryx"), title: "The Oryx and the Dune",
    description: "On the crest of a dune she bends back in the same arc as the horns of a scimitar-horned oryx. The species had died out in the wild, returned to Chad with human help, and is now Endangered.",
    view: ["full-body", "profile", "golden-hour", "advanced"], tags: ["juno", "scimitar-horned-oryx", "antelope", "horns", "animal", "endangered-species", "desert", "sand", "dune", "standing", "backbend", "arms-raised", "gesture", "gown", "ivory", "black-line", "train", "wind", "fitted", "barefoot", "feet", "hands", "braids", "black-hair", "silhouette", "outdoor"],
    focus: "Draw two arcs first: the horns and the front of her body. The black line on the dress already shows you the second one.",
    landmarks: ["Her long leg and the crest of the dune meet at a sharp point", "She looks left and the oryx looks right", "The cloth blows away from the bend and balances it"],
  },
  {
    ...scene("elodie-eagle"), title: "The Philippine Eagle's Crest",
    description: "In a cape of brown and cream feathers she stands eye to eye with a Philippine eagle. One of the largest eagles in the world, it lives only in the Philippines and is Critically Endangered.",
    view: ["half-body", "profile", "soft-studio", "advanced"], tags: ["elodie", "philippine-eagle", "eagle", "bird", "animal", "feathers", "crest", "critically-endangered-species", "standing", "cape", "collar", "dress", "silk", "cream", "brown", "fitted", "wind", "long-hair", "brown-hair", "hands", "chin-up", "looking-away", "mist", "outdoor"],
    focus: "Feathers in the cape and in the crest are the same shape in two sizes: long, pointed, dark in the middle. Learn one, then repeat it loosely.",
    landmarks: ["Both heads are on one level", "The bent arm is the only bare, smooth shape between the feathers", "Hair and crest are blown the same way, away from the face"],
  },
  {
    ...scene("haruka-panda"), title: "Lazy Afternoon with a Red Panda",
    description: "On a mossy branch a woman and a red panda hang out nose to nose, with a striped scarf beside a striped tail. The red panda of the Himalaya and nearby mountains is Endangered.",
    view: ["half-body", "profile", "soft-studio", "intermediate"], tags: ["haruka", "red-panda", "animal", "fur", "tail", "stripes", "endangered-species", "lying", "branch", "tree", "moss", "bamboo", "rhododendron", "forest", "mist", "knit", "scarf", "rust", "black", "fitted", "barefoot", "bun", "black-hair", "hands", "humor", "high-key"],
    focus: "The branch is one gentle curve and everything hangs from it. Draw the branch, then the soft weights: tail, paws, scarf, leg.",
    landmarks: ["The two noses almost touch near the middle", "Tail and scarf hang straight down like two ribbons", "Her chin rests on her hand, the panda's on the moss"],
  },
  {
    ...scene("vesna-horse"), title: "Into the Wind with a Wild Horse",
    description: "On the open steppe she walks beside a Przewalski's horse, both with lowered heads. These wild horses had disappeared from Mongolia, were brought back, and are listed as Endangered.",
    view: ["full-body", "three-quarter", "soft-studio", "advanced"], tags: ["vesna", "przewalskis-horse", "horse", "animal", "mane", "endangered-species", "mongolia", "steppe", "grass", "walking", "movement", "wind", "coat", "wool", "belt", "boots", "fitted", "braids", "red-hair", "hands", "looking-down", "earth-palette", "clouds", "outdoor"],
    focus: "Show the wind with direction, not detail. Braids, coat, grass and tail are all quick strokes to the right.",
    landmarks: ["Horse and woman step at the same moment", "Her arm lies along the top of the neck and joins the two", "The braids fly out almost level"],
  },
  {
    ...scene("tarini-pangolin"), title: "A Dress of Scales",
    description: "At the edge of a dry forest she crouches to watch an Indian pangolin, in a skirt made of layers like its scales. Hunted for those scales, it is listed as Endangered.",
    view: ["full-body", "three-quarter", "golden-hour", "intermediate"], tags: ["tarini", "indian-pangolin", "pangolin", "animal", "scales", "pattern", "endangered-species", "india", "forest", "red-earth", "crouching", "hands", "skirt", "blouse", "silk", "bronze", "fitted", "barefoot", "feet", "braid", "jasmine", "looking-down", "low-key", "dark-background"],
    focus: "Draw scales in rows, like roof tiles. Give every row a thin shadow under its edge, and make the scales smaller toward the head and feet.",
    landmarks: ["Her bent back and the animal's back are two similar arches", "The hands hover just above the pangolin", "The tail is about as long as the body"],
  },
  {
    ...scene("leela-crane"), title: "Leaping with Black-necked Cranes",
    description: "On a high marsh in Ladakh she jumps with long white sleeves while two black-necked cranes lift off beside her. This crane of the high plateau is Near Threatened.",
    view: ["full-body", "front", "hard-sun", "advanced"], tags: ["leela", "black-necked-crane", "bird", "animal", "wings", "near-threatened-species", "india", "ladakh", "mountains", "marsh", "jumping", "dance", "dancer", "movement", "arms-raised", "long-sleeves", "wool", "gray", "black", "white", "fitted", "barefoot", "feet", "bun", "black-hair", "looking-away", "outdoor"],
    focus: "To make her fly, leave a clear gap under the feet and put the shadow on the ground a little away from them.",
    landmarks: ["The sleeves make one long wave from end to end", "The toes point straight down", "One crane on each side makes a wide, low triangle"],
  },
  {
    ...scene("juno-macaw"), title: "Blue on Yellow: Hyacinth Macaw",
    description: "On a yellow block she sits in a cobalt suit with a hyacinth macaw on her wrist, the same blue and yellow. This South American parrot, about a meter long, is listed as Vulnerable.",
    view: ["full-body", "three-quarter", "window", "beginner"], tags: ["juno", "hyacinth-macaw", "macaw", "parrot", "bird", "animal", "feathers", "vulnerable-species", "studio", "seated", "jumpsuit", "cobalt", "blue", "yellow", "fitted", "flat-color", "minimal", "cube", "braids", "black-hair", "direct-gaze", "hands", "plain-background"],
    focus: "Only two colors matter. Paint the big flat blue and yellow first, then darken the blue once for the folds and the wing.",
    landmarks: ["The raised knee is the perch for arm and bird", "The bird's tail and the coat tails hang on both sides", "The back is straight and stands over the edge of the block"],
  },
  {
    ...scene("elodie-clouded"), title: "Under the Clouded Leopard",
    description: "Among giant roots she leans back and looks up at a clouded leopard on a trunk above her, in silk with the same cloud pattern. This forest cat of Asia is listed as Vulnerable.",
    view: ["full-body", "profile", "dramatic", "advanced"], tags: ["elodie", "clouded-leopard", "cat", "animal", "fur", "spots", "tail", "vulnerable-species", "rainforest", "tree", "roots", "reclining", "leaning", "arm-raised", "gown", "silk", "pattern", "gray", "fitted", "barefoot", "feet", "hands", "looking-up", "brown-hair", "long-hair", "low-key", "diagonal"],
    focus: "The trunk and her body are two diagonals with a dark space between. Keep that space empty: it holds all the tension.",
    landmarks: ["Hand, face, hip and feet follow one long slope", "Her look and the cat's look meet across the dark", "The hanging tail is the only upright line"],
  },
  {
    ...scene("wanjiru-crane"), title: "Two Golden Crowns",
    description: "At sunset she takes the pose of a grey crowned crane, with a straw headdress that glows like its crown. Uganda's national bird is listed as Endangered.",
    view: ["full-body", "profile", "golden-hour", "advanced"], tags: ["wanjiru", "grey-crowned-crane", "bird", "animal", "crown", "feathers", "endangered-species", "africa", "uganda", "lake", "grass", "standing", "dance", "arm-raised", "contrapposto", "headdress", "gown", "silk", "pleats", "gray", "white", "rust", "fitted", "barefoot", "shaved-head", "hands", "chin-up", "backlight", "sunset"],
    focus: "Paint the crowns by leaving light: a pale gold round spot first, then thin darker lines from the center, never a hard edge outside.",
    landmarks: ["The raised hand bends like a bird's head on a long neck", "The two sleeves are two wings, one up, one down", "Hip, knee and foot make a clear S under the dress"],
  },
  {
    ...scene("tarini-macaque"), title: "The Lion-tailed Macaque Listens",
    description: "On a great forest root in Kerala a woman in a cream and gold sari sits with a lion-tailed macaque. This monkey lives only in the Western Ghats of India and is Endangered.",
    view: ["full-body", "profile", "dramatic", "intermediate"], tags: ["tarini", "lion-tailed-macaque", "monkey", "animal", "fur", "mane", "tail", "endangered-species", "india", "kerala", "western-ghats", "rainforest", "roots", "seated", "sari", "cotton", "cream", "gold", "blouse", "folds", "barefoot", "feet", "anklet", "hands", "long-hair", "black-hair", "looking-down", "low-key"],
    focus: "A light dress on a dark forest needs no outline. Darken the background up to the cloth and let the edge appear by itself.",
    landmarks: ["The knee is the highest point of the sari, just below the shoulder", "The end of the sari and the monkey's tail hang straight down", "The clasped hands point at the macaque"],
  },
  {
    ...scene("vesna-kakapo"), title: "The Kakapo Comes Closer",
    description: "By lantern light in the ferns she kneels in a cloak of felt leaves and opens her hand to a kakapo. This night parrot of New Zealand cannot fly and is Critically Endangered, but 2026 was its best breeding season on record: 325 birds.",
    view: ["full-body", "profile", "warm-ambient", "advanced"], tags: ["vesna", "kakapo", "parrot", "bird", "animal", "feathers", "critically-endangered-species", "new-zealand", "forest", "fern", "moss", "night", "lantern", "low-light", "kneeling", "leaning", "cloak", "felt", "leaves", "green", "yellow", "fitted", "braids", "red-hair", "hands", "open-hand", "looking-down", "low-key", "outdoor"],
    focus: "Almost everything is green, so change its temperature. Yellow-green near the lantern, blue-green in the ferns, and her red hair stays alone.",
    landmarks: ["Her back and cloak make one big curve that leans to the bird", "The open hand is the center: beak on one side, lantern behind", "Cloak leaves and feathers point the same way, down and back"],
  },
];
