import { pexels } from "./study-set-drafts";
import type { StudyDraft } from "./study-set-drafts";

/**
 * From life: real Pexels photographs chosen as counterparts to the generated studies, so every
 * practice session has both a real sitter and an AI study model to draw from. Same poses, real
 * light, real fabric. Each photograph links back to its Pexels page; the prebuild step upgrades
 * these copies to full size when the build machine has internet.
 */
export const fromLife: StudyDraft[] = [
  {
    slug: "photo-barre-black", ...pexels("5153956"), title: "Barre Stretch in Black",
    description: "A dancer in a black leotard dress stands at a studio barre, both arms opened wide, one foot pointed en pointe, tall windows behind her.",
    view: ["full-body", "three-quarter", "window", "intermediate"], who: ["woman", "young-adult"],
    tags: ["from-life", "photo", "ballet", "barre", "leotard", "dance", "en-pointe", "studio", "window-light", "extended-arms", "black-dress", "tights", "pointe-shoes", "standing", "full-length", "balance"],
    focus: "The two extended arms and the standing leg make a wide T. Set that cross of lines first; the skirt and the barre are only horizontals hung from it.",
    landmarks: ["Both arms continue the line of the shoulders without dropping", "The pointed foot extends the leg into one unbroken curve", "The barre cuts a hard horizontal behind her thighs"],
  },
  {
    slug: "photo-orange-arch", ...pexels("38947236"), title: "The Orange Arch",
    description: "A young man in a white shirt and black trousers stands with one hand in his pocket before an orange-arched window, looking off to the side.",
    view: ["full-body", "three-quarter", "hard-sun", "beginner"], who: ["man", "young-adult"],
    tags: ["from-life", "photo", "man", "standing", "white-shirt", "black-trousers", "arched-window", "orange-arch", "plaster-wall", "one-hand-in-pocket", "looking-away", "full-length", "hard-light", "outdoor", "street"],
    focus: "The figure is one dark-and-white column against a flat wall. Block in that column before the arch; the window is just a frame around it.",
    landmarks: ["The head turns away while the shoulders stay square", "The pocket hand bends the elbow into a sharp triangle", "The white sneakers repeat the white of the shirt"],
  },
  {
    slug: "photo-window-lean", ...pexels("31987756"), title: "Leaning at the Window",
    description: "A woman with long wavy hair in a black top leans on a window sill in warm indoor light, one arm folded under the other, looking calmly at us.",
    view: ["half-body", "three-quarter", "window", "beginner"], who: ["woman", "young-adult"],
    tags: ["from-life", "photo", "portrait", "window-light", "leaning", "black-top", "long-hair", "wavy-hair", "direct-gaze", "warm-light", "wooden-frame", "indoors", "half-body", "calm", "forearm-on-sill"],
    focus: "The window light wraps from the bright cheek to a soft half-shadow. Keep that shadow open — it is one value, not a line.",
    landmarks: ["The folded arms make a horizontal ledge under the chin", "The hair falls as one dark mass over the bright shoulder", "The window frame repeats the tilt of her head"],
  },
  {
    slug: "photo-white-shirt-profile", ...pexels("8624589"), title: "The White Shirt Profile",
    description: "A senior woman in an oversized white shirt leans at a window with one hand at her chin and the other on a glass table, seen in clean profile.",
    view: ["half-body", "profile", "window", "beginner"], who: ["woman", "senior"],
    tags: ["from-life", "photo", "portrait", "senior", "profile", "white-shirt", "window-light", "hand-at-chin", "grey-hair", "bun", "reeds", "indoors", "half-body", "contemplative", "soft-light"],
    focus: "A profile is one continuous line from forehead to chin. Draw it as a single stroke first, then hang the shirt collar on it.",
    landmarks: ["The chin hand closes a small triangle at the jaw", "The shirt cuff breaks the arm at the wrist in one bright fold", "The dried reeds echo the grey of the hair"],
  },
  {
    slug: "photo-lavender-garden", ...pexels("19524029"), title: "Lavender in the Garden",
    description: "An elderly woman in a purple dress with a lavender shawl stands with folded hands in a green garden, smiling softly at us.",
    view: ["half-body", "front", "soft-studio", "beginner"], who: ["woman", "senior"],
    tags: ["from-life", "photo", "portrait", "senior", "purple-dress", "lavender-shawl", "folded-hands", "grey-hair", "garden", "bokeh", "smile", "necklace", "sheer-fabric", "half-body", "soft-light"],
    focus: "The shawl is a sheer veil over the dress — let the purple show through it as a softer, lighter version of the same color.",
    landmarks: ["The folded hands sit at the bottom center of the composition", "The grey hair forms a soft silver frame around the face", "The shawl edges make two translucent diagonals across the arms"],
  },
  {
    slug: "photo-sofa-forward", ...pexels("15684056"), title: "Seated Forward on the Sofa",
    description: "A young woman in a sheer black top and leather trousers sits forward on a tufted grey sofa, one hand at her collarbone, against a paneled wall.",
    view: ["full-body", "front", "soft-studio", "intermediate"], who: ["woman", "young-adult"],
    tags: ["from-life", "photo", "seated", "sofa", "tufted", "black", "sheer-sleeves", "leather", "hand-at-collarbone", "paneled-wall", "grey", "wide-seat", "full-length", "heels", "indoor", "confident"],
    focus: "The knees spread wide while the hand pulls up to the throat — two opposite directions. Draw that push-and-pull before the sofa.",
    landmarks: ["The collarbone hand makes a small light shape on the dark top", "The tufts of the sofa repeat in a level row behind her", "The heels plant the figure at the bottom corners"],
  },
  {
    slug: "photo-sofa-chin-rest", ...pexels("3348947"), title: "Chin Rest on the Sofa",
    description: "A woman in a black slip dress sits at the edge of a pale tufted sofa, chin resting on one hand, legs crossed, barefoot on a parquet floor.",
    view: ["full-body", "three-quarter", "soft-studio", "intermediate"], who: ["woman", "young-adult"],
    tags: ["from-life", "photo", "seated", "sofa", "black-slip-dress", "chin-rest", "crossed-legs", "barefoot", "parquet", "pearls", "red-lips", "pale-sofa", "full-length", "indoor", "elegant"],
    focus: "One elbow finds the sofa back and the chin finds the hand — a chain of three supports. Trace that chain, then the crossed legs below it.",
    landmarks: ["The chin hand and the elbow make one bent line up the left side", "The crossed legs fold into a tight X at the center", "The bare feet point down to the parquet's diagonal pattern"],
  },
  {
    slug: "photo-rose-tree", ...pexels("18359781"), title: "Rose Dress at the Tree",
    description: "A woman in a rose off-shoulder tulle dress sits barefoot at the foot of a tree in a green wood, hands folded in her lap, looking to the side.",
    view: ["full-body", "three-quarter", "soft-studio", "intermediate"], who: ["woman", "young-adult"],
    tags: ["from-life", "photo", "seated", "rose-dress", "tulle", "off-shoulder", "tree", "forest", "barefoot", "folded-hands", "green", "ferns", "looking-away", "full-length", "outdoor", "soft-fabric"],
    focus: "The tulle skirt spreads into a wide cloud while the torso stays a narrow column. Draw the cloud as one big shape first.",
    landmarks: ["The skirt's hem makes an irregular circle on the moss", "The bare feet peek out at the bottom edge of the tulle", "The tree trunk leans in parallel to her back"],
  },
  {
    slug: "photo-white-dress-sky", ...pexels("20187454"), title: "White Dress against the Sky",
    description: "A woman in a flowing white dress stands under a bright blue sky, both hands raised to shade her eyes, the cloth caught by the wind.",
    view: ["full-body", "front", "hard-sun", "intermediate"], who: ["woman", "young-adult"],
    tags: ["from-life", "photo", "standing", "white-dress", "blue-sky", "clouds", "hands-shading-eyes", "wind", "drapery", "arms-raised", "hard-sun", "full-length", "outdoor", "backlit", "veil"],
    focus: "The raised arms frame the face like a hood while the wind pulls the skirt the other way. Two forces, one figure — draw both arrows first.",
    landmarks: ["The two elbows rise to the same height on either side of the head", "The dress hem flies to one side against the standing leg", "The clouds sit level behind her shoulders"],
  },
  {
    slug: "photo-white-tank-green", ...pexels("33503153"), title: "The White Tank in Green",
    description: "A woman with dark curly hair in a white tank top sits outdoors against deep green foliage, arms wrapped around her knee, warm light on her shoulder.",
    view: ["half-body", "three-quarter", "golden-hour", "beginner"], who: ["woman", "young-adult"],
    tags: ["from-life", "photo", "portrait", "white-tank", "curly-hair", "dark-hair", "outdoor", "green-background", "golden-hour", "wrap-around-knee", "direct-gaze", "half-body", "warm-light", "freckles"],
    focus: "A white tank in warm light is never pure white — it takes the gold of the sun and the green bounce of the leaves. Mix those into the white first.",
    landmarks: ["The wrapped arm makes a diagonal from shoulder to knee", "The curls break the silhouette into small soft bumps", "One shoulder catches the brightest light in the picture"],
  },
];
