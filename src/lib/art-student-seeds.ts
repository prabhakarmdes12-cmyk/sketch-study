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

export function makeArtStudentReferences(): SeedRef[] {
  return rows(HAND_EAR_ROWS);
}
