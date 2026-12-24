import { muse } from "./muse-seeds";
import type { StudyDraft } from "./study-set-drafts";

/**
 * One invented model in many poses, as if she sat for a live painting class: first in the studio,
 * then outdoors. Drawing the same person again and again teaches a likeness better than twenty faces do.
 */
const pose = (name: string) => ({ ...muse(`vesna-${name}`), who: ["woman", "adult"] as ["woman", "adult"] });
const HER = ["red-hair", "braids", "fringe", "freckles"];

export const vesna: StudyDraft[] = [
  {
    ...pose("stool"), title: "Vesna: First Sitting", category: "figure",
    description: "On a stool on the model stand, a woman with long red braids folds her hands in her lap and looks calmly out, in a green linen dress.",
    view: ["full-body", "three-quarter", "window", "beginner"], tags: [...HER, "studio", "seated", "green", "linen", "hands", "direct-gaze", "drapery", "calm"],
    focus: "Start here to learn her face. The fringe makes a straight line across the forehead, so use it to check the tilt of the head.",
    landmarks: ["The folded hands are the middle of the pose", "The braids fall straight and frame the body like two curtains", "The near thigh is shortened because it points toward us"],
  },
  {
    ...pose("standing"), title: "Vesna: Weight on One Leg", category: "figure",
    description: "Standing barefoot on the model stand, one hand on her hip, she looks toward a tall window in a rust-red linen dress.",
    view: ["full-body", "three-quarter", "window", "intermediate"], tags: [...HER, "studio", "standing", "contrapposto", "hand-on-hip", "barefoot", "feet", "linen", "warm-palette", "drapery"],
    focus: "Drop a plumb line from the pit of the neck. It lands on the foot that carries her weight, and the other foot only touches the floor.",
    landmarks: ["The hip is higher on the side that carries the weight", "The bent elbow leaves a clear triangle of background", "Her height is about seven and a half heads"],
  },
  {
    ...pose("chaise"), title: "Vesna: On the Teal Couch", category: "figure",
    description: "She lies along an old velvet couch with her head on one hand, in a cream dress with a wine-red sash.",
    view: ["full-body", "three-quarter", "window", "advanced"], tags: [...HER, "studio", "reclining", "couch", "teal", "barefoot", "feet", "sash", "drapery", "rug", "direct-gaze", "interior"],
    focus: "Find one long wave from the head, over the hip, down to the feet. Draw that wave before any fold or face.",
    landmarks: ["The hip is almost as high as the shoulder", "The arm under the head makes a firm upright post", "The cloth hangs from the knees to the lowest point of the picture"],
  },
  {
    ...pose("chair"), title: "Vesna: Backwards on a Chair", category: "figure",
    description: "She sits the wrong way round on a bentwood chair, chin on her folded arms, in a gray jumper and mustard trousers.",
    view: ["full-body", "front", "window", "beginner"], tags: [...HER, "studio", "seated", "chair", "knitwear", "corduroy", "clogs", "symmetry", "direct-gaze", "smile", "negative-space"],
    focus: "The pose is almost the same on both sides. Draw the shapes of wall between the legs and the chair, and the legs will come out right.",
    landmarks: ["The folded arms make a level bar under the chin", "Both knees sit at the height of the chair seat", "The feet are set wider than the elbows"],
  },
  {
    ...pose("back"), title: "Vesna: Over the Shoulder in Blue",
    description: "Seen from behind in a blue silk robe, she turns her face to the side with lowered eyes, and her braids hang down her back like ropes.",
    view: ["half-body", "profile", "dramatic", "advanced"], tags: [...HER, "studio", "from-behind", "turned-away", "silk", "robe", "blue", "low-key", "dark-background", "hands", "looking-down", "drapery"],
    focus: "One light, one dark side. Paint the robe in three blues, and keep the lightest one for the shoulder and the ridges of the folds.",
    landmarks: ["The face is a clean edge against the dark", "The braids follow the curve of the back", "The hand on the bench is the second light after the face"],
  },
  {
    ...pose("bouquet"), title: "Vesna: Laughing with Roses", category: "figure",
    description: "Cross-legged on a white sheet, she laughs out loud and hugs a basket of roses, thistles and red berries.",
    view: ["full-body", "front", "soft-studio", "intermediate"], tags: [...HER, "studio", "seated", "cross-legged", "laughing", "smile", "teeth", "flowers", "roses", "basket", "pink", "high-key", "shawl", "hands"],
    focus: "In a laugh the cheeks push up and the eyes become curves. Draw the teeth as one light shape and leave out the lines between them.",
    landmarks: ["The knees make the widest line of the picture", "The basket hides the whole waist", "The corners of the mouth are below the outer corners of the eyes"],
  },
  {
    ...pose("meadow"), title: "Vesna: Sun in the Meadow", category: "figure",
    description: "In a golden autumn field she crouches with her arms round her knees and lifts her face to the sun, eyes closed, in a black beret.",
    view: ["full-body", "profile", "hard-sun", "intermediate"], tags: [...HER, "outdoor", "crouching", "meadow", "beret", "autumn", "blue-sky", "knitwear", "pleats", "eyes-closed", "chin-up", "warm-and-cool"],
    focus: "Blue against gold does the work here. Paint the sky and the field as two flat washes and leave her jumper as white paper.",
    landmarks: ["The whole body fits in one egg shape", "The face is level with the tops of the grass and trees", "The skirt pleats all point to the knee"],
  },
  {
    ...pose("wind"), title: "Vesna: Storm Wind", category: "figure",
    description: "On a grassy hill above the sea she stands in profile and holds a green cloak closed, while her braids fly out behind her.",
    view: ["full-body", "profile", "soft-studio", "advanced"], tags: [...HER, "outdoor", "standing", "sea", "storm", "wind", "cloak", "green", "clouds", "movement", "gesture", "landscape"],
    focus: "Everything soft shows the wind: hair, cloak and grass all lean the same way. Put in those lines first with a quick, loose arm.",
    landmarks: ["The horizon crosses her at the waist", "The cloak makes one long triangle down to the grass", "The brightest strip of sky is right behind her"],
  },
  {
    ...pose("blossom"), title: "Vesna: Under the Apple Tree", category: "figure",
    description: "She reaches up to a branch of white blossom and looks into the flowers, with spots of sun on her face and blue blouse.",
    view: ["half-body", "three-quarter", "hard-sun", "advanced"], tags: [...HER, "outdoor", "standing", "blossom", "spring", "dappled-light", "embroidery", "chin-up", "arms-up", "hands", "white-skirt", "green"],
    focus: "Save the white flowers by painting the darks between them. Do the same with the spots of sun on her blouse.",
    landmarks: ["The raised arm goes straight up from the shoulder", "The red belt marks the waist and its tilt", "The skirt is the biggest calm area, so keep it empty"],
  },
  {
    ...pose("river"), title: "Vesna: Wading in Red", category: "figure",
    description: "With the evening sun behind her she steps through a shallow river, lifting a red skirt with both hands.",
    view: ["full-body", "front", "golden-hour", "intermediate"], tags: [...HER, "outdoor", "standing", "walking", "river", "water", "reflection", "red", "rim-light", "looking-down", "hands", "barefoot", "stones"],
    focus: "The red skirt and its broken reflection carry the picture. Paint the reflection a little darker and with wavy edges.",
    landmarks: ["The head hangs forward, so the face looks short", "Both hands sit at the same height beside the hips", "The feet are hidden, so the water line shows where she stands"],
  },
];
