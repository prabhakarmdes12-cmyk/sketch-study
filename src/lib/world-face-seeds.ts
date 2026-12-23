import dims from "./ref-dims.json";
import { pickedStars } from "./art-director-seeds";
import { indianModels, indianStars, lightModels } from "./muse-seeds";
import { defaultNotes } from "./taxonomy";
import { uncommonModels } from "./uncommon-model-seeds";
import { uncommonStars } from "./uncommon-star-seeds";
import { stars } from "./world-star-seeds";

/**
 * World faces: portraits of more than 100 different women, from 1910s stage stars
 * to models today. Every picture is free to use: public domain, Creative Commons or the
 * Pexels License. Creative Commons credits name the author and licence, and creditUrl opens
 * the page that states it. The files here are resized copies.
 */
export type FaceDraft = {
  slug: string;
  title: string;
  description: string;
  file: string;
  credit: string;
  creditUrl: string;
  /** Shot, angle, lighting, difficulty. */
  view: [
    "close-up" | "head-shoulders" | "half-body" | "full-body",
    "front" | "three-quarter" | "profile",
    "split" | "butterfly" | "window" | "hard-sun" | "golden-hour" | "soft-studio" | "dramatic" | "warm-ambient",
    "beginner" | "intermediate" | "advanced",
  ];
  category?: "figure";
  /** Past the young-adult age group. */
  adult?: boolean;
  /** Black and white, so pencil only. */
  mono?: boolean;
  featured?: boolean;
  tags: string[];
  focus: string;
  landmarks: string[];
};

const pexels = (id: string) => ({
  file: `px-${id}.jpg`,
  credit: "Pexels contributor · Pexels (Pexels License)",
  creditUrl: `https://www.pexels.com/photo/${id}/`,
});

/** Models of today. The sitters aren't named, so titles describe the picture. */
const models: FaceDraft[] = [
  {
    slug: "world-white-sleeves-yellow", title: "White Sleeves on Yellow", ...pexels("8152133"), featured: true,
    description: "A model in white hanfu-style robes lifts thin sleeves to her face against bright yellow.",
    view: ["half-body", "front", "soft-studio", "intermediate"], tags: ["hanfu", "sheer-fabric", "yellow-background", "hands", "red-lips"],
    focus: "The yellow glows through the thin sleeves. Glaze it into the cloth wherever there is no arm behind.",
    landmarks: ["The hands frame the face", "The head tilts to one side", "The sleeves fall as two long triangles"],
  },
  {
    slug: "world-gold-nath-teal", title: "Gold Nose Ring, Teal Light", ...pexels("2736776"), featured: true,
    description: "A large gold nath chained towards the ear crosses a dark face with teal eye make-up and swept black hair.",
    view: ["close-up", "three-quarter", "window", "advanced"], tags: ["jewelry", "nath", "deep-skin-tone", "teal"],
    focus: "The ring hangs in front of the lips. Draw the mouth whole and lay the metal over it.",
    landmarks: ["The chain runs from the nostril back across the cheek", "The head leans back", "The hair covers one temple"],
  },
  {
    slug: "world-bindi-close-gaze", title: "Bindi and a Steady Gaze", ...pexels("37644395"), featured: true,
    description: "Brown eyes look out over a bare forearm in a very tight crop, with a small bindi and a nose ring.",
    view: ["close-up", "front", "window", "advanced"], tags: ["bindi", "nose-ring", "extreme-close-up", "brown-eyes"],
    focus: "At this distance the eyes are spheres. Shade the lids round the ball and leave one clean highlight in each.",
    landmarks: ["The eyes are about one eye-width apart", "The bindi sits on the centre line", "The forearm cuts across the lower face"],
  },
  {
    slug: "world-bharatanatyam-palms", title: "Bharatanatyam, Painted Palms", ...pexels("33638423"), featured: true, category: "figure",
    description: "A classical dancer holds a hand gesture in pleated orange silk, with temple jewellery and pink-dyed palms.",
    view: ["half-body", "front", "soft-studio", "advanced"], tags: ["bharatanatyam", "dance", "india", "silk", "hands", "jewelry"],
    focus: "The hands tell the story. Draw each one as a mitten, then divide the fingers.",
    landmarks: ["One palm is up at the shoulder, the other lower", "The pleats open like a fan from the belt", "Head, necklace and belt share a centre line"],
  },
  {
    slug: "world-dancer-under-branches", title: "Dancer Under Bright Branches", ...pexels("30424952"), category: "figure",
    description: "A smiling dancer in white and red bends her wrists in a flowing pose beneath sunlit branches.",
    view: ["half-body", "three-quarter", "window", "advanced"], tags: ["dance", "sari", "gesture", "high-key", "smile"],
    focus: "Follow one curve from the raised hand through the shoulders to the low hand. That is the pose.",
    landmarks: ["The arms form a long S", "The head tilts against the shoulders", "The hair ornament marks the crown"],
  },
  {
    slug: "world-lace-kebaya", title: "White Lace Kebaya", ...pexels("33383302"), category: "figure",
    description: "A model in a white lace kebaya and burnt-orange sash touches her ear and looks aside.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["kebaya", "lace", "sash", "outdoor"],
    focus: "Lace over skin is a pattern of two values. Suggest it at the edges and leave the middle plain.",
    landmarks: ["The sash marks the waist", "The raised elbow points out from the body", "The bow falls on one hip"],
  },
  {
    slug: "world-floral-shawl-pendant", title: "Red Floral Shawl", ...pexels("20162001"), featured: true,
    description: "A black shawl with red and white flowers frames a calm frontal face above a square red pendant.",
    view: ["head-shoulders", "front", "soft-studio", "beginner"], tags: ["shawl", "headscarf", "centre-parting", "direct-gaze", "red-accent"],
    focus: "The shawl makes an arch round the face. Draw the arch first and fit the head inside it.",
    landmarks: ["Parting, nose and pendant sit on one line", "The hair forms two dark curtains", "The brows are strong and nearly straight"],
  },
  {
    slug: "world-hair-out-of-dark", title: "Long Hair Out of the Dark", ...pexels("34036275"),
    description: "A pale face and long loose brown hair appear from a nearly black background.",
    view: ["half-body", "three-quarter", "dramatic", "advanced"], tags: ["low-key", "long-hair", "chiaroscuro"],
    focus: "Only the face reaches full light. Let the hair fade from brown to black with no outline.",
    landmarks: ["The face is small in a big dark field", "The hair falls in front of the body", "Most outer edges are lost"],
  },
  {
    slug: "world-face-behind-fan", title: "Half a Face Behind a Fan", ...pexels("19346488"), featured: true,
    description: "A black and red folding fan covers one eye of a model in glossy red silk.",
    view: ["half-body", "front", "dramatic", "advanced"], tags: ["fan", "red", "satin", "hidden-face", "black-hair"],
    focus: "The fan cuts the face in half. Sketch the whole head lightly, then place the fan over it.",
    landmarks: ["The fan's ribs all point to one pivot", "Only one eye is visible", "Satin highlights are hard-edged"],
  },
  {
    slug: "world-sun-disc", title: "Sun Disc and White Make-up", ...pexels("19054581"), featured: true,
    description: "A model in white stage make-up tips her head back against a glowing yellow disc on deep orange.",
    view: ["half-body", "three-quarter", "dramatic", "advanced"], tags: ["stage-makeup", "robe", "graphic-shapes", "closed-eyes"],
    focus: "The disc works like a halo. Keep the edges of the head and hair crisp against it.",
    landmarks: ["The face tips up to the light", "The robe makes a long pale triangle", "The hair falls straight behind"],
  },
  {
    slug: "world-ribbon-braids", title: "Ribbon Braids and Beads", ...pexels("21222583"),
    description: "A smiling model with bright ribbons plaited into her hair and layers of coloured beads.",
    view: ["half-body", "front", "hard-sun", "intermediate"], tags: ["mexico", "braids", "ribbons", "beads", "smile", "colourful"],
    focus: "With this much colour, keep the skin simple. Two flat washes are enough.",
    landmarks: ["The braids drop on both sides", "Bead strands hang in nested curves", "Green eye shadow follows the socket"],
  },
  {
    slug: "world-flower-chin-up", title: "Pale Flower and Raised Chin", ...pexels("28578180"), featured: true,
    description: "A performer with a big pale flower and a long braid looks up under red and teal light.",
    view: ["half-body", "three-quarter", "dramatic", "intermediate"], tags: ["stage-light", "flower", "braid", "hoop-earrings", "coloured-light", "looking-up"],
    focus: "Two lamps, two temperatures. Paint the warm side first, then drop teal into the shadow while it is damp.",
    landmarks: ["The chin lifts well above the shoulder line", "The braid falls over the chest", "The flower balances the face"],
  },
  {
    slug: "world-embroidered-caftan", title: "Embroidered Caftan and Tiara", ...pexels("30457754"), category: "figure",
    description: "A model in a pale caftan covered with coloured embroidery touches her jaw against black.",
    view: ["half-body", "front", "dramatic", "advanced"], tags: ["caftan", "embroidery", "tiara", "black-background"],
    focus: "Embroidery follows the body. Bend the pattern rows where the arm and waist turn.",
    landmarks: ["The lower hand rests at the waist", "The front opening gives the centre line", "The raised hand meets the jaw"],
  },
  {
    slug: "world-blue-caftan-dusk", title: "Blue Caftan at Dusk", ...pexels("14342083"), category: "figure",
    description: "A model stands tall in a deep blue caftan with a gold belt, hands at her shoulders, the evening sky behind.",
    view: ["half-body", "front", "soft-studio", "intermediate"], tags: ["caftan", "blue", "gold-belt", "outdoor", "dusk"],
    focus: "Blue on blue. Separate dress and sky by value and temperature: deeper cloth, paler air.",
    landmarks: ["The elbows form a wide diamond", "The belt marks the narrowest point", "The chin is slightly raised"],
  },
  {
    slug: "world-forest-beads", title: "Red Drape and Layered Beads", ...pexels("27010752"),
    description: "A smiling woman with small painted marks on her cheek looks up among leaves, wearing layers of dark beads.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["face-paint", "beads", "red", "foliage", "looking-up", "smile"],
    focus: "Leaf light gives soft spots on skin. Leave a few pale shapes and soften their edges.",
    landmarks: ["One shoulder is bare", "Beads hang in one thick curve", "The ponytail lifts off the crown"],
  },
  {
    slug: "world-chin-on-shoulder", title: "Chin on Her Shoulder", ...pexels("2661255"), featured: true,
    description: "A model with slicked hair rests her face between hand and shoulder against a warm tan ground.",
    view: ["close-up", "three-quarter", "soft-studio", "beginner"], tags: ["beauty", "deep-skin-tone", "slick-hair", "warm-neutral", "direct-gaze"],
    focus: "Skin and ground are close in hue. Separate them with value alone.",
    landmarks: ["The shoulder rises to meet the jaw", "The hand supports the other side", "The hairline is a clean dark arc"],
  },
  {
    slug: "world-afro-copper-glow", title: "Round Afro, Copper Glow", ...pexels("18920899"), featured: true,
    description: "A copper-brown face glows out of a wide soft afro, with light on the lips and collarbone.",
    view: ["close-up", "three-quarter", "warm-ambient", "intermediate"], tags: ["afro", "deep-skin-tone", "warm-light", "glossy-lips", "low-key"],
    focus: "Build dark skin from warm layers: burnt sienna first, then a cooler dark in the hollows.",
    landmarks: ["The afro fills much of the picture", "The head tilts", "The lower lip carries a bright highlight"],
  },
  {
    slug: "world-afro-bare-shoulder", title: "Afro Over a Bare Shoulder", ...pexels("15018133"),
    description: "A slim model with a very round afro turns to look over her shoulder on slate grey.",
    view: ["half-body", "three-quarter", "soft-studio", "beginner"], tags: ["afro", "over-shoulder", "strapless", "slate-background", "simple-shapes"],
    focus: "One circle, one oval, one long curve. This is a good two-minute gesture.",
    landmarks: ["The afro is about twice as wide as the face", "The neck flows into the shoulder", "The arm hangs straight down"],
  },
  {
    slug: "world-cornrows-lime", title: "Cornrows on Lime Green", ...pexels("13854946"), featured: true,
    description: "Sharp make-up, berry lips and neat cornrows against a flat lime background.",
    view: ["close-up", "three-quarter", "butterfly", "intermediate"], tags: ["cornrows", "beauty", "lime-background", "red-lips", "hand-on-neck"],
    focus: "Cornrows follow the skull. Draw them as curved lines over an egg and the head turns by itself.",
    landmarks: ["The rows run back over the crown", "The hand follows the jaw", "Highlights run down the nose"],
  },
  {
    slug: "world-white-robe-hilltop", title: "White Embroidered Robe, Hilltop", ...pexels("37733607"),
    description: "A laughing woman in a white Ethiopian dress with bold embroidery stands above a hazy town.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["ethiopia", "embroidery", "white-dress", "locs", "smile", "outdoor"],
    focus: "White cloth in shade is pale blue-grey. Reserve pure paper for the sunlit folds only.",
    landmarks: ["The body faces side-on and the head turns to us", "Bangles stack at the wrist", "Dark stitching crosses the sleeve"],
  },
  {
    slug: "world-pearl-cluster-earrings", title: "Pearl Clusters and a Curl", ...pexels("38130749"), featured: true,
    description: "A model with one sculpted curl on her brow and heavy pearl earrings rests a hand at her neck.",
    view: ["close-up", "front", "soft-studio", "intermediate"], tags: ["beauty", "pearls", "vintage-hair", "deep-skin-tone", "warm-neutral"],
    focus: "Pearls are small spheres. Give each a light, a dark and a reflected edge, but only in the front row.",
    landmarks: ["The curl sits just off the centre line", "The hand crosses the bottom edge", "The earrings reach the jaw"],
  },
  {
    slug: "world-headwrap-amber", title: "Patterned Head Wrap on Amber", ...pexels("29060906"),
    description: "A soft smile, a patterned wrap, a gold necklace and wine-red velvet in front of amber.",
    view: ["half-body", "three-quarter", "warm-ambient", "beginner"], tags: ["head-wrap", "gold", "velvet", "warm-palette", "smile"],
    focus: "A warm picture needs one cool note. Find it in the grey of the head wrap.",
    landmarks: ["The wrap leans back from the brow", "The necklace follows the collarbones", "The face turns away from the shoulders"],
  },
  {
    slug: "world-pale-blue-wrap", title: "Pale Blue Wrap and Pearls", ...pexels("39134402"), featured: true, category: "figure",
    description: "Pale blue cloth wraps a model from turban to hip, with strings of pearls at her brow and neck.",
    view: ["half-body", "three-quarter", "dramatic", "advanced"], tags: ["turban", "drapery", "pearls", "blue", "elegant-pose"],
    focus: "Follow the big folds from the shoulder. Three or four are enough to explain all the cloth.",
    landmarks: ["The turban adds height above the brow", "One hand is raised to the face", "The wrap makes a wide bell shape"],
  },
  {
    slug: "world-gilded-headdress", title: "Gilded Flower Headdress", ...pexels("6381987"), featured: true,
    description: "A performer smiles under a towering gold crown of flowers and leaves, one hand raised beside it.",
    view: ["half-body", "front", "soft-studio", "advanced"], tags: ["headdress", "gold", "costume", "smile", "ornate", "red"],
    focus: "Treat the crown as a single gold shape with a broken edge. Pick out five or six leaves, no more.",
    landmarks: ["The crown is taller than the face", "Fringes hang on both sides", "The raised hand touches the brim"],
  },
  {
    slug: "world-lily-wreath-wheat", title: "Lily Wreath and Wheat", ...pexels("12374616"), featured: true,
    description: "Orange lilies crown a model in an embroidered blouse, with ears of wheat rising on both sides.",
    view: ["half-body", "front", "soft-studio", "advanced"], tags: ["flower-crown", "embroidery", "wheat", "symmetry", "folk-costume"],
    focus: "The face is the plainest area, so it wins. Leave it clean and let the flowers be loose.",
    landmarks: ["The wreath covers the hairline", "The wheat leads up to the face", "The collar pattern is symmetrical"],
  },
  {
    slug: "world-wreath-half-shadow", title: "Flower Wreath in Half Shadow", ...pexels("12526434"), featured: true,
    description: "Side light picks out one cheek beneath a dark flower wreath with blue and red ribbons.",
    view: ["head-shoulders", "front", "split", "advanced"], tags: ["flower-crown", "ribbons", "chiaroscuro", "direct-gaze", "folk-costume"],
    focus: "Half the face is in shadow but still visible. Keep that side two steps darker and lose no features.",
    landmarks: ["The shadow edge runs down the face", "Ribbons fall over the shoulder", "The wreath fades into the dark"],
  },
  {
    slug: "world-ao-dai-lotus", title: "White Áo Dài with Lotus", ...pexels("8242913"),
    description: "A smiling model in a white áo dài holds a bunch of pink lotus in front of a pond.",
    view: ["half-body", "three-quarter", "window", "beginner"], tags: ["ao-dai", "vietnam", "lotus", "smile", "garden"],
    focus: "Pink flowers bounce colour into the white dress. Add a faint blush beside them.",
    landmarks: ["The long hair falls behind the shoulder", "The flowers cover the waist", "One hand is raised to the ear"],
  },
  {
    slug: "world-ao-dai-steps", title: "Áo Dài on Carved Steps", ...pexels("11711439"), category: "figure",
    description: "A woman in a white áo dài sits by carved doors, hand to her chin, a straw hat beside her.",
    view: ["full-body", "three-quarter", "window", "intermediate"], tags: ["ao-dai", "vietnam", "seated-pose", "long-hair", "architecture"],
    focus: "White figure, dark door. The outline of the body is already drawn for you.",
    landmarks: ["The knees give the widest point of the body", "The straight hair hangs plumb", "The skirt spreads over the step"],
  },
  {
    slug: "world-white-hair-neon-eyes", title: "White Hair, Neon Eye Paint", ...pexels("7848680"), featured: true,
    description: "A model with white hair and very pale skin wears turquoise and orange across her eyes and a coral lip.",
    view: ["head-shoulders", "three-quarter", "soft-studio", "advanced"], tags: ["white-hair", "beauty", "coloured-makeup", "high-key", "pale-skin"],
    focus: "Pale skin still has form. Use thin blue-grey in the hollows and keep the bright colours for the make-up.",
    landmarks: ["The hair is as light as the skin", "The eye paint follows the socket", "The jaw is a clear edge on grey"],
  },
  {
    slug: "world-turtleneck-brown", title: "Black Turtleneck on Brown", ...pexels("26953094"),
    description: "A model with tied-back hair touches her chin, a black turtleneck against deep brown.",
    view: ["half-body", "front", "soft-studio", "beginner"], tags: ["turtleneck", "studio", "low-contrast", "hand-on-chin", "calm"],
    focus: "Two darks sit side by side. Make the jumper cool and the wall warm and they will separate.",
    landmarks: ["The folded arm makes a horizontal", "The hand sits under the chin", "The collar hides the neck"],
  },
  {
    slug: "world-arms-white-table", title: "Folded Arms at a White Table", ...pexels("26953810"), adult: true,
    description: "A woman with swept-up hair and red lips folds her arms on a white table in clean studio light.",
    view: ["half-body", "front", "soft-studio", "beginner"], tags: ["turtleneck", "studio", "high-key", "red-lips", "crossed-arms"],
    focus: "The dark jumper is one simple silhouette. Cut it out like paper, then place the head and hands.",
    landmarks: ["The lower forearm lies flat on the table", "One hand rests near the shoulder", "The shoulders are level"],
  },
  {
    slug: "world-fingertips-at-cheek", title: "Fingertips at Her Cheek", ...pexels("25950563"),
    description: "A model with long dark hair raises both hands to her cheek, elbows on a white table.",
    view: ["half-body", "three-quarter", "soft-studio", "intermediate"], tags: ["hands", "studio", "long-hair", "turtleneck", "elegant-pose"],
    focus: "The hands are the second face here. Draw the gap between them before the fingers.",
    landmarks: ["The forearms rise steeply from the table", "The fingertips stop beside the cheek", "The head leans gently"],
  },
  {
    slug: "world-green-garden-glance", title: "Glance in a Green Garden", ...pexels("18398360"), featured: true,
    description: "A dark-haired model in a white shirt looks back at us with leaves blurred behind her.",
    view: ["half-body", "three-quarter", "window", "beginner"], tags: ["white-shirt", "outdoor", "green-background", "dark-hair", "over-shoulder"],
    focus: "Green light creeps into the shadow side of the face. A touch of it under the jaw looks true.",
    landmarks: ["The shoulder leads towards us", "One lock crosses the face", "The collar gives a sharp white edge"],
  },
  {
    slug: "world-copper-bob-armchair", title: "Copper Bob, Peach Armchair", ...pexels("1570311"), adult: true, category: "figure",
    description: "A model with a waved copper bob leans across a peach armchair in a black dress.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["red-hair", "seated-pose", "armchair", "hand-on-chin", "relaxed-pose"],
    focus: "The body leans on one long diagonal. Draw that slope first and the pose relaxes.",
    landmarks: ["The elbow carries the weight", "The bob curls in at the jaw", "The chair arm is a big round form"],
  },
  {
    slug: "world-silver-tiara-waves", title: "Silver Tiara and Long Waves", ...pexels("15368976"),
    description: "A model frames her face with both hands, wearing a silver tiara over long brown waves.",
    view: ["head-shoulders", "front", "soft-studio", "intermediate"], tags: ["tiara", "waves", "hands", "cool-light", "light-eyes"],
    focus: "Cool light on warm hair. Shade the skin with blue-grey and the hair with umber.",
    landmarks: ["The tiara sits just behind the hairline", "The hands follow the sides of the face", "The curls widen below the jaw"],
  },
  {
    slug: "world-tiara-fingertips", title: "Tiara and Fingertips", ...pexels("17059770"),
    description: "A woman with a crystal tiara touches her lips and looks up and away in warm low light.",
    view: ["head-shoulders", "three-quarter", "warm-ambient", "intermediate"], tags: ["tiara", "looking-up", "hand-on-lips", "lace", "long-hair"],
    focus: "The hand is nearer than the face, so make it slightly larger and sharper.",
    landmarks: ["The fingers touch the mouth", "The eyes look past the upper corner", "The tiara tilts with the head"],
  },
  {
    slug: "world-red-sari-flower-wall", title: "Red Bridal Sari, Flower Wall", ...pexels("12946051"), featured: true,
    description: "A bride in red velvet and gold looks up to the side in front of a wall of pink blossom.",
    view: ["half-body", "three-quarter", "soft-studio", "intermediate"], tags: ["sari", "bridal", "red", "jewelry", "flowers"],
    focus: "Keep the flowers to pale dabs. The red dress should be the only strong colour.",
    landmarks: ["The jaw makes a clean line", "The veil falls behind the ear", "The brow ornament hangs on the parting"],
  },
  {
    slug: "world-grin-over-shoulder", title: "Grin Over Her Shoulder", ...pexels("8561345"),
    description: "A brunette smiles back at the camera in soft daylight, hair falling over a dark shirt.",
    view: ["head-shoulders", "three-quarter", "window", "beginner"], tags: ["smile", "brunette", "over-shoulder", "natural-light", "candid"],
    focus: "A real smile lives in the eyes. Lift the lower lids and add the small fold beneath.",
    landmarks: ["The cheeks push up under the eyes", "The hair covers one side of the forehead", "The shoulder fills the lower part"],
  },
  {
    slug: "world-clasped-hands-ivy", title: "Clasped Hands and Ivy", ...pexels("17645807"),
    description: "A smiling model with copper-tipped braids clasps her hands by her chin against dark leaves.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["braids", "smile", "hands", "greenery", "head-tilt"],
    focus: "Head tilt and shoulders lean opposite ways. Draw both lines first.",
    landmarks: ["The forearms rise to the chin", "The head tips to one side", "The hands meet beneath the jaw"],
  },
  {
    slug: "world-copper-curls-garden", title: "Copper Curls in the Garden", ...pexels("7784440"),
    description: "A woman with a round copper afro smiles back through pale garden leaves.",
    view: ["half-body", "three-quarter", "window", "beginner"], tags: ["afro", "copper-hair", "smile", "garden", "hoop-earrings"],
    focus: "The leaves in front are out of focus. One wet, pale stroke each is enough.",
    landmarks: ["The hair is a ball around the head", "The face turns back over the shoulder", "The hoop hangs beside the jaw"],
  },
  {
    slug: "world-eyes-closed-smile", title: "Smiling with Eyes Closed", ...pexels("29258702"), featured: true,
    description: "A woman with short natural hair smiles widely, eyes shut, a hand on her cheek, near sunlit rocks.",
    view: ["head-shoulders", "front", "window", "beginner"], tags: ["smile", "closed-eyes", "natural-hair", "joy", "expression"],
    focus: "Closed eyes are two simple arcs. Keep them plain and let the cheeks do the work.",
    landmarks: ["The lashes make two dark curves", "The hand rests along the jaw", "The cheeks are at their fullest"],
  },
  {
    slug: "world-hazel-eyes-plaid", title: "Hazel Eyes, Plum Lips", ...pexels("13545068"),
    description: "A model holds her hands beside her face and looks straight at us, eyes sharp in soft shade.",
    view: ["close-up", "three-quarter", "window", "intermediate"], tags: ["hazel-eyes", "brunette", "plum-lips", "hands", "direct-gaze"],
    focus: "Paint the iris lighter at the bottom and darker at the top, where the lid casts a shadow.",
    landmarks: ["The head tilts and the eye line follows", "The fingertips reach the temple", "The brows are full and dark"],
  },
  {
    slug: "world-sequin-monochrome", title: "Sequins in Black and White", ...pexels("12371173"), featured: true, mono: true,
    description: "Long black hair falls past a bare shoulder and a sequinned top in high-contrast monochrome.",
    view: ["half-body", "three-quarter", "dramatic", "advanced"], tags: ["sequins", "long-hair", "low-key", "glamour"],
    focus: "Draw sequins as scattered dots of paper on black. Cluster them where the light hits.",
    landmarks: ["The head turns against the shoulders", "The hair is one long dark shape", "The bare shoulder is the largest light area"],
  },
  {
    slug: "world-centre-part-leaves", title: "Centre Parting and Leaves", ...pexels("7794247"),
    description: "A model with straight dark hair rests her chin on her hand in front of vivid green leaves.",
    view: ["head-shoulders", "three-quarter", "window", "beginner"], tags: ["centre-parting", "straight-hair", "green-background", "hand-on-chin", "summer"],
    focus: "Hair, brow and lips are the three darks. Set them first and the face falls into place.",
    landmarks: ["The parting shows the tilt of the head", "The hand touches the chin", "The hair falls in two flat panels"],
  },
  {
    slug: "world-leather-jacket", title: "Leather Jacket in the Dark", ...pexels("5385609"),
    description: "A model in a black leather jacket looks out of the dark, a red glow catching her hair.",
    view: ["half-body", "three-quarter", "dramatic", "advanced"], tags: ["leather-jacket", "red-light", "edgy", "black-background"],
    focus: "Leather is small hard highlights on black. Leave them white and never blend them.",
    landmarks: ["The main light runs down one side of the face", "The hand comes up to the cheek", "The lapel makes a sharp diagonal"],
  },
  {
    slug: "world-smoky-eye-slick-hair", title: "Smoky Eyes, Slick Hair", ...pexels("13203241"), featured: true,
    description: "A beauty portrait with dark smoky eyes, glossy lips and a long crystal earring on grey.",
    view: ["close-up", "three-quarter", "butterfly", "intermediate"], tags: ["beauty", "smoky-eyes", "earrings", "slick-hair", "bare-shoulders"],
    focus: "Eye make-up is a soft triangle, darkest at the lash line. Blend outward and stop before the brow.",
    landmarks: ["The ear sits between brow and nose level", "The cheekbone catches a long highlight", "The ponytail drops behind the shoulder"],
  },
  {
    slug: "world-white-lace-black", title: "White Lace on Black", ...pexels("7587173"), featured: true,
    description: "A model with upswept natural hair cups her cheek, her white top glowing against black.",
    view: ["half-body", "three-quarter", "dramatic", "intermediate"], tags: ["deep-skin-tone", "white-lace", "black-background", "updo", "hand-on-cheek"],
    focus: "The white top is the lightest value and the wall the darkest. The skin lives entirely between them.",
    landmarks: ["The head leans on the hand", "The hair adds height at the front", "The lace makes a broken edge"],
  },
  {
    slug: "world-silver-lids", title: "Silver Lids, Chrome Earrings", ...pexels("22605186"), featured: true,
    description: "Eyes closed to show silver shadow, a model tilts her head above a one-shoulder white dress.",
    view: ["head-shoulders", "front", "soft-studio", "intermediate"], tags: ["closed-eyes", "silver", "beauty", "short-curls", "deep-skin-tone"],
    focus: "Metallic shadow is just contrast. Put a white dash next to a dark one on each lid.",
    landmarks: ["The head tips and the neck lengthens", "The round earring is a dark and light sphere", "The dress strap is a clean diagonal"],
  },
  {
    slug: "world-soft-grey-profile", title: "Soft Grey Profile", ...pexels("3794115"), featured: true,
    description: "A fair model in profile, hair pinned up loosely, her hand at her shoulder on pale grey.",
    view: ["head-shoulders", "profile", "soft-studio", "beginner"], tags: ["updo", "pale-palette", "high-key", "minimal"],
    focus: "One continuous line from hairline to chin. Practise it five times before you shade.",
    landmarks: ["The ear sits behind the jaw", "The neck slopes forward to the chin", "The pinned hair balances the face"],
  },
  {
    slug: "world-off-shoulder-green", title: "Off-Shoulder White on Dark Green", ...pexels("30120564"), featured: true,
    description: "A model with loosely tied black hair in a white off-shoulder blouse, in soft light on dark green.",
    view: ["half-body", "three-quarter", "soft-studio", "intermediate"], tags: ["off-shoulder", "white-blouse", "classical-light", "black-hair", "green-background"],
    focus: "Keep the skin shadows warm and the ground cool, and the shoulders will lift off the page.",
    landmarks: ["The head tilts gently", "Loose strands soften both temples", "The neckline is a wide shallow curve"],
  },
  {
    slug: "world-red-beret-blue-eyes", title: "Red Beret, Pale Eyes", ...pexels("2816544"), featured: true,
    description: "A slanting red beret and matching lips set off pale eyes and long light-brown hair.",
    view: ["head-shoulders", "front", "window", "beginner"], tags: ["beret", "red", "light-eyes", "red-lips", "long-hair"],
    focus: "Red hat, red lips, pale eyes: three accents. Everything else can stay neutral.",
    landmarks: ["The beret slants across the head", "The lips repeat the hat's colour", "The hair falls straight past the shoulders"],
  },
  {
    slug: "world-red-beret-navy-coat", title: "Red Beret and Dark Coat", ...pexels("33621267"),
    description: "A fair model in a red beret and roll-neck with a dark coat stands in a wintry park.",
    view: ["half-body", "front", "window", "beginner"], tags: ["beret", "winter", "red", "pale-skin", "coat"],
    focus: "Overcast light has almost no shadow. Model the face with colour: pink cheeks, cool jaw.",
    landmarks: ["The beret sits above the brows", "The coat lapels point to the chin", "The hair falls over the shoulders"],
  },
  {
    slug: "world-beret-fringe", title: "Beret, Fringe and Red Blouse", ...pexels("12311068"),
    description: "A model with a wispy dark fringe wears a red beret and a red keyhole blouse in dim light.",
    view: ["head-shoulders", "front", "soft-studio", "intermediate"], tags: ["beret", "fringe", "red", "vintage-style", "light-eyes"],
    focus: "The fringe is see-through. Paint the forehead first, then pull fine dark strands over it.",
    landmarks: ["The fringe ends near the brows", "The keyhole sits on the centre line", "The beret leans to one side"],
  },
  {
    slug: "world-afro-shell-band", title: "Afro and Shell Headband", ...pexels("36603058"), featured: true,
    description: "A joyful model with a huge afro and a shell headband leans on her crossed hands.",
    view: ["half-body", "three-quarter", "soft-studio", "intermediate"], tags: ["afro", "headband", "smile", "bangles", "print-fabric"],
    focus: "The afro is a soft sphere with its own light side. Shade it round, then break the edge.",
    landmarks: ["The hands cross beside the jaw", "The band crosses the forehead", "The head tilts well to the side"],
  },
  {
    slug: "world-headwrap-midnight", title: "Tall Head Wrap at Midnight", ...pexels("33662801"), featured: true,
    description: "Eyes lowered, a model steadies a tall printed head wrap against midnight blue.",
    view: ["half-body", "front", "dramatic", "advanced"], tags: ["head-wrap", "deep-skin-tone", "closed-eyes", "blue-background", "sculptural-pose"],
    focus: "Deep skin on deep blue. Highlights on arm, shoulder and cheek keep the figure clear.",
    landmarks: ["The raised arm frames the head", "The wrap is about as tall as the face", "One hand cups the cheek"],
  },
  {
    slug: "world-gold-collar", title: "Gold Collar, Painted Brows", ...pexels("33251207"), featured: true,
    description: "Stacked gold rings circle the neck of a model with whitened brows and gold on her skin.",
    view: ["head-shoulders", "front", "soft-studio", "advanced"], tags: ["gold", "body-paint", "neck-rings", "beauty", "slick-hair"],
    focus: "Each ring is an ellipse. Check the curves against each other before you add any shine.",
    landmarks: ["The rings fill the neck", "One hand runs parallel to the face", "The pale paint lifts the brows"],
  },
  {
    slug: "world-gilded-throat", title: "Black and Gold Painted Throat", ...pexels("17581708"), featured: true,
    description: "Black and gold paint climbs from the shoulders to the jaw below dark red lips.",
    view: ["head-shoulders", "three-quarter", "soft-studio", "advanced"], tags: ["body-paint", "gold", "avant-garde", "dark-lips", "chin-up"],
    focus: "The painted neck is darker than the face, so the head seems to float. Keep that edge crisp.",
    landmarks: ["The chin lifts", "Brush marks follow the neck", "A loose curl drops beside the face"],
  },
  {
    slug: "world-gold-petals-coral", title: "Gold Petals on Coral", ...pexels("33989223"),
    description: "Gold petals cling beneath the eyes of a model lit in coral pink.",
    view: ["close-up", "three-quarter", "soft-studio", "advanced"], tags: ["gold", "coral", "coloured-light", "beauty", "hands"],
    focus: "Coloured light makes a one-colour picture. Mix a coral scale of five steps and use only that, plus gold.",
    landmarks: ["The hands cross the picture on diagonals", "The petals follow the lower lids", "Thin chains curve over the chest"],
  },
  {
    slug: "world-gold-leaf-tulle", title: "Gold Leaf and Turquoise Tulle", ...pexels("33318309"), featured: true,
    description: "Flakes of gold leaf cover a model's face and throat, with a fan of turquoise tulle behind her hand.",
    view: ["head-shoulders", "front", "soft-studio", "advanced"], tags: ["gold-leaf", "turquoise", "beauty", "tulle", "dark-background"],
    focus: "Gold and turquoise are near opposites. Keep both strong and quiet the rest.",
    landmarks: ["The gold breaks up over the cheeks", "The hand rests beside the jaw", "The tulle spreads from behind the hand"],
  },
  {
    slug: "world-grey-scarf-city", title: "Grey Scarf in the City", ...pexels("19937360"), featured: true,
    description: "A model with a dark layered bob looks aside in a pale coat and wide scarf, the city blurred behind.",
    view: ["half-body", "three-quarter", "window", "beginner"], tags: ["scarf", "coat", "grey-palette", "bob", "city", "winter"],
    focus: "A lesson in warm and cool greys. Mix three from the same blue and brown.",
    landmarks: ["The scarf hides the neck", "The fringe parts over the brows", "The eyes look out of frame"],
  },
  {
    slug: "world-white-headscarf-pier", title: "White Headscarf, Black Coat", ...pexels("19467713"), category: "figure",
    description: "A model with a white scarf over red-blond hair stands square to us in a long black coat by the water.",
    view: ["half-body", "front", "window", "beginner"], tags: ["headscarf", "black-coat", "overcast", "symmetry", "minimal"],
    focus: "White oval, black block. Judge the pose by the empty shapes on each side of the coat.",
    landmarks: ["The scarf wraps under the chin", "The shoulders are level", "The scarf ends drop down the middle"],
  },
  {
    slug: "world-straw-hat-light-spots", title: "Light Spots Through a Straw Hat", ...pexels("8657443"), featured: true,
    description: "Sun falls through a woven brim and scatters bright dots over a smiling face seen from the side.",
    view: ["close-up", "profile", "hard-sun", "advanced"], tags: ["straw-hat", "light-pattern", "summer", "smile", "dappled"],
    focus: "Paint the face as if it were all in shade. Then lift out or save the dots of sun.",
    landmarks: ["The dots follow the turn of the cheek", "The brim shades the brow", "The smile creases the cheek"],
  },
  {
    slug: "world-regalia-blue-sky", title: "Turquoise Regalia, Blue Sky", ...pexels("12620914"), category: "figure",
    description: "A woman in turquoise and red Native American regalia looks into the distance, hand on hip.",
    view: ["half-body", "three-quarter", "hard-sun", "intermediate"], tags: ["native-american", "regalia", "outdoor", "strong-pose", "turquoise"],
    focus: "A low camera makes the figure stand tall. Keep the horizon low on your page.",
    landmarks: ["The elbow opens a triangle of sky", "Long dark wraps fall down the front", "The chin is level and firm"],
  },
  {
    slug: "world-velvet-green-beads", title: "Velvet Blouse, Green Beads", ...pexels("40262530"), adult: true,
    description: "A smiling Nepali woman in an embroidered velvet blouse with strands of green beads and a flower in her hair.",
    view: ["half-body", "three-quarter", "golden-hour", "beginner"], tags: ["nepal", "beads", "velvet", "smile", "flower"],
    focus: "Velvet is darkest where it faces you and lighter at the edges, the opposite of skin.",
    landmarks: ["The beads hang as one green stripe", "The head tilts", "The smile narrows the eyes"],
  },
  {
    slug: "world-silver-nath-pink", title: "Silver Nose Ring and Hot Pink", ...pexels("10543676"), adult: true,
    description: "A bride looks up in hot pink and silver, with a wide nose ring and a jewelled fan across her hair.",
    view: ["half-body", "three-quarter", "soft-studio", "advanced"], tags: ["bridal", "silver", "pink", "nath", "jewelry"],
    focus: "Silver takes its colour from the pink around it. Mix pink into the darks of the metal.",
    landmarks: ["The hair ornament fans over one side", "The ring hangs beside the mouth", "Both hands rest at the veil"],
  },
  {
    slug: "world-white-veil-smile", title: "White Veil and Gold Tikka", ...pexels("12190038"), featured: true,
    description: "A bright smile under a white embroidered veil, with a round gold tikka on the forehead.",
    view: ["half-body", "three-quarter", "soft-studio", "beginner"], tags: ["bridal", "white", "gold", "smile", "veil"],
    focus: "White veil on a pale ground. Find its edge with a faint tone behind it, not a line.",
    landmarks: ["The tikka hangs from the parting", "The hand is raised near the chin", "The head leans to one side"],
  },
  {
    slug: "world-maroon-veil-black", title: "Maroon and Gold on Black", ...pexels("12992077"), featured: true,
    description: "A bride faces us under a sheer veil, in maroon and gold with a wide jewelled collar.",
    view: ["half-body", "front", "dramatic", "advanced"], tags: ["bridal", "maroon", "veil", "jewelry", "symmetry"],
    focus: "Simplify the embroidery to a texture. Sharpen it at the collar and let it fade at the waist.",
    landmarks: ["The veil makes a tent shape", "The collar spreads across the shoulders", "Tikka, nose and collar line up"],
  },
  {
    slug: "world-curls-greenhouse", title: "Long Curls in a Greenhouse", ...pexels("12405474"), featured: true, category: "figure",
    description: "A curvy model with long loose curls sits on a white wall by tall greenhouse windows.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["body-type", "curvy", "curly-hair", "seated-pose", "greenhouse"],
    focus: "Window light wraps the shoulder and hip. Shade the turning edge and leave the lit side open.",
    landmarks: ["The torso twists from hips to shoulders", "The arms lead down to the lap", "The curls fall past the shoulders"],
  },
  {
    slug: "world-gold-choker-cobalt", title: "Gold Layers on Cobalt", ...pexels("13954007"), featured: true,
    description: "A bride with a heavy gold necklace, chained nose ring and long braid glances aside on cobalt blue.",
    view: ["head-shoulders", "three-quarter", "dramatic", "advanced"], tags: ["bridal", "gold", "blue-background", "nath", "braid", "jewelry"],
    focus: "Start with the blue, because the gold only glows next to it. Then add the darks between the discs.",
    landmarks: ["The necklace discs shrink as they turn away", "The chain curves over the cheek", "The braid drops down one side"],
  },
  {
    slug: "world-red-veil-lowered-eyes", title: "Red Veil, Lowered Eyes", ...pexels("13946703"),
    description: "A bride looks down inside a red net veil edged with gold, in front of a carved red screen.",
    view: ["half-body", "three-quarter", "dramatic", "advanced"], tags: ["bridal", "red", "veil", "downcast", "jewelry"],
    focus: "Red on red. Change the temperature, not the value: orange-red near the light, wine-red away from it.",
    landmarks: ["The veil's gold edge frames the head", "The lids are almost closed", "The hand holds the veil out to one side"],
  },
  {
    slug: "world-painted-kokoshnik", title: "Painted Kokoshnik", ...pexels("33418306"), featured: true,
    description: "A red painted kokoshnik frames a model in pearls and black gloves, leaning on a wooden rail.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["kokoshnik", "braid", "pearls", "gloves", "folk-costume"],
    focus: "The headdress is a flat arch behind a round head. Place it like a plate and overlap the hair.",
    landmarks: ["The arch peaks above the head", "The braid falls in front of one shoulder", "The rail makes a firm horizontal"],
  },
  {
    slug: "world-blonde-street-sun", title: "Blonde in Street Sun", ...pexels("15708131"),
    description: "A blonde model squints and smiles in clear low sun, with a blurred street behind.",
    view: ["head-shoulders", "three-quarter", "hard-sun", "beginner"], tags: ["blonde", "sunlight", "smile", "candid", "waves"],
    focus: "Blond hair is mostly mid-tone. Save the paper for the few strands that face the sun.",
    landmarks: ["The sun makes both eyes narrow", "The head tilts to one side", "The hair curves round the jaw"],
  },
  {
    slug: "world-shaved-head-seated", title: "Shaved Head, Folded Arms", ...pexels("7479936"), featured: true, category: "figure",
    description: "A model with a shaved head sits with her arms resting on raised knees, looking at us.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["shaved-head", "seated-pose", "skull-structure", "neutral-palette", "deep-skin-tone"],
    focus: "No hair to hide behind. Find the widest point of the skull, above and behind the ear.",
    landmarks: ["The arms make a long horizontal", "The knees overlap the chest", "The skull reaches well behind the ear"],
  },
  {
    slug: "world-flamenco-rose", title: "Flamenco Rose", ...pexels("40007613"), adult: true, featured: true,
    description: "A dancer with a red flower on her crown and a black flamenco dress stands in a warm stone gateway.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["flamenco", "spain", "flower", "black-dress", "dance", "earrings"],
    focus: "A black dress still has folds. Use a dark warm grey for the lit planes and keep black for the creases.",
    landmarks: ["The flower sits on top of the head", "The body turns away from the face", "The V neckline points to the waist"],
  },
  {
    slug: "world-kandyan-bride-path", title: "Kandyan Bride on a Garden Path", ...pexels("14001192"), category: "figure",
    description: "A bride with a jewelled headpiece and a blue and white bouquet looks up and smiles on a shaded path.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["bridal", "sri-lanka", "bouquet", "outdoor", "jewelry"],
    focus: "White silk in open shade. Paint the shadow shapes in pale blue and leave the lit cloth alone.",
    landmarks: ["The headpiece follows the parting", "The bouquet hides the waist", "The puffed sleeves widen the shoulders"],
  },
  {
    slug: "world-kandyan-bride-curtain", title: "Kandyan Bride by the Curtain", ...pexels("11743131"), featured: true, category: "figure",
    description: "A bride with a gold headpiece and long chains holds a round bouquet beside pale green curtains.",
    view: ["half-body", "front", "window", "intermediate"], tags: ["bridal", "sri-lanka", "bouquet", "window-light", "jewelry", "symmetry"],
    focus: "Bouquet and head are two circles on one line. Start with those.",
    landmarks: ["The headpiece curves along the hairline", "The chains fall straight to the flowers", "The arms curve in to the bouquet"],
  },
  {
    slug: "world-ruff-black-hat", title: "White Ruff and Black Hat", ...pexels("30376441"), featured: true,
    description: "A model dressed like an Old Master's sitter, in a white ruff, a gold-trimmed coat and a wide black hat.",
    view: ["head-shoulders", "front", "dramatic", "advanced"], tags: ["ruff", "old-master-style", "costume", "chiaroscuro", "hat"],
    focus: "A Rembrandt-style exercise: one warm light, one white ruff, everything else brown-black.",
    landmarks: ["The hat brim is a long flat ellipse", "The ruff is the lightest shape", "The hat is nearly lost in the dark"],
  },
  {
    slug: "world-black-hijab-olive", title: "Black Hijab on Olive", ...pexels("34853038"), featured: true,
    description: "A model in a black hijab tilts her head in soft, painterly light.",
    view: ["half-body", "three-quarter", "soft-studio", "intermediate"], tags: ["hijab", "deep-skin-tone", "drapery", "calm", "painterly"],
    focus: "Black cloth against dark olive needs a few lifted folds. Look for them on top of the shoulder.",
    landmarks: ["The hijab makes a smooth oval round the face", "The folds sweep across the chest", "The face turns over the shoulder"],
  },
  {
    slug: "world-hijab-gold-haze", title: "Hijab, Red Lips, Gold Haze", ...pexels("31568679"),
    description: "A model in black places a hand on her shoulder in a haze of gold light.",
    view: ["half-body", "three-quarter", "warm-ambient", "intermediate"], tags: ["hijab", "red-lips", "gold-light", "hands", "elegant-pose"],
    focus: "Face and hand are two small lights in a dark field. Get the distance between them right.",
    landmarks: ["The hand sits below the chin", "The body turns away and the face returns", "The background glows on one side"],
  },
  {
    slug: "world-hijab-beauty", title: "Hijab Beauty Close-up", ...pexels("18922740"), featured: true,
    description: "Clear skin, defined brows and a black hijab over dark ruffles on a white ground.",
    view: ["close-up", "three-quarter", "soft-studio", "beginner"], tags: ["hijab", "beauty", "deep-skin-tone", "white-background", "glossy-lips"],
    focus: "The hijab hides the hair, so the face shape must be exact. Check cheek, jaw and chin twice.",
    landmarks: ["The cloth covers the hairline", "The highlight runs down the nose", "The dark cloth makes one big silhouette"],
  },
  {
    slug: "world-red-curls-low-sun", title: "Red Curls in Low Sun", ...pexels("41104305"), featured: true,
    description: "Late sun sets the edge of long red curls alight while the face falls into shade.",
    view: ["head-shoulders", "three-quarter", "golden-hour", "advanced"], tags: ["red-hair", "rim-light", "curly-hair", "autumn", "backlight"],
    focus: "Rim light first. Paint the glowing edge in clean orange, then drop the face into warm shadow.",
    landmarks: ["Curls fall across one side of the face", "The bright edge outlines the crown", "The clothes dissolve in the dark"],
  },
  {
    slug: "world-golden-afro-white", title: "Golden Afro on White", ...pexels("157920"), featured: true,
    description: "A model with big honey-blond curls looks at us over a bare shoulder, fingers at her jaw.",
    view: ["head-shoulders", "three-quarter", "soft-studio", "beginner"], tags: ["curly-hair", "blonde", "over-shoulder", "white-background", "bracelet"],
    focus: "On white, the hair needs a clear edge in places. Alternate sharp curls with soft gaps.",
    landmarks: ["The hair is far wider than the face", "The hand supports the jaw", "The shoulder makes the base of the pose"],
  },
  {
    slug: "world-trench-coat-field", title: "Trench Coat in a Golden Field", ...pexels("30669397"),
    description: "A model in a pale trench coat lifts her face to low sun among tall dry grass.",
    view: ["half-body", "front", "golden-hour", "intermediate"], tags: ["trench-coat", "field", "autumn", "sunlight"],
    focus: "Everything is gold except the sky. Keep that strip of blue; it makes the field look warm.",
    landmarks: ["The face tips up to the light", "The hand rises to the chin", "The figure is small against the field"],
  },
  {
    slug: "world-deco-feather-fur", title: "Deco Headband and Feather", ...pexels("6640021"), featured: true, mono: true,
    description: "A modern model in full 1920s style: beaded headband, black feather, fur collar and dark lips.",
    view: ["head-shoulders", "three-quarter", "dramatic", "advanced"], tags: ["1920s-style", "feather", "fur", "glamour", "vintage-style"],
    focus: "Studio glamour light has a bright key and a thin rim. Save the rim on the hair before you shade.",
    landmarks: ["The feather rises from the temple", "The hand rests below the chin", "The fur edge is made of short strokes"],
  },
];

const dimMap = dims as Record<string, number[]>;

/** Stock-site licences (Pexels, Pixabay, Burst) are not open licences, so they get no tag. */
function licenceTags(credit: string) {
  if (credit.includes("CC BY")) return ["creative-commons"];
  if (credit.includes("CC0")) return ["public-domain", "cc0"];
  return /Pexels|Pixabay|Burst License/.test(credit) ? [] : ["public-domain"];
}

export function makeWorldFaceReferences() {
  const drafts = [
    ...stars.map((d) => ({ ...d, shared: ["world-face", "likeness"] })),
    ...pickedStars.map((d) => ({ ...d, shared: ["world-face", "likeness"] })),
    ...indianStars.map((d) => ({ ...d, shared: ["world-face", "likeness"] })),
    ...[...models, ...indianModels, ...lightModels].map((d) => ({ ...d, shared: ["world-face", "model"] })),
    ...uncommonModels.map((d) => ({ ...d, shared: ["uncommon-face", "model"] })),
    ...uncommonStars.map((d) => ({ ...d, shared: ["uncommon-face", "likeness"] })),
  ];
  return drafts.map(({ view: [shot, angle, lighting, difficulty], category = "face", adult, mono, shared, tags, focus, landmarks, ...ref }) => {
    const { pencil, watercolor } = defaultNotes(lighting, category);
    const [width, height] = dimMap[ref.file] ?? [500, 750];
    const licence = licenceTags(ref.credit);
    return {
      ...ref,
      width,
      height,
      category,
      shot,
      angle,
      lighting,
      difficulty,
      gender: "woman",
      ageGroup: adult ? "adult" : "young-adult",
      mediums: mono ? ["pencil"] : ["pencil", "watercolor"],
      tags: [...shared, ...tags, ...licence, ...(mono ? ["monochrome"] : [])],
      notes: { focus, landmarks, pencil, watercolor },
    };
  });
}
