import { muse } from "./muse-seeds";
import { pexels, type StudyDraft } from "./study-set-drafts";

/**
 * People of Rajasthan's travelling communities and the herders of the desert, at their daily work.
 * The photographs are real, by named photographers under free licences. The "muse" pictures are
 * AI-generated, for the ages and jobs no free photo covered. Each entry names a community only
 * when the photographer's page or our own brief does.
 */
const photo = (id: string, by: string) => ({ ...pexels(id), slug: `rajasthan-${id}`, credit: `${by} · Pexels (Pexels License)` });

const commons = (name: string, page: string, credit: string) => ({
  slug: `rajasthan-${name}`,
  file: `rajasthan-${name}.jpg`,
  credit: `${credit} · Wikimedia Commons`,
  creditUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(page.replaceAll(" ", "_"))}`,
});

const photographs: StudyDraft[] = [
  {
    ...commons("jawai-shepherd", "Shepherd from Rajasthan 03.jpg", "Paramanu Sarkar, 2025 · CC BY-SA 4.0"), title: "Shepherd at Jawai, Waving", featured: true, who: ["man", "senior"], category: "figure",
    description: "A shepherd in a red turban and white smock smiles and lifts a hand in low evening sun at Jawai Bandh, his stick across his shoulders.",
    view: ["half-body", "profile", "golden-hour", "intermediate"], tags: ["herder", "shepherd", "turban", "smile", "wave", "hands", "working-life"],
    focus: "The turban, the stick and the raised hand make a triangle. Place those three before you draw the face.",
    landmarks: ["The turban is as big as the whole face", "The stick slopes behind the neck and shows on both sides", "The open palm sits level with the shoulder"],
  },
  {
    ...commons("rabari-red-turban", "JAWAI BERA LOCAL.6.jpg", "Koushik Ranjan Das, 2018 · CC BY-SA 4.0"), title: "Rabari Herder, Red Turban", featured: true, who: ["man", "adult"],
    description: "A Rabari herder from Jawai Bera smiles straight at us, his big red turban bright against black.",
    view: ["head-shoulders", "front", "soft-studio", "beginner"], tags: ["rabari", "herder", "turban", "smile", "moustache", "direct-gaze", "dark-background", "deep-skin-tone"],
    focus: "The turban is one big form that leans to a side. Shade it as a ball first, then cut in the folds.",
    landmarks: ["The folds all wrap towards one knot at the top", "The smile lifts the cheeks and narrows the eyes", "The white collar is the brightest shape"],
  },
  {
    ...commons("bera-elder", "JAWAI BERA LOCAL.1.jpg", "Koushik Ranjan Das, 2018 · CC BY-SA 4.0"), title: "Village Elder, Jawai Bera", featured: true, who: ["man", "senior"],
    description: "An old man with a great curling white moustache looks off to the side in soft grey light. His community isn't recorded.",
    view: ["head-shoulders", "three-quarter", "window", "advanced"], tags: ["elder", "moustache", "white-hair", "earring", "wrinkles", "looking-away", "deep-skin-tone", "bare-shoulders"],
    focus: "White moustache on dark skin gives you both ends of the value scale. Leave the paper for it and shade everything round it.",
    landmarks: ["The moustache curls out past the line of the cheek", "The brow bone puts both eyes in shadow", "A small gold ring marks the ear lobe"],
  },
  {
    ...commons("bera-women-walking", "JAWAI BERA.25.jpg", "Koushik Ranjan Das, 2018 · CC BY-SA 4.0"), title: "Three Women on the Path, Jawai Bera", who: ["woman", "adult"], category: "figure",
    description: "Three women in red and plum veils carry bundles and tools on their heads. Two of them look back at us.",
    view: ["half-body", "three-quarter", "soft-studio", "advanced"], tags: ["group", "veil", "bangles", "carrying", "working-life", "red", "looking-back"],
    focus: "Draw the three as one shape with a wavy top edge. Then find the two faces inside it.",
    landmarks: ["White and violet bangles cover the whole upper arm", "The loads sit straight above the neck", "The turned back is the largest plain shape, so keep it simple"],
  },
  {
    ...commons("gadia-lohar-cooking", "Gaduliya.jpg", "Deeptrivia, 2005 · public domain"), title: "Gadia Lohar Girl Cooking", who: ["none", "child"], category: "figure",
    description: "A girl of the Gadia Lohar, the travelling blacksmiths, kneads dough beside an open fire. Her people come from Marwar; the family was camped in Malwa, just outside Rajasthan.",
    view: ["full-body", "profile", "hard-sun", "intermediate"], tags: ["gadia-lohar", "cooking", "bread", "campfire", "crouching", "from-above", "working-life", "red-and-orange"],
    focus: "A crouch is a compact shape. Fit the whole figure into one leaning triangle before you look for arms or folds.",
    landmarks: ["The veil makes one long curve from head to ground", "The arms run straight down into the bowl", "The bowl, pot and pan are three ellipses at the same tilt"],
  },
  {
    ...commons("ravanahatha-seller", "Ravanahatha artist at Jaisalmer.jpg", "Apurba Rajib Malaker, 2014 · CC BY-SA 4.0"), title: "Ravanahatha Player, Jaisalmer", who: ["man", "adult"], category: "figure",
    description: "A musician sits against a sandstone wall playing the ravanahatha, a bowed folk fiddle, beside a row of them for sale.",
    view: ["full-body", "three-quarter", "hard-sun", "advanced"], tags: ["musician", "ravanahatha", "turban", "seated", "cast-shadow", "music", "working-life", "red"],
    focus: "Hard sun splits him into two values. Join the dark face, waistcoat and shadow into one shape, then add the red.",
    landmarks: ["The row of fiddles gives a rhythm of upright lines", "The turban is the strongest colour against the gold wall", "The instrument slopes across the chest"],
  },
  {
    ...photo("15755273", "Aju Bhuvanendran"), title: "Resting by the Camels, Pushkar", featured: true, who: ["man", "senior"], category: "figure",
    description: "An old man in a maroon turban squats on dry ground at Pushkar, with camels small and dark behind him.",
    view: ["full-body", "three-quarter", "soft-studio", "intermediate"], tags: ["pushkar", "camel", "turban", "crouching", "white-beard", "hands", "negative-space"],
    focus: "Look at the empty sky first. It is the biggest shape, and it makes the man and the camels feel far apart.",
    landmarks: ["The knees sit almost as high as the elbows", "The hands hang loose between the knees", "The horizon passes behind the hips"],
  },
  {
    ...photo("35026811", "Amitabh Mishra"), title: "Profile at the Pushkar Fair", featured: true, who: ["man", "adult"],
    description: "A bearded man in a cream turban with a red and yellow end stands in profile, camels blurred behind.",
    view: ["half-body", "profile", "soft-studio", "intermediate"], tags: ["pushkar", "camel", "turban", "beard", "looking-away", "shallow-focus", "working-life"],
    focus: "A clear profile on a pale sky. Draw the line from brow to beard slowly, as one edge.",
    landmarks: ["The turban sticks out behind as far as the face does in front", "The ear lines up with the back of the jaw", "Red and yellow appear once, so save them"],
  },
  {
    ...photo("37798720", "Anil Sharma"), title: "Black Veil and Silver, Chin on Hand", featured: true, who: ["woman", "young-adult"],
    description: "A young woman in a dancer's black veil, silver headpiece and bangles rests her chin on her hand.",
    view: ["half-body", "front", "soft-studio", "intermediate"], tags: ["dancer", "veil", "silver-jewellery", "bangles", "hand-to-face", "direct-gaze", "shallow-focus"],
    focus: "The forearm holds up the head. Draw it as a post first, then rest the chin on it.",
    landmarks: ["The headpiece follows the curve of the forehead", "The veil is see-through, so the background shows in it", "The bangles are ellipses that open the same way"],
  },
  {
    ...photo("30573733", "Ajay Sharda"), title: "Camel Rider, Jaisalmer Dunes", who: ["man", "adult"], category: "figure",
    description: "A man wrapped in a brown shawl rides a camel with an orange blanket over pale dunes near Jaisalmer.",
    view: ["full-body", "profile", "soft-studio", "advanced"], tags: ["jaisalmer", "camel", "dunes", "riding", "shawl", "turban", "side-view"],
    focus: "Measure the camel with the rider. Its legs are about twice as long as he is tall from hip to head.",
    landmarks: ["The rider sits on top of the hump, not in front of it", "The camel's neck dips, then rises to the head", "The feet touch the sand along one gentle slope"],
  },
];

const portraits: StudyDraft[] = [
  {
    ...muse("sugni"), title: "Sugni: Patchwork", who: ["none", "child"],
    description: "A Kalbeliya teenager sits outside the family camp and stitches a patchwork quilt in late sun.",
    view: ["full-body", "three-quarter", "golden-hour", "intermediate"], tags: ["kalbeliya", "teen", "girl", "sewing", "quilt", "camp", "dog", "looking-down", "hands", "working-life"],
    focus: "The quilt leads the eye up to the hands. Paint it as six or seven colour patches and leave the small prints out.",
    landmarks: ["The head bends towards the needle", "Both hands meet at one point", "The dark clothes make one shape against the light camp"],
  },
  {
    ...muse("roopa"), title: "Roopa: Kalbeliya Turn", who: ["woman", "adult"], category: "figure",
    description: "A Kalbeliya dancer spins on the sand at dusk, her black skirt flying out in firelight.",
    view: ["full-body", "three-quarter", "dramatic", "advanced"], tags: ["kalbeliya", "dance", "movement", "skirt", "firelight", "night", "arm-raised", "smile", "orange-and-blue", "bold-colour"],
    focus: "Start with the skirt as one tilted ellipse. The body is a line that rises from its middle and leans.",
    landmarks: ["The raised hand sits above the planted foot", "The veil flies opposite to the turn", "The ribbon bands get narrower as the skirt turns away"],
  },
  {
    ...muse("magan"), title: "Magan: The Pungi Player", who: ["man", "senior"],
    description: "An old Kalbeliya musician fills his cheeks with air and plays the pungi, a gourd pipe.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["kalbeliya", "musician", "pungi", "turban", "hands", "music", "closed-eyes", "wrinkles", "white-beard", "bold-colour"],
    focus: "Full cheeks change the face. Draw them as two balls and let the mouth nearly vanish between them.",
    landmarks: ["The pipe runs down from the lips in one straight line", "The two hands sit one above the other", "The orange turban is the brightest colour against the dark door"],
  },
  {
    ...muse("lachhi"), title: "Lachhi: The Salt Road", who: ["woman", "adult"], category: "figure",
    description: "A Banjara woman leads a white bullock loaded with salt along a dusty road at sunrise.",
    view: ["full-body", "three-quarter", "golden-hour", "advanced"], tags: ["banjara", "bullock", "animal", "walking", "mirror-work", "silver-jewellery", "bangles", "veil", "working-life", "red-and-blue", "bold-colour"],
    focus: "Two figures, one shape. Let the woman and the bullock overlap, and draw the line around both first.",
    landmarks: ["The rope links her hand to its nose", "Her shoulder and its hump are nearly level", "The low sun leaves her front in soft shade"],
  },
  {
    ...muse("dhapu"), title: "Dhapu: Teaching the Mirrors", who: ["woman", "senior"],
    description: "A Banjara grandmother shows a small girl how to sew mirrors onto red cloth.",
    view: ["half-body", "three-quarter", "window", "advanced"], tags: ["banjara", "grandmother", "two-people", "girl", "sewing", "mirror-work", "glasses", "wrinkles", "white-hair", "hands", "looking-down", "red-and-green"],
    focus: "Compare the two heads. The old face is planes and hollows. The young one is almost a single curve.",
    landmarks: ["Both look at the same point, the needle", "The heads and the cloth make one triangle", "The mirrors are bare paper with a dark edge"],
  },
  {
    ...muse("kesar"), title: "Kesar: At the Anvil", who: ["woman", "adult"], category: "figure",
    description: "A Gadia Lohar blacksmith swings a sledgehammer while her husband holds the glowing iron.",
    view: ["full-body", "three-quarter", "warm-ambient", "advanced"], tags: ["gadia-lohar", "blacksmith", "hammer", "two-people", "movement", "forge", "bullock-cart", "working-life", "orange-and-blue", "bold-colour"],
    focus: "Find the long line from her back foot to the hammer head. All the force of the picture is in it.",
    landmarks: ["The hammer head is just past the top of her swing", "Both hands grip the handle close together", "Hammer, iron and husband form a triangle"],
  },
  {
    ...muse("parvati"), title: "Parvati: Braiding on the Cart", who: ["none", "child"], category: "figure",
    description: "A Gadia Lohar girl of about fifteen braids her small sister's hair on the step of the family cart.",
    view: ["full-body", "three-quarter", "soft-studio", "intermediate"], tags: ["gadia-lohar", "teen", "girl", "two-people", "sisters", "braid", "bullock-cart", "hands", "candid", "blue-and-orange"],
    focus: "Two seated figures, like two steps. Set the big one, then measure the small one against her.",
    landmarks: ["The small head reaches the older girl's chest", "The braid runs straight between the hands", "One looks down and the other looks at her bread"],
  },
  {
    ...muse("devaram"), title: "Devaram: Raika and Camel", who: ["man", "senior"], category: "figure",
    description: "A Raika herder in a white smock and huge red turban holds his camel's chin at dawn.",
    view: ["half-body", "three-quarter", "golden-hour", "intermediate"], tags: ["raika", "herder", "camel", "animal", "turban", "moustache", "white-clothing", "working-life", "dust", "bold-colour"],
    focus: "White cloth in warm light is not white. Mix a pale gold for the lit side and a cool grey for the folds.",
    landmarks: ["The turban is wider than the face is long", "The camel's nose reaches his chest", "The far camels are one pale tone, with no detail"],
  },
  {
    ...muse("jamni"), title: "Jamni: First Tea", who: ["woman", "adult"], category: "figure",
    description: "A Raika woman pours tea by a small fire before sunrise, with her flock asleep behind her.",
    view: ["full-body", "profile", "dramatic", "advanced"], tags: ["raika", "herder", "tea", "campfire", "firelight", "crouching", "veil", "sheep", "dawn", "working-life", "orange-and-blue", "bold-colour"],
    focus: "Two lights, two colours. Paint all of it cool blue-grey first, then drop orange only where the fire reaches.",
    landmarks: ["The back is one smooth curve from head to heel", "The arms point to the brightest spot", "The face is lit from below, so the chin is brighter than the brow"],
  },
  {
    ...muse("bhopa"), title: "Bhopa and Bhopi: Pabuji by Lamplight", who: ["none", "adult"], category: "figure",
    description: "Two epic singers perform at night. He plays the ravanhatha and she lifts a lamp to the painted cloth.",
    view: ["full-body", "three-quarter", "dramatic", "advanced"], tags: ["bhopa", "singer", "musician", "ravanahatha", "lamplight", "two-people", "night", "singing", "red", "warm-light", "bold-colour"],
    focus: "One lamp lights everything. Make each thing a step darker as it gets further from the flame.",
    landmarks: ["Her raised arm and his bow slope towards each other", "The painted cloth stays in middle tones", "The outer edges of both robes melt into the dark"],
  },
  {
    ...muse("badal"), title: "Badal: On the Rope", featured: true, who: ["none", "child"], category: "figure",
    description: "A Nat acrobat of sixteen walks a tightrope above the village square with a long bamboo pole.",
    view: ["full-body", "front", "golden-hour", "advanced"], tags: ["nat", "acrobat", "teen", "boy", "balance", "tightrope", "walking", "barefoot", "movement", "looking-down", "working-life", "yellow-and-blue", "bold-colour"],
    focus: "Balance is the subject. Drop a plumb line from the pit of the neck and see how close it falls to the foot on the rope.",
    landmarks: ["The pole and the rope both slope down to the right", "The feet cross on the same line, one behind the other", "The red sash marks the middle of the body"],
  },
  {
    ...muse("phooli"), title: "Phooli: Calling the Crowd", who: ["woman", "adult"],
    description: "A Nat drummer laughs to the crowd as she beats the dhol that starts the acrobats' show.",
    view: ["half-body", "three-quarter", "soft-studio", "intermediate"], tags: ["nat", "drummer", "dhol", "musician", "laughing", "teeth", "bangles", "veil", "hands", "working-life", "pink-and-green", "bold-colour"],
    focus: "Draw the open mouth as one dark shape and leave the teeth as a single light band. Lines between teeth age a face.",
    landmarks: ["The drum head is a tall ellipse, nearly as big as her torso", "The strap crosses the chest from shoulder to drum", "The cheek pushes up and narrows the eye"],
  },
  {
    ...muse("bhairu"), title: "Bhairu: The Puppeteer", featured: true, who: ["man", "senior"], category: "figure",
    description: "A Kathputli Bhatt puppeteer makes a wooden king and a dancer move on their strings by lamplight.",
    view: ["full-body", "front", "warm-ambient", "advanced"], tags: ["kathputli", "bhatt", "puppeteer", "puppets", "turban", "hands", "kneeling", "lamplight", "looking-down", "working-life", "red-and-orange", "bold-colour"],
    focus: "Everything hangs from the hands. Place both hands first, drop the strings, and only then hang the puppets.",
    landmarks: ["Face and hands make a triangle, and each puppet hangs below a hand", "The puppets are about as tall as his torso", "The white sleeves are the lightest shapes on the dark ground"],
  },
  {
    ...muse("chanda"), title: "Chanda: Painting the King's Face", featured: true, who: ["woman", "young-adult"], category: "figure",
    description: "A Kathputli Bhatt puppet maker steadies a wooden king in one hand and paints his face with the other.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["kathputli", "bhatt", "puppets", "painting", "brush", "hands", "odhni", "bangles", "nose-pin", "looking-down", "working-life", "blue-background", "red-and-yellow", "bold-colour"],
    focus: "Her eyes, the brush and the puppet's face make one line. Draw that line first and hang everything else round it.",
    landmarks: ["Her head tips towards the puppet's head", "The painting arm bends sharply at the elbow", "The blue wall is the only large cool shape"],
  },
  {
    ...muse("nathu"), title: "Nathu: Ninety-Two Winters", featured: true, who: ["man", "senior"],
    description: "A very old Jogi in an ochre turban rests his hand on his stick and looks straight at us.",
    view: ["head-shoulders", "front", "window", "advanced"], tags: ["jogi", "nath", "very-old", "wrinkles", "white-beard", "turban", "earrings", "prayer-beads", "hands", "direct-gaze", "ochre", "calm"],
    focus: "Model the skull before the wrinkles. Brow, cheekbone and hollow cheek carry the age, and the lines only follow them.",
    landmarks: ["The upper lids sag over the outer corners of the eyes", "The beard is as long as the face from brow to lip", "The knuckles are the widest part of the hand"],
  },
  {
    ...muse("hansa"), title: "Mother and Son: Morning Song", who: ["none", "adult"], category: "figure",
    description: "A Jogi singer plays the sarangi on a rope cot while his old mother keeps time with small cymbals.",
    view: ["full-body", "three-quarter", "soft-studio", "advanced"], tags: ["jogi", "singer", "musician", "sarangi", "cymbals", "two-people", "mother", "senior", "seated", "singing", "smile", "smoke", "camp", "orange-and-green"],
    focus: "Join the two with her look. Draw one line from her eyes to his face, then build both figures on either side of it.",
    landmarks: ["Her head is level with his hands", "The bow crosses the fiddle almost at a right angle", "The smoke is the softest edge, so leave it as wet paper"],
  },
  {
    ...muse("sakar"), title: "Sakar: The Kamaicha", featured: true, who: ["man", "senior"],
    description: "An old Manganiar musician sings with closed eyes and bows the round kamaicha in low sun.",
    view: ["half-body", "three-quarter", "golden-hour", "intermediate"], tags: ["manganiar", "musician", "kamaicha", "singing", "closed-eyes", "turban", "white-beard", "wrinkles", "white-clothing", "cast-shadow", "hands", "jaisalmer", "bold-colour"],
    focus: "The head tips back, so the features climb. Curve the brow, nose and mouth lines upward like bands around a ball.",
    landmarks: ["The instrument's neck runs from the lap up past the shoulder", "The bow lies almost level across the strings", "His shadow on the wall repeats the turban"],
  },
  {
    ...muse("roshan"), title: "Roshan: Khartal and Sky", who: ["none", "child"],
    description: "A Manganiar boy of thirteen sings out over the dunes and claps two pairs of wooden khartal.",
    view: ["half-body", "three-quarter", "golden-hour", "intermediate"], tags: ["manganiar", "teen", "boy", "musician", "khartal", "singing", "joy", "turban", "hands", "dunes", "evening", "red-and-blue", "bold-colour"],
    focus: "Lay the sky first, blue into peach, and let it dry. The red turban then sits on top with one crisp edge.",
    landmarks: ["The two hands frame the chin", "The jaw drops, so the face is longer than at rest", "Each clapper is a simple box, turned a little differently"],
  },
  {
    ...muse("ilias"), title: "Ilias: Tuning the Sarangi", who: ["man", "adult"], category: "figure",
    description: "A Langa musician bends his ear to a Sindhi sarangi while one shaft of light falls into the room.",
    view: ["full-body", "three-quarter", "dramatic", "advanced"], tags: ["langa", "musician", "sarangi", "beard", "turban", "block-print", "seated", "looking-down", "hands", "low-key", "blue-and-brown"],
    focus: "Paint the dark room as one shape and save the light. Only the turban, shawl, sleeves and hands need clean paper.",
    landmarks: ["The head leans towards the instrument", "The bow slopes across both knees", "The crossed legs make a wide, low triangle"],
  },
  {
    ...muse("mohini"), title: "Mohini: Chakri", featured: true, who: ["woman", "adult"], category: "figure",
    description: "A Kanjar dancer from Hadoti spins the Chakri on the river steps, her panelled skirt wide open.",
    view: ["full-body", "front", "soft-studio", "advanced"], tags: ["kanjar", "chakri", "dance", "movement", "skirt", "arms-open", "smile", "barefoot", "veil", "drummer", "river", "red-and-turquoise", "bold-colour"],
    focus: "Draw the skirt as a wide ellipse with a wavy rim. The panels are spokes that all run back to the waist.",
    landmarks: ["The open arms are almost as wide as the skirt", "Her head sits a little to one side of her feet", "The far drummer is pale and soft, with no dark lines"],
  },
];

export const rajasthan: StudyDraft[] = [...photographs, ...portraits].map((d) => ({ ...d, tags: ["india", "rajasthan", ...d.tags] }));
