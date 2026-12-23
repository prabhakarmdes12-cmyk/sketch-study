import dims from "./ref-dims.json";
import { defaultNotes } from "./taxonomy";

/**
 * Original AI-generated turnarounds laid out like the plain "digitals" in a model's portfolio:
 * fitted clothes, hair off the face, relaxed stance, even light, plain wall. None shows a real person.
 * Check every new sheet for repeated views, a head that turns the wrong way and arms that swap sides.
 */
type TurnaroundDraft = {
  name: string;
  title: string;
  description: string;
  view: [frame: "head" | "half" | "full", lighting: "window" | "soft-studio" | "warm-ambient", difficulty: "beginner" | "intermediate" | "advanced"];
  gender?: "man";
  senior?: boolean;
  tags: string[];
  focus: string;
  landmarks: string[];
  watercolor: string[];
};

const drafts: TurnaroundDraft[] = [
  {
    name: "ngozi", title: "Ngozi: Full-Length Turnaround",
    description: "A tall Nigerian model with cropped hair, in a black tank top and black jeans, seen in five views from front to back.",
    view: ["full", "soft-studio", "beginner"], tags: ["deep-skin-tone", "short-hair", "standing", "slender"],
    focus: "Rule lines for the crown, chin, waist, fingertips and soles across the page. Every figure has to touch all five.",
    landmarks: ["She is a little under eight heads tall", "The fingertips reach mid-thigh in every view", "From the side the chest and the seat push out in opposite directions"],
    watercolor: ["Skin: Burnt Sienna + Ultramarine, warmer on the shoulders", "Black clothes: mix Ultramarine + Burnt Umber, so the folds still show", "Leave the grey wall as one thin wash"],
  },
  {
    name: "maithili", title: "Maithili: Cotton Sari Turnaround",
    description: "A rust-red handloom sari with a cream border, turned from front to back so you can see how the drape really works.",
    view: ["full", "soft-studio", "advanced"], tags: ["indian", "sari", "drapery", "bun", "standing", "red"],
    focus: "Follow the cream border as one ribbon. It crosses the chest, goes over the left shoulder and hangs down the back.",
    landmarks: ["The front pleats start at the waist and fan out to the feet", "The loose end stops near the knees", "From behind, the blouse back shows on the side without the drape"],
    watercolor: ["Sari: Light Red + Burnt Sienna, with a little Ultramarine in the folds", "Border and blouse: leave paper white, then add thin Raw Sienna", "Darken only the deep gaps between pleats"],
  },
  {
    name: "hana", title: "Hana: Head Turnaround, Low Bun",
    description: "A Korean model with smooth black hair in a low bun, bare skin and a black tank top, in five head views.",
    view: ["head", "soft-studio", "beginner"], tags: ["bun", "black-hair", "bare-skin", "neck"],
    focus: "Smooth hair shows the true skull. Draw each head as an egg first and see how it gets deeper towards the profile.",
    landmarks: ["The ear stays level with the eyes and nose while the face turns away", "The bun sits at ear height or just below", "The neck slopes forward in profile and stands straight from the front"],
    watercolor: ["Skin: Raw Sienna + a touch of Quinacridone Rose, very thin", "Hair: one dark shape, with lifted highlights along the crown", "Let the black top fade out near the lower edge"],
  },
  {
    name: "aoife", title: "Aoife: Head Turnaround, Copper Hair",
    description: "An Irish model with thick freckles and copper waves in a loose ponytail, in five head views on sage green.",
    view: ["head", "window", "intermediate"], tags: ["freckles", "red-hair", "ponytail", "wavy-hair", "green-background"],
    focus: "Freckles follow the form. They crowd together where the cheek and nose turn away from us.",
    landmarks: ["The ponytail is tied level with the mouth", "Loose strands soften the hairline in every view", "From behind, the hair pulls towards the tie like spokes"],
    watercolor: ["Hair: Burnt Sienna + Quinacridone Gold, darker near the tie", "Freckles: drop pale Burnt Sienna on slightly damp skin", "The green wall makes the red hair glow, so keep it grey and quiet"],
  },
  {
    name: "luiza", title: "Luiza: Full-Length Turnaround, Curvy Figure",
    description: "A plus-size Brazilian model in an olive top and leggings, with her curls tied high, in five standing views.",
    view: ["full", "soft-studio", "beginner"], tags: ["plus-size", "curvy", "curly-hair", "standing", "body-type"],
    focus: "Build her from soft, overlapping forms. Show weight with curves that wrap round the body, not with a thicker outline.",
    landmarks: ["The hips are the widest point in the front and back views", "In profile the belly and the seat balance each other", "The fourth view turns the other way, so mirror your construction lines"],
    watercolor: ["Olive clothes: Sap Green + Burnt Sienna, one flat wash first", "Skin: Raw Sienna + Light Red", "Add a second olive layer only under the bust, the belly and between the legs"],
  },
  {
    name: "selam", title: "Selam: Head Turnaround, Cornrows",
    description: "An Ethiopian model with cornrows gathered in a braided knot and gold hoops, in five head views on terracotta.",
    view: ["head", "window", "advanced"], tags: ["braids", "cornrows", "deep-skin-tone", "earrings", "warm-palette"],
    focus: "The braids are contour lines for the skull. Draw the partings first and the plaits last.",
    landmarks: ["Every braid runs from the hairline to the knot", "The hoop hangs straight down whichever way the head turns", "The knot covers the base of the skull from behind"],
    watercolor: ["Wall: Burnt Sienna + Light Red, laid first", "Skin: the same mix with more Raw Sienna, so face and wall belong together", "White top: shadows of thin Cobalt + Burnt Sienna"],
  },
  {
    name: "arjun", title: "Arjun: Full-Length Turnaround",
    description: "A South Indian model with a short beard, in a white T-shirt and blue jeans, seen in five views from front to back.",
    view: ["full", "soft-studio", "beginner"], gender: "man", tags: ["indian", "beard", "standing", "white-shirt", "denim"],
    focus: "The T-shirt hem cuts the figure close to half its height. Use it to check your proportions in all five views.",
    landmarks: ["The shoulders are the widest point from the front and narrow by half in profile", "The arms hang slightly bent, with the hands below the hem", "From behind, the seat pockets show the tilt of the hips"],
    watercolor: ["T-shirt: leave the paper white and paint only cool grey folds", "Jeans: Indigo, lifted on the thighs while damp", "The grey wall makes the white read, so paint it early"],
  },
  {
    name: "mirei", title: "Mirei: Ballet Pose Turnaround",
    description: "A Japanese dancer holds one pose with a curved arm overhead, seen from the front, the side and behind in soft window light.",
    view: ["full", "window", "advanced"], tags: ["dancer", "ballet", "bun", "gesture", "sheer-fabric", "three-view"],
    focus: "It is one pose seen three times. Mark the raised hand, waist and pointed toe first, then check them against each other.",
    landmarks: ["Her right arm is raised and her left foot is pointed in every view", "The supporting foot sits under the head", "The raised hand is level across all three figures"],
    watercolor: ["Skirt: one thin grey wash over the legs, darker where the cloth overlaps", "Tights and shoes: diluted Quinacridone Rose + Raw Sienna", "Wall: Cobalt + a little Burnt Sienna, paler near the window"],
  },
  {
    name: "ingrid", title: "Ingrid: Head Turnaround, Silver Bob",
    description: "A Norwegian model in her sixties with a silver bob and a charcoal roll-neck, in five head views against deep blue.",
    view: ["head", "window", "intermediate"], senior: true, tags: ["silver-hair", "bob", "wrinkles", "knitwear", "blue-background"],
    focus: "Treat the bob as a solid bell. The hem is a curve that you see from slightly different sides as the head turns.",
    landmarks: ["The hem of the hair sits near chin level", "The lines beside the mouth shorten as the face turns away", "The fourth view turns the other way, so the profile edge is on the right"],
    watercolor: ["Hair: mostly bare paper, with cool grey under the hem", "Wall: Indigo + Burnt Umber, painted up to the hair", "Skin: thin Raw Sienna + Rose, with soft violet in the creases"],
  },
  {
    name: "salma", title: "Salma: Half-Body Turnaround, Long Curls",
    description: "A Moroccan model with waist-length curls, in a cream ribbed top and tan trousers, in five views to the thigh.",
    view: ["half", "warm-ambient", "intermediate"], tags: ["curly-hair", "long-hair", "moroccan", "neutral-tones", "ribbed-knit"],
    focus: "The hair is a large triangle that swings behind her as she turns. Place that shape before the shoulders.",
    landmarks: ["The ribs of the top bend round the chest and arm", "The waistband is level in all five views", "From behind, the hair hides the neck and most of the back"],
    watercolor: ["Hair: Burnt Umber + Indigo, with a few warm curls at the edge", "Cream top: bare paper, with Raw Sienna in the shadows", "Trousers and wall: Yellow Ochre + Burnt Umber in two strengths"],
  },
];

const dimMap = dims as Record<string, number[]>;
const FRAME_TAGS = { head: "head-turnaround", half: "half-body-turnaround", full: "full-body" };

export function makeTurnaroundReferences() {
  return drafts.map(({ name, view: [frame, lighting, difficulty], gender = "woman", senior, tags, focus, landmarks, watercolor, ...ref }) => {
    const file = `turn-${name}.jpg`;
    const [width, height] = dimMap[file] ?? [1280, 720];
    return {
      ...ref,
      slug: `turnaround-${name}`,
      file,
      width,
      height,
      category: "turnaround",
      shot: "sheet",
      angle: "multi",
      lighting,
      gender,
      ageGroup: senior ? "senior" : "adult",
      difficulty,
      mediums: ["pencil", "watercolor"],
      tags: ["model-turnaround", "turnaround", "proportions", "ai-generated", FRAME_TAGS[frame], ...tags],
      credit: "Graphite & Wash study model (AI-generated)",
      // Generated here, so there is no source page to link.
      creditUrl: null,
      featured: true,
      notes: { focus, landmarks, pencil: ["Rule the shared level lines across the whole sheet with 2H", ...defaultNotes(lighting, "turnaround").pencil.slice(1)], watercolor },
    };
  });
}
