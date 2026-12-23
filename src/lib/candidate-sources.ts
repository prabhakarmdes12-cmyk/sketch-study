export type CandidateGroup = {
  id: string;
  label: string;
  category: "face" | "figure" | "hands";
  candidateAngle: "front" | "three-quarter" | "profile" | "multi";
  candidateLighting: "window" | "soft-studio" | "dramatic" | "golden-hour" | "split" | "hard-sun" | "warm-ambient";
  guideSlug: string;
  titles: string[];
};

/**
 * Titles supplied in the discovery brief. These are candidates, not imported
 * references. No source URL, CDN URL, dimensions or final taxonomy is inferred.
 */
export const CANDIDATE_GROUPS: CandidateGroup[] = [
  {
    id: "indian-editorial", label: "Indian editorial portraits", category: "face", candidateAngle: "three-quarter", candidateLighting: "window", guideSlug: "head-proportions",
    titles: [
      "Portrait of Woman in Veil and with Golden Jewelry",
      "High Angle Portrait of a Young Woman",
      "Headshot of a Pretty Woman in Saree",
      "Portrait of a Young Indian Woman in Traditional Sari",
      "Elegant Indian Woman in Traditional Attire Outdoors",
      "Portrait of a Young Indian Woman",
      "Portrait of a Young Indian Woman in Sari",
    ],
  },
  {
    id: "frontal", label: "Frontal portrait candidates", category: "face", candidateAngle: "front", candidateLighting: "soft-studio", guideSlug: "head-proportions",
    titles: [
      "A Woman Looking at the Camera",
      "Portrait of a Woman",
      "A Woman Looking at the Camera",
      "A Woman Looking the Camera",
      "Portrait of female with short hair looking at camera",
      "Grayscale Photo of a Beautiful Woman Looking at Camera",
      "A Woman Looking at the Camera",
      "A Woman Looking at the camera",
      "A Woman Looking at the Camera",
      "Close-Up Shot of a Woman's Face",
      "A Woman Looking at the Camera",
      "Stylish female touching face and looking at camera",
    ],
  },
  {
    id: "three-quarter", label: "Three-quarter portrait candidates", category: "face", candidateAngle: "three-quarter", candidateLighting: "window", guideSlug: "turning-the-head",
    titles: [
      "A Beautiful Woman with a Hair Bun",
      "Close Up Shot of a Woman Face",
      "Portrait of Woman with Bun Hair and Earrings",
      "Artistic Portrait of Woman in Soft Natural Light",
      "Elegant Portrait of a Young Woman in Soft Light",
      "A Woman With a Hair Bun",
      "Close-up Portrait Photo of Woman",
      "Close Up Photo of a Woman",
      "Woman's Portrait",
      "Blond Woman Arranging Hair in Tight Bun",
      "Close-Up View of a Beautiful Woman Looking to Her Side",
      "Stunning Portrait of Woman in Natural Light",
    ],
  },
  {
    id: "profile", label: "Profile portraits", category: "face", candidateAngle: "profile", candidateLighting: "window", guideSlug: "turning-the-head",
    titles: [
      "Portrait of a Woman",
      "Side Profile of a Woman",
      "Side View Photo Of Woman",
      "Side View Photo of Gorgeous Woman",
      "Moody Portrait of Woman in Natural Light",
      "Side View of a Beautiful Blonde-Haired Woman",
      "Elegant Portrait of a Woman in Soft Light",
      "Side View Shot of a Woman's Face",
      "Side View of a Woman in Portrait Photography",
    ],
  },
  {
    id: "male", label: "Male portrait candidates", category: "face", candidateAngle: "three-quarter", candidateLighting: "soft-studio", guideSlug: "head-proportions",
    titles: [
      "Close-Up Shot of a Handsome Man in Gray Long Sleeves Looking at Camera",
      "Close-Up Shot of a Good-Looking Man in White Turtle Neck Looking at Camera",
      "Close-Up Shot of a Good-Looking Man Looking at Camera",
      "Portrait of a Man Looking at the Camera",
      "Portrait of a Man in Natural Light",
      "Close-up Photo of an Expressionless Man",
      "Close-Up Shot of a Man",
      "A Close-Up of a Man",
      "Portrait of a Man with Black Facial Hair",
      "Man in Shadow Looking at Camera",
      "Close-Up Shot of a Bearded Man in White Shirt Looking at Camera",
      "Moody Portrait of a Man in Natural Light",
    ],
  },
  {
    id: "senior", label: "Senior face studies", category: "face", candidateAngle: "front", candidateLighting: "window", guideSlug: "skin-tones",
    titles: [
      "Face of Elderly Woman",
      "Close Up Photo of Elderly Woman's Face",
      "Close-up Shot of an Elderly Woman's Face",
      "Face of Woman in Hood",
      "Elderly Woman in Zip Up Jacket",
      "Close Up Photo of a Woman's Face",
      "Close-Up Portrait of an Elderly Man",
      "Close-up Portrait of an Elderly Man",
      "Close-up Photo of an Elderly Man",
      "Woman Face with Wrinkles",
    ],
  },
  {
    id: "window", label: "Window light portrait candidates", category: "face", candidateAngle: "three-quarter", candidateLighting: "window", guideSlug: "portrait-lighting",
    titles: [
      "Elegant Portrait of a Woman in Natural Light",
      "Contemplative Woman Portrait in Soft Lighting",
      "Soft Portrait of a Woman by a Sunlit Window",
      "Close Up Photo of Woman's Face",
      "A Woman Behind a Window",
      "Moody Portrait of a Young Woman by the Window",
      "Portrait of a Thoughtful Woman by Window Light",
      "Portrait of Woman",
    ],
  },
  {
    id: "golden-hour", label: "Golden-hour portraits", category: "face", candidateAngle: "three-quarter", candidateLighting: "golden-hour", guideSlug: "light-and-value",
    titles: [
      "Golden Hour Portrait of Woman Outdoors",
      "Golden Hour Outdoor Portrait of a Woman",
      "Golden Hour Portrait of a Woman Outdoors",
      "Golden Hour Portrait of Woman Outdoors",
      "Portrait of Woman in Nature at Golden Hour",
      "Tranquil Portrait During Golden Hour",
      "Sunlit Portrait of a Smiling Woman at Golden Hour",
      "Serene Woman in Sunset Lighting Portrait",
    ],
  },
  {
    id: "dramatic", label: "Dramatic and monochrome portraits", category: "face", candidateAngle: "three-quarter", candidateLighting: "dramatic", guideSlug: "light-and-value",
    titles: [
      "Moody Portrait of a Woman in Low Light",
      "Chiaroscuro Portrait of a Woman in Thoughtful Pose",
      "Portrait of a Woman",
      "A Portrait of a Woman in a Dark Studio",
      "Studio Portrait with Dramatic Lighting",
      "Dramatic Portrait with Shadows and Warm Light",
      "Dramatic Portrait of Woman in Profile with Shadow Patterns",
      "Woman with her Face in the Shadow",
      "Dramatic Black and White Portrait with Shadows",
    ],
  },
  {
    id: "split", label: "Split lighting candidates", category: "face", candidateAngle: "front", candidateLighting: "split", guideSlug: "portrait-lighting",
    titles: [
      "Moody Portrait of Bald Man in Shadowy Light",
      "Portrait of a Young Woman in Split Lighting",
      "Creative Portrait of a Young Woman in Split Lighting",
      "Dramatic Portrait with Mysterious Shadow Effect",
      "Studio Shot of a Man in a Hoodie Standing in Split Lighting",
      "Man Inside Dark Room With Light Beaming at the Left Side of His Face",
    ],
  },
  {
    id: "hard-sun", label: "Hard sunlight candidates", category: "face", candidateAngle: "three-quarter", candidateLighting: "hard-sun", guideSlug: "light-and-value",
    titles: [
      "Woman Sitting by Window with Sunlight Shadows",
      "Face of Woman in Sunlight Coming through Window",
      "Face of a Woman in Sunlight",
      "A Close-up Shot of a Woman with Shadows on Her Face",
      "Monochrome Photo of a Woman's Face with Sunlight",
      "Sunlight on Woman Face",
      "Shadow of Window Blinds on the Woman's Face",
    ],
  },
  {
    id: "over-shoulder", label: "Over-the-shoulder and turned-away candidates", category: "face", candidateAngle: "three-quarter", candidateLighting: "soft-studio", guideSlug: "turning-the-head",
    titles: [
      "Grayscale Photo of Woman Smiling",
      "A Woman with Backless Top Looking Over Her Shoulder",
      "Woman Wearing a Dress Looking Back",
      "Woman Standing Looking Back",
      "A Woman Looking Over her Shoulder",
      "Portrait of a Woman",
      "A Woman Looking Over Her Shoulder",
      "Long Haired Woman Looking Back",
    ],
  },
  {
    id: "features", label: "Feature close-ups", category: "face", candidateAngle: "front", candidateLighting: "soft-studio", guideSlug: "features",
    titles: [
      "A Close-up Shot of a Person's Eye",
      "Close-Up of a Person's Eye",
      "Close Up Shot of a Man's Eye",
      "Close-Up Photo Of Person's Eye",
      "A Close-Up Shot of a Person's Eye",
      "A Close Up Photography of a Person's Face",
    ],
  },
  {
    id: "standing", label: "Standing and drapery", category: "figure", candidateAngle: "three-quarter", candidateLighting: "soft-studio", guideSlug: "figure-proportions",
    titles: [
      "Graceful female in elegant dress and hat standing in studio",
      "Attractive woman in white dress standing in light bedroom",
      "A Standing Woman in a White Dress hands on hips",
      "A Woman Wearing Dress while Standing in front of a Full Body Size Mirror",
      "Graceful woman standing with hand on waist in light studio",
      "Tender woman in silk dress standing in light classic studio",
      "Elegant woman in blur dress standing on terrace",
      "Elegant woman in white sateen dress standing in light studio",
      "Self assured elegant woman standing on street",
      "Portrait of a Woman Wearing a Dress",
    ],
  },
  {
    id: "seated", label: "Seated figure candidates", category: "figure", candidateAngle: "three-quarter", candidateLighting: "window", guideSlug: "gesture",
    titles: [
      "Woman Sitting and Posing by Chair",
      "Woman Sitting on Chair and Posing",
      "Woman with Long Hair Posing on Chair",
      "Elegant Portrait of Woman in Stylish Black Attire",
      "Stylish Portrait: Woman with Blonde Hair & Fashion Outfit",
      "Contemporary Fashion Portrait of Woman Seated",
      "Modern Fashion Portrait with Artistic Vibe",
      "Blonde Model Sitting on Chair",
      "Woman Posing on Chair in Studio",
    ],
  },
  {
    id: "ballet", label: "Ballet and movement candidates", category: "figure", candidateAngle: "three-quarter", candidateLighting: "soft-studio", guideSlug: "gesture",
    titles: [
      "Ballet Dancer in Dancing Pose",
      "Female ballet dancer performing dance in studio",
      "Ballet Dancer in a Dance Pose Sitting on the Floor",
      "A Ballerina in a Dance Pose on the Stage",
      "Flexible Ballet Dancer in Pose",
      "Ballet dancer on tiptoes with hands up",
      "Ballet Dancer",
      "Dynamic Male Ballet Dancer Performing Street Pose",
      "Female dancer performing ballet dance in classroom",
    ],
  },
  {
    id: "male-figure", label: "Male figure candidates", category: "figure", candidateAngle: "three-quarter", candidateLighting: "soft-studio", guideSlug: "figure-proportions",
    titles: [
      "Casual Portrait of Smiling Man in Urban Setting",
      "A Man Standing on Grass",
      "Monochrome Portrait of Athletic Man in Studio",
      "Black man in stylish outfit in studio",
      "A Man in a White Outfit doing a Yoga Pose",
      "A Man in Stylish Outfit Standing",
      "Confident man standing on gray background",
      "Portrait of a Man with Muscular Body",
    ],
  },
  {
    id: "hands", label: "Hand gesture and anatomy", category: "hands", candidateAngle: "front", candidateLighting: "soft-studio", guideSlug: "pencil-workflow",
    titles: [
      "A Person's Palm",
      "Close up of a Hand Gesture",
      "Person's Hands",
      "Humand Hand in Close-up View",
      "Close-Up Photo of Hand Gesture",
      "Hand Sign",
      "Close-Up Photo of a Divide Hand Gesture",
      "Close-up of hands with delicate touch gestures",
      "Hand of a Person Wearing a Band",
      "Close up of Hand",
      "Hands with objects",
      "Close-up of Hands Holding Book with Flowers",
      "A Person Holding Books",
      "Woman Hands Holding Book",
      "A Person Holding a Flower",
      "Woman Hands Holding Book",
      "Person Holding A Book",
      "Hand Holding Book and Flower",
      "Woman Hand Holding Coffee near Flowers",
    ],
  },
];

export type CandidateSource = {
  id: string;
  title: string;
  groupId: string;
  category: "face" | "figure" | "hands";
  candidateAngle: CandidateGroup["candidateAngle"];
  candidateLighting: CandidateGroup["candidateLighting"];
  guideSlug: string;
  sourceUrl: string | null;
  creator: string;
  license: string;
  kind: "photo-candidate" | "3d-verified" | "3d-pending";
};

export const CANDIDATE_SOURCES: CandidateSource[] = CANDIDATE_GROUPS.flatMap((group) =>
  group.titles.map((title, index) => ({
    id: `candidate-${group.id}-${index + 1}`,
    title,
    groupId: group.id,
    category: group.category,
    candidateAngle: group.candidateAngle,
    candidateLighting: group.candidateLighting,
    guideSlug: group.guideSlug,
    sourceUrl: null,
    creator: "",
    license: "",
    kind: "photo-candidate" as const,
  })),
);

export const VERIFIED_3D_SOURCES: CandidateSource[] = [
  {
    id: "sketchfab-d2020b0", title: "Andrew Loomis Head", groupId: "3d", category: "face",
    candidateAngle: "multi", candidateLighting: "soft-studio", guideSlug: "head-proportions",
    sourceUrl: "https://sketchfab.com/3d-models/andrew-loomis-head-d2020b07408b4f238004f04d082a3193",
    creator: "Vivek Aakash", license: "CC BY 4.0", kind: "3d-verified",
  },
  {
    id: "sketchfab-d56a7cd", title: "Free Old Man Head", groupId: "3d", category: "face",
    candidateAngle: "multi", candidateLighting: "soft-studio", guideSlug: "head-proportions",
    sourceUrl: "https://sketchfab.com/3d-models/free-old-man-head-d56a7cdda5e9452b847a8139d939b4d3",
    creator: "dayinji", license: "CC Attribution (version to verify)", kind: "3d-verified",
  },
  {
    id: "sketchfab-7b6167a", title: "Head Planes Reference", groupId: "3d", category: "face",
    candidateAngle: "multi", candidateLighting: "soft-studio", guideSlug: "head-proportions",
    sourceUrl: "https://sketchfab.com/3d-models/head-planes-reference-7b6167ae3e484f1884ae0491a491e856",
    creator: "zsoltsulyok", license: "CC BY 4.0", kind: "3d-verified",
  },
  {
    id: "sketchfab-23ccdc0", title: "Human Head", groupId: "3d", category: "face",
    candidateAngle: "multi", candidateLighting: "soft-studio", guideSlug: "head-proportions",
    sourceUrl: null, creator: "dream.digital", license: "Needs verification", kind: "3d-pending",
  },
  {
    id: "sketchfab-7da9113", title: "Female Head", groupId: "3d", category: "face",
    candidateAngle: "multi", candidateLighting: "soft-studio", guideSlug: "head-proportions",
    sourceUrl: null, creator: "1ooooJ0Y", license: "Needs verification", kind: "3d-pending",
  },
];

export const ALL_CANDIDATES: CandidateSource[] = [...CANDIDATE_SOURCES, ...VERIFIED_3D_SOURCES];
