import type { SeedRef } from "./seed-data";
import dims from "./ref-dims.json";

/**
 * Art-student gap references: hands and ears first, then the other gaps (male heads, ages, angles,
 * expressions, lighting and glasses) as they are added. Each is an AI-generated study reference:
 * no real person is named or shown, and each carries the shared AI credit and an `ai-generated` tag.
 */
const AI = "Graphite & Wash study model (AI-generated)";
const both = ["pencil", "watercolor"];

type Row = [file: string, title: string, description: string, category: string, gender: string, ageGroup: string, shot: string, angle: string, lighting: string, difficulty: string, focus: string, tags: string[]];

const HAND_EAR_ROWS: Row[] = [
  ["art-hand-01-chin-rest.jpg", "Hand on Cheek", "A hand resting against the cheek and jaw, seen three-quarter, in soft window light.", "hands", "none", "adult", "close-up", "three-quarter", "window", "beginner", "The knuckles make a chain of small planes: draw the hand as one mass before the fingers.", ["hands", "gesture"]],
  ["art-hand-02-clasped-chiaroscuro.jpg", "Clasped Hands, Chiaroscuro", "Two hands clasped with interlocking fingers against a black ground, lit hard from the upper left.", "hands", "none", "adult", "close-up", "three-quarter", "dramatic", "advanced", "Most of the drawing is in the darks: find the few lit planes on the backs of the knuckles first.", ["hands", "tendons", "chiaroscuro"]],
  ["art-hand-03-holding-pencil.jpg", "Hand Holding a Pencil", "A hand gripping a pencil, with the fingers foreshortened toward the camera on a pale ground.", "hands", "none", "adult", "close-up", "three-quarter", "soft-studio", "intermediate", "The nail and the knuckle are the anchors: place them before the finger outlines.", ["hands", "foreshortening", "drawing-tool"]],
  ["art-hand-04-teacup-rim-light.jpg", "Hand and Teacup", "A hand holding a white ceramic cup by its handle, with a warm rim light on the fingers.", "hands", "none", "adult", "close-up", "three-quarter", "warm-ambient", "intermediate", "The cup is the brightest value: leave its rim as paper and keep the fingers in the mid-tones.", ["hands", "still-life", "rim-light"]],
  ["art-hand-05-elderly-veins.jpg", "Weathered Hand, Veins and Knuckles", "An older hand lying flat, with prominent veins, large knuckles and fine skin wrinkles, lit from the side.", "hands", "none", "senior", "close-up", "front", "dramatic", "advanced", "The veins and wrinkles are the map of the form: follow them across the back of the hand, not round the edge.", ["hands", "age", "veins"]],
  ["art-hand-06-open-palm-foreshortened.jpg", "Open Palm, Foreshortened", "An open palm raised toward the camera, fingers spread, with the palm large and the fingers receding.", "hands", "none", "adult", "close-up", "front", "soft-studio", "beginner", "Foreshortening makes the palm bigger than the fingers: check the scale of the middle finger against the wrist.", ["hands", "foreshortening", "perspective"]],
  ["art-hand-07-pianist-motion.jpg", "Pianist's Hands in Motion", "Two hands over a keyboard, fingers curved and tendons visible on the back of the hand, in warm light.", "hands", "none", "adult", "close-up", "three-quarter", "warm-ambient", "advanced", "Draw the line of the arm into the wrist first: the fingers follow that line when the hand moves.", ["hands", "gesture", "motion"]],
  ["art-ear-08-profile-side-light.jpg", "Ear in Profile, Side Light", "A close-up ear in profile under strong side light, showing the helix, antihelix, concha and lobe.", "ears", "none", "adult", "close-up", "profile", "dramatic", "intermediate", "Light the ear from one side: the antihelix and the concha are the two shapes to get right.", ["ears", "anatomy", "profile"]],
  ["art-ear-09-three-quarter-back.jpg", "Ear, Three-Quarter Back", "An ear seen from behind at a three-quarter angle, with hair pulled back and the neck curve below.", "ears", "none", "adult", "close-up", "three-quarter", "window", "intermediate", "From the back the helix curls over the top: draw the outer rim first, then the hollow inside it.", ["ears", "anatomy", "back-view"]],
  ["art-ear-10-hair-tucked-earring.jpg", "Ear with Hair Tucked and Hoop", "An ear with dark hair tucked behind it and a small gold hoop, with a soft shadow on the neck.", "ears", "none", "adult", "close-up", "profile", "soft-studio", "beginner", "The hoop is a small, bright ellipse: draw it as a circle in perspective, then check where its shadow falls.", ["ears", "jewellery", "hair"]],
];

/** Notes for one row. The pencil and watercolour tips are the same plan for every study. */
function notesFor(focus: string, shot: string) {
  const landmarks =
    shot === "close-up"
      ? ["Find the largest shape first, then the edge where it turns away from the light", "Check one measurement against another part of the same form before adding detail", "Keep the darkest value for the one place where the light stops"]
      : ["The eye line sits near the middle of the head", "The shoulders and collar set the width of the figure", "The hands are the smallest and most-checked shapes"];
  return {
    focus,
    landmarks,
    pencil: ["Block the big shapes lightly, then check the proportions before any detail.", "Use the side of the lead for the shadow, and a sharp point for the edges."],
    watercolor: ["Paint the lightest wash first, and leave the highlights as bare paper.", "Add the shadow in one wet wash, then darken the deepest places once it is dry."],
  };
}

function rows(list: Row[]): SeedRef[] {
  return list.map(([file, title, description, category, gender, ageGroup, shot, angle, lighting, difficulty, focus, tags]) => {
    const [width, height] = (dims as Record<string, number[]>)[file] ?? [1248, 832];
    const slug = file.replace(/\.jpg$/, "");
    return {
      slug,
      title,
      description,
      file,
      width,
      height,
      category,
      shot,
      angle,
      lighting,
      gender,
      ageGroup,
      difficulty,
      mediums: both,
      tags: ["ai-generated", "art-student", "fictional", ...tags],
      credit: AI,
      creditUrl: undefined,
      notes: notesFor(focus, shot),
    };
  });
}

const MALE_HEAD_ROWS: Row[] = [
  ["art-male-bald-01-rembrandt-3q.jpg", "Bald Man, Rembrandt Light", "A bald man in three-quarter view, with a triangle of light on the far cheek and a dark shirt.", "face", "man", "adult", "head-shoulders", "three-quarter", "dramatic", "intermediate", "On a bald head the skull is the drawing: find the light on the crown and the shadow edge that wraps round the temple.", ["bald", "cranium", "rembrandt-light"]],
  ["art-male-bald-02-profile-rim.jpg", "Bald Man in Profile, Rim Light", "Strict profile of a bald man, with a crisp rim light along the skull, brow and nose against black.", "face", "man", "adult", "head-shoulders", "profile", "dramatic", "advanced", "On black the rim light is the whole outline: draw the skull curve from crown to nape in one line.", ["bald", "profile", "rim-light"]],
  ["art-female-bald-03-overhead-studio.jpg", "Bald Woman, Overhead Light", "Front view of a bald woman under overhead studio light that models the skull, brow and cheekbones.", "face", "woman", "adult", "head-shoulders", "front", "soft-studio", "beginner", "Overhead light makes the planes flat and clear: block the skull as one oval before the features.", ["bald", "cranium", "overhead-light"]],
  ["art-male-shaved-04-worms-eye.jpg", "Shaved Head, Looking Up", "An older man with a shaved head, photographed from low, looking up under soft overcast light.", "face", "man", "senior", "head-shoulders", "front", "soft-studio", "advanced", "From below the chin and the nostrils dominate: draw the underside of the jaw before the eyes.", ["bald", "low-angle", "foreshortening"]],
  ["art-male-05-brow-square-jaw.jpg", "Brow Ridge and Square Jaw", "A young man in three-quarter view, with a strong brow ridge and a square jaw, in a white shirt.", "face", "man", "young-adult", "head-shoulders", "three-quarter", "soft-studio", "intermediate", "The brow ridge casts the eye socket's shadow: find its edge before the eyelid.", ["brow", "jaw", "structure"]],
  ["art-male-06-full-beard-side.jpg", "Full Beard, Side Light", "A man with a full beard and moustache, lit from one side, with the form shown under the hair.", "face", "man", "adult", "head-shoulders", "three-quarter", "window", "intermediate", "Under a full beard the jaw is hidden: find the cheekbone and the chin edge through the hair mass.", ["beard", "hair", "side-light"]],
  ["art-male-07-stubble-overcast.jpg", "Short Stubble, Flat Light", "Front view of a man with short stubble, in flat overcast light with few shadows.", "face", "man", "adult", "head-shoulders", "front", "soft-studio", "beginner", "Flat light hides the form: use the stubble texture and the small shadows under the nose and lip.", ["stubble", "flat-light"]],
  ["art-male-08-silver-beard-elder.jpg", "Silver Beard, Deep Sockets", "An older man with a silver beard and deep-set eyes, in a tweed jacket, in soft window light.", "face", "man", "senior", "head-shoulders", "three-quarter", "window", "advanced", "Deep sockets and wrinkles are shadows: draw the eye-socket shadow in one value, then the lines within it.", ["age", "beard", "wrinkles"]],
  ["art-male-09-over-shoulder.jpg", "Looking Over the Shoulder", "A man turns his head over his shoulder, so the neck muscle shows clearly, against dark grey.", "face", "man", "adult", "head-shoulders", "three-quarter", "dramatic", "intermediate", "The sternocleidomastoid runs from behind the ear to the collarbone: draw it as a diagonal band, then the jaw above it.", ["neck", "anatomy", "turn"]],
  ["art-male-10-profile-nose-adams.jpg", "Profile, Nose Bridge and Throat", "A man in profile with a prominent nose bridge and a visible Adam's apple, in a high-necked top.", "face", "man", "adult", "head-shoulders", "profile", "soft-studio", "intermediate", "In profile the nose bridge and the throat make the longest edges: place the nose first, then the chin and the throat.", ["profile", "nose", "throat"]],
];

const ELDER_AND_ANGLE_ROWS: Row[] = [
  ["art-elder-woman-01-silver-window.jpg", "Silver Hair, Window Light", "An elderly woman with silver hair in soft window light, showing the folds round the eyes, nose and mouth.", "face", "woman", "senior", "head-shoulders", "three-quarter", "window", "intermediate", "Age is in the folds: draw the fold beside the nose as one soft shadow, not a line.", ["age", "wrinkles", "silver-hair"]],
  ["art-elder-man-02-deep-wrinkles-side.jpg", "Deep Wrinkles, Side Light", "An elderly man lit hard from one side, with deep wrinkles across the forehead and cheeks against black.", "face", "man", "senior", "head-shoulders", "front", "dramatic", "advanced", "Wrinkles follow the form: draw the big creases first, then the small ones inside them.", ["age", "wrinkles", "side-light"]],
  ["art-elder-pair-03-two-heads.jpg", "Two Heads Together", "An elderly couple with their foreheads touching, in soft window light, with two heads to compare at once.", "figure", "none", "senior", "half-body", "three-quarter", "window", "intermediate", "Two heads at one tilt: compare the size and angle of the heads before the features.", ["age", "scale", "pair"]],
  ["art-elder-profile-04-ear-jaw-neck.jpg", "Elder in Profile, Jaw and Neck", "A grey-haired elder in strict profile, showing the ear, jaw and neck with soft skin folds.", "face", "woman", "senior", "head-shoulders", "profile", "soft-studio", "intermediate", "The jaw and neck fold into each other: find the line under the chin first.", ["age", "profile", "neck"]],
  ["art-angle-05-worms-eye-jaw.jpg", "Worm's-Eye, Underside of the Jaw", "An adult head tilted sharply back, seen from below, with the nostrils and underside of the jaw in view.", "face", "man", "adult", "head-shoulders", "front", "soft-studio", "advanced", "From below the nostrils and the jaw underside dominate: block the jaw mass before the features.", ["foreshortening", "low-angle", "jaw"]],
  ["art-angle-06-birds-eye-crown.jpg", "Bird's-Eye, Crown and Brow", "An adult face seen from high above, looking down, with the crown, brow and foreshortened nose in view.", "face", "man", "adult", "head-shoulders", "front", "soft-studio", "advanced", "From above the crown is the largest shape: draw the skull first, then where the brow sits on it.", ["foreshortening", "high-angle", "cranium"]],
  ["art-angle-07-reclining-upside-down.jpg", "Reclining, Head Upside-Down", "An adult lying down with the head upside-down, gravity pulling the cheeks and hair down.", "face", "woman", "adult", "head-shoulders", "front", "dramatic", "advanced", "Upside-down, the chin becomes the top: find the eyes first, then check where the hair falls.", ["foreshortening", "gravity", "upside-down"]],
  ["art-angle-08-back-three-quarter.jpg", "Back Three-Quarter, Cheek Curve", "An adult seen from behind at an extreme three-quarter angle, with the curve of the cheek and the eyelashes in silhouette.", "face", "woman", "adult", "head-shoulders", "lost-profile", "window", "advanced", "From behind the cheek curve is a single edge: draw it from the ear to the corner of the eye.", ["back-view", "profile", "silhouette"]],
  ["art-angle-09-sharp-tilt-shoulder.jpg", "Sharp Tilt to the Shoulder", "An adult with the head tilted sharply toward one shoulder, a dynamic diagonal through the neck.", "face", "woman", "adult", "head-shoulders", "three-quarter", "soft-studio", "intermediate", "Draw the tilt as one line from the crown to the neck before any feature, so the head leans on a clear axis.", ["tilt", "axis", "gesture"]],
  ["art-angle-10-deep-bow.jpg", "Deep Bow, Chin Tucked", "An adult with the head deeply bowed, chin tucked toward the chest and the face foreshortened.", "face", "man", "adult", "head-shoulders", "front", "soft-studio", "advanced", "With the chin tucked, the brow and the top of the head overlap the face: draw the skull first, then the features below it.", ["foreshortening", "bow", "cranium"]],
];

const CHILD_ROWS: Row[] = [
  ["art-child-01-toddler-3q.jpg", "Toddler, Three-Quarter", "A young toddler of about three to five in three-quarter view, with a large round head and soft cheek planes, in a knitted jumper.", "face", "none", "child", "head-shoulders", "three-quarter", "window", "beginner", "A young child's head is large for the body: draw the skull as a full round shape before the small features.", ["child", "proportions", "cranium"]],
  ["art-child-02-laughing-sunlight.jpg", "Laughing Child in Sunlight", "A child of about eight to ten laughing outdoors in warm sunlight, with squinted eyes and raised cheeks.", "figure", "none", "child", "half-body", "three-quarter", "golden-hour", "intermediate", "A laugh changes the whole face: the cheeks lift and the eyes narrow, so draw the mouth and cheeks as one movement.", ["child", "expression", "laugh"]],
  ["art-teen-03-neutral-3q.jpg", "Teenager, Neutral Three-Quarter", "A teenager of about fourteen to sixteen in a neutral three-quarter view, in a dark hooded sweatshirt.", "face", "none", "child", "head-shoulders", "three-quarter", "soft-studio", "intermediate", "Between child and adult the jaw and brow change: find the new angle of the jaw before the features.", ["teen", "jaw", "proportions"]],
  ["art-child-04-reading-looking-down.jpg", "Child Reading at a Window", "A child of about seven to nine, seated at a table by a window and looking down at a picture book.", "figure", "none", "child", "half-body", "three-quarter", "window", "beginner", "Looking down, the top of the head and the brow are the main planes: draw the head tilt before the face.", ["child", "reading", "head-tilt"]],
];

export function makeArtStudentReferences(): SeedRef[] {
  return [...rows(HAND_EAR_ROWS), ...rows(MALE_HEAD_ROWS), ...rows(ELDER_AND_ANGLE_ROWS), ...rows(CHILD_ROWS)];
}
