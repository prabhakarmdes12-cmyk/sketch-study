import { pexels, type StudyDraft } from "./study-set-drafts";
import type { FaceDraft } from "./world-face-seeds";
import { commons } from "./world-star-seeds";

/**
 * Stars and models in India, and portraits in soft, painterly light. The photographs all have a
 * clear free licence. The "muses" are original AI-generated portraits of invented people.
 */
const tagged = <T extends { tags: string[] }>(tag: string, drafts: T[]): T[] => drafts.map((d) => ({ ...d, tags: [tag, ...d.tags] }));
const HUNGAMA = "CC BY 3.0";

/** Named actresses: Indian, or from abroad and working in Indian films. */
export const indianStars: FaceDraft[] = tagged("india-portrait", [
  {
    ...commons("amy-jackson", "Amy Jackson headshot (cropped).jpg", "IP Publicity, 2015 · CC BY-SA 4.0"), title: "Amy Jackson, White Shirt, 2015", featured: true,
    description: "The British actress, known for Tamil and Hindi films, tips her head in a white shirt, dark hair loosely tied back.",
    view: ["head-shoulders", "front", "soft-studio", "beginner"], tags: ["actress", "uk", "2010s", "head-tilt", "white-shirt", "high-key"],
    focus: "Flat, even light hides nothing. The likeness is in the brows, the lids and the full mouth, so measure those three first.",
    landmarks: ["The head leans, so the eye line slopes with it", "Loose strands break the outline of the hair", "The collar makes two clear points under the jaw"],
  },
  {
    ...commons("priyanka-chopra", "Priyanka Chopra at 2019 Cannes (cropped).jpg", "Joan Hernandez Mir, 2019 · CC BY 2.0"), title: "Priyanka Chopra, Cannes, 2019", adult: true, featured: true,
    description: "Evening sun rims her dark waves as she looks aside and raises one hand in a wave.",
    view: ["half-body", "front", "golden-hour", "advanced"], tags: ["actress", "india", "2010s", "waves", "rim-light", "hands", "sequins", "looking-away"],
    focus: "The sun is behind her. Leave a thin light edge on the hair, shoulder and arm, and keep the face one step darker than you expect.",
    landmarks: ["The eyes turn further than the head", "The hair falls forward over one shoulder in a single long S", "The raised hand is about as high as the chin"],
  },
  {
    ...commons("nora-fatehi", "Nora Fatehi in March 2022 enhanced.jpg", `Bollywood Hungama, 2022, digitally enhanced copy · ${HUNGAMA}`), title: "Nora Fatehi, Mumbai, 2022", featured: true,
    description: "The Canadian dancer and actress looks aside in a blue printed dress, long straight hair over one shoulder.",
    view: ["half-body", "front", "soft-studio", "intermediate"], tags: ["actress", "dancer", "canada", "2020s", "long-hair", "looking-away", "blue"],
    focus: "Straight dark hair makes a frame of two long shapes. Draw their edges and the narrow face appears between them.",
    landmarks: ["A middle parting marks the turn of the head", "The jaw is long and ends in a small chin", "The hair drops straight past the shoulder"],
  },
  {
    ...commons("elli-avrram", "Elli-Avram.jpg", `Bollywood Hungama, 2013 · ${HUNGAMA}`), title: "Elli AvrRam in a Pink Dupatta, 2013", featured: true,
    description: "The Swedish-Greek actress smiles with a sheer pink dupatta across both shoulders and black curls round her face.",
    view: ["half-body", "front", "soft-studio", "advanced"], tags: ["actress", "sweden", "2010s", "smile", "curls", "sheer-fabric", "dupatta", "pink"],
    focus: "Paint the shoulders and dress first, then lay one clean pink wash over everything. Darken it only where the cloth doubles.",
    landmarks: ["The cloth makes a smooth arc from shoulder to shoulder", "The curls are widest at the level of the mouth", "Long earrings hang to the border of the dupatta"],
  },
  {
    ...commons("katrina-kaif", "Katrina Kaif promoting Bharat in 2019.jpg", `Bollywood Hungama, 2019 · ${HUNGAMA}`), title: "Katrina Kaif in a Floral Sari, 2019", adult: true, featured: true,
    description: "The British actress looks off to the left in a sheer flowered sari, with a tiny black bindi and gold earrings.",
    view: ["half-body", "three-quarter", "soft-studio", "intermediate"], tags: ["actress", "uk", "2010s", "sari", "bindi", "earrings", "long-hair", "looking-away"],
    focus: "The dark sari border crosses the body in one diagonal. Set it early; it tells you how the shoulders turn.",
    landmarks: ["The bindi marks the centre line of the forehead", "The far cheek shows only a narrow strip past the eye", "The hair hides the ear but not the earring"],
  },
  {
    ...commons("aditi-rao-hydari", "Aditi Rao Hydari snapped at the Bollywood Hungama OTT India Fest (Day 1) (cropped).jpg", `Bollywood Hungama, 2023 · ${HUNGAMA}`), title: "Aditi Rao Hydari in Pink, 2023", adult: true, featured: true,
    description: "A straight, calm look in a bright pink strapless top, with long dark hair to one side.",
    view: ["half-body", "front", "soft-studio", "beginner"], tags: ["actress", "india", "2020s", "long-hair", "direct-gaze", "pink", "bare-shoulders"],
    focus: "This is a good face for front-view proportions. Mark the eye line at half the head and check each feature against it.",
    landmarks: ["Strong straight brows sit close above the eyes", "The collarbones make a shallow V", "All the hair falls on one side, so the neck shows on the other"],
  },
  {
    ...commons("tamannaah", "Tamannaah at the red carpet of Bollywood Hungama Style Icons Awards 2023 (cropped).jpg", `Bollywood Hungama, 2023 · ${HUNGAMA}`), title: "Tamannaah Bhatia, 2023", adult: true,
    description: "Smoky eyes look up and away under short, wind-blown brown waves.",
    view: ["head-shoulders", "front", "soft-studio", "intermediate"], tags: ["actress", "india", "2020s", "waves", "smoky-eyes", "looking-up"],
    focus: "The irises sit high in the eyes, so white shows below them. That small gap makes the upward look.",
    landmarks: ["The dark lids join the brows into one soft shape", "The hair swings out at the jaw on both sides", "A thin chain drops into the V of the jacket"],
  },
  {
    ...commons("diana-penty", "Diana Penty promotes 'Cocktail' 04 (cropped).jpg", `Bollywood Hungama, 2012 · ${HUNGAMA}`), title: "Diana Penty, 2012",
    description: "The model and actress gives a small closed smile, with very long dark hair in front of both shoulders.",
    view: ["head-shoulders", "front", "soft-studio", "beginner"], tags: ["actress", "model", "india", "2010s", "long-hair", "slight-smile"],
    focus: "A closed smile is mostly in the corners. Lift them a little and add the soft shadow beside each one.",
    landmarks: ["The hair is pushed back, so the whole forehead shows", "The face tapers to a narrow chin", "The two falls of hair leave a long V at the neck"],
  },
  {
    ...commons("jacqueline-fernandez", "Jacqueline Fernandez at the launch Gillette's new range (cropped).jpg", `Bollywood Hungama, 2014 · ${HUNGAMA}`), title: "Jacqueline Fernandez, Hand Raised, 2014",
    description: "The Sri Lankan actress tilts her head and looks to one side, a hand with gold rings beside her cheek.",
    view: ["half-body", "front", "soft-studio", "intermediate"], tags: ["actress", "sri-lanka", "2010s", "hands", "rings", "head-tilt", "long-hair"],
    focus: "Face and hand are close together, so compare them directly. The hand is about as long as the distance from chin to brows.",
    landmarks: ["The head tips to the right while the eyes go the other way", "The rings show the angle of each finger", "The hair falls as one dark sheet behind the shoulder"],
  },
]);

/** Indian sitters from Pexels. */
export const indianModels: FaceDraft[] = tagged("india-portrait", [
  {
    slug: "india-red-veil-gold-nath", title: "Red Veil, Gold Nath", ...pexels("9901800"), featured: true,
    description: "A bride in red and gold looks far to the side, a large nath lit against the dark half of her face.",
    view: ["head-shoulders", "front", "dramatic", "advanced"], tags: ["india", "bride", "nath", "jewelry", "red", "veil", "chiaroscuro"],
    focus: "Paint the face as light and shadow first. Add the jewellery at the end, with bright dots only on the lit side.",
    landmarks: ["The nath circles the corner of the mouth", "The headpiece follows the round of the skull", "The veil closes the shape on the outside"],
  },
  {
    slug: "india-maroon-looking-down", title: "Maroon Lehenga, Eyes Lowered", ...pexels("13954207"), featured: true,
    description: "A bride in maroon lowers her eyes over a raised hand and a stack of red bangles, against a red patterned wall.",
    view: ["half-body", "three-quarter", "warm-ambient", "advanced"], tags: ["india", "bride", "nath", "bangles", "hands", "looking-down", "red"],
    focus: "Nearly everything is red. Keep the skin as the only plain area and it will stand out without any outline.",
    landmarks: ["The lowered lids show as two smooth curves", "The bent wrist sits just under the chin", "The bangles are ellipses that open as the arm turns"],
  },
  {
    slug: "india-bride-grey-eyes", title: "Red Veil, Direct Gaze", ...pexels("2113277"),
    description: "A bride looks straight out from a red veil edged with gold flowers, with a wide pearl collar.",
    view: ["half-body", "front", "soft-studio", "advanced"], tags: ["india", "bride", "veil", "jewelry", "direct-gaze", "mehndi", "red"],
    focus: "Reduce the gold border to a row of pale shapes. Two or three finished flowers are enough to explain the rest.",
    landmarks: ["The tikka hangs on the centre line", "The veil's edge makes a long oval round the head", "The collar hides the whole neck"],
  },
  {
    slug: "india-smoke-grey-sari", title: "Smoke-Grey Sari, Hand to Cheek", ...pexels("33600243"), featured: true,
    description: "A woman in a sheer grey sari rests her cheek on a loose fist against a warm brown backdrop.",
    view: ["half-body", "front", "soft-studio", "intermediate"], tags: ["india", "sari", "hand-on-face", "brown-background", "waves", "direct-gaze"],
    focus: "The two arms make a zigzag from face to waist. Draw that line first and hang the sari on it.",
    landmarks: ["The head leans into the raised hand", "One forearm goes up and the other lies across the waist", "The backdrop is lightest behind the head"],
  },
  {
    slug: "india-pink-sari-jhumka", title: "Pink Sari and Silver Jhumka", ...pexels("17184889"), featured: true,
    description: "A close portrait in soft indoor light: long black curls, a small bindi and a silver bell earring.",
    view: ["close-up", "front", "window", "intermediate"], tags: ["india", "sari", "jhumka", "bindi", "deep-skin-tone", "curls"],
    focus: "Deep skin shows its form through highlights. Place the ones on the forehead, nose and cheek before the darks.",
    landmarks: ["The bindi sits just above the brow line", "The earring hangs level with the mouth", "The cheek is the fullest shape in the face"],
  },
  {
    slug: "india-kasavu-yellow-flowers", title: "Kasavu Sari with Yellow Flowers", ...pexels("36995710"), featured: true,
    description: "Seated in dry grass, a woman in a cream Kerala sari looks away with yellow blossoms in her lap.",
    view: ["full-body", "three-quarter", "golden-hour", "advanced"], category: "figure", tags: ["india", "kerala", "sari", "seated", "flowers", "yellow", "outdoors"],
    focus: "Cream, yellow and one dark blue blouse. Block in those three colours and the figure already sits in the field.",
    landmarks: ["The head turns so far that the far eye is nearly hidden", "The dark ponytail drops down the back", "The flowers hide the join of hands and lap"],
  },
  {
    slug: "india-black-sari-standing", title: "Standing in a Dark Sari", ...pexels("12567318"), mono: true,
    description: "A full-length figure in a dark sari stands by a pale wall and turns her head to the side.",
    view: ["full-body", "three-quarter", "window", "intermediate"], category: "figure", tags: ["india", "sari", "standing", "drapery", "long-hair"],
    focus: "The sari is one tall dark shape with a few folds in it. Get the outside right before you draw a single pleat.",
    landmarks: ["The pleats fall straight from the waist to the floor", "The border runs across the chest and over the shoulder", "The elbow leaves a small gap beside the waist"],
  },
  {
    slug: "india-pearl-nath-dark-leaves", title: "Pearl Nose Ring, Dark Leaves", ...pexels("2740061"),
    description: "In cream silk against dark leaves, a woman lifts her chin and holds her long hair in one hand.",
    view: ["half-body", "three-quarter", "window", "advanced"], tags: ["nath", "jewelry", "cream-silk", "hands", "long-hair", "deep-skin-tone", "outdoors"],
    focus: "The sleeves are the lightest thing here and the leaves the darkest. Set both, then find the skin between them.",
    landmarks: ["The chin lifts and shows the line of the jaw", "The nose ring overlaps the mouth", "The crossed forearms close the pose at the bottom"],
  },
]);

/** Models from other countries in natural or painterly light, from Pexels. */
export const lightModels: FaceDraft[] = tagged("painterly-light", [
  {
    slug: "light-copper-hair-hands", title: "Copper Hair, Freckles, Two Hands", ...pexels("2852265"), featured: true,
    description: "A red-haired woman holds her face in both hands in soft green shade, freckles from brow to chin.",
    view: ["head-shoulders", "front", "window", "advanced"], tags: ["red-hair", "freckles", "hands", "blue-eyes", "head-tilt"],
    focus: "Shade the face as if it had no freckles. Then drop them in with uneven spacing, larger on the forehead and cheeks.",
    landmarks: ["The head leans onto the hand at the left", "The fingers curl and only the knuckles touch the skin", "The parting shows the tilt of the skull"],
  },
  {
    slug: "light-ginger-curls-pale-wall", title: "Ginger Curls on a Pale Wall", ...pexels("5303010"), featured: true,
    description: "A still, frontal portrait: pale freckled skin, grey-blue eyes and a cloud of loose ginger curls.",
    view: ["head-shoulders", "front", "window", "beginner"], tags: ["red-hair", "freckles", "curls", "direct-gaze", "high-key", "bare-shoulders"],
    focus: "The skin, wall and eyes are all pale. Let the hair carry the colour and keep every shadow on the face light.",
    landmarks: ["The curls are about twice as wide as the face", "The brows are so pale that the sockets must do the work", "The neck shadow is the darkest part of the skin"],
  },
  {
    slug: "light-blind-stripes-red-hair", title: "Blind Shadows on Red Hair", ...pexels("12884526"), featured: true,
    description: "Slats of late sun cross a woman with waist-long red hair and a dark red dress.",
    view: ["half-body", "front", "golden-hour", "advanced"], tags: ["red-hair", "patterned-light", "stripes", "long-hair", "off-shoulder"],
    focus: "The stripes are straight on the wall and bend on the body. Follow each one across the form and it describes the shape for you.",
    landmarks: ["A light band falls across the eyes", "The hair hangs in front of one shoulder to the waist", "The stripes on the wall all slope the same way"],
  },
  {
    slug: "light-last-sun-auburn", title: "Last Sun on Auburn Hair", ...pexels("20833545"),
    description: "One patch of low sun catches a woman's face and hair as she turns to look back, on a plain brown wall.",
    view: ["half-body", "three-quarter", "golden-hour", "intermediate"], tags: ["auburn", "over-shoulder", "low-key", "negative-space", "single-source"],
    focus: "Two thirds of the picture is empty wall. Plan that space first; it is what makes the small face strong.",
    landmarks: ["The light stops along the side of the nose", "The black top joins the shadow below", "The near shoulder points at us and the face turns away"],
  },
  {
    slug: "light-black-glove-orange", title: "Black Glove on Orange", ...pexels("29736375"), featured: true,
    description: "A gloved arm sweeps over a tilted black hat, with a pearl collar and dark red lips on flat orange.",
    view: ["half-body", "front", "hard-sun", "advanced"], tags: ["fashion", "hat", "glove", "pearls", "orange", "graphic", "red-lips"],
    focus: "It works like a poster. Cut four flat shapes first: orange, black, skin and pearls.",
    landmarks: ["The arm makes a triangle over the head", "The hat hides one eye", "The dress and glove are nearly pure black"],
  },
  {
    slug: "light-sunlit-curls-close", title: "Sunlit Curls, Looking Away", ...pexels("37070848"), featured: true,
    description: "A close view of a woman with a full head of dark curls, their tips lit to copper.",
    view: ["close-up", "three-quarter", "window", "intermediate"], tags: ["curls", "deep-skin-tone", "natural-hair", "looking-away", "copper"],
    focus: "Draw the hair as one big mass with a ragged edge. Add single curls only where the light hits.",
    landmarks: ["The cheekbone catches the main light", "The far eyelashes break the outline of the face", "The hair is wider than the head by half again"],
  },
  {
    slug: "light-half-shadow-gold", title: "Half in Shadow, Gold Hair", ...pexels("7958765"), featured: true,
    description: "A slanting beam lights a fair-haired woman's eyes and forehead and leaves her mouth in the dark.",
    view: ["head-shoulders", "front", "golden-hour", "advanced"], tags: ["blonde", "low-key", "shadow-on-face", "direct-gaze", "single-source"],
    focus: "Do not lighten the mouth to make it clear. Hint at it with one soft edge and let the eyes hold the picture.",
    landmarks: ["The shadow edge crosses the face below the eyes", "The hair is brightest at the crown", "The neck and shoulders are lost in the dark"],
  },
  {
    slug: "light-white-shirt-hands-neck", title: "White Shirt, Hands at the Neck", ...pexels("31670108"), featured: true,
    description: "Fair hair, a loose white shirt and two hands along the neck, half against black and half against grey.",
    view: ["half-body", "front", "dramatic", "advanced"], tags: ["white-shirt", "hands", "long-hair", "low-key", "cool-light", "chin-up"],
    focus: "The hands and neck are one column. Draw it as a single long shape before you separate the fingers.",
    landmarks: ["The chin lifts, so we see under the jaw", "The elbows and head make a tall triangle", "The background changes tone behind the shoulder"],
  },
  {
    slug: "light-green-satin-sky", title: "Green Satin and Open Sky", ...pexels("35962257"), featured: true,
    description: "A woman with short natural hair looks into the sun, in bright green satin with gold at the neck and ear.",
    view: ["half-body", "three-quarter", "hard-sun", "advanced"], tags: ["deep-skin-tone", "satin", "green", "natural-hair", "earring", "looking-away", "blue-sky"],
    focus: "Deep skin in sun picks up the sky. Try a thin cool blue in the highlights and warm brown everywhere else.",
    landmarks: ["The jaw and neck make one long clean line", "The spiral earring hangs clear of the neck", "The satin has hard-edged highlights along each fold"],
  },
]);

const muse = (name: string) => ({
  slug: `muse-${name}`,
  file: `muse-${name}.jpg`,
  credit: "Graphite & Wash study model (AI-generated)",
  creditUrl: null,
  featured: true,
});

/** Original portraits of invented people, made for this studio. */
export const muses: StudyDraft[] = tagged("painterly-light", [
  {
    ...muse("anahita"), title: "Anahita: Window Light on Brown", who: ["woman", "adult"],
    description: "Loose dark hair, bare shoulders and a level look, with one soft window at the left.",
    view: ["head-shoulders", "three-quarter", "window", "intermediate"], tags: ["india", "long-hair", "bare-shoulders", "direct-gaze", "brown-background"],
    focus: "Look for the slow change from light to shade across the cheek. It should take five or six steps, not two.",
    landmarks: ["The head turns left while the eyes stay on us", "A small mole sits low on the cheek", "The far side of the hair melts into the wall"],
  },
  {
    ...muse("meher"), title: "Meher: Jasmine Profile", who: ["woman", "young-adult"],
    description: "A pure side view with closed eyes, jasmine round a low bun and a gold jhumka, on near-black.",
    view: ["head-shoulders", "profile", "dramatic", "advanced"], tags: ["india", "kerala", "jasmine", "jhumka", "deep-skin-tone", "black-background", "eyes-closed"],
    focus: "The whole likeness is one line from hairline to throat. Draw it slowly, then keep the skull behind it large enough.",
    landmarks: ["The ear sits behind the middle of the head", "The jasmine wraps the bun as a thick crescent", "The cream cloth is the only large light shape"],
  },
  {
    ...muse("ishika"), title: "Ishika: Jaali Light", who: ["woman", "adult"],
    description: "She rests her head on folded arms at an old table while sun through a carved screen spots her face.",
    view: ["half-body", "front", "golden-hour", "advanced"], tags: ["india", "rajasthan", "patterned-light", "lying-head", "freckles", "hands", "linen"],
    focus: "The head lies over, so turn your paper until the eye line is level. Draw the features, then turn it back.",
    landmarks: ["The light spots bend over the forehead and nose", "The arms make a low, wide base", "The hair spreads out along the table"],
  },
  {
    ...muse("kashvi"), title: "Kashvi: Monsoon Window", who: ["woman", "adult"],
    description: "In a white sari with a red border, a woman looks down beside a shuttered window, her hair wet with rain.",
    view: ["half-body", "three-quarter", "window", "advanced"], tags: ["india", "bengal", "sari", "bindi", "wet-hair", "looking-down", "cool-light"],
    focus: "The red border is the one strong colour. Mix every grey a little green and the red will look brighter.",
    landmarks: ["The lowered lids hide the irises", "Wet hair hangs in thin separate strands", "The border runs from the shoulder across the chest"],
  },
  {
    ...muse("zoya"), title: "Zoya: Plum Shawl", who: ["woman", "young-adult"],
    description: "A thick plum shawl frames a freckled face with hazel eyes, held closed by one hand.",
    view: ["half-body", "front", "window", "intermediate"], tags: ["kashmir", "shawl", "freckles", "hazel-eyes", "hands", "direct-gaze", "drapery"],
    focus: "The shawl is one big dark shape with a face-sized hole. Draw the hole accurately and half the portrait is done.",
    landmarks: ["The folds all lead to the hand", "The hand is directly under the chin", "The light comes from the front left and the far cheek dims"],
  },
  {
    ...muse("linnea"), title: "Linnea: Peacock Sari", who: ["woman", "young-adult"],
    description: "A fair, freckled model with a loose braid wears a deep blue silk sari against peeling turquoise plaster.",
    view: ["half-body", "three-quarter", "window", "advanced"], tags: ["sweden", "sari", "braid", "blonde", "freckles", "silk", "turquoise"],
    focus: "Warm skin and hair sit between two blues. Keep the wall greyer than the silk so they don't compete.",
    landmarks: ["The braid leads the eye from jaw to waist", "The gold border curves round the shoulder", "Pale brows make the eyes look deeper set"],
  },
  {
    ...muse("samira"), title: "Samira: Chin to the Light", who: ["woman", "adult"],
    description: "Head thrown back and eyes closed, with one hard light on the face, throat and collarbones.",
    view: ["head-shoulders", "three-quarter", "dramatic", "advanced"], tags: ["morocco", "curls", "neck", "chin-up", "eyes-closed", "hoop-earring", "chiaroscuro"],
    focus: "This is a study of the neck. Find the long muscle from behind the ear to the collarbone and shade on both sides of it.",
    landmarks: ["We see the underside of the jaw as a flat plane", "The nose points up and its base shows", "The two collarbones meet at a dark hollow"],
  },
  {
    ...muse("beatriz"), title: "Beatriz: Cane Chair, Goa", who: ["woman", "adult"],
    description: "A woman with short curls leans on the back of a cane chair under moving palm shadows.",
    view: ["half-body", "three-quarter", "hard-sun", "advanced"], tags: ["brazil", "goa", "curls", "chair", "linen-shirt", "patterned-light", "hands", "seated"],
    focus: "The white shirt is mostly shadow with patches of sun. Paint the shadow first, in blue-grey, and leave the patches dry.",
    landmarks: ["The arms stack on the chair back", "The chin rests just above the upper wrist", "The chair's curve repeats the line of the shoulder"],
  },
  {
    ...muse("tara"), title: "Tara: Silver Streak, Emerald Silk", who: ["woman", "adult"],
    description: "A woman in her forties with a silver streak in long black hair touches the neck of an emerald sari.",
    view: ["half-body", "front", "window", "intermediate"], tags: ["india", "sari", "silver-hair", "hands", "direct-gaze", "emerald", "mature"],
    focus: "Age shows in a few soft planes, not in lines. Shade under the eyes and beside the mouth with the side of the pencil.",
    landmarks: ["The silver streak starts at the parting", "The two hands mirror each other at the collarbones", "The face is about a third longer than it is wide"],
  },
  {
    ...muse("naina"), title: "Naina: Charcoal Light", who: ["woman", "adult"], mono: true,
    description: "One hard lamp, a scratched dark wall and a heavy shawl held closed at the collarbones, in black and white.",
    view: ["half-body", "three-quarter", "dramatic", "intermediate"], tags: ["india", "long-hair", "shawl", "hands", "direct-gaze", "cast-shadow", "drapery"],
    focus: "Squint until you see three shapes: light face and shawl, black hair, dark wall. Block those in before any feature.",
    landmarks: ["The hair and the shadow on the wall join into one dark shape", "The hand sits almost straight below the chin", "The far side of the face turns dark at the cheekbone"],
  },
  {
    ...muse("padma"), title: "Padma: Lotus Pond at Dusk", who: ["woman", "adult"], category: "figure",
    description: "Seated on the grass by a lotus pond, she leans on one straight arm and looks up into the last light, in a cream and gold sari.",
    view: ["full-body", "three-quarter", "golden-hour", "advanced"], tags: ["india", "kerala", "sari", "seated", "lotus", "jewelry", "flowers-in-hair", "looking-away", "drapery"],
    focus: "The pose is a triangle: the head at the top, the hand on the grass at one corner and the knees at the other. Draw it first.",
    landmarks: ["The straight arm carries the weight, so that shoulder rises", "The gold border runs from the shoulder across the body and shows its turn", "The folds fan out from one point near the hip"],
  },
  {
    ...muse("elena"), title: "Elena: Mustard Knit, Green Meadow", who: ["woman", "adult"],
    description: "A freckled woman with a low bun turns back to look at us from a summer meadow, in a thick mustard sweater.",
    view: ["half-body", "three-quarter", "window", "beginner"], tags: ["spain", "freckles", "low-bun", "flyaway-hair", "knitwear", "meadow", "direct-gaze", "soft-daylight"],
    focus: "Two large colours do the work: yellow against green. Paint them flat first, and the skin between them will look warm by itself.",
    landmarks: ["The head turns less than the shoulders do", "The ear sits level with the eyes and nose", "The rows of knitting bend round the sleeve and show its roundness"],
  },
  {
    ...muse("aarohi"), title: "Aarohi: Satin and Loose Strands", who: ["woman", "adult"],
    description: "Dark hair blows across her face as she looks over one shoulder, wrapped in ivory satin on a near-black backdrop.",
    view: ["half-body", "three-quarter", "window", "advanced"], tags: ["india", "long-hair", "satin", "over-shoulder", "hair-across-face", "shoulder", "drapery", "dark-background"],
    focus: "Finish the face before you add the strands that cross it. Each strand is one quick line, and three or four are enough.",
    landmarks: ["The near shoulder is almost as wide as the face", "The satin has bright bands right beside dark ones", "The chin sits just above the line of the shoulder"],
  },
  {
    ...muse("isolde"), title: "Isolde: Rosehip Crown", who: ["woman", "adult"],
    description: "Rosehips, thyme and silver-green leaves circle a loose dark bun above a plain black polo neck.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["flower-crown", "berries", "wisps", "turtleneck", "grey-background", "direct-gaze", "winter"],
    focus: "Everything is grey, black or skin except the berries. Keep your reds small and few so they stay special.",
    landmarks: ["The crown follows the round of the skull and drops at the back", "Two long curls frame the face, one on each side", "The high collar hides the neck, so check the distance from chin to shoulder"],
  },
  {
    ...muse("rosalind"), title: "Rosalind: Velvet in the Wheat", who: ["woman", "adult"],
    description: "Auburn hair pinned high, a black lace collar and embroidered wine velvet, in front of a ripe wheat field.",
    view: ["half-body", "three-quarter", "window", "advanced"], tags: ["auburn-hair", "updo", "victorian", "velvet", "embroidery", "lace", "wheat-field", "freckles", "costume"],
    focus: "Velvet is darkest in the middle of a form and lighter at its edges, the opposite of satin. Look for that on the sleeve.",
    landmarks: ["The buttons mark the centre of the body as it turns", "The horizon passes behind the collar", "The hair is about as deep behind the ear as the face is in front of it"],
  },
  {
    ...muse("maren"), title: "Maren: Wind from the West", who: ["woman", "adult"],
    description: "Low sun and a strong wind: long hair streams away from a calm face, above a gathered linen blouse.",
    view: ["half-body", "three-quarter", "golden-hour", "advanced"], tags: ["windblown-hair", "linen", "peasant-blouse", "mountains", "cast-shadow", "collarbones", "direct-gaze"],
    focus: "Group the hair into five or six ribbons that all start at the same side of the head. Let only the tips break into strands.",
    landmarks: ["The jaw throws a clear shadow shape onto the neck", "All the hair moves in one direction", "The gathers start at the neckline and open downward"],
  },
  {
    ...muse("vaidehi"), title: "Vaidehi: Berries and Crossandra", who: ["woman", "adult"],
    description: "Red berries and orange flowers sit in black curls above a teal handloom blouse and a rust sari.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["india", "tamil-nadu", "deep-skin-tone", "sari", "handloom", "flowers-in-hair", "nose-stud", "bindi", "wisps", "direct-gaze"],
    focus: "On deep skin the highlights are small and clear, and the shadows hold colour. Place the lights on the nose, cheekbone and lip first.",
    landmarks: ["The bindi marks the centre line of the turned face", "The flowers sit above and behind the ear", "The sari crosses the body as one broad diagonal"],
  },
  {
    ...muse("ishani"), title: "Ishani: Diya Light", who: ["woman", "adult"],
    description: "A clay lamp in two cupped hands is the only light on a woman in a dark red sari.",
    view: ["half-body", "three-quarter", "warm-ambient", "advanced"], tags: ["india", "bengal", "sari", "diya", "candlelight", "hands", "looking-down", "bindi", "dark-background"],
    focus: "The flame is the brightest spot and everything gets darker away from it. Rank five or six values from the flame outward before you start.",
    landmarks: ["The hands make a bowl shape below the lamp", "The head tips toward the flame", "The sari's gold border catches light only where it faces the lamp"],
  },
  {
    ...muse("noor"), title: "Noor: Rain on the Window", who: ["woman", "adult"],
    description: "A clean side view against a dark room, with a long braid and a slate shawl, at a window full of raindrops.",
    view: ["half-body", "profile", "window", "intermediate"], tags: ["pakistan", "profile", "braid", "rain", "shawl", "cool-light", "looking-away"],
    focus: "Draw the outline from forehead to throat in one slow line, then check each small angle against a vertical pencil.",
    landmarks: ["The ear sits just behind the middle of the head", "The braid starts behind the neck and comes forward over the shoulder", "The front edge of the face is light and the back of the head melts away"],
  },
  {
    ...muse("gauri"), title: "Gauri: Marigold Laugh", who: ["woman", "adult"],
    description: "A woman throws her head back and laughs, with orange and yellow marigolds round her bun.",
    view: ["head-shoulders", "three-quarter", "window", "advanced"], tags: ["india", "maharashtra", "laughing", "smile", "marigolds", "flowers-in-hair", "sari", "nose-ring", "open-shade"],
    focus: "A laugh lifts the cheeks, and the cheeks close the eyes. Draw the cheeks first, then the eyes as short curves above them.",
    landmarks: ["The upper teeth are one light shape, not separate lines", "The crease from nose to mouth becomes a deep curve", "The jaw drops, so the face is longer than at rest"],
  },
  {
    ...muse("mahjabeen"), title: "Mahjabeen: First Snow", who: ["woman", "adult"],
    description: "Snow settles on a cream wool scarf and a maroon pheran with silver embroidery.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["kashmir", "snow", "pheran", "embroidery", "headscarf", "winter", "high-key", "looking-away"],
    focus: "White wool on white snow needs only the lightest greys. Find the edge by its small shadows, not by an outline.",
    landmarks: ["The nose and cheeks are the warmest colour in the face", "The scarf wraps the head like a hood and crosses under the chin", "The embroidery follows the neck opening down the chest"],
  },
  {
    ...muse("celeste"), title: "Celeste: From Above", who: ["woman", "adult"], category: "figure",
    description: "Seen from above, a curly-haired woman sits on a wooden floor with her face lifted and her eyes closed.",
    view: ["full-body", "three-quarter", "window", "advanced"], tags: ["brazil", "from-above", "foreshortening", "curls", "eyes-closed", "seated", "linen", "hands"],
    focus: "The camera looks down, so the head is large and the body shrinks below it. Measure everything in head heights and trust the numbers.",
    landmarks: ["The body below the shoulders is packed into a small space", "The hair is wider than the shoulders", "The arms cross and make a frame round the knees"],
  },
  {
    ...muse("ingrid"), title: "Ingrid: Storm Sky, Low View", who: ["woman", "adult"],
    description: "From below, a woman with short windblown hair looks past us, with storm clouds behind her.",
    view: ["head-shoulders", "three-quarter", "hard-sun", "advanced"], tags: ["norway", "from-below", "foreshortening", "short-hair", "freckles", "chin-up", "coat", "clouds"],
    focus: "From below, the features curve upward like bands on a barrel seen from underneath. Draw the curves before the eyes.",
    landmarks: ["The underside of the jaw is a full plane of its own", "We can see both nostrils and the base of the nose", "The ear sits lower than the eyes"],
  },
  {
    ...muse("suhani"), title: "Suhani: Veil Against the Sun", who: ["woman", "adult"],
    description: "The low sun glows through a sheer yellow veil and leaves the face behind it in warm shade.",
    view: ["half-body", "three-quarter", "golden-hour", "advanced"], tags: ["india", "rajasthan", "veil", "backlight", "rim-light", "sheer-fabric", "hands", "looking-away"],
    focus: "Paint the face first as if there were no veil, a little softer than usual. Then lay the yellow over it as one clear glaze.",
    landmarks: ["The veil is brightest where only one layer meets the sun", "The face behind the cloth has no hard edges", "Folded cloth is darker and stronger in colour than single cloth"],
  },
  {
    ...muse("selam"), title: "Selam: Indigo Headwrap", who: ["woman", "adult"],
    description: "Low sun touches the edge of a calm face under a large indigo headwrap, and blue light fills the shadow.",
    view: ["half-body", "three-quarter", "golden-hour", "advanced"], tags: ["ethiopia", "deep-skin-tone", "headwrap", "indigo", "rim-light", "looking-away", "reflected-light"],
    focus: "The shadow side is blue and the light side is gold. Decide which one each plane belongs to before you mix a colour.",
    landmarks: ["The headwrap adds almost half a head behind the skull", "A thin bright line runs down the forehead, nose and lips", "The stripes bend as the cloth folds"],
  },
  {
    ...muse("haruka"), title: "Haruka: White Magnolia", who: ["woman", "adult"],
    description: "Black hair is the only dark in a nearly white picture of a woman looking down at magnolia flowers.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["japan", "high-key", "magnolia", "flowers", "looking-down", "linen", "kimono", "white-on-white"],
    focus: "Keep all your greys lighter than you think, and save the one dark for the hair. That contrast carries the picture.",
    landmarks: ["The lowered lids are long soft curves", "The robe crosses left over right and makes a clear V", "The petals are drawn by the grey behind them"],
  },
  {
    ...muse("leonor"), title: "Leonor: The Old Mirror", who: ["woman", "adult"],
    description: "A woman in green velvet touches the frame of a worn mirror, and her reflection looks back at us.",
    view: ["half-body", "three-quarter", "dramatic", "advanced"], tags: ["portugal", "mirror", "reflection", "two-views", "velvet", "updo", "hands", "dark-background"],
    focus: "Draw both heads at once and keep their eye lines level. The reflection is a little smaller, darker and softer.",
    landmarks: ["The real head is almost turned away and the reflection is in three-quarter view", "The hand on the frame is the lightest shape on the right", "The worn silver breaks up the edge of the reflection"],
  },
]);
