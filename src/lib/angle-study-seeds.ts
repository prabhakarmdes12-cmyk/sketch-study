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
  gender?: string;
  ageGroup?: string;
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
  {
    slug: "angle-front-chin-down", title: "Front, Chin Down",
    description: "A short-haired woman in a cream ribbed high-neck top faces the camera with her chin tucked, eyes looking up from under the brow, on a dark grey backdrop.",
    file: "angle-front-chin-down.jpg", category: "face", shot: "head-shoulders", angle: "front", lighting: "soft-studio", difficulty: "beginner",
    tags: ["angle-study", "head-turn", "bob", "cream-top", "studio", "front", "chin-down", "looking-up", "tuck"],
    focus: "Tucking the chin pulls the brow forward; the eyes sit under a heavier shadow.",
    landmarks: ["The top of the head is closer to the camera than the chin", "The eyes sit lower than the centre line", "The neck shortens and the collar rises to meet the jaw"],
  },
  {
    slug: "angle-front-chin-up", title: "Front, Chin Up",
    description: "A short-haired woman in a cream ribbed high-neck top faces the camera with her chin lifted slightly, eyes forward, on a dark grey backdrop.",
    file: "angle-front-chin-up.jpg", category: "face", shot: "head-shoulders", angle: "front", lighting: "soft-studio", difficulty: "beginner",
    tags: ["angle-study", "head-turn", "bob", "cream-top", "studio", "front", "chin-up", "lift"],
    focus: "A slight lift shows the underside of the jaw without any other turn.",
    landmarks: ["The jaw line is visible under the chin", "The eyes sit above the middle of the head", "The neck lengthens above the collar"],
  },
  {
    slug: "angle-head-tilt-shoulder", title: "Head Tilt to Shoulder",
    description: "A short-haired woman in a cream ribbed top faces the camera with her head leaning over toward one shoulder, a calm expression, on a dark grey backdrop.",
    file: "angle-head-tilt-shoulder.jpg", category: "face", shot: "head-shoulders", angle: "front", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["angle-study", "head-turn", "bob", "cream-top", "studio", "front", "tilt", "roll", "lean"],
    focus: "A roll tilts the whole head; keep the centre line leaning in the same direction as the head.",
    landmarks: ["The eye line slopes toward the leaning shoulder", "The hairline leans with the head", "The collar stays level under both shoulders"],
  },
  {
    slug: "angle-three-quarter-back-left", title: "Three-Quarter Back, Left",
    description: "A short-haired woman in a cream ribbed top is turned away from the camera toward the left edge, the back of the head and the side of the face visible, on a dark grey backdrop.",
    file: "angle-three-quarter-back-left.jpg", category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["angle-study", "head-turn", "bob", "cream-top", "studio", "back-view", "three-quarter", "turn-away"],
    focus: "The ear sits behind the middle of the head; the back of the skull shows as a large shape.",
    landmarks: ["The ear sits on the back half of the head", "The back of the neck shows above the collar", "The jaw turns away from the camera"],
  },
  {
    slug: "angle-three-quarter-back-right", title: "Three-Quarter Back, Right",
    description: "A short-haired woman in a cream ribbed top is turned away from the camera toward the right edge, the back of the head and the side of the face visible, on a dark grey backdrop.",
    file: "angle-three-quarter-back-right.jpg", category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["angle-study", "head-turn", "bob", "cream-top", "studio", "back-view", "three-quarter", "turn-away"],
    focus: "Mirror the left back view to check the symmetry of the skull.",
    landmarks: ["The ear sits on the back half of the head", "The back of the neck shows above the collar", "The shoulders stay broad and level"],
  },
  {
    slug: "angle-three-quarter-high-left", title: "Three-Quarter, High, Left",
    description: "A short-haired woman in a cream ribbed top turns three-quarter to the left, her chin lifted and her eyes looking up toward the upper right, on a dark grey backdrop.",
    file: "angle-three-quarter-high-left.jpg", category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", difficulty: "advanced",
    tags: ["angle-study", "head-turn", "bob", "cream-top", "studio", "three-quarter", "chin-up", "looking-up", "high-angle"],
    focus: "Two movements at once: turn first, then lift. Check the eye line against the turn.",
    landmarks: ["The eye line rises toward the far side", "The jaw line is clear against the backdrop", "The neck lengthens into the collar"],
  },
  {
    slug: "angle-three-quarter-low-right", title: "Three-Quarter, Low, Right",
    description: "A short-haired woman in a cream ribbed top turns three-quarter to the right with her head tipped down and her eyes looking up toward the camera, on a dark grey backdrop.",
    file: "angle-three-quarter-low-right.jpg", category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", difficulty: "advanced",
    tags: ["angle-study", "head-turn", "bob", "cream-top", "studio", "three-quarter", "chin-down", "looking-up", "low-angle"],
    focus: "Tipping down while turning: the eyes must stay on the near side of the nose.",
    landmarks: ["The brow sits forward of the eyes", "The eyes look up from under the lashes", "The collar hides part of the neck"],
  },
  {
    slug: "angle-worms-eye-front", title: "Worm's-Eye, Front",
    description: "A short-haired woman in a cream ribbed high-neck top is photographed from low below, her face tilted sharply up toward the camera, the underside of the jaw visible, on a dark grey backdrop.",
    file: "angle-worms-eye-front.jpg", category: "face", shot: "head-shoulders", angle: "front", lighting: "soft-studio", difficulty: "advanced",
    tags: ["angle-study", "head-turn", "bob", "cream-top", "studio", "front", "worms-eye", "low-angle", "underside"],
    focus: "From below, the chin and jaw dominate; draw the underside of the jaw first.",
    landmarks: ["The underside of the jaw is the largest shape", "The nostrils show from below", "The collar frames the neck from underneath"],
  },
  {
    slug: "angle-back-low", title: "Back, Head Tipped Down",
    description: "A short-haired woman in a plain cream high-neck top is seen from behind, her head tipped slightly down so the crown and nape show, on a dark charcoal backdrop.",
    file: "angle-back-low.jpg", category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", difficulty: "beginner",
    tags: ["angle-study", "head-turn", "bob", "cream-top", "studio", "back-view", "chin-down", "nape"],
    focus: "Tipping the head down shows the top of the skull; the nape is the lower edge of the hair.",
    landmarks: ["The crown of the head is a clear rounded shape", "The nape meets the collar at one line", "The shoulders stay broad and level"],
  },
  {
    slug: "angle-profile-chin-down-left", title: "Profile, Chin Down, Left",
    description: "A short-haired woman in a plain cream high-neck top faces left in profile with her head bowed and her eyes lowered, on a dark charcoal backdrop.",
    file: "angle-profile-chin-down-left.jpg", category: "face", shot: "head-shoulders", angle: "profile", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["angle-study", "head-turn", "bob", "cream-top", "studio", "profile", "chin-down", "looking-down", "left-facing"],
    focus: "A bowed head shortens the profile; keep the brow and nose as one line.",
    landmarks: ["The brow sits forward of the eyes", "The nose and upper lip make a clear angle", "The collar rises to meet the jaw"],
  },
  {
    slug: "angle-profile-chin-up-left", title: "Profile, Chin Up, Left",
    description: "A short-haired woman in a plain cream high-neck top faces left in profile with her chin lifted and her eyes on the upper distance, on a dark charcoal backdrop.",
    file: "angle-profile-chin-up-left.jpg", category: "face", shot: "head-shoulders", angle: "profile", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["angle-study", "head-turn", "bob", "cream-top", "studio", "profile", "chin-up", "looking-up", "left-facing"],
    focus: "A raised chin lengthens the throat; the underside of the jaw is the key shape.",
    landmarks: ["The chin is the highest point of the profile", "The jaw line is a clean shape against the backdrop", "The neck lengthens into the collar"],
  },
  {
    slug: "angle-three-quarter-high-right", title: "Three-Quarter, High, Right",
    description: "A short-haired woman in a plain cream high-neck top turns three-quarter to the right with her chin lifted and her eyes looking up toward the upper left, on a dark charcoal backdrop.",
    file: "angle-three-quarter-high-right.jpg", category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", difficulty: "advanced",
    tags: ["angle-study", "head-turn", "bob", "cream-top", "studio", "three-quarter", "chin-up", "looking-up", "high-angle", "right-turn"],
    focus: "Turn first, then lift; check the eye line against the turn.",
    landmarks: ["The eye line rises toward the far side", "The jaw line is clear against the backdrop", "The neck lengthens into the collar"],
  },
  {
    slug: "angle-three-quarter-level-left", title: "Three-Quarter, Level, Left",
    description: "A short-haired woman in a plain cream high-neck top turns three-quarter to the left with her head level and her eyes forward, on a dark charcoal backdrop.",
    file: "angle-three-quarter-level-left.jpg", category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", difficulty: "beginner",
    tags: ["angle-study", "head-turn", "bob", "cream-top", "studio", "three-quarter", "level", "direct-gaze", "left-turn"],
    focus: "The level head is the reference: check the eye line before the turn.",
    landmarks: ["The eye line stays level across the face", "The far cheek narrows into the jaw", "The collar sits level under both shoulders"],
  },
  {
    slug: "angle-three-quarter-level-right", title: "Three-Quarter, Level, Right",
    description: "A short-haired woman in a plain cream high-neck top turns three-quarter to the right with her head level and her eyes forward, on a dark charcoal backdrop.",
    file: "angle-three-quarter-level-right.jpg", category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", difficulty: "beginner",
    tags: ["angle-study", "head-turn", "bob", "cream-top", "studio", "three-quarter", "level", "direct-gaze", "right-turn"],
    focus: "Mirror the left level three-quarter to check the symmetry of the skull.",
    landmarks: ["The eye line stays level across the face", "The far cheek narrows into the jaw", "The collar sits level under both shoulders"],
  },
  {
    slug: "angle-three-quarter-low-left", title: "Three-Quarter, Low, Left",
    description: "A short-haired woman in a plain cream high-neck top turns three-quarter to the left with her head tipped down and her eyes looking up toward the camera, on a dark charcoal backdrop.",
    file: "angle-three-quarter-low-left.jpg", category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", difficulty: "advanced",
    tags: ["angle-study", "head-turn", "bob", "cream-top", "studio", "three-quarter", "chin-down", "looking-up", "low-angle", "left-turn"],
    focus: "Tipping down while turning: the eyes must stay on the near side of the nose.",
    landmarks: ["The brow sits forward of the eyes", "The eyes look up from under the lashes", "The collar hides part of the neck"],
  },
  {
    slug: "angle-three-quarter-tilt-shoulder-left", title: "Three-Quarter, Tilt to Shoulder, Left",
    description: "A short-haired woman in a plain cream high-neck top turns three-quarter to the left with her head leaning over toward her left shoulder, on a dark charcoal backdrop.",
    file: "angle-three-quarter-tilt-shoulder-left.jpg", category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", difficulty: "advanced",
    tags: ["angle-study", "head-turn", "bob", "cream-top", "studio", "three-quarter", "tilt", "roll", "left-turn"],
    focus: "The roll and the turn must agree; keep the eye line leaning with the head.",
    landmarks: ["The eye line slopes toward the leaning shoulder", "The hairline leans with the head", "The collar stays level under both shoulders"],
  },
  {
    slug: "angle-front-tilt-shoulder-left", title: "Front, Tilt to Shoulder, Left",
    description: "A short-haired woman in a plain cream high-neck top faces the camera with her head tilted sideways, the eye line sloping, on a dark charcoal backdrop.",
    file: "angle-front-tilt-shoulder-left.jpg", category: "face", shot: "head-shoulders", angle: "front", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["angle-study", "head-turn", "bob", "cream-top", "studio", "front", "tilt", "roll", "lean"],
    focus: "A roll tilts the whole head; keep the centre line leaning in the same direction as the head.",
    landmarks: ["The eye line slopes with the lean", "The hairline leans with the head", "The collar stays level under both shoulders"],
  },
  {
    slug: "angle-front-tilt-shoulder-right", title: "Front, Tilt to Shoulder, Right",
    description: "A short-haired woman in a plain cream high-neck top faces the camera with her head tilted sideways the other way, the eye line sloping, on a dark charcoal backdrop.",
    file: "angle-front-tilt-shoulder-right.jpg", category: "face", shot: "head-shoulders", angle: "front", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["angle-study", "head-turn", "bob", "cream-top", "studio", "front", "tilt", "roll", "lean"],
    focus: "Check the tilt against the left version: the lean should mirror it, not repeat it.",
    landmarks: ["The eye line slopes with the lean", "The hairline leans with the head", "The collar stays level under both shoulders"],
  },
  {
    slug: "feet-ankle-boots", title: "Feet in Ankle Boots",
    description: "Two feet in plain dark leather ankle boots stand on a plain floor, with dark charcoal trousers falling over the boot tops, against a dark backdrop.",
    file: "feet-ankle-boots.jpg", category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", difficulty: "beginner",
    tags: ["feet", "boots", "leather", "trousers", "standing", "studio"],
    focus: "The boot is a block with a rounded toe; find its box shape before the leather detail.",
    landmarks: ["The trouser hem falls onto the boot top", "The two feet are the same height on the floor", "The boot toe is a rounded wedge"],
  },
  {
    slug: "feet-standing-bare", title: "Bare Feet Standing",
    description: "Two bare feet stand side by side on a plain floor, with the hems of dark charcoal trousers covering the shins, against a dark backdrop.",
    file: "feet-standing-bare.jpg", category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", difficulty: "beginner",
    tags: ["feet", "bare", "standing", "trousers", "studio"],
    focus: "Draw the ankle as a column and the foot as a wedge; the toes are the last detail.",
    landmarks: ["The heel sits flat on the floor", "The big toe is longer than the second", "The shins disappear under the trousers"],
  },
  {
    slug: "hands-clasped", title: "Hands Clasped",
    description: "Two hands are loosely clasped together in front of the body, fingers interlaced, both wrists in plain cream knit sleeve cuffs, against a dark backdrop.",
    file: "hands-clasped.jpg", category: "hands", shot: "close-up", angle: "front", lighting: "soft-studio", difficulty: "beginner",
    tags: ["hands", "clasped", "interlaced", "cuffs", "cream-knit", "close-up"],
    focus: "The interlaced fingers overlap in layers; draw the top hand first and let the lower one slip under it.",
    landmarks: ["The top thumb sits over the lower hand", "The knuckles make a clear arc", "The cream cuffs frame the hands against the dark"],
  },
  {
    slug: "hands-draped-cloth", title: "Hands Draping Cloth",
    description: "Two hands in cream knit sleeve cuffs drape a plain cream cloth over the edge of a dark wooden surface, the folds falling in soft shapes.",
    file: "hands-draped-cloth.jpg", category: "hands", shot: "close-up", angle: "front", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["hands", "cloth", "draping", "folds", "wood", "cream-knit", "close-up"],
    focus: "Cloth falls in folds that follow gravity; draw the highest fold first, then the ones under it.",
    landmarks: ["The cloth catches light on its top edge", "The folds fall toward the dark wood", "The fingers gather the fabric at the top"],
  },
  {
    slug: "hands-fist-relaxed", title: "Relaxed Fist",
    description: "A relaxed hand curled into a loose fist, the knuckles and thumb clearly shaped, the wrist in a plain cream knit sleeve, against a dark backdrop.",
    file: "hands-fist-relaxed.jpg", category: "hands", shot: "close-up", angle: "front", lighting: "soft-studio", difficulty: "beginner",
    tags: ["hands", "fist", "knuckles", "thumb", "cream-knit", "close-up"],
    focus: "A fist is a set of cylinders; block the knuckles as a row before the fingers.",
    landmarks: ["The knuckles make a clear row across the top", "The thumb wraps over the front of the fingers", "The wrist tapers into the sleeve"],
  },
  {
    slug: "hands-holding-pen", title: "Hand Holding a Pencil",
    description: "A hand holds a pencil in a relaxed writing grip above a pale surface, the wrist in a plain cream knit sleeve, against a dark backdrop.",
    file: "hands-holding-pen.jpg", category: "hands", shot: "close-up", angle: "three-quarter", lighting: "soft-studio", difficulty: "beginner",
    tags: ["hands", "pencil", "writing", "grip", "cream-knit", "close-up"],
    focus: "The pencil is a straight line that crosses the fingers; keep it straight and let the hand bend around it.",
    landmarks: ["The thumb and first finger form a small ring", "The pencil point touches the pale surface", "The sleeve lies in soft folds at the wrist"],
  },
  {
    slug: "hands-open-palm", title: "Open Palm",
    description: "A hand held open with the palm facing the camera, fingers relaxed and slightly apart, against a dark backdrop.",
    file: "hands-open-palm.jpg", category: "hands", shot: "close-up", angle: "front", lighting: "soft-studio", difficulty: "beginner",
    tags: ["hands", "open-palm", "fingers", "close-up", "studio"],
    focus: "The palm is a flat wedge; the fingers grow from its top edge in a fan.",
    landmarks: ["The middle finger is about as long as the palm", "The thumb sits low on the side of the palm", "The fingers fan slightly apart"],
  },
  {
    slug: "hands-reaching", title: "Arm Reaching Forward",
    description: "An arm reaches forward with the hand open and the fingers extended, the forearm in a plain cream knit sleeve, against a dark backdrop.",
    file: "hands-reaching.jpg", category: "hands", shot: "half-body", angle: "three-quarter", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["hands", "arm", "reaching", "cream-knit", "forearm", "close-up"],
    focus: "The reach is one long diagonal; start with the line of the forearm and let the hand follow it.",
    landmarks: ["The forearm slopes from the elbow to the wrist", "The fingers spread from the back of the hand", "The sleeve folds at the elbow"],
  },
  {
    slug: "action-arms-overhead", title: "Arms Overhead, Full Stretch",
    description: "A figure in a plain cream long-sleeve top and dark trousers reaches both arms straight overhead, the body stretched long, against a dark backdrop.",
    file: "action-arms-overhead.jpg", category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", difficulty: "beginner", gender: "none", ageGroup: "adult",
    tags: ["action", "stretch", "arms-overhead", "cream-top", "dark-trousers", "timed-2min"],
    focus: "Draw the reach as one line from the feet through the spine to the joined hands.",
    landmarks: ["The hands sit above the head in one column", "The hips stay level under the stretched body", "The sleeves stretch along the arms"],
  },
  {
    slug: "action-crouch-leap", title: "Low Crouch, Reaching Forward",
    description: "A figure in a plain charcoal top and dark trousers crouches low with the weight forward, the arms reaching out to the sides, against a dark backdrop.",
    file: "action-crouch-leap.jpg", category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", difficulty: "intermediate", gender: "man", ageGroup: "adult",
    tags: ["action", "crouch", "reaching", "charcoal-top", "dark-trousers", "timed-2min"],
    focus: "A crouch is a stack of tilted blocks; draw the hips as one wedge and the shoulders above it.",
    landmarks: ["The back knee sits low to the floor", "The arms balance the weight forward", "The head drops forward between the shoulders"],
  },
  {
    slug: "action-dance-spin", title: "Dance Turn, Flaring Skirt",
    description: "A woman in a cream top and a long charcoal skirt turns in a dance spin, arms open, the skirt flaring outward at the hem, against a dark backdrop.",
    file: "action-dance-spin.jpg", category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", difficulty: "intermediate", gender: "woman", ageGroup: "adult",
    tags: ["action", "dance", "spin", "skirt", "cream-top", "charcoal-skirt", "timed-2min"],
    focus: "A spinning skirt is a cone; draw the cone first and let the body sit inside it.",
    landmarks: ["The skirt's hem makes a wide circle around the feet", "The arms open to balance the turn", "The head turns against the spin"],
  },
  {
    slug: "action-jump-rope", title: "Jumping with a Rope",
    description: "A figure in a plain charcoal top and dark trousers jumps with both feet off the floor, arms bent at the sides, a rope looping beneath, against a dark backdrop.",
    file: "action-jump-rope.jpg", category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", difficulty: "beginner", gender: "man", ageGroup: "adult",
    tags: ["action", "jump", "rope", "charcoal-top", "dark-trousers", "timed-30s"],
    focus: "Air poses are simple: find the ground line first, then lift the figure above it.",
    landmarks: ["Both feet clear the ground together", "The arms hang bent at the sides", "The rope forms a long loop below the feet"],
  },
  {
    slug: "action-kick", title: "Mid-Kick, Leg High",
    description: "A figure in a plain cream top and dark trousers kicks one leg high to the side, arms out for balance, against a dark backdrop.",
    file: "action-kick.jpg", category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", difficulty: "advanced", gender: "man", ageGroup: "adult",
    tags: ["action", "kick", "balance", "cream-top", "dark-trousers", "timed-2min"],
    focus: "The kicking leg is the longest line; draw it straight, then check the planted leg against it.",
    landmarks: ["The planted leg carries the weight straight down", "The arms extend out to balance the kick", "The kicking foot points past the hip line"],
  },
  {
    slug: "action-reach-up", title: "Reaching Up on Tiptoe",
    description: "A woman in a cream long-sleeve top and dark trousers stands on tiptoe, one arm reaching fully overhead, the body stretched long, against a dark backdrop.",
    file: "action-reach-up.jpg", category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", difficulty: "beginner", gender: "woman", ageGroup: "adult",
    tags: ["action", "stretch", "reaching", "cream-top", "dark-trousers", "tiptoe", "timed-30s"],
    focus: "A tiptoe reach lengthens the whole figure; the free arm's line runs from the shoulder past the head.",
    landmarks: ["The foot on tiptoe carries the full weight", "The reaching arm lies close to the head", "The other hand rests at the side"],
  },
  {
    slug: "action-run", title: "Running Stride",
    description: "A figure in a plain charcoal long-sleeve top and dark trousers runs with the arms bent and swinging, one foot off the floor, against a dark backdrop.",
    file: "action-run.jpg", category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", difficulty: "intermediate", gender: "man", ageGroup: "adult",
    tags: ["action", "running", "stride", "charcoal-top", "dark-trousers", "timed-2min"],
    focus: "Running is a diagonal: the front leg and the opposite arm lead the body.",
    landmarks: ["The front knee is higher than the back knee", "The arms bend at the elbow and swing opposite the legs", "The body leans slightly forward"],
  },
  {
    slug: "action-twist", title: "Torso Twist, Arm Across",
    description: "A figure in a plain cream long-sleeve top and dark trousers twists the torso one way and the hips the other, one arm across the body, against a dark backdrop.",
    file: "action-twist.jpg", category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", difficulty: "advanced", gender: "none", ageGroup: "adult",
    tags: ["action", "twist", "torso", "arm-across", "cream-top", "dark-trousers", "timed-2min"],
    focus: "Twist by drawing the shoulder line and the hip line as two separate angles that lean against each other.",
    landmarks: ["The shoulders and hips turn in opposite directions", "The arm across the body crosses the torso midline", "The head turns with the shoulders"],
  },
];

/** The forty-nine angle studies as library rows, credited as AI-generated study models. */
export function makeAngleStudyReferences() {
  return drafts.map(({ focus, landmarks, mediums, ...ref }) => {
    const d = defaultNotes(ref.lighting, ref.category);
    return {
      gender: "woman",
      ageGroup: "young-adult",
      ...ref,
      width: (dims as Record<string, number[]>)[ref.file]?.[0] ?? 1024,
      height: (dims as Record<string, number[]>)[ref.file]?.[1] ?? 1024,
      mediums: mediums ?? both,
      credit: AI,
      creditUrl: null as string | null,
      notes: { focus, landmarks, pencil: d.pencil, watercolor: d.watercolor },
    };
  });
}
