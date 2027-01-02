import type { StudyNotes } from "@/db/schema";
import dims from "./ref-dims.json";
import palettes from "./palettes.json";
import { makeExtendedReferences } from "./extended-ref-seeds";
import { makeMastersReferences } from "./masters-ref-seeds";
import { makeDiverseReferences } from "./diverse-ref-seeds";
import { makeReplacementReferences } from "./replacement-ref-seeds";
import { makeInterpretationReferences } from "./interpretation-seeds";
import { makeMyPickReferences } from "./my-pick-seeds";
import { makeStudySetReferences } from "./study-set-seeds";
import { makePrabhakarReferences } from "./prabhakar-seeds";
import { makeAngleStudyReferences } from "./angle-study-seeds";
import { makeRoundTwoStudyReferences } from "./round-two-study-seeds";
import { makePaintedPoseReferences } from "./painted-pose-seeds";
import { makeRareArchiveReferences } from "./rare-archive-seeds";
import { makeShowpieceReferences } from "./showpiece-seeds";
import { makeTurnaroundReferences } from "./turnaround-seeds";
import { makeWorldFaceReferences } from "./world-face-seeds";
import { makeAiPeopleReferences } from "./ai-people-seeds";
import { makeArtStudentReferences } from "./art-student-seeds";

export type SeedRef = {
  slug: string;
  title: string;
  description: string;
  file: string;
  width: number;
  height: number;
  category: string;
  shot: string;
  angle: string;
  lighting: string;
  gender: string;
  ageGroup: string;
  difficulty: string;
  mediums: string[];
  tags: string[];
  credit: string;
  creditUrl?: string;
  featured?: boolean;
  notes: StudyNotes;
};

const AI = "Graphite & Wash study model (AI-generated)";
const px = (name: string) => `Photo by ${name} on Pexels`;
const both = ["pencil", "watercolor"];

export const SEED_REFS: SeedRef[] = [
  {
    slug: "sienna-turnaround",
    title: "Sienna: Four-View Turnaround",
    description: "Front, profile, three-quarter and full-length views of one sitter under consistent window light. Ideal for learning how landmarks move as the head turns.",
    file: "turnaround-sienna.jpg", width: 1024, height: 1024,
    category: "turnaround", shot: "sheet", angle: "multi", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "beginner",
    mediums: both, tags: ["freckles", "proportions", "turnaround", "full-body", "hair"], credit: AI, featured: true,
    notes: {
      focus: "Track how each landmark (brow, nose base, chin, ear) stays on the same horizontal line across every view.",
      landmarks: [
        "Profile panel: the ear sits between the brow line and the nose base, behind the skull's midpoint",
        "Three-quarter panel: the far eye narrows and the center line curves toward the far side",
        "Front panel: hairline–brow, brow–nose and nose–chin read as near-equal thirds",
        "Full-length panel: about 7.5 heads tall; wrists fall near the crotch line",
      ],
      pencil: [
        "Rule horizontal guidelines across all four panels before drawing any feature",
        "2H for construction, HB for contours, 2B for the hair mass",
        "Keep shadows light: this soft window light sits in values 3–6 of a 9-step scale",
      ],
      watercolor: [
        "First wash: very dilute Yellow Ochre + a touch of Quinacridone Rose, reserving highlights",
        "Freckles: once dry, dot Burnt Sienna with a damp fine brush for soft edges",
        "Auburn hair: Burnt Sienna + Quinacridone Gold, cooled with Ultramarine where it falls behind the neck",
      ],
    },
  },
  {
    slug: "kundan-bride",
    title: "Kundan Bride in Mirror Light",
    description: "Bridal portrait with maang tikka, nath and kundan choker, chin resting on her hand above a reflective mirror tray. Warm tungsten glow.",
    file: "bridal-kundan.jpg", width: 832, height: 1248,
    category: "face", shot: "head-shoulders", angle: "front", lighting: "warm-ambient", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    mediums: both, tags: ["jewelry", "gold", "hands", "reflection", "bridal", "expression"], credit: AI, featured: true,
    notes: {
      focus: "Simplify the jewelry into big value shapes first. Gold reads as dark ochre with a few sharp, bright glints.",
      landmarks: [
        "The maang tikka marks the facial center line: use it to check symmetry",
        "The nath hangs from the nostril wing and its loop overlaps the upper lip",
        "The chin rests on the hand: notice how the jaw and cheek compress slightly",
        "The mirror reflection is darker and lower in contrast than the real face",
      ],
      pencil: [
        "Map the silhouettes of face, hands and jewelry before any detail",
        "Gold: mid-tone base in 2B, 6B accents right next to highlights; lift sparkles with a mono eraser",
        "Keep the reflection one value darker and softer overall",
      ],
      watercolor: [
        "Warm skin: Raw Sienna + Burnt Sienna; glaze Quinacridone Rose into cheeks and lips",
        "Gold: Quinacridone Gold with Burnt Umber accents; reserve paper (or mask) for glints",
        "Emeralds: Phthalo Green + a touch of Burnt Sienna dropped wet-in-wet",
      ],
    },
  },
  {
    slug: "temple-jewelry",
    title: "Temple Jewelry, Butterfly Light",
    description: "Symmetrical front view with gold-and-turquoise temple jewelry and a teal silk saree against a charcoal backdrop.",
    file: "temple-jewelry.jpg", width: 832, height: 1248,
    category: "face", shot: "head-shoulders", angle: "front", lighting: "butterfly", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["jewelry", "symmetry", "saree", "fabric", "turquoise"], credit: AI, featured: true,
    notes: {
      focus: "A symmetrical front view: perfect for facial proportions and the small butterfly shadow under the nose.",
      landmarks: [
        "Butterfly-shaped shadow directly beneath the nose, shadow under the chin",
        "Eyes sit at the halfway line of the head (estimate the crown under the headpiece)",
        "Jhumkas hang from the lobes at roughly nose-base level",
        "The choker wraps the neck cylinder: draw it as ellipses, not straight lines",
      ],
      pencil: [
        "Draw a vertical center line and mirror every landmark across it",
        "Lay the dark background in with 4B–6B so the face pops",
        "Turquoise beads: one flat value each, with a single unshaded highlight dot",
      ],
      watercolor: [
        "Skin: Burnt Sienna + Raw Sienna, shadow side cooled with a little Ultramarine",
        "Turquoise: Phthalo Blue + Cobalt Teal, transparent and staining, so plan it",
        "Saree: graded teal wash; add gold embroidery in Quinacridone Gold once dry",
      ],
    },
  },
  {
    slug: "dappled-window",
    title: "Window Shapes & Framing Hands",
    description: "Hard afternoon sun through a window throws geometric light bands across the face and hands.",
    file: "dappled-light.jpg", width: 832, height: 1248,
    category: "face", shot: "head-shoulders", angle: "front", lighting: "hard-sun", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["hands", "cast-shadows", "hard-light", "notan"], credit: AI, featured: true,
    notes: {
      focus: "Hard sunlight creates crisp cast shadows that wrap over the form. Draw the shadow shapes exactly: they describe the planes.",
      landmarks: [
        "Cast-shadow bands bend as they cross the cheekbone, nose and neck, and that bend reveals the form",
        "Fingertips frame the jaw just below the ears",
        "The low bun sits behind the ear line",
      ],
      pencil: [
        "Start as a 2-value notan: light shapes vs shadow shapes",
        "Hard edges on cast shadows, soft edges on form shadows",
        "Hands: block them as mitten shapes, then split the fingers",
      ],
      watercolor: [
        "Paint the whole face in a light wash (Raw Sienna + Quinacridone Rose) and let it dry completely",
        "Glaze cast shadows in one confident wet-on-dry pass with a cooler mix (add Ultramarine)",
        "Wall: a pale Yellow Ochre wash, with the window bars glazed in Raw Umber",
      ],
    },
  },
  {
    slug: "garden-satin",
    title: "Satin Gown, Golden Hour Garden",
    description: "Full-length figure in an iridescent satin gown on a garden path: lavender, roses and warm backlight.",
    file: "garden-golden-hour.jpg", width: 720, height: 1280,
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "golden-hour", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    mediums: both, tags: ["fabric", "satin", "backlight", "environment", "full-body"], credit: AI,
    notes: {
      focus: "Study how satin breaks light into sharp highlight bands and how warm backlight rims the silhouette.",
      landmarks: [
        "Satin folds radiate from tension points at the waist and the bent knee",
        "Rim light along the hair and shoulders separates figure from background",
        "The head is about 1/7.5 of the figure's height: check it against the gown length",
      ],
      pencil: [
        "Gesture first: one curve from the head down the spine to the hem",
        "Satin: keep highlights narrow and sharp, fold shadows soft",
        "Background foliage: loose, low-contrast scribble so the figure stays the focus",
      ],
      watercolor: [
        "Gown wet-in-wet: Quinacridone Rose, Cobalt and a pale yellow dropped side by side",
        "Reserve white paper for the brightest satin highlights",
        "Lavender: Ultramarine + Quinacridone Rose dabbed wet-in-wet; topiary in Sap Green + Ultramarine",
      ],
    },
  },
  {
    slug: "platinum-closeup",
    title: "Platinum Hair & Pale Eyes",
    description: "High-key close-up with platinum hair, pale blue eyes and freckles against a lavender bokeh.",
    file: "platinum-closeup.jpg", width: 832, height: 1248,
    category: "face", shot: "close-up", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "young-adult", difficulty: "intermediate",
    mediums: both, tags: ["eyes", "hair", "freckles", "high-key"], credit: AI,
    notes: {
      focus: "A high-key face where almost everything sits in the light family. Win it with subtle halftones around the eye sockets, nose and lips.",
      landmarks: [
        "The eye sockets hold the darkest skin halftones, not the lids themselves",
        "The upper lid covers part of the iris; the catchlight overlaps pupil and iris",
        "Light hair is drawn through its shadows: the darks between the strands",
      ],
      pencil: [
        "H–HB for the skin; save 2B+ for pupils, lashes and the line between the lips",
        "Draw hair as big ribbon masses, then pull lighter strands out with a kneaded eraser",
        "On smooth Bristol, blend with a tortillon for porcelain skin",
      ],
      watercolor: [
        "Pale skin: very dilute Yellow Ochre + a whisper of Quinacridone Rose, lots of paper left",
        "Blue iris: Cerulean with a darker Ultramarine ring at the edge",
        "Platinum hair: Naples Yellow tint, shadows in violet-gray (Ultramarine + Burnt Sienna + Rose)",
      ],
    },
  },
  {
    slug: "tulle-seated",
    title: "Ballerina Seated in Tulle",
    description: "A compact seated pose with arms crossed over the shoulders and a cloud of tulle.",
    file: "px-13786113.jpg", width: 1400, height: 2100,
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "young-adult", difficulty: "intermediate",
    mediums: both, tags: ["ai-generated", "dance", "seated", "tulle", "gesture", "fabric"], credit: AI,
    notes: {
      focus: "A closed, compact pose. Capture the overall triangle shape before any detail.",
      landmarks: [
        "The forearms cross and overlap the chest and shoulders",
        "Tulle forms a wide translucent base and the legs read through it",
        "The head tilts down and to the side, compressing the neck",
      ],
      pencil: [
        "60-second gesture: one big triangle from the head to the spread of the skirt",
        "Tulle: light, broken lines and soft hatching; let the paper breathe",
        "Darkest accents go in the hair and the shadows of the crossed arms",
      ],
      watercolor: [
        "Pale blue-gray background: Cerulean + a touch of Burnt Sienna, wet-in-wet",
        "Tulle: very wet, very pale washes; blot edges with tissue for translucency",
        "Bodice: Quinacridone Rose + Ultramarine floral marks once dry",
      ],
    },
  },
  {
    slug: "window-elder-monochrome",
    title: "By the Window, Monochrome",
    description: "An elderly woman leans on a window ledge, hand to cheek, in strong side light.",
    file: "px-16923516.jpg", width: 1400, height: 2002,
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "window", gender: "woman", ageGroup: "senior", difficulty: "intermediate",
    mediums: both, tags: ["monochrome", "age-lines", "hands", "pattern-fabric"], credit: px("André Ogando"),
    creditUrl: "https://www.pexels.com/photo/black-and-white-picture-of-an-elderly-woman-standing-by-the-window-16923516/",
    notes: {
      focus: "Strong window light from one side: the classic split between the light family and the shadow family on an aged face.",
      landmarks: [
        "The hand supports the cheek, with the knuckles in line with the cheekbone",
        "The window glow creates a bright rim along the profile",
        "The floral pattern bends over the arm and torso: let it follow the form",
      ],
      pencil: [
        "Squint to separate the bright window side from the dark interior",
        "Draw only the wrinkles that catch light or shadow; suggest the rest",
        "Simplify the floral pattern into value spots that follow the folds",
      ],
      watercolor: [
        "Limited palette: Burnt Umber + Ultramarine only",
        "Leave the window as white paper; paint interior darks boldly",
        "Dress pattern: dry-brush dark leaf shapes over a light gray wash",
      ],
    },
  },
  {
    slug: "laughter-lines",
    title: "Laughter Lines by the Window",
    description: "A smiling woman with glasses and long silver-streaked hair, lit by a cool window.",
    file: "px-19302106.jpg", width: 1400, height: 2100,
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "window", gender: "woman", ageGroup: "senior", difficulty: "intermediate",
    mediums: both, tags: ["glasses", "smile", "age-lines", "expression", "hair"], credit: px("Fernando Lucas"),
    creditUrl: "https://www.pexels.com/photo/elderly-woman-sitting-by-the-window-and-smiling-19302106/",
    notes: {
      focus: "A genuine smile changes the whole face: the cheeks lift, the eyes narrow and the nasolabial folds deepen.",
      landmarks: [
        "The glasses sit on the nose bridge, aligned with the brow; frames turn with the head",
        "The cheek mass pushes up into the lower lid",
        "Long hair falls behind the shoulder and frames the face",
      ],
      pencil: [
        "Draw the lens shapes in perspective: the far lens appears narrower",
        "Smile lines are soft halftones, not hard lines",
        "Block the dark hair as one mass, then lift a few highlight streaks",
      ],
      watercolor: [
        "Skin: Raw Sienna + Burnt Sienna with a touch of Rose",
        "Leave paper for lens glare; paint the frames in a dark neutral",
        "Cool window light lets the shadows lean toward Cobalt",
      ],
    },
  },
  {
    slug: "dancer-passe",
    title: "Dancer: Passé Balance",
    description: "A dynamic balance in a black leotard and leg warmers on a bright white studio floor.",
    file: "px-28986646.jpg", width: 1400, height: 2104,
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["ai-generated", "dance", "gesture", "balance", "foreshortening"], credit: AI,
    notes: {
      focus: "Balance: the pit of the neck stays directly above the supporting foot. Find that plumb line first.",
      landmarks: [
        "Plumb line: pit of the neck → supporting ankle",
        "The raised knee foreshortens toward the viewer",
        "Shoulders and hips tilt in opposite directions",
      ],
      pencil: [
        "30–60 second gesture: line of action from the head through the standing leg",
        "Black leotard: a flat dark shape with soft highlights on the curves",
        "Keep the background white and use edges, not outlines",
      ],
      watercolor: [
        "Leotard: mix a rich black from Ultramarine + Burnt Umber (no tube black)",
        "Skin: Raw Sienna + Rose, cooler shadows on the inner legs",
        "Leave the background as paper with a soft cast-shadow wash at the feet",
      ],
    },
  },
  {
    slug: "braids-side-light",
    title: "Wrapped Braids, Side Light",
    description: "A smiling, tilted portrait with wrapped braids and a turtleneck in directional light on dark.",
    file: "px-5945255.jpg", width: 1400, height: 2100,
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "dramatic", gender: "woman", ageGroup: "young-adult", difficulty: "advanced",
    mediums: both, tags: ["ai-generated", "braids", "smile", "deep-skin", "tilted-head", "texture"], credit: AI,
    notes: {
      focus: "Deep skin under side light: rich warm halftones with cool, bright highlights.",
      landmarks: [
        "With the head tilted, the eye line and mouth line tilt in parallel",
        "The smile lifts the cheeks and narrows the eyes",
        "The braids wrap the skull, so the pattern curves over the cranium",
      ],
      pencil: [
        "Layer graphite gradually (2B → 4B → 6B) to avoid shine, reserving highlights",
        "Braids: an alternating light/dark rhythm that follows the skull's curve",
        "Turtleneck: soft folds around the neck cylinder",
      ],
      watercolor: [
        "Base: Burnt Sienna + Burnt Umber, then glaze Quinacridone Rose into the cheeks",
        "Highlights lean cool: leave paper or lift and tint with Cobalt",
        "Deep shadows: Burnt Umber + Ultramarine. Avoid Payne's Grey, which ashes skin",
      ],
    },
  },
  {
    slug: "lost-profile-silver",
    title: "Lost Profile, Silver Hair",
    description: "A senior man turned away from the viewer. Study the ear, the jaw corner and the back of the skull.",
    file: "px-9832468.jpg", width: 1400, height: 2100,
    category: "face", shot: "head-shoulders", angle: "lost-profile", lighting: "soft-studio", gender: "man", ageGroup: "senior", difficulty: "intermediate",
    mediums: both, tags: ["ai-generated", "lost-profile", "ear", "silver-hair", "neck"], credit: AI,
    notes: {
      focus: "The lost profile: most of the face is turned away, so the ear, jaw and skull carry the likeness.",
      landmarks: [
        "The ear is the anchor: behind the jaw hinge, its top near the brow line",
        "Only the cheek contour and brow ridge remain visible",
        "Neck tendons and the collar wrap around the back of the neck",
      ],
      pencil: [
        "Draw the back of the head as one confident curve",
        "Silver hair: draw the shadow shapes between strands and keep the tops white",
        "Suit: flat dark shapes with soft folds",
      ],
      watercolor: [
        "Background: Viridian + Burnt Sienna for a soft blue-green gray",
        "Silver hair: paper plus Ultramarine + Burnt Sienna grays in the shadows",
        "Ear: warm Rose + Burnt Sienna. Ears are often the reddest part of the head",
      ],
    },
  },
  {
    slug: "rembrandt-elder",
    title: "Rembrandt Light, White Beard",
    description: "An old-master-style portrait: weathered face, white beard and the classic Rembrandt triangle.",
    file: "rembrandt-elder.jpg", width: 832, height: 1248,
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "rembrandt", gender: "man", ageGroup: "senior", difficulty: "advanced",
    mediums: both, tags: ["beard", "age-lines", "chiaroscuro", "rembrandt"], credit: AI, featured: true,
    notes: {
      focus: "The Rembrandt triangle: a small patch of light on the shadow-side cheek, bordered by the nose and cheekbone shadows.",
      landmarks: [
        "The light triangle under the shadow-side eye is no wider than the eye and no longer than the nose",
        "Deep eye sockets sit beneath a heavy brow ridge",
        "In shadow, the white beard reads as a mid-value, not white",
      ],
      pencil: [
        "Start with the dark background to frame the head",
        "Model wrinkles with halftones; dark accents only in the deepest creases",
        "Beard: draw the shadow shapes, then lift strands with a kneaded eraser",
      ],
      watercolor: [
        "Background: Burnt Umber + Ultramarine glazed in 2–3 layers for depth",
        "Weathered skin: Light Red + Raw Sienna, Quinacridone Rose on nose and cheeks",
        "Beard in shadow: blue-violet gray (Ultramarine + Rose + touch of Burnt Sienna)",
      ],
    },
  },
  {
    slug: "contrapposto-figure",
    title: "Contrapposto: Full Figure",
    description: "Standing figure in classic contrapposto with a seamless backdrop and clear form shadows, made for proportion study.",
    file: "figure-contrapposto.jpg", width: 720, height: 1280,
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "man", ageGroup: "adult", difficulty: "beginner",
    mediums: both, tags: ["contrapposto", "proportions", "standing", "anatomy"], credit: AI, featured: true,
    notes: {
      focus: "In classic contrapposto the hips tilt one way and the shoulders the other. Check proportions with the 8-heads overlay.",
      landmarks: [
        "The weight-bearing leg sits under the pit of the neck",
        "The hip line rises on the weight-bearing side while the shoulder line drops",
        "Elbow at the waist, wrist at the crotch line, fingertips at mid-thigh",
      ],
      pencil: [
        "Draw the shoulder and hip tilt lines first, then the line of action",
        "Simple forms: ribcage egg, pelvis box, cylinders for the limbs",
        "T-shirt folds radiate from the shoulder and armpit",
      ],
      watercolor: [
        "Gray t-shirt: dilute Ultramarine + Burnt Sienna with light planes left paper-light",
        "Skin: Raw Sienna + Burnt Sienna, cool shadows",
        "Leggings: rich dark neutral, highlights lifted on the thigh and knee",
      ],
    },
  },
  {
    slug: "hands-four-gestures",
    title: "Hands: Four Gestures",
    description: "Open palm, holding a pencil, clasped fingers and a hand under the chin, all in soft studio light.",
    file: "hands-sheet.jpg", width: 1024, height: 1024,
    category: "hands", shot: "sheet", angle: "multi", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["hands", "anatomy", "gesture", "ring"], credit: AI,
    notes: {
      focus: "A hand is a wedge-shaped palm plus finger cylinders. Draw the palm block first and the fingers second.",
      landmarks: [
        "The knuckles form an arc, not a straight line",
        "The middle finger is roughly as long as the palm",
        "The base of the thumb takes up about a third of the palm",
      ],
      pencil: [
        "Mitten first, then split the fingers, keeping knuckle creases subtle",
        "Use the viewer's flip to catch symmetry errors",
        "Darkest values sit in the gaps between fingers",
      ],
      watercolor: [
        "Fingertips and knuckles are warmer and redder: drop in Quinacridone Rose",
        "One wash for the whole hand, then glaze the shadow sides",
        "Gold ring: Quinacridone Gold with a reserved highlight",
      ],
    },
  },

  // ---------- Added from Wikimedia Commons, Internet Archive and Pexels ----------

  {
    slug: "stone-papal-bust",
    title: "Papal Bust in Weathered Stone",
    description: "A carved marble bust of a seated pope: pure form with no colour to hide behind.",
    file: "bust-alexander-vi-bust.jpg", width: 1239, height: 1600,
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", gender: "man", ageGroup: "senior", difficulty: "beginner",
    mediums: both, tags: ["sculpture", "cast", "stone", "age-lines", "museum"], credit: "Andreas Praefcke · Wikimedia Commons (Public domain)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Alexander_VI_bust.jpg",
    notes: {
      focus: "A cast is pure form: study the planes of the forehead, cheeks and jaw before any detail. Sculpture removes colour so value is all you have.",
      landmarks: [
        "The brow ridge throws a shadow into the eye sockets",
        "The nose reads as one lit plane and one shadow plane",
        "The jaw and chin belong to one block, not several lines",
        "Curls are clumps with a light side and a dark side",
      ],
      pencil: [
        "Block in with 2H: cranium, brow line, nose line, chin",
        "Build stone texture with hatching rather than outlines",
        "Lift the light back with a kneaded eraser instead of drawing white",
      ],
      watercolor: [
        "Monochrome: Burnt Sienna + Ultramarine at three strengths",
        "Reserve the brightest stone highlights as paper",
        "Soften along the terminator while the wash is still damp",
      ],
    },
  },
  {
    slug: "barista-quito",
    title: "Barista at the Counter, Quito",
    description: "An environmental black-and-white portrait: a woman behind a café counter with jugs and glasses in the foreground.",
    file: "bwm-a-donde-vamos-quito-barista-ren-herdoiza.jpg", width: 1200, height: 1600,
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["monochrome", "environmental", "hands", "still-life", "cafe"], credit: "David Adam Kess · Wikimedia Commons (CC BY-SA 4.0)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:(_A_Donde_Vamos,_Quito)_Barista_Ren%C3%A9_Herdoiza.JPG",
    notes: {
      focus: "An environmental portrait: the face is only one value group among machine, jugs and glass. Simplify the surroundings before touching the features.",
      landmarks: [
        "Soft daylight from the left turns the far side of the face to shadow",
        "The hands rest at counter height, below the chest",
        "Foreground objects are lighter and softer than the figure",
      ],
      pencil: [
        "Establish the full tonal range before detailing the face",
        "Draw the still-life props as simple silhouettes first",
      ],
      watercolor: [
        "Monochrome washes of Ultramarine + Burnt Sienna",
        "Reserve white paper for the glass and jug highlights",
      ],
    },
  },
  {
    slug: "seated-chief-regalia",
    title: "Seated Chief in Regalia",
    description: "A Mathew Brady photograph of a seated Indigenous man in full feathered regalia and blanket.",
    file: "bwm-unidentified-indian-nara-528649.jpg", width: 1229, height: 1600,
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "window", gender: "man", ageGroup: "adult", difficulty: "advanced",
    mediums: both, tags: ["historical", "headdress", "seated", "pattern", "monochrome", "feathers"], credit: "Mathew Benjamin Brady · Wikimedia Commons (Public domain)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:(Unidentified_Indian)_-_NARA_-_528649.jpg",
    notes: {
      focus: "A full seated figure with intricate regalia. Reduce the headdress to one silhouette before drawing a single feather.",
      landmarks: [
        "Head, ribcage and pelvis form a seated S-curve rather than a straight stack",
        "The blanket becomes one large dark shape broken by fold lines",
        "The headdress extends the skull silhouette upward and outward",
      ],
      pencil: [
        "Blocking: one big shape for the figure, one for the ground",
        "Feathers: a rhythm of light and dark marks, drawn only where light hits",
      ],
      watercolor: ["Dark neutral: French Ultramarine + Burnt Umber", "Reserve white for the brightest feather edges"],
    },
  },
  {
    slug: "baldung-portrait-man",
    title: "Hans Baldung Grien — Portrait of a Man",
    description: "A Northern Renaissance oil portrait: bearded sitter in a cap and fur-lined robe against a blue ground.",
    file: "cs2-hans-baldung-grien-portrait-of-a-man-google-art-project.jpg", width: 1302, height: 1600,
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "dramatic", gender: "man", ageGroup: "adult", difficulty: "advanced",
    mediums: ["watercolor"], tags: ["painting", "oil", "renaissance", "fur", "beard", "blue-background"], credit: "Hans Baldung Grien (1484–1545) · Wikimedia Commons (Public domain)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Hans_Baldung_Grien_-_Portrait_of_a_Man_-_Google_Art_Project.jpg",
    notes: {
      focus: "An Old Master painting: the cool blue background pushes the warm face forward, and the fur collar is a mass of soft marks.",
      landmarks: [
        "The far cheek is cut off by the edge of the head",
        "The beard wraps the jaw cylinder rather than sitting flat on it",
        "Cap and hair merge into a single dark shape",
      ],
      pencil: ["Value order: dark cap, light face, mid background", "Fur: broken strokes and no outlines"],
      watercolor: [
        "Cobalt + Ultramarine background in one graded wash",
        "Skin: Raw Sienna + Light Red with cool halftones",
        "Glaze the beard with Ultramarine + Burnt Sienna",
      ],
    },
  },
  {
    slug: "tito-portrait-man",
    title: "Ettore Tito — Portrait of a Man, c. 1880",
    description: "An Italian painted portrait in a muted brown palette against a dark ground.",
    file: "cs2-portrait-of-a-man-c-1880-by-ettore-tito.jpg", width: 1199, height: 1600,
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "dramatic", gender: "man", ageGroup: "adult", difficulty: "intermediate",
    mediums: ["watercolor"], tags: ["painting", "oil", "mustache", "brown-palette", "dark-background"], credit: "Ettore Tito (1859–1941) · Wikimedia Commons (Public domain)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Portrait_of_a_Man_(c.1880),_by_Ettore_Tito.jpg",
    notes: {
      focus: "A muted brown palette: three or four values carry the entire head. Match values before worrying about hue.",
      landmarks: [
        "The mustache sits on the curved barrel of the upper jaw",
        "The lit forehead and nose are the lightest shapes on the face",
        "The shoulders dissolve into the dark background",
      ],
      pencil: ["Copy the values, not the colour", "Keep lost edges at the shoulder"],
      watercolor: ["Limited palette: Burnt Sienna + Ultramarine + Yellow Ochre", "Warm the background, cool the shadow side"],
    },
  },
  {
    slug: "romaine-brooks-self-portrait",
    title: "Romaine Brooks — Self-Portrait, 1923",
    description: "A near-monochrome painting of the artist in a top hat and long coat against a gray ground.",
    file: "ia3-romaine-brooks-self-portrait-1923.jpg", width: 931, height: 1600,
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: ["watercolor"], tags: ["painting", "top-hat", "muted", "monochrome", "coat"], credit: "Romaine Brooks · Internet Archive (Public Domain Mark 1.0)",
    creditUrl: "https://archive.org/details/romainebrooks1923",
    notes: {
      focus: "A painting built from a narrow band of grays. Great for value discipline: nothing is bright, nothing is black.",
      landmarks: [
        "The top hat extends the head silhouette and sets the height",
        "The coat is one large shape with only two or three fold lines",
        "A gradient in the background separates head from ground",
      ],
      pencil: ["Allow yourself five values maximum", "Get the hat silhouette right before any detail"],
      watercolor: ["Mix a single gray from Cobalt + Rose + Burnt Sienna", "Keep the face the lightest passage in the picture"],
    },
  },
  {
    slug: "van-gogh-straw-hat",
    title: "Van Gogh — Self-Portrait with a Straw Hat",
    description: "A post-impressionist self-portrait in broken ochre and blue brushwork.",
    file: "ia3-self-portrait-wearing-a-straw-hat.jpg", width: 1228, height: 1600,
    category: "face", shot: "head-shoulders", angle: "front", lighting: "soft-studio", gender: "man", ageGroup: "adult", difficulty: "advanced",
    mediums: ["watercolor"], tags: ["painting", "brushwork", "straw-hat", "ochre", "blue", "complementary"], credit: "Vincent Van Gogh · Internet Archive (CC0)",
    creditUrl: "https://archive.org/details/436532",
    notes: {
      focus: "Directional brushwork describes form: every stroke follows a plane. Steal the idea for hatching in pencil.",
      landmarks: [
        "The hat brim casts a band of shadow across the forehead",
        "The beard is a mass of short strokes, not drawn hairs",
        "The background strokes radiate outward from the head",
      ],
      pencil: ["Hatch in the direction of the form: hatching gives value and direction at once", "Vary stroke length with the size of the plane"],
      watercolor: ["Broken colour: drop Yellow Ochre beside Cobalt while the paper is wet", "Use the complement (ochre vs blue-violet) for the shadows"],
    },
  },
  {
    slug: "intertwined-hands",
    title: "Intertwined Hands",
    description: "A close-up of two hands locking together in low warm light.",
    file: "px-10280642.jpg", width: 1067, height: 1600,
    category: "hands", shot: "close-up", angle: "front", lighting: "warm-ambient", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    mediums: both, tags: ["ai-generated", "hands", "interlocked", "dark", "knuckles", "tendons"], credit: AI,
    notes: {
      focus: "Two hands locking together: fingers overlap and vanish. Draw the big masses before you draw a single finger.",
      landmarks: [
        "The knuckles form an arc, never a straight line",
        "Fingers read as tapered cylinders with a light and shadow side",
        "The darkest values sit exactly where the fingers meet",
      ],
      pencil: ["Mitten block-in first, then split the fingers", "One dark accent per contact point, nowhere else"],
      watercolor: ["Warm skin base with cooler shadows", "Keep the top of each finger light"],
    },
  },
  {
    slug: "silhouette-arched-window",
    title: "Silhouette at the Arched Window",
    description: "A full-length figure silhouetted against a sunlit arched window.",
    file: "px-20219348.jpg", width: 1067, height: 1600,
    category: "figure", shot: "full-body", angle: "front", lighting: "hard-sun", gender: "man", ageGroup: "adult", difficulty: "beginner",
    mediums: ["pencil"], tags: ["ai-generated", "silhouette", "backlit", "window", "notan", "arch"], credit: AI,
    notes: {
      focus: "A pure two-value design: dark figure, bright window. The arch is a frame inside the frame.",
      landmarks: [
        "The figure's edge is the entire drawing",
        "Where the sun flare hits, the outline breaks (lost edge)",
        "The long cast shadow anchors the feet to the floor",
      ],
      pencil: ["Do a two-minute two-value notan, then refine only the edge", "Put no detail inside the silhouette"],
      watercolor: ["Reserve the window, then paint the figure dark in one confident pass", "Suggest the arch with a single graded wash"],
    },
  },
  {
    slug: "clasped-hands-grey",
    title: "Clasped Hands on Grey Cloth",
    description: "Two hands loosely clasped on a grey textile, seen from above.",
    file: "px-8260576.jpg", width: 1067, height: 1600,
    category: "hands", shot: "close-up", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["hands", "clasped", "fabric", "negative-space", "top-down"], credit: "Tiger Lily · Pexels (Pexels License)",
    creditUrl: "https://www.pexels.com/photo/close-up-shot-of-two-people-holding-hands-together-on-grey-textile-8260576/",
    notes: {
      focus: "Hands seen from above resting on cloth: the classic problem of two shapes overlapping and hiding each other.",
      landmarks: [
        "The fingers interleave, so only the top hand is fully visible",
        "The wrists disappear into the fabric rather than ending",
        "The cloth folds radiate outward from where the hands press",
      ],
      pencil: ["Block the two hand masses before any finger", "Treat the grey cloth as a mid-tone, not white"],
      watercolor: ["Flat cool gray wash for the cloth", "Warm the fingertips and knuckles with Quinacridone Rose"],
    },
  },
  {
    slug: "blanche-bonde-son",
    title: "Blanche Bonde with Her Son Thord",
    description: "A sepia studio photograph of a woman in a dark dress standing beside her young son on a plinth.",
    file: "sp-blanche-bonde-med-sonen-thord.jpg", width: 803, height: 1506,
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["vintage", "sepia", "two-figures", "dress-folds", "child", "standing"], credit: "Atelier Florman, Stockholm · Wikimedia Commons (Public domain)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Blanche_Bonde_med_sonen_Thord.jpg",
    notes: {
      focus: "Two standing figures at different heights in a dark dress against a light studio ground.",
      landmarks: [
        "Compare head sizes: this is adult versus child proportion in one frame",
        "The dress falls in long vertical folds from the waist",
        "The plinth gives a horizontal baseline to check the feet against",
      ],
      pencil: ["Plan both figures together with light straight lines before any detail", "Dress: big fold shapes, never stitching"],
      watercolor: ["Sepia effect from Burnt Sienna + Ultramarine", "Leave the background and the plinth light"],
    },
  },
  {
    slug: "charlotte-profile",
    title: "Charlotte in Profile",
    description: "A colour profile portrait: slicked-back dark hair, a white sculptural earring and red lips against a warm pink ground.",
    file: "sp-casco-clavier-charlotte.jpg", width: 1600, height: 1530,
    category: "face", shot: "head-shoulders", angle: "profile", lighting: "warm-ambient", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    mediums: both, tags: ["profile", "earring", "red-lips", "slicked-hair", "warm-background"], credit: "Fortepan/Tóth József Füles · Wikimedia Commons (CC BY-SA 3.0)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Casco_-_Clavier_Charlotte.jpg",
    notes: {
      focus: "A near-pure profile on a warm ground. Measure the forehead–nose–chin angle before drawing anything else.",
      landmarks: [
        "The ear sits behind the midpoint of the head's depth",
        "The earring hangs from the lobe and overlaps the jaw",
        "Slicked hair reveals the shape of the cranium — use it",
      ],
      pencil: ["Draw the profile edge first in one confident line", "Then the hair as a single dark shape"],
      watercolor: ["Warm background wash painted around the profile", "Skin: Light Red + Raw Sienna; lips in Quinacridone Rose"],
    },
  },
  {
    slug: "hands-framing-face",
    title: "Emilis Vėlyvis, Studio Portrait",
    description: "A studio portrait of a bespectacled man with both hands framing and partly covering his face.",
    file: "sp-emilis-v-lyvis-studio-portrait-by-barleydamarod.jpg", width: 1068, height: 1600,
    category: "face", shot: "head-shoulders", angle: "front", lighting: "soft-studio", gender: "man", ageGroup: "adult", difficulty: "advanced",
    mediums: both, tags: ["glasses", "hands-on-face", "age-lines", "frontal-light", "black-jacket"], credit: "BarleyDamarod · Wikimedia Commons (CC BY-SA 4.0)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Emilis_V%C4%97lyvis_studio_portrait_by_BarleyDamarod.jpg",
    notes: {
      focus: "Both hands sit over the face: draw them as shapes layered on top of the head, never as an afterthought.",
      landmarks: [
        "The fingers run from the cheekbones down to the chin",
        "The glasses sit on the brow line and cast a small shadow on the cheeks",
        "The black jacket is one flat dark shape with almost no detail",
      ],
      pencil: ["Draw the face first, then lay the hands over it", "Glasses: two lens shapes and a highlight — don't outline each rim twice"],
      watercolor: ["Flat frontal light: only one cool halftone under the glasses", "Jacket: rich Ultramarine + Burnt Umber dark"],
    },
  },
  {
    slug: "lace-headwrap-mono",
    title: "Lace Headwrap, Turned Gaze",
    description: "A monochrome close portrait with a lace headscarf, short textured hair and a turned look over the shoulder.",
    file: "lace-headwrap-mono.jpg", width: 1142, height: 1600,
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    mediums: both, tags: ["lace", "headscarf", "monochrome", "over-shoulder", "texture", "editorial"], credit: "M_pxio · Pexels (Pexels License)",
    creditUrl: "https://www.pexels.com/photo/striking-portrait-of-woman-in-lace-headscarf-31385589/",
    notes: {
      focus: "The lace is a texture accent, not a net to copy. Establish the face turn, skull silhouette and value grouping first.",
      landmarks: ["The far eye narrows as the face turns back toward the viewer", "The ear and hairline are partly hidden by the wrap", "The shoulder edge leads the eye back toward the face"],
      pencil: ["Draw the head as a single dark/light mass before indicating lace openings", "Use lost edges where the scarf meets dark hair", "Keep the eye sockets and nostrils as the darkest facial accents"],
      watercolor: ["Monochrome: Burnt Sienna + Ultramarine in four values", "Paint the scarf as one pale wash, then suggest only a few lace gaps", "Soften the background side of the hair with a damp brush"],
    },
  },
  {
    slug: "senior-gaze-mono",
    title: "A Senior Gaze in Monochrome",
    description: "A close black-and-white portrait of an older woman in a dark headscarf, with direct light that reveals fine wrinkles and planes.",
    file: "senior-headwrap-mono.jpg", width: 1067, height: 1600,
    category: "face", shot: "head-shoulders", angle: "front", lighting: "window", gender: "woman", ageGroup: "senior", difficulty: "intermediate",
    mediums: both, tags: ["senior", "age-lines", "headscarf", "monochrome", "character", "direct-gaze"], credit: "Nehir Yiğenoğlu Öztürk · Pexels (Pexels License)",
    creditUrl: "https://www.pexels.com/photo/portrait-of-elderly-woman-in-black-and-white-19021715/",
    notes: {
      focus: "Observe how a lifetime of expression changes the planes around the eyes and mouth. Describe age with grouped values, not dozens of drawn lines.",
      landmarks: ["The lower eyelids and cheek folds converge toward the nose", "The scarf frames the skull and merges into the shoulders", "The mouth corners and under-eye folds carry the expression"],
      pencil: ["Map the large shadow shapes before any wrinkles", "Use short, broken lines only where a crease catches light or casts shadow", "Keep the eye highlights clean against the deep sockets"],
      watercolor: ["Warm complexion: Raw Sienna + Burnt Sienna, with Rose in the cheeks", "Cool the scarf shadows with Ultramarine", "Let age lines emerge from a second transparent glaze, not outlines"],
    },
  },
  {
    slug: "purple-scarf-senior",
    title: "Purple Scarf, Weathered Hands",
    description: "A colour portrait of an older woman in a vivid purple scarf, one hand lifted near her face against a pale outdoor background.",
    file: "elderly-purple-scarf.jpg", width: 1067, height: 1600,
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "senior", difficulty: "intermediate",
    mediums: both, tags: ["senior", "purple-scarf", "hands", "age-lines", "colour-contrast", "character"], credit: "Rajan Goswami · Pexels (Pexels License)",
    creditUrl: "https://www.pexels.com/photo/elderly-woman-wearing-a-purple-headscarf-18151094/",
    notes: {
      focus: "The close hand and purple scarf frame a face full of age and character. Compare the warm skin against the cool, saturated cloth.",
      landmarks: ["The hand rises beside the mouth; check finger length against the cheek", "The scarf edge creates a diagonal across the forehead", "Wrinkles fan from the eyes and mouth with the expression"],
      pencil: ["Simplify the hand into a palm wedge and three visible finger forms", "Use a value block-in for the scarf before adding folds", "Save sharp edges for the eye, nose and fingertips"],
      watercolor: ["Violet cloth: Ultramarine + Quinacridone Rose, preserving the bright fabric planes", "Skin: Yellow Ochre + Burnt Sienna with a little Rose at cheek and fingertips", "Keep the pale background wash loose and low contrast"],
    },
  },
  {
    slug: "de-meyer-profile-study",
    title: "Adolph de Meyer — Woman in Profile, c. 1920",
    description: "A public-domain early studio photograph with a turned-away profile, ornate headwrap and patterned backdrop; a study of silhouette and fabric rather than frontal features.",
    file: "pd-baron-de-meyer-woman.jpg", width: 1920, height: 2466,
    category: "face", shot: "head-shoulders", angle: "lost-profile", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    mediums: ["pencil"], tags: ["public-domain", "vintage", "1920s", "profile", "headwrap", "pattern"], credit: "Adolph de Meyer · Wikimedia Commons (Public domain)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Baron_de_Meyer,_Portrait_of_a_woman,_1920-1930.jpg",
    notes: {
      focus: "The sitter turns away, so the back of the head, ear and shoulder silhouette carry the portrait. The floral wall is a pattern field, not a set of individual leaves.",
      landmarks: ["Find the nose-to-chin edge and the sloping forehead", "The ear is partly hidden by the wrapped hair and headpiece", "The shoulder and patterned backdrop meet at a lost edge"],
      pencil: ["Block the large light and dark masses before suggesting the textile pattern", "Use a soft side-plane shadow to describe the cheek", "Vary the contour: crisp at the face, softer along the shoulder"],
      watercolor: ["Aged monochrome: Raw Sienna + Ultramarine in transparent layers", "Keep the headwrap lighter than the hair mass", "Suggest a few floral marks, then let the rest dissolve"],
    },
  },
  {
    slug: "helena-hill-weed-portrait",
    title: "Helena Hill Weed, Harris & Ewing Studio Portrait",
    description: "A public-domain early-20th-century full-length studio portrait in a light dress, seated with hands in her lap; useful for proportion and fabric-fold studies.",
    file: "pd-helena-hill-weed.jpg", width: 1901, height: 2772,
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["public-domain", "vintage", "studio", "seated", "white-dress", "proportions"], credit: "Harris & Ewing · Wikimedia Commons (Public domain)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Harris_%26_Ewing_-_Helena_Hill_Weed.jpg",
    notes: {
      focus: "A full seated figure with a pale dress against a patterned studio backdrop. Use the chair, lap and floor as structural horizontals.",
      landmarks: ["Head-to-body scale: the seated pose compresses the apparent torso length", "The hands rest together in the lap and form a small dark accent", "The skirt drapes from the waist in broad vertical folds"],
      pencil: ["Lay in the chair and figure envelope with light straight lines", "Separate the white dress from the backdrop through value shifts, not outlines", "Use long, directional strokes for the skirt folds"],
      watercolor: ["Reserve the brightest dress areas as paper", "Use pale Yellow Ochre and cool gray washes for fold shadows", "Keep the background one value quieter than the figure"],
    },
  },
  {
    slug: "lucretia-mott-vintage",
    title: "Lucretia Mott, Frederick Gutekunst Portrait",
    description: "A public-domain 19th-century studio portrait of Lucretia Mott in a lace cap and high-collared dress, with a calm frontal expression and delicate age lines.",
    file: "pd-lucretia-mott.jpg", width: 1699, height: 2416,
    category: "face", shot: "head-shoulders", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "senior", difficulty: "intermediate",
    mediums: ["pencil"], tags: ["public-domain", "vintage", "19th-century", "senior", "lace-cap", "historical"], credit: "Frederick Gutekunst · Wikimedia Commons (Public domain)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Lucretia_Mott,_signed_photo,_by_F._Gutekunst.jpg",
    notes: {
      focus: "A frontal 19th-century portrait with an oval vignette. Study the calm expression and the soft transitions around the mouth and eyes.",
      landmarks: ["The brow and eye sockets remain visible beneath the cap", "Age lines gather around the eyes and mouth but follow the underlying forms", "The high collar creates a dark frame beneath the jaw"],
      pencil: ["Keep the oval vignette edge light and clean", "Build the face with soft graphite halftones before adding fine wrinkles", "Use small, crisp accents for the eyes and lace pattern"],
      watercolor: ["Sepia wash: Burnt Sienna diluted with a touch of Ultramarine", "Reserve the cap highlights as paper", "Use one darker glaze under the chin and along the collar"],
    },
  },
  {
    slug: "baron-de-meyer-archival",
    title: "Adolph de Meyer, Woman in Profile, c. 1920",
    description: "A public-domain early studio photograph of a woman turned away, in an ornate wrap against a patterned backdrop; a silhouette and drapery study.",
    file: "pd-baron-de-meyer-woman.jpg", width: 1920, height: 2466,
    category: "face", shot: "head-shoulders", angle: "lost-profile", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    mediums: ["pencil"], tags: ["public-domain", "archival", "1920s", "profile", "headwrap", "pattern"], credit: "Adolph de Meyer · Wikimedia Commons (Public domain)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Baron_de_Meyer,_Portrait_of_a_woman,_1920-1930.jpg",
    notes: {
      focus: "The face turns away; the back of the head, ear, shoulder and patterned wrap carry the composition.",
      landmarks: ["Locate the nose and chin edge before the hidden eye", "The ear is partly concealed by the wrap", "The shoulder dissolves into the patterned background"],
      pencil: ["Start with silhouette and negative spaces", "Group the textile into broad light and dark patterns", "Keep the face contour crisp and the shoulder edge soft"],
      watercolor: ["Use a restrained sepia neutral: Raw Sienna + Ultramarine", "Suggest only a few floral marks in the backdrop", "Leave the wrap's light planes largely untouched"],
    },
  },
  {
    slug: "helena-hill-weed-archival",
    title: "Helena Hill Weed, Harris & Ewing Studio Portrait",
    description: "A public-domain early-20th-century full-length studio portrait in a light dress, seated with hands in her lap; useful for proportion and fabric-fold studies.",
    file: "pd-helena-hill-weed.jpg", width: 1901, height: 2772,
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["public-domain", "archival", "studio", "seated", "white-dress", "proportions"], credit: "Harris & Ewing · Wikimedia Commons (Public domain)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Harris_%26_Ewing_-_Helena_Hill_Weed.jpg",
    notes: {
      focus: "A full seated figure in a pale dress. Use the chair, lap and floor as structural horizontals; simplify the backdrop.",
      landmarks: ["The hands gather in the lap as one small accent", "The skirt falls from the waist in broad folds", "The chair and floor define the seated weight"],
      pencil: ["Lay in the full figure envelope with light straight lines", "Separate dress and backdrop with value rather than outline", "Use long directional strokes for the skirt"],
      watercolor: ["Reserve the brightest dress areas as paper", "Use pale Yellow Ochre and cool gray for fold shadows", "Keep the backdrop quieter than the figure"],
    },
  },
  {
    slug: "lucretia-mott-archival",
    title: "Lucretia Mott, Frederick Gutekunst Portrait",
    description: "A public-domain 19th-century studio portrait of Lucretia Mott in a lace cap and high-collared dress; a study in age, soft light and an oval vignette.",
    file: "pd-lucretia-mott.jpg", width: 1699, height: 2416,
    category: "face", shot: "head-shoulders", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "senior", difficulty: "intermediate",
    mediums: ["pencil"], tags: ["public-domain", "archival", "19th-century", "senior", "lace-cap", "historical"], credit: "Frederick Gutekunst · Wikimedia Commons (Public domain)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Lucretia_Mott,_signed_photo,_by_F._Gutekunst.jpg",
    notes: {
      focus: "A calm frontal portrait with delicate age lines. The oval vignette frames a soft value range rather than a hard studio background.",
      landmarks: ["The cap leaves the brow and eye sockets visible", "Age lines gather around the eyes and mouth but follow the forms", "The collar frames the underside of the jaw"],
      pencil: ["Build soft halftones before adding fine wrinkles", "Keep the oval edge light and controlled", "Reserve the eyes as the darkest facial accents"],
      watercolor: ["Sepia wash: Burnt Sienna with a touch of Ultramarine", "Reserve the cap highlights as paper", "Use a darker glaze under the chin and at the collar"],
    },
  },
  {
    slug: "baron-de-meyer-archival",
    title: "Adolph de Meyer, Woman in Profile, c. 1920",
    description: "A public-domain early studio photograph of a woman turned away, in an ornate wrap against a patterned backdrop; a silhouette and drapery study.",
    file: "pd-baron-de-meyer-woman.jpg", width: 1920, height: 2466,
    category: "face", shot: "head-shoulders", angle: "lost-profile", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    mediums: ["pencil"], tags: ["public-domain", "archival", "1920s", "profile", "headwrap", "pattern"], credit: "Adolph de Meyer · Wikimedia Commons (Public domain)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Baron_de_Meyer,_Portrait_of_a_woman,_1920-1930.jpg",
    notes: {
      focus: "The face turns away; the back of the head, ear, shoulder and patterned wrap carry the composition.",
      landmarks: ["Locate the nose and chin edge before the hidden eye", "The ear is partly concealed by the wrap", "The shoulder dissolves into the patterned background"],
      pencil: ["Start with silhouette and negative spaces", "Group the textile into broad light and dark patterns", "Keep the face contour crisp and the shoulder edge soft"],
      watercolor: ["Sepia neutral: Raw Sienna + Ultramarine", "Suggest only a few floral marks", "Leave the wrap's light planes largely untouched"],
    },
  },
  {
    slug: "helena-hill-weed-archival",
    title: "Helena Hill Weed, Harris & Ewing Studio Portrait",
    description: "A public-domain early-20th-century full-length studio portrait in a light dress, seated with hands in her lap; useful for proportion and fabric folds.",
    file: "pd-helena-hill-weed.jpg", width: 1901, height: 2772,
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["public-domain", "archival", "studio", "seated", "white-dress", "proportions"], credit: "Harris & Ewing · Wikimedia Commons (Public domain)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Harris_%26_Ewing_-_Helena_Hill_Weed.jpg",
    notes: {
      focus: "A full seated figure in a pale dress. Use the chair, lap and floor as structural horizontals; simplify the backdrop.",
      landmarks: ["The hands gather in the lap", "The skirt falls from the waist in broad folds", "The chair and floor define seated weight"],
      pencil: ["Lay in the figure envelope with light straight lines", "Separate dress and backdrop through value shifts", "Use long directional strokes for the skirt"],
      watercolor: ["Reserve the brightest dress areas as paper", "Use pale Yellow Ochre and cool gray for fold shadows", "Keep the backdrop quieter than the figure"],
    },
  },
  {
    slug: "lucretia-mott-archival",
    title: "Lucretia Mott, Frederick Gutekunst Portrait",
    description: "A public-domain 19th-century studio portrait of Lucretia Mott in a lace cap and high-collared dress; a study in age, soft light and an oval vignette.",
    file: "pd-lucretia-mott.jpg", width: 1699, height: 2416,
    category: "face", shot: "head-shoulders", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "senior", difficulty: "intermediate",
    mediums: ["pencil"], tags: ["public-domain", "archival", "19th-century", "senior", "lace-cap", "historical"], credit: "Frederick Gutekunst · Wikimedia Commons (Public domain)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Lucretia_Mott,_signed_photo,_by_F._Gutekunst.jpg",
    notes: {
      focus: "A calm frontal portrait with delicate age lines. The oval vignette frames a soft value range rather than a hard studio background.",
      landmarks: ["The cap leaves the brow and sockets visible", "Age lines follow the underlying facial forms", "The collar frames the underside of the jaw"],
      pencil: ["Build soft halftones before fine wrinkles", "Keep the oval edge light and controlled", "Reserve the eyes as darkest facial accents"],
      watercolor: ["Sepia wash: Burnt Sienna with a touch of Ultramarine", "Reserve cap highlights as paper", "Add a darker glaze beneath the chin and at the collar"],
    },
  },
];

const paletteMap = palettes as Record<string, string[]>;

const dimMap = dims as Record<string, number[]>;

export function seedRows() {
  const rows = [...SEED_REFS, ...makeAiPeopleReferences(), ...makeExtendedReferences(), ...makeMastersReferences(), ...makeDiverseReferences(), ...makeReplacementReferences(), ...makeInterpretationReferences(), ...makeRareArchiveReferences(), ...makePaintedPoseReferences(), ...makeShowpieceReferences(), ...makeWorldFaceReferences(), ...makeTurnaroundReferences(), ...makeMyPickReferences(), ...makeStudySetReferences(), ...makePrabhakarReferences(), ...makeAngleStudyReferences(), ...makeRoundTwoStudyReferences(), ...makeArtStudentReferences()].map((r, i) => ({
    slug: r.slug,
    title: r.title,
    description: r.description,
    src: `/refs/${r.file}`,
    // The stored file is the authority on size; the seed's own numbers cover missing files.
    width: dimMap[r.file]?.[0] ?? r.width,
    height: dimMap[r.file]?.[1] ?? r.height,
    category: r.category,
    shot: r.shot,
    angle: r.angle,
    lighting: r.lighting,
    gender: r.gender,
    ageGroup: r.ageGroup,
    difficulty: r.difficulty,
    mediums: r.mediums,
    tags: r.tags,
    palette: paletteMap[r.file] ?? [],
    notes: r.notes,
    credit: r.credit,
    creditUrl: r.creditUrl ?? null,
    featured: (r as { featured?: boolean }).featured ?? false,
    source: "seed",
    sortOrder: i + 1,
  }));
  // A seed row can be repeated while merging curated collections. Keep the latest
  // copy of each slug so one INSERT ... ON CONFLICT cannot target a row twice.
  const unique = new Map<string, (typeof rows)[number]>();
  for (const row of rows) unique.set(row.slug, row);
  return [...unique.values()];
}
