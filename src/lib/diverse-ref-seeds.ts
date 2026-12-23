import dims from "./ref-dims.json";
import { defaultNotes } from "./taxonomy";

/**
 * Different faces and body types, model-portfolio poses, and freely licensed portraits of
 * two screen icons. Sitters are named only where the source archive names them.
 * Sources: Pexels (Pexels License) and Wikimedia Commons (public domain / Creative Commons).
 */
type Draft = {
  slug: string;
  title: string;
  description: string;
  file: string;
  category: string;
  shot: string;
  angle: string;
  lighting: string;
  gender: string;
  ageGroup: string;
  difficulty: string;
  mediums?: string[];
  tags: string[];
  credit: string;
  creditUrl: string;
  focus: string;
  landmarks: string[];
  pencil?: string[];
  watercolor?: string[];
};

const both = ["pencil", "watercolor"];
const P = (id: string, creator: string, slug: string) => ({
  file: `dv-${id}.jpg`,
  credit: `${creator} · Pexels (Pexels License)`,
  creditUrl: `https://www.pexels.com/photo/${slug}-${id}/`,
});
const C = (file: string, credit: string, page: string) => ({
  file,
  credit,
  creditUrl: `https://commons.wikimedia.org/wiki/File:${page}`,
});

const BODY_PENCIL = [
  "Gesture first: one line of action, then head, ribcage and pelvis as three simple masses",
  "Measure widths at shoulders, waist and hips: every body differs, so compare rather than assume",
  "Clothing folds pull from tension points at the shoulder, elbow, waist and knee",
];
const BODY_WATER = [
  "Block in the figure's big value shapes with one wash before any detail",
  "Keep skin mixes to three pigments and cool the shadow side",
  "Clothing: one flat wash, then a single darker glaze in the folds",
];
const FACE_PENCIL = [
  "Place the eye line, nose base and mouth before any shading",
  "Group the shadows into one connected shape, then add halftones",
  "Save the darkest accents for pupils, nostrils and the line between the lips",
];
const EXPRESSION_PENCIL = [
  "Draw the expression as a whole-face event: brows, eyes, cheeks and mouth all move together",
  "Mark the new positions of the mouth corners and brow ends first",
  "Wrinkles appear at right angles to the pull of the muscle underneath",
];

const drafts: Draft[] = [
  // ---------- Screen icons (freely licensed) ----------
  {
    slug: "marilyn-monroe-publicity-1953", title: "Marilyn Monroe, Studio Publicity Portrait, 1953",
    description: "The classic black-and-white Hollywood glamour portrait: head tilted back, lowered lids, drop earrings and white fur.",
    ...C("icon-monroe-publicity-1953.jpg", "Frank Powolny, 20th Century Fox publicity still · Wikimedia Commons (Public domain)", "Monroe_1953_publicity.jpg"),
    category: "face", shot: "head-shoulders", angle: "front", lighting: "butterfly", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["screen-icon", "public-domain", "hollywood", "glamour-lighting", "monochrome", "1950s"],
    focus: "Hollywood glamour lighting: a high frontal key gives a small shadow under the nose, bright cheekbones and glowing hair. The head tilts back, so you see slightly under the chin and nose.",
    landmarks: ["With the head tipped back the eye line rises above the halfway mark", "Lowered upper lids cover the top third of each iris", "The beauty mark sits on the left cheek, level with the nose base"],
    pencil: ["Keep the skin almost paper-white; model it with the lightest HB tone", "Lips, lashes and brows carry the darks", "Draw the curls as large soft rolls with one highlight band each"],
  },
  {
    slug: "marilyn-monroe-photoplay-1953", title: "Marilyn Monroe, Photoplay Portrait, 1953",
    description: "A colour magazine portrait with red lips, a diamond necklace and white fur against red and white stripes.",
    ...C("icon-monroe-photoplay-1953.jpg", "Studio publicity still, Photoplay 1953 · Wikimedia Commons (Public domain)", "Marilyn_Monroe,_Photoplay_1953.jpg"),
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["screen-icon", "public-domain", "hollywood", "red-lips", "fur", "1950s", "colour"],
    focus: "A limited palette: platinum hair, pale skin, red lips, white fur. The reds of lips and stripes are the only strong colour.",
    landmarks: ["The head turns over the near shoulder", "Fur frames the shoulders as one soft white mass", "The necklace follows the curve of the neck's base"],
    watercolor: ["Hair: pale Naples Yellow with violet-gray shadows", "Lips: Alizarin Crimson + a touch of Quinacridone Rose, one clean shape", "Fur: paper white with soft blue-gray edges, wet-in-wet"],
  },
  {
    slug: "marilyn-monroe-red-gown", title: "Marilyn Monroe in a Red Gown, 1953",
    description: "A colour publicity photograph for “How to Marry a Millionaire”: reclining in red satin against a red ground.",
    ...C("icon-monroe-red-gown.jpg", "Publicity still, “How to Marry a Millionaire” (1953) · Wikimedia Commons (Public domain)", "Marilyn_Monroe_in_How_to_Marry_a_Millionaire.jpg"),
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["screen-icon", "public-domain", "hollywood", "red", "satin", "1950s", "colour"],
    focus: "Red on red: the figure separates from the background by value and edge, not hue. Satin gives sharp highlights; the backdrop stays matte.",
    landmarks: ["The body reclines on a diagonal; the head tilts the opposite way", "Pale skin is the lightest shape in a dark red field", "Earrings and necklace add small cool glints"],
  },
  {
    slug: "marilyn-monroe-niagara-wardrobe", title: "Marilyn Monroe, Wardrobe Test for “Niagara”, 1952",
    description: "A full-length wardrobe photograph in a red dress, one hand at the head, beside a costume slate.",
    ...C("icon-monroe-niagara.jpg", "20th Century Fox studio still · Wikimedia Commons (Public domain)", "Marilyn_Monroe_in_Niagara.jpg"),
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["screen-icon", "public-domain", "hollywood", "full-body", "red-dress", "contrapposto", "1950s"],
    focus: "A classic pin-up contrapposto: weight on one leg, hip pushed out, shoulders tilted the other way, one arm raised to complete the S-curve.",
    landmarks: ["The raised elbow is the highest point of the pose", "Hip and shoulder lines tilt in opposite directions", "The fitted dress shows the turn of the waist clearly"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "angelina-jolie-2014-portrait", title: "Angelina Jolie, London, 2014",
    description: "A close three-quarter portrait in a black jacket against an orange backdrop, hair swept back.",
    ...C("icon-jolie-2014.jpg", "Foreign and Commonwealth Office · Wikimedia Commons (CC BY 2.0, resized)", "Angelina_Jolie_2_June_2014_(cropped).jpg"),
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["screen-icon", "creative-commons", "three-quarter", "cheekbones", "likeness"],
    focus: "A strongly structured face: high cheekbones, a defined jaw and full lips. Likeness depends on the angles between those landmarks.",
    landmarks: ["The cheekbone catches the light, with a soft hollow beneath", "The far eye sits close to the nose bridge in this turn", "The jaw line runs in an almost straight diagonal to the chin"],
    pencil: FACE_PENCIL,
  },
  {
    slug: "angelina-jolie-venice-closeup", title: "Angelina Jolie, Venice Film Festival, 2024",
    description: "A head-and-shoulders portrait with long blonde hair, red lips and a fur stole in flat festival light.",
    ...C("icon-jolie-closeup.jpg", "Harald Krichel · Wikimedia Commons (CC BY-SA 4.0, resized)", "Angelina_Jolie-643531.jpg"),
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["screen-icon", "creative-commons", "long-hair", "red-lips", "fur", "likeness"],
    focus: "Flat, even light hides the form, so structure must come from drawing. Use the hair's long verticals to frame the face.",
    landmarks: ["Hair falls in two long curtains past the shoulders", "The fur stole makes a soft horizontal base", "Red lips are the single strongest accent"],
    pencil: FACE_PENCIL,
  },
  {
    slug: "angelina-jolie-venice-fur-stole", title: "Angelina Jolie, Over the Shoulder, 2024",
    description: "A half-length red-carpet pose looking back over a bare shoulder, in a draped gown and fur stole.",
    ...C("icon-jolie-fur-stole.jpg", "Harald Krichel · Wikimedia Commons (CC BY-SA 4.0, resized)", "Angelina_Jolie-64417.jpg"),
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["screen-icon", "creative-commons", "over-shoulder", "fur", "gown", "red-carpet"],
    focus: "The body faces away while the head turns back: a twist through the neck and shoulders. Fur, hair and satin are three different textures to describe.",
    landmarks: ["The near shoulder sits forward of the chin", "The neck's sternomastoid shows the direction of the turn", "Draped fabric gathers at the hip"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },

  // ---------- Body types: women ----------
  {
    slug: "plus-size-maroon-dress-motion", title: "Maroon Dress, Hair in Motion",
    description: "A plus-size model in a wine-red dress turns with hair flying against a red gradient.",
    ...P("4689900", "Konstantin Mishchenko", "a-woman-in-maroon-dress"),
    category: "figure", shot: "half-body", angle: "front", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["body-type", "plus-size", "dress", "movement", "red", "fashion-portfolio"],
    focus: "Fuller forms are built from larger, softer volumes. Keep contours as long continuous curves and let the dress describe the forms beneath it.",
    landmarks: ["Shoulders, bust and hips are close in width; the waist is a gentle transition", "Arms taper from a full upper arm to the wrist", "Flying hair shows the direction of the turn"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "plus-size-maroon-dress-standing", title: "Maroon Dress, Standing Three-Quarter",
    description: "The same model stands in three-quarter view, hands at her sides, on a warm orange ground.",
    ...P("4689903", "Konstantin Mishchenko", "a-woman-in-maroon-dress-standing-and-posing"),
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "warm-ambient", gender: "woman", ageGroup: "adult", difficulty: "beginner",
    tags: ["body-type", "plus-size", "dress", "standing", "red", "fashion-portfolio"],
    focus: "A calm standing pose for proportion study. Notice how the dress hangs from the bust and falls straight to the hem.",
    landmarks: ["In three-quarter view the far shoulder is foreshortened", "The hem gives a clear horizontal to measure against", "Weight rests evenly on both feet"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "plus-size-seated-on-cube", title: "Seated on a Leather Cube",
    description: "A black-and-white studio pose: a plus-size woman sits relaxed on a leather block, one arm resting on a cushion.",
    ...P("27490993", "Natasha Chizhevskaya", "i-ll-be-grateful-for-your-donation"),
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate", mediums: ["pencil"],
    tags: ["body-type", "plus-size", "seated", "monochrome", "full-body"],
    focus: "Sitting changes every form: the thighs flatten and widen on the seat, the abdomen folds, the shoulders settle.",
    landmarks: ["The pelvis tilts back as the spine relaxes", "The supporting arm carries weight through the elbow", "Feet rest flat, knees apart"],
    pencil: BODY_PENCIL,
  },
  {
    slug: "plus-size-standing-mirror", title: "Standing by the Mirror",
    description: "A plus-size model in a gray top and black trousers poses beside a large mirror and house plants.",
    ...P("7239997", "RDNE Stock project", "woman-wearing-a-gray-blouse-blowing-a-kiss"),
    category: "figure", shot: "full-body", angle: "front", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "beginner",
    tags: ["body-type", "plus-size", "standing", "mirror", "casual", "full-body"],
    focus: "A full-length standing figure in soft daylight. Count head-lengths with the figure guide: the proportions of height do not change with build.",
    landmarks: ["One hip carries the weight; the other knee relaxes", "The raised hand comes to the face", "The mirror edge gives a true vertical"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "plus-size-seated-reflection", title: "Seated with Her Reflection",
    description: "A model sits on the floor beside a mirror, so the pose appears from two angles at once.",
    ...P("7240071", "RDNE Stock project", "woman-sitting-on-the-floor-beside-a-mirror"),
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["body-type", "plus-size", "seated", "mirror", "reflection", "two-views"],
    focus: "The mirror gives a second view of the same pose: a free turnaround. Draw both and check that each landmark agrees.",
    landmarks: ["Folded legs overlap; decide which thigh is in front", "The supporting hand sits behind the hip", "The reflection is slightly smaller and softer"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "plus-size-activewear-flex", title: "Activewear, Flexing an Arm",
    description: "A plus-size woman in a blue top and leggings flexes her bicep with a smile.",
    ...P("7240194", "RDNE Stock project", "a-woman-wearing-blue-leggings"),
    category: "figure", shot: "full-body", angle: "front", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "beginner",
    tags: ["body-type", "plus-size", "activewear", "flex", "standing", "full-body"],
    focus: "Fitted activewear shows the body's true contour. Study the long curve from ribcage over hip to knee.",
    landmarks: ["The flexed arm forms a right angle at the elbow", "The other hand rests on the hip", "Knees sit directly under the hip joints"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "athlete-standing-pink", title: "Athlete Standing, Pink Studio",
    description: "An athletic woman in a black sports top and leggings stands square to the camera.",
    ...P("6453528", "Marta Wave", "fit-woman-in-sportswear-standing-in-studio"),
    category: "figure", shot: "half-body", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "beginner",
    tags: ["body-type", "athletic", "activewear", "standing", "anatomy", "torso"],
    focus: "A lean, athletic torso shows surface anatomy: collarbones, the ribcage's lower edge, the abdominal center line and the hip bones.",
    landmarks: ["Collarbones slope slightly up toward the shoulders", "The waist is narrowest just above the navel", "Hip bones mark the top of the pelvis"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "athlete-lateral-bend", title: "Side Bend Stretch",
    description: "A wide-stance side bend with one arm reaching overhead, against a pink background.",
    ...P("6453530", "Marta Wave", "fit-woman-doing-lateral-bend-exercise-in-studio"),
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["body-type", "athletic", "stretch", "gesture", "activewear", "full-body"],
    focus: "One side of the torso stretches, the other compresses. Find the long C-curve from the reaching hand through the ribs to the far foot.",
    landmarks: ["The ribcage tilts while the pelvis stays nearly level", "The stretched side shows a long straight contour", "Feet are wider than the shoulders"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "athlete-standing-split", title: "Standing Split",
    description: "A flexible athlete holds one leg vertical beside her head while balancing on the other.",
    ...P("6453564", "Marta Wave", "fit-female-doing-standing-split-in-studio"),
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["body-type", "athletic", "flexibility", "balance", "activewear", "full-body"],
    focus: "An extreme pose still obeys balance: the head and torso lean away from the raised leg so the weight stays over the standing foot.",
    landmarks: ["The raised leg and standing leg form one near-vertical line", "The torso leans to counterbalance", "The arm locks the raised ankle"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "sportswoman-yoga-mat", title: "Sportswoman with a Yoga Mat",
    description: "A slim woman in a tank top and leggings stands with arms folded beside a rolled blue mat.",
    ...P("4498516", "kaboompics", "slim-sportswoman-with-folded-yoga-mat-at-home"),
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "beginner",
    tags: ["body-type", "slim", "athletic", "standing", "activewear", "full-body"],
    focus: "A slim, long-limbed build in a relaxed stand. Good for head-count proportions: turn on the Heads guide.",
    landmarks: ["Crossed arms sit at the bottom of the ribcage", "The ankles cross, narrowing the base", "The mat gives a vertical to compare the legs against"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "boxing-stance-orange", title: "Boxing Stance in an Empty Hall",
    description: "A woman in orange sportswear holds a guard stance in a large industrial space.",
    ...P("7777271", "cottonbro studio", "woman-in-an-orange-costume-training-martial-arts"),
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["body-type", "athletic", "boxing", "action-pose", "activewear", "full-body"],
    focus: "A fighting stance is a coiled spring: knees bent, weight between the feet, fists up, chin down.",
    landmarks: ["Feet are staggered, shoulder-width apart", "Both elbows stay close to the ribs", "The spine curves slightly forward"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },

  // ---------- Model-portfolio poses ----------
  {
    slug: "portfolio-sunglasses-purple", title: "Portfolio Pose, Purple Backdrop",
    description: "A model with curly hair and sunglasses stands side-on in a crop top and dark trousers.",
    ...P("15125697", "Carla Kroell", "woman-in-sunglasses-on-purple-background"),
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["fashion-portfolio", "body-type", "slim", "curly-hair", "sunglasses", "full-body"],
    focus: "A side-on fashion stance: the front leg steps across, the spine arches slightly and the head turns back to camera.",
    landmarks: ["The hand lifts to the sunglasses, elbow out", "The hips face sideways while the shoulders open", "Boots give the feet weight"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "portfolio-leather-jacket-floor", title: "Leather Jacket, Seated on the Floor",
    description: "A model in a leather jacket and jeans sits cross-legged on a wooden floor in warm low light.",
    ...P("16938029", "Marlon Alves", "woman-in-leather-jacket-sitting-and-posing-on-floor"),
    category: "figure", shot: "full-body", angle: "front", lighting: "warm-ambient", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["fashion-portfolio", "body-type", "seated", "leather-jacket", "jeans", "long-hair"],
    focus: "A grounded seated pose. The crossed legs form a wide base and the leather jacket adds sharp highlights.",
    landmarks: ["Knees spread wider than the shoulders", "Forearms rest on the thighs", "Long hair falls forward over both shoulders"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "portfolio-over-shoulder-step", title: "Stepping Away, Looking Back",
    description: "A model mid-step with one knee lifted, an off-shoulder gray top and jeans, glancing back over her shoulder.",
    ...P("18491439", "Oben Kural", "model-posing-in-gray-shirt"),
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    tags: ["fashion-portfolio", "body-type", "back-view", "movement", "jeans", "full-body"],
    focus: "Movement caught mid-step: the lifted knee, twisting waist and backward glance spiral around the spine.",
    landmarks: ["The standing leg carries all the weight", "The shoulders turn further than the hips", "The lifted knee points away from the gaze"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "portfolio-arms-raised", title: "Arms Raised Overhead",
    description: "A model in a black crop top and jeans lifts both arms above her head against a gray wall.",
    ...P("29536573", "Reyhaneh Ahmadi", "elegant-studio-portrait-of-a-young-woman"),
    category: "figure", shot: "half-body", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["fashion-portfolio", "body-type", "slim", "arms-raised", "torso"],
    focus: "Raised arms lift the ribcage and stretch the torso. The elbows frame the head like a diamond.",
    landmarks: ["Shoulder blades rotate outward as the arms rise", "The ribcage's lower edge becomes visible", "The head tilts into one arm"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "portfolio-denim-floor-pose", title: "Denim, Seated Side Pose",
    description: "A smiling blonde model sits sideways on the studio floor in patterned jeans and a navy top.",
    ...P("29823535", "Cristian Fleitas", "fashionable-woman-in-casual-denim-outfit"),
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["fashion-portfolio", "body-type", "seated", "jeans", "smile", "full-body"],
    focus: "A side-sit: both legs fold to one side while the torso stays upright, supported by one arm.",
    landmarks: ["The supporting hand takes weight behind the hip", "Knees stack one over the other", "The shoulders stay level above tilted hips"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "portfolio-stool-monochrome", title: "On a Stool, Monochrome",
    description: "A black-and-white studio portrait of a model with curly hair perched on a tall stool.",
    ...P("32469208", "Studio Rocha", "black-and-white-portrait-of-woman-on-stool"),
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate", mediums: ["pencil"],
    tags: ["fashion-portfolio", "body-type", "seated", "stool", "monochrome", "full-body"],
    focus: "A high stool gives a half-standing pose: one leg takes weight on the rung, the other hangs long.",
    landmarks: ["Hands rest on the hips, elbows wide", "The pelvis sits on the stool's front edge", "A vignette of light surrounds the figure"],
    pencil: BODY_PENCIL,
  },
  {
    slug: "portfolio-leaning-on-cube", title: "Leaning on a White Cube",
    description: "A model in a black tank and wide jeans rests one knee on a white block, hand on hip.",
    ...P("33735613", "Andreza Abras", "stylish-young-woman-posing-in-studio-setting"),
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["fashion-portfolio", "body-type", "slim", "leaning", "jeans", "full-body"],
    focus: "A prop changes the balance: with one knee up, the hips tilt steeply and the torso leans to compensate.",
    landmarks: ["The raised knee lifts that side of the pelvis", "The hand on the hip pushes the elbow back", "The standing leg stays straight under the weight"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },

  // ---------- Body types: men ----------
  {
    slug: "man-black-tee-barefoot", title: "Stocky Build, Black T-Shirt",
    description: "A bearded man in a black T-shirt and trousers stands barefoot, turned three-quarter, on a white ground.",
    ...P("20377859", "Sensory Soft", "smiling-man-in-black-t-shirt"),
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", gender: "man", ageGroup: "adult", difficulty: "beginner",
    tags: ["body-type", "stocky", "male-figure", "standing", "casual", "full-body"],
    focus: "A solid, stocky build: broad chest, thick neck and strong forearms. The silhouette is closer to a rectangle than a triangle.",
    landmarks: ["The neck is nearly as wide as the jaw", "Shoulders and hips are similar in width", "Bare feet point slightly outward"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "man-hands-on-hips", title: "Heavier Build, Hands on Hips",
    description: "A smiling man in a navy T-shirt and jeans stands with hands on his hips on a white background.",
    ...P("26125921", "Bruno Curly", "smiling-man-in-black-t-shirt"),
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "man", ageGroup: "adult", difficulty: "beginner",
    tags: ["body-type", "heavyset", "male-figure", "standing", "hands-on-hips", "full-body"],
    focus: "A heavier male build carries its width at the waist. Draw the torso as a rounded barrel, not a wedge.",
    landmarks: ["The widest point of the torso is at the belt", "Elbows push back and out", "The T-shirt hangs straight from the chest"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "man-playful-wide-stance", title: "Playful Wide Stance",
    description: "A man in a blue sweatshirt and jeans drops into a wide, joking stance and points at the camera.",
    ...P("33167528", "Karan Mridha", "casual-portrait-of-a-smiling-man-in-studio"),
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "man", ageGroup: "adult", difficulty: "intermediate",
    tags: ["body-type", "stocky", "male-figure", "gesture", "playful", "full-body"],
    focus: "A wide stance lowers the whole figure. The pointing arm comes straight at the viewer and foreshortens strongly.",
    landmarks: ["Feet are set far wider than the shoulders", "The pointing forearm is seen end-on", "The head pushes forward of the shoulders"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "man-slim-henley", title: "Slim Build, Gray Henley",
    description: "A slim young man in a gray henley and dark trousers stands relaxed against a black backdrop.",
    ...P("31969138", "Sephina Cornwall", "casual-portrait-of-young-adult-male-in-studio"),
    category: "figure", shot: "full-body", angle: "front", lighting: "dramatic", gender: "man", ageGroup: "young-adult", difficulty: "beginner",
    tags: ["body-type", "slim", "male-figure", "standing", "casual"],
    focus: "A slim male build: narrow hips, straight sides and visible shoulder points. The light shirt separates cleanly from the dark ground.",
    landmarks: ["Shoulders are the widest point; the torso tapers gently", "Hands hook into the pockets", "Weight shifts onto one leg"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "man-muscular-teal-light", title: "Muscular Build in Teal Light",
    description: "A muscular, tattooed man in a white T-shirt looks down, lit by cool teal light.",
    ...P("38017830", "tazzmanian studios insta", "moody-portrait-of-tattooed-man-in-blue-lighting"),
    category: "figure", shot: "half-body", angle: "front", lighting: "dramatic", gender: "man", ageGroup: "adult", difficulty: "advanced",
    tags: ["body-type", "muscular", "male-figure", "tattoos", "coloured-light"],
    focus: "A muscular build: wide shoulders, thick arms and a tapered waist. Coloured light tints the white shirt and skin alike.",
    landmarks: ["Deltoids round out the shoulder beyond the collarbone", "Forearms are widest just below the elbow", "The T-shirt stretches across the chest and hangs loose at the waist"],
    pencil: BODY_PENCIL,
    watercolor: ["Tint the whole figure with a pale Viridian + Cobalt wash first", "Add warm skin only in the lit planes", "Deep shadows: Phthalo Blue + Burnt Umber"],
  },
  {
    slug: "man-checking-watch", title: "Checking the Time",
    description: "A heavier-set man in a black shirt looks down at his wristwatch against a dark textured backdrop.",
    ...P("37218513", "rubn nava", "man-checking-time-on-wristwatch-against-dark-background"),
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "dramatic", gender: "man", ageGroup: "adult", difficulty: "intermediate",
    tags: ["body-type", "heavyset", "male-figure", "hands", "dark-clothing", "gesture"],
    focus: "A natural everyday gesture. Dark clothing on a dark ground means the face, hands and watch carry the picture.",
    landmarks: ["The raised forearm crosses the torso horizontally", "The head tilts down toward the wrist", "The other hand hangs relaxed at the side"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "man-on-stool-white-tee", title: "Bearded Man on a Stool",
    description: "A bearded man in a white T-shirt and black trousers sits on a tall stool, elbow on knee.",
    ...P("7643772", "Вальдемар", "brutal-man-in-trendy-wear-on-stool"),
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", gender: "man", ageGroup: "adult", difficulty: "intermediate",
    tags: ["body-type", "male-figure", "seated", "stool", "beard", "full-body"],
    focus: "A seated male figure with one foot on the rung: knee, elbow and shoulder stack into a zigzag.",
    landmarks: ["One heel hooks the stool's rung", "The forearm rests across the raised thigh", "The back rounds forward"],
    pencil: BODY_PENCIL, watercolor: BODY_WATER,
  },
  {
    slug: "man-white-tee-sidelight", title: "White T-Shirt, Hard Side Light",
    description: "A dark-haired man in a striped white T-shirt turns toward a single side light against black.",
    ...P("29850610", "Marcus Queiroga Silva", "portrait-of-man-in-white-t-shirt-on-black-background"),
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "split", gender: "man", ageGroup: "adult", difficulty: "intermediate",
    tags: ["face-type", "male-portrait", "side-light", "athletic", "low-key"],
    focus: "One light from the side divides the face. The white shirt becomes the brightest shape and the far side disappears.",
    landmarks: ["A strong jaw and brow catch the light edge", "The far eye sits in shadow", "The sleeve shows the upper arm's roundness"],
    pencil: FACE_PENCIL,
  },

  // ---------- Face types and expressions ----------
  {
    slug: "expression-beard-surprise", title: "Expression Study: Surprise",
    description: "A black-and-white portrait of a man with a long beard, eyebrows raised and eyes wide.",
    ...P("14487488", "Alexander Krivitskiy", "man-in-black-crew-neck-shirt"),
    category: "face", shot: "head-shoulders", angle: "front", lighting: "dramatic", gender: "man", ageGroup: "adult", difficulty: "intermediate", mediums: ["pencil"],
    tags: ["face-type", "expression", "beard", "monochrome", "surprise"],
    focus: "Surprise lifts the brows, stacks horizontal forehead lines and shows white above the iris.",
    landmarks: ["Brows arch high above their resting place", "Upper lids pull up to expose the top of the iris", "The jaw drops slightly inside the beard"],
    pencil: EXPRESSION_PENCIL,
  },
  {
    slug: "expression-beard-smile", title: "Expression Study: Broad Smile",
    description: "The same bearded sitter grins widely, eyes narrowed with laughter lines.",
    ...P("4875152", "Alexander Krivitskiy", "grayscale-portrait-of-a-bearded-man"),
    category: "face", shot: "head-shoulders", angle: "front", lighting: "dramatic", gender: "man", ageGroup: "adult", difficulty: "intermediate", mediums: ["pencil"],
    tags: ["face-type", "expression", "beard", "monochrome", "smile"],
    focus: "A full smile pushes the cheeks up into the lower lids, narrows the eyes and fans creases from the outer corners.",
    landmarks: ["Mouth corners rise and widen", "Cheeks bulge below the eyes", "Crow's feet radiate from the eye corners"],
    pencil: EXPRESSION_PENCIL,
  },
  {
    slug: "expression-beard-shout", title: "Expression Study: Shout",
    description: "The same sitter with mouth wide open and eyes staring, mid-shout.",
    ...P("4875154", "Alexander Krivitskiy", "angry-bearded-man"),
    category: "face", shot: "head-shoulders", angle: "front", lighting: "dramatic", gender: "man", ageGroup: "adult", difficulty: "advanced", mediums: ["pencil"],
    tags: ["face-type", "expression", "beard", "monochrome", "shout"],
    focus: "An open mouth lengthens the whole lower face. The jaw hinges down and back from just in front of the ear.",
    landmarks: ["The chin drops well below its resting position", "Upper teeth show; the mouth interior is the darkest shape", "Eyes widen and brows lift"],
    pencil: EXPRESSION_PENCIL,
  },
  {
    slug: "face-vitiligo-flowers", title: "Vitiligo and White Petals",
    description: "A black-and-white close-up of a face with vitiligo patterning, small flowers resting on the lips.",
    ...P("18295671", "Eden Kefale", "woman-face-in-black-and-white"),
    category: "face", shot: "close-up", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "advanced", mediums: ["pencil"],
    tags: ["face-type", "vitiligo", "monochrome", "flowers", "close-up", "pattern"],
    focus: "Two patterns overlap: the light and shadow of the form, and the skin's own light and dark areas. Model the form first, then lay the skin pattern over it.",
    landmarks: ["Lighter skin areas surround the eyes and mouth symmetrically", "The form shadow still turns across both skin tones", "Flowers sit on the lower lip as tiny bright shapes"],
    pencil: FACE_PENCIL,
  },
  {
    slug: "face-vitiligo-hand-at-chin", title: "Vitiligo, Hand at the Chin",
    description: "A low-key monochrome portrait of a woman with vitiligo, turned to the light with her hand at her chin.",
    ...P("19481975", "Zaid Ahmed", "portrait-of-woman-in-black-and-white"),
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "advanced", mediums: ["pencil"],
    tags: ["face-type", "vitiligo", "monochrome", "hand", "low-key"],
    focus: "A strong key light from one side over patterned skin. Keep the light's logic consistent across the lighter and darker areas.",
    landmarks: ["The hand rests under the chin, fingers curled", "Hair is pulled back, showing the full skull shape", "The far cheek falls into shadow"],
    pencil: FACE_PENCIL,
  },
  {
    slug: "face-afro-closeup", title: "Afro and Painted Lips, Close-Up",
    description: "A frontal close-up with a full afro, deep skin, a white top and small painted dots on the lips.",
    ...P("38582496", "LISH LENS", "portrait-of-a-woman-with-natural-afro-hair"),
    category: "face", shot: "close-up", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    tags: ["face-type", "afro", "natural-hair", "close-up", "deep-skin", "front-view"],
    focus: "Deep skin in soft light shows broad, glowing highlights on the forehead, nose and cheekbones. Hair is one large dark shape with a soft edge.",
    landmarks: ["The afro's width is about twice the face's", "Highlights are cool; halftones are warm", "The white top gives the lightest value for comparison"],
    pencil: FACE_PENCIL,
    watercolor: ["Base: Burnt Sienna + Burnt Umber, leaving the highlights lighter", "Shadows: add Ultramarine or Dioxazine Violet, never Payne's Grey", "Hair: Ultramarine + Burnt Umber, softened at the edge with clean water"],
  },
  {
    slug: "face-bald-closeup-teal", title: "Bald Head, Direct Stare",
    description: "A tight portrait of a bald man with a graying goatee and a heavy brow against a dark teal ground.",
    ...P("4584272", "Ketut Subiyanto", "a-bald-man-in-black-crew-neck-shirt-with-facial-hair"),
    category: "face", shot: "close-up", angle: "three-quarter", lighting: "dramatic", gender: "man", ageGroup: "adult", difficulty: "intermediate",
    tags: ["face-type", "bald", "deep-skin", "close-up", "age-lines", "direct-gaze"],
    focus: "A bald head shows the true skull: the cranium is much larger than beginners expect. Study the forehead's planes and the brow ridge.",
    landmarks: ["The skull's widest point is above and behind the ears", "Deep folds run from the nose wings to the mouth corners", "One eyelid sits lower than the other"],
    pencil: FACE_PENCIL,
  },
  {
    slug: "face-bald-full-beard", title: "Bald Head and Full Gray Beard",
    description: "A close, side-lit portrait of a bald man with a thick gray beard and weathered skin.",
    ...P("5278001", "Hugues St-Pierre", "portrait-of-bearded-man"),
    category: "face", shot: "close-up", angle: "three-quarter", lighting: "dramatic", gender: "man", ageGroup: "adult", difficulty: "advanced",
    tags: ["face-type", "bald", "beard", "age-lines", "close-up", "texture"],
    focus: "Skin texture and beard texture side by side. Light rakes across the face, so every pore and hair casts a tiny shadow.",
    landmarks: ["The beard begins at the cheekbone and hides the jaw", "The brow casts a shadow over the eye socket", "The top of the head leaves the frame"],
    pencil: FACE_PENCIL,
  },
  {
    slug: "face-bald-thinker-mono", title: "Bald Head in Shadow, Hand at Chin",
    description: "A very low-key black-and-white portrait: a bald man emerges from darkness, fist under his chin.",
    ...P("30720492", "Lorenzo Manera", "dramatic-black-and-white-male-portrait"),
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "dramatic", gender: "man", ageGroup: "adult", difficulty: "advanced", mediums: ["pencil"],
    tags: ["face-type", "bald", "monochrome", "low-key", "hand", "lost-edges"],
    focus: "Most of the head is lost in black. Draw only the lit planes of skull, brow, nose and knuckles, and let the rest disappear.",
    landmarks: ["A rim of light traces the cranium", "The hand supports the chin from below", "The eye socket is a single dark shape"],
    pencil: ["Work on toned paper or tone the sheet first", "Lift the lit planes with an eraser", "Do not outline the shadow side at all"],
  },
  {
    slug: "face-senior-bald-closeup", title: "Senior Man, Frontal Close-Up",
    description: "A sharply detailed frontal portrait of an older bald man with pale eyes against dark blue.",
    ...P("8727474", "Tima Miroshnichenko", "close-up-shot-of-a-bald-man"),
    category: "face", shot: "close-up", angle: "front", lighting: "soft-studio", gender: "man", ageGroup: "senior", difficulty: "intermediate",
    tags: ["face-type", "bald", "senior", "age-lines", "close-up", "front-view"],
    focus: "An older face in even light: skin thins over the skull, the eyes sit deeper and the ears and nose appear larger.",
    landmarks: ["Horizontal forehead lines follow the brow's movement", "The eyes sit in deep sockets under thin brows", "The mouth is a firm straight line"],
    pencil: FACE_PENCIL,
  },
  {
    slug: "face-man-sweater-collar", title: "Hands at the Collar",
    description: "A black-and-white portrait of a bearded man in a knit sweater, both hands raised to his collar.",
    ...P("31888151", "mohamed abdelghaffar", "black-and-white-portrait-of-a-thoughtful-man"),
    category: "face", shot: "half-body", angle: "front", lighting: "soft-studio", gender: "man", ageGroup: "adult", difficulty: "intermediate", mediums: ["pencil"],
    tags: ["face-type", "male-portrait", "monochrome", "hands", "beard", "knit"],
    focus: "Two hands frame the lower face. Draw them as a pair: compare their sizes, angles and distance from the chin.",
    landmarks: ["Both elbows point outward at the same height", "Knuckles line up under the jaw", "Knit texture follows the arm's cylinder"],
    pencil: FACE_PENCIL,
  },

  // ---------- Mature faces ----------
  {
    slug: "senior-woman-arms-crossed-mono", title: "Short Silver Hair, Arms Crossed",
    description: "A black-and-white portrait of an older woman with cropped silver hair, arms wrapped across a dark sweater.",
    ...P("11395925", "annmteu", "a-woman-with-short-hair"),
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "dramatic", gender: "woman", ageGroup: "senior", difficulty: "intermediate", mediums: ["pencil"],
    tags: ["face-type", "mature", "silver-hair", "monochrome", "crossed-arms"],
    focus: "Pale hair and face against dark clothing and a dark room. The crossed arms close the composition into a compact shape.",
    landmarks: ["Short hair reveals the ear and the skull's back curve", "One hand grips the opposite shoulder", "Cheekbones and jaw are firmly defined"],
    pencil: FACE_PENCIL,
  },
  {
    slug: "senior-woman-gray-curls", title: "Gray Curls, Folded Hands",
    description: "An older woman with silver curls and tattooed forearms sits with hands folded, lit from the side on a dark ground.",
    ...P("40252991", "Tony Zohari", "elegant-portrait-of-a-senior-woman"),
    category: "face", shot: "half-body", angle: "front", lighting: "dramatic", gender: "woman", ageGroup: "senior", difficulty: "advanced",
    tags: ["face-type", "mature", "silver-hair", "hands", "age-lines", "low-key"],
    focus: "Face and hands share the story. Older hands show tendons, knuckles and veins clearly: draw the structure, not the wrinkles.",
    landmarks: ["Hands rest one over the other at the picture's base", "Curls form a pale halo around the head", "Deep-set eyes look directly out"],
    pencil: FACE_PENCIL,
  },
  {
    slug: "senior-woman-glasses-vest", title: "White Bob, Round Glasses",
    description: "An elegant older woman with a white bob and black round glasses, arms folded over a tweed vest.",
    ...P("5330473", "Moe Magners", "an-elderly-woman-in-eyeglasses-posing"),
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "senior", difficulty: "intermediate",
    tags: ["face-type", "mature", "glasses", "silver-hair", "crossed-arms", "style"],
    focus: "Glasses sit on the face like a small piece of architecture: draw them in perspective, following the head's turn.",
    landmarks: ["The frames rest on the nose bridge, level with the brows", "The far lens is narrower than the near one", "The bob ends at the jaw line"],
    pencil: FACE_PENCIL,
  },
  {
    slug: "senior-woman-long-hair-profile", title: "Long Silver Hair in Profile",
    description: "An older woman in pure profile with straight silver hair to her shoulders, against a dusty mauve wall.",
    ...P("7450279", "cottonbro studio", "side-view-photo-of-an-elderly-woman"),
    category: "face", shot: "head-shoulders", angle: "profile", lighting: "soft-studio", gender: "woman", ageGroup: "senior", difficulty: "beginner",
    tags: ["face-type", "mature", "silver-hair", "profile", "long-hair"],
    focus: "A clean profile of an older face: note the softened jaw line and the longer distance from nose to chin.",
    landmarks: ["Forehead, nose and chin fall on a gentle arc", "The ear is hidden; hair falls as one smooth sheet", "The neck angles forward from the shoulders"],
    pencil: FACE_PENCIL,
  },
  {
    slug: "silver-hair-back-view", title: "Silver Hair from Behind",
    description: "A back view of long silver hair, both hands lifted to the head, against a mauve wall.",
    ...P("7450296", "cottonbro studio", "back-view-of-an-elderly-woman-with-gray-hair"),
    category: "face", shot: "half-body", angle: "lost-profile", lighting: "soft-studio", gender: "woman", ageGroup: "senior", difficulty: "intermediate",
    tags: ["face-type", "mature", "silver-hair", "back-view", "hair-study", "hands"],
    focus: "A hair study. Long straight hair is a ribbon: one highlight band, one shadow band and a few separated strands at the edge.",
    landmarks: ["Hair parts where the hands lift it", "Elbows open outward on both sides", "The shoulders slope under a loose cardigan"],
    pencil: ["Lay a light tone over the whole hair mass", "Darken the under-layers and the parting", "Lift the highlight band with a kneaded eraser"],
  },
  {
    slug: "senior-woman-joyful-blue", title: "Joyful, Hands to the Temples",
    description: "A laughing older woman with wavy white hair, a mint jacket and bright earrings on a vivid blue background.",
    ...P("7544632", "SHVETS production", "delightful-aged-woman-raising-arms-against-face"),
    category: "face", shot: "half-body", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "senior", difficulty: "intermediate",
    tags: ["face-type", "mature", "smile", "hands", "colour", "expression"],
    focus: "Joy in an older face, with strong flat colour behind. Both hands frame the head symmetrically.",
    landmarks: ["Fingers touch the temples, palms forward", "The smile lifts the whole lower face", "Blue background, mint jacket and skin make a three-colour scheme"],
    pencil: FACE_PENCIL,
  },
];

const dimMap = dims as Record<string, number[]>;

export function makeDiverseReferences() {
  return drafts.map(({ focus, landmarks, pencil, watercolor, mediums, ...ref }) => {
    const d = defaultNotes(ref.lighting, ref.category);
    const [width, height] = dimMap[ref.file] ?? [1067, 1600];
    return {
      ...ref,
      width,
      height,
      mediums: mediums ?? both,
      featured: true,
      notes: { focus, landmarks, pencil: pencil ?? d.pencil, watercolor: watercolor ?? d.watercolor },
    };
  });
}
