import dims from "./ref-dims.json";
import { defaultNotes } from "./taxonomy";

/**
 * Head-turn and pose studies made for this atelier: invented people, every one dressed.
 * The head-turn set runs up, level and down, each from three-quarter to profile; the pose
 * studies follow the arms-behind-head, profile, and seated references (pose only, no likeness).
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
  difficulty: string;
  tags: string[];
  focus: string;
  landmarks: string[];
  mediums?: string[];
};

const both = ["pencil", "watercolor"];
const AI = "Graphite & Wash study model (AI-generated)";

const drafts: Draft[] = [
  {
    slug: "angle-head-up-3q", title: "Head Up, Three-Quarter",
    description: "A short-haired woman in a cream ribbed top lifts her chin and turns her eyes to the ceiling, three-quarter view.",
    file: "angle-head-up-3q.jpg", category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", difficulty: "beginner",
    tags: ["angle-study", "head-turn", "up", "three-quarter", "bob", "cream-top", "studio"],
    focus: "A head tilted back changes where the jaw and neck meet: find the underside of the chin first.",
    landmarks: ["The jaw line is a clear shape against the sky of the backdrop", "The throat stretches; draw the neck as one long column", "Eyes look up while the head is still three-quarter"],
  },
  {
    slug: "angle-head-up-profile", title: "Head Up, Profile",
    description: "The same bob, cream top, chin raised to a right-facing profile with eyes on the ceiling.",
    file: "angle-head-up-profile.jpg", category: "face", shot: "head-shoulders", angle: "profile", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["angle-study", "head-turn", "up", "profile", "bob", "cream-top", "studio"],
    focus: "In profile the nose and chin make the outline; get the line of the throat to lead into the chest.",
    landmarks: ["The nose points up and the chin lifts from the throat", "The ear sits well behind the jaw line", "The shoulder drops at the edge of the frame"],
  },
  {
    slug: "angle-level-3q", title: "Level, Three-Quarter",
    description: "A straight-ahead gaze from a short-haired woman in a cream ribbed top, the head turned slightly to the side.",
    file: "angle-level-3q.jpg", category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", difficulty: "beginner",
    tags: ["angle-study", "head-turn", "level", "three-quarter", "bob", "cream-top", "direct-gaze", "studio"],
    focus: "The level head is the reference: every other angle in the sheet is measured against it.",
    landmarks: ["The eye line crosses the face at the middle", "The far cheek narrows into the jaw", "The collar sits level under both shoulders"],
  },
  {
    slug: "angle-level-profile", title: "Level, Profile",
    description: "The bob and cream top turned to a left-facing profile, head level, eyes forward.",
    file: "angle-level-profile.jpg", category: "face", shot: "head-shoulders", angle: "profile", lighting: "soft-studio", difficulty: "beginner",
    tags: ["angle-study", "head-turn", "level", "profile", "bob", "cream-top", "studio"],
    focus: "A profile head is a side view of a skull, a jaw and a neck: block those three before the features.",
    landmarks: ["The brow, nose and lip sit on one slightly curved line", "The ear is set just behind the middle of the head", "The neck meets the collarbone at a clear angle"],
  },
  {
    slug: "angle-head-down-3q", title: "Head Down, Three-Quarter",
    description: "The short-haired woman bows her head, chin tucked, eyes lowered, three-quarter view.",
    file: "angle-head-down-3q.jpg", category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["angle-study", "head-turn", "down", "three-quarter", "bob", "cream-top", "lowered-eyes", "studio"],
    focus: "A bowed head hides the eyes under the brow: draw the lid and the brow mass together.",
    landmarks: ["The top of the head comes forward over the brow", "The chin tucks under and shortens the neck", "The far shoulder rises as the head drops"],
  },
  {
    slug: "angle-head-down-profile", title: "Head Down, Profile",
    description: "The bob and cream top with the head bowed to a right-facing profile, eyes closed.",
    file: "angle-head-down-profile.jpg", category: "face", shot: "head-shoulders", angle: "lost-profile", lighting: "soft-studio", difficulty: "advanced",
    tags: ["angle-study", "head-turn", "down", "profile", "lost-profile", "bob", "cream-top", "eyes-closed", "studio"],
    focus: "Foreshortening: the head shortens as it drops, so the nose and forehead become one soft mass.",
    landmarks: ["The crown is the highest point; the chin is the lowest", "The nape of the neck shows as a deep curve", "Closed lids sit as one line below the brow"],
  },
  {
    slug: "angle-arms-behind-head", title: "Arms Behind the Head",
    description: "A woman with shoulder-length blonde waves in a fitted black sleeveless top raises both arms, hands behind her head, elbows out, against a warm beige wall.",
    file: "angle-arms-behind-head.jpg", category: "figure", shot: "half-body", angle: "front", lighting: "warm-ambient", difficulty: "intermediate",
    tags: ["angle-study", "pose", "arms-up", "hands-behind-head", "blonde", "black-top", "sleeveless", "warm-light", "plaster-wall"],
    focus: "Raised arms open the rib cage and show the armpit, shoulder and collar as one unit.",
    landmarks: ["Elbows point out to the sides and frame the head", "The top's neckline draws a clean horizontal", "The waves fall around the face in two directions"],
  },
  {
    slug: "angle-profile-pink-wrap", title: "Profile in a Pink Wrap Top",
    description: "A woman with long dark wavy hair stands in right-facing profile before a dusty pink curtain, in a pink wrap top and skirt with a thin gold armband, one hand at her hip.",
    file: "angle-profile-pink-wrap.jpg", category: "figure", shot: "full-body", angle: "profile", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["angle-study", "pose", "profile", "standing", "pink", "wrap-top", "gold-armband", "curtain", "long-hair"],
    focus: "A profile stance reads as a single line from the head to the heel; the wrap top bends that line at the waist.",
    landmarks: ["The back curves gently and the hip pushes out on the far side", "The wrap folds cross the bust in a V", "The armband is the one bright gold accent on the arm"],
  },
  {
    slug: "angle-seated-hand-cheek", title: "Seated, Hand on Cheek",
    description: "A woman with shoulder-length dark blue waves in a black off-shoulder top rests her head on one hand, fingers against her cheek, eyes on the lens, on a dark background.",
    file: "angle-seated-hand-cheek.jpg", category: "figure", shot: "half-body", angle: "front", lighting: "dramatic", difficulty: "intermediate",
    tags: ["angle-study", "pose", "seated", "hand-on-cheek", "blue-hair", "black-top", "off-shoulder", "dark", "direct-gaze"],
    focus: "The hand at the cheek is the hinge: it tilts the head and makes the shoulder and arm read as one shape.",
    landmarks: ["Fingers curl around the jaw, not on the cheek bone", "The off-shoulder neckline is a long dark curve", "The blue hair is a value block with the highlights on one side"],
  },
  {
    slug: "angle-front-level", title: "Front, Level",
    description: "The short-haired woman in a cream ribbed top looks straight out, head level, neutral expression.",
    file: "angle-front-level.jpg", category: "face", shot: "head-shoulders", angle: "front", lighting: "soft-studio", difficulty: "beginner",
    tags: ["angle-study", "head-turn", "front", "level", "bob", "cream-top", "direct-gaze", "studio"],
    focus: "The frontal view is the symmetry test: draw the centre line first and check each side against it.",
    landmarks: ["The eyes sit halfway down the head", "The nose base lines up with the centre of the mouth", "Both shoulders sit at the same height"],
  },
  {
    slug: "angle-eyelevel", title: "Eye Level, Three-Quarter",
    description: "A short-haired woman in a cream ribbed top sits three-quarter to the lens, eyes level with the camera and held on the viewer, on a dark grey backdrop.",
    file: "angle-eyelevel.jpg", category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", difficulty: "beginner",
    tags: ["angle-study", "head-turn", "eye-level", "three-quarter", "bob", "cream-top", "direct-gaze", "studio"],
    focus: "At eye level the camera and the eyes share one line: place the eye line first, then turn the head under it.",
    landmarks: ["The eyes sit on one level line across the face", "The body turns less than the head, so the shoulders stay wide", "The collar follows the turn of the neck"],
  },
  {
    slug: "angle-profile-down-dark", title: "Profile, Head Down",
    description: "A dark-haired woman in a charcoal turtleneck, hair pulled back, turns to a right-facing profile with her eyes lowered, on a grey studio backdrop.",
    file: "angle-profile-down-dark.jpg", category: "face", shot: "head-shoulders", angle: "profile", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["angle-study", "head-turn", "down", "profile", "updo", "turtleneck", "studio"],
    focus: "A lowered head shortens the face; keep the jaw line and the back of the neck as one continuous curve.",
    landmarks: ["The brow and nose form the top of the profile line", "The turtleneck rises straight from the shoulders", "The hair mass sits low at the back of the skull"],
  },
  {
    slug: "angle-seated-linen-profile", title: "Seated, Linen Shirt, Three-Quarter",
    description: "A woman in a linen shirt and grey tweed trousers sits on a wooden stool, turned three-quarter, one forearm resting on her knee, on a grey backdrop.",
    file: "angle-seated-linen-profile.jpg", category: "figure", shot: "half-body", angle: "three-quarter", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["angle-study", "pose", "seated", "linen", "tweed", "wooden-stool", "studio"],
    focus: "A seated figure is built from three angles: the seat, the thigh and the back. Block those before the arms.",
    landmarks: ["The thigh and the lower leg form a clear angle at the knee", "The shirt collar lies open and sits level with the shoulders", "The forearm rests on the knee and carries the weight of the pose"],
  },
  {
    slug: "angle-standing-green-dress", title: "Standing, Green Knit Dress, Three-Quarter",
    description: "A long-haired woman in a fitted dark green knit dress stands three-quarter to the lens with one hand on her hip, on a grey studio backdrop.",
    file: "angle-standing-green-dress.jpg", category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["angle-study", "pose", "standing", "knit-dress", "green", "hand-on-hip", "studio"],
    focus: "Full length is a column with a tilt: find the centre line first, then let the hip and shoulder counter-turn.",
    landmarks: ["The shoulders and hips tilt in opposite directions", "The arm at the hip makes a closed triangle with the waist", "The knit hem falls below the knee in one clean line"],
  },
];

/** The fourteen angle studies as library rows, credited as AI-generated study models. */
export function makeAngleStudyReferences() {
  return drafts.map(({ focus, landmarks, mediums, ...ref }) => {
    const d = defaultNotes(ref.lighting, ref.category);
    return {
      ...ref,
      gender: "woman",
      ageGroup: "young-adult",
      width: (dims as Record<string, number[]>)[ref.file]?.[0] ?? 1024,
      height: (dims as Record<string, number[]>)[ref.file]?.[1] ?? 1024,
      mediums: mediums ?? both,
      credit: AI,
      creditUrl: null as string | null,
      notes: { focus, landmarks, pencil: d.pencil, watercolor: d.watercolor },
    };
  });
}
