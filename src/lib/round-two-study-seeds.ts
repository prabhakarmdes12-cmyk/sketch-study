import dims from "./ref-dims.json";
import { defaultNotes } from "./taxonomy";

/**
 * Round-two studies made for this atelier: invented people, every one dressed.
 * The painting-style set follows the red-hair reference (pose, gold chair and dark teal
 * wall; no copy of any artwork). The pose set takes pose and angle from the owner's
 * photographs only; each figure is an invented person, not a likeness of anyone pictured.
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
};

const both = ["pencil", "watercolor"];
const AI = "Graphite & Wash study model (AI-generated)";
const dimMap = dims as Record<string, number[]>;

const drafts: Draft[] = [
  {
    slug: "painted-red-hair-look-back", title: "Look Back in Green Velvet",
    description: "A copper-haired woman in a dark green velvet off-shoulder dress turns to look over her shoulder on a gold chair before a dark teal wall, candlelight at the left.",
    file: "painted-red-hair-look-back.jpg", category: "figure", shot: "half-body", angle: "three-quarter", lighting: "warm-ambient", difficulty: "advanced",
    tags: ["round-two", "painting-style", "red-hair", "look-back", "velvet", "gold-chair", "teal-wall", "candlelight"],
    focus: "A turned head over a bare shoulder: the neck and the shoulder blade carry the twist, so draw them before the hair.",
    landmarks: ["The shoulder line drops into the velvet neckline", "The gold chair frame crosses behind the hip", "Candle glow lights one side of the face and hair"],
  },
  {
    slug: "painted-red-hair-front", title: "Seated Front in Green Velvet",
    description: "The same copper-haired woman sits square to the viewer in the dark green velvet dress, a calm gaze, the gold chair and a gilt mirror behind her.",
    file: "painted-red-hair-front.jpg", category: "face", shot: "half-body", angle: "front", lighting: "warm-ambient", difficulty: "intermediate",
    tags: ["round-two", "painting-style", "red-hair", "front", "velvet", "gilt-mirror", "teal-wall", "direct-gaze"],
    focus: "Symmetry first: the centre line through the nose and the neckline makes the whole figure stand.",
    landmarks: ["The neckline's V centres under the chin", "The mirror frame repeats the curve of the hair", "The velvet's sheen sits on the upper arm and the bodice"],
  },
  {
    slug: "painted-red-hair-profile", title: "Profile with Lifted Chin in Green Velvet",
    description: "The copper-haired woman turns to a right-facing profile, chin lifted, in the dark green velvet dress before the gilt mirror and candles.",
    file: "painted-red-hair-profile.jpg", category: "face", shot: "half-body", angle: "profile", lighting: "warm-ambient", difficulty: "advanced",
    tags: ["round-two", "painting-style", "red-hair", "profile", "velvet", "gilt-mirror", "candlelight"],
    focus: "A profile is an outline: the nose, lip and chin should read as one line of light against the dark wall.",
    landmarks: ["The chin lifts from the throat in a single curve", "The hair mass sits behind the ear as one dark value", "Candle light touches the brow and the cheek"],
  },
  {
    slug: "pose-chin-on-hand-dark", title: "Chin on Hand on a Dark Stool",
    description: "A woman with dark wavy hair pinned loosely sits forward on a dark stool, chin resting on the back of one hand, in a fitted sleeveless dark teal top.",
    file: "pose-chin-on-hand-dark.jpg", category: "figure", shot: "half-body", angle: "front", lighting: "dramatic", difficulty: "intermediate",
    tags: ["round-two", "pose", "chin-on-hand", "seated", "dark-teal", "sleeveless", "dark-background", "direct-gaze"],
    focus: "The hand is the hinge: it tips the head and turns the shoulder toward the light.",
    landmarks: ["The fingers curl under the jaw, not on the cheek bone", "The top's strap runs over the shoulder in one clean line", "The stool edge is a faint shape below the arm"],
  },
  {
    slug: "pose-hand-in-hair-teal", title: "Hand in Hair, Glancing Back in Teal",
    description: "A woman with long brown hair raises one hand into her hair and glances back over her shoulder, in a fitted long-sleeved dark teal top against a soft warm interior.",
    file: "pose-hand-in-hair-teal.jpg", category: "figure", shot: "half-body", angle: "three-quarter", lighting: "warm-ambient", difficulty: "intermediate",
    tags: ["round-two", "pose", "hand-in-hair", "look-back", "dark-teal", "long-sleeves", "window-light"],
    focus: "The raised arm opens the torso; keep the sleeve as one smooth tube from wrist to shoulder.",
    landmarks: ["The arm crosses above the head and returns down the sleeve", "The hair falls in a single warm mass across the shoulder", "The background stays soft and warm"],
  },
  {
    slug: "pose-legs-crossed-teal", title: "Legs Crossed on a Dark Stand in Teal",
    description: "A woman in a fitted long-sleeved dark teal knit dress sits on a dark stand with her legs crossed at the knee, one hand on her calf and the other at her hair.",
    file: "pose-legs-crossed-teal.jpg", category: "figure", shot: "full-body", angle: "three-quarter", lighting: "dramatic", difficulty: "advanced",
    tags: ["round-two", "pose", "legs-crossed", "seated", "dark-teal", "knit-dress", "dark-background", "look-back"],
    focus: "Crossed legs make interlocking triangles: find the top knee first and build the rest from it.",
    landmarks: ["The top knee is the highest point of the lower body", "The hand on the calf closes the lower triangle", "The arm raised to the hair opens the upper half"],
  },
  {
    slug: "pose-lying-fairy-lights", title: "Lying Back on Fur with Fairy Lights",
    description: "A woman with short dark hair lies back on white fur, warm fairy lights draped over her arm and shoulder, eyes turned up toward the camera, in a cream camisole and knit cardigan.",
    file: "pose-lying-fairy-lights.jpg", category: "figure", shot: "half-body", angle: "three-quarter", lighting: "soft-studio", difficulty: "advanced",
    tags: ["round-two", "pose", "lying", "fairy-lights", "white-fur", "cream-camisole", "high-key", "soft-focus"],
    focus: "A reclining body foreshortens fast: the far shoulder and the head are the first two shapes to get right.",
    landmarks: ["The bright lights form a second, scattered set of highlights", "The far arm rests across the fur as one soft diagonal", "The face stays sharpest; the body falls off into the fur"],
  },
  {
    slug: "pose-seated-floor-lehenga", title: "Seated on the Floor in a Sage Lehenga",
    description: "A woman sits on a dark floor, her sage-green lehenga spread in a wide skirt with small embroidered dots, hands folded in her lap, looking into the lens.",
    file: "pose-seated-floor-lehenga.jpg", category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["round-two", "pose", "seated", "floor", "lehenga", "sage-green", "embroidered-dots", "dark-background", "direct-gaze"],
    focus: "The skirt is the setting: draw its outline as a wide ellipse before the body inside it.",
    landmarks: ["The skirt's edge makes a low, wide oval around the figure", "Small embroidered dots repeat in an even grid; suggest rather than count", "Folded hands sit at the centre of the skirt's top line"],
  },
  {
    slug: "pose-arm-to-hair-white-wall", title: "Arm to Hair Against a White Wall in Shadow",
    description: "A woman with long dark curly hair leans on a white plaster wall, one arm raised to her head, in a loose white off-shoulder top and dark jeans, striped blind shadows across her.",
    file: "pose-arm-to-hair-white-wall.jpg", category: "figure", shot: "half-body", angle: "three-quarter", lighting: "hard-sun", difficulty: "intermediate",
    tags: ["round-two", "pose", "arm-raised", "white-wall", "shadow", "off-shoulder", "white-top", "curly-hair", "daylight"],
    focus: "Shadows are shapes: stripes cross the arm and the wall, so map them as they fall rather than as folds.",
    landmarks: ["Stripes cross the arm at a steady angle", "The off-shoulder neckline is one long soft curve", "Curly hair is a dark mass against the bright wall"],
  },
  {
    slug: "pose-kneeling-fur", title: "Kneeling on White Fur in a Grey Sweater",
    description: "A woman with a short dark bob kneels on white fur in front of a window, hands folded at her knees, in an oversized grey knit sweater, looking straight at the camera.",
    file: "pose-kneeling-fur.jpg", category: "figure", shot: "half-body", angle: "front", lighting: "soft-studio", difficulty: "beginner",
    tags: ["round-two", "pose", "kneeling", "white-fur", "grey-sweater", "bob", "window-light", "high-key", "direct-gaze"],
    focus: "Value separation: the grey sweater sits darker than the white fur, so separate them by value, not outline.",
    landmarks: ["The sweater's sleeves fall in soft vertical folds", "Folded hands rest on the knees and close the lower mass", "The window light is a bright band behind the head"],
  },
];

/** The ten round-two studies as library rows, credited as AI-generated study models. */
export function makeRoundTwoStudyReferences() {
  return drafts.map(({ focus, landmarks, ...ref }) => {
    const d = defaultNotes(ref.lighting, ref.category);
    return {
      ...ref,
      gender: "woman",
      ageGroup: "young-adult",
      width: dimMap[ref.file]?.[0] ?? 1024,
      height: dimMap[ref.file]?.[1] ?? 1024,
      mediums: both,
      credit: AI,
      creditUrl: null as string | null,
      notes: { focus, landmarks, pencil: d.pencil, watercolor: d.watercolor },
    };
  });
}
