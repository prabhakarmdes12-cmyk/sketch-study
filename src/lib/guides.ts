import { LESSON_GUIDES } from "./artist-lessons";
import { BUSINESS_GUIDES } from "./business-guides";

export type DiagramKey =
  | "loomis-front"
  | "loomis-side"
  | "three-quarter"
  | "figure-8"
  | "contrapposto"
  | "hand-blocks"
  | "value-scale"
  | "form-sphere"
  | "lighting-patterns"
  | "pencil-grades"
  | "consistency"
  | "skin-chart";

export type GuideSection = {
  heading: string;
  /** A working artist's story: only what the linked source says. */
  artist?: { name: string; who: string; did: string; learn: string; source: string; href: string };
  body?: string[];
  steps?: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
  /** Text to copy and fill in: messages, an agreement, a bill. */
  scripts?: { label: string; text: string }[];
  tool?: "price" | "plan" | "week";
  tip?: string;
  diagram?: DiagramKey;
};

export type Guide = {
  slug: string;
  title: string;
  summary: string;
  topic: "Face" | "Figure" | "Light & value" | "Pencil" | "Watercolor" | "Details" | "Art business" | "Artist lessons";
  minutes: number;
  /** The whole guide in three lines. */
  short?: string[];
  sections: GuideSection[];
  practice: { label: string; href: string }[];
  sources?: { label: string; href: string }[];
  /** Free public-domain books on the Internet Archive that carry this guide further. */
  reading?: { id: string; note: string }[];
  /** Public-domain plates to copy, shown after the sections with their credit. */
  plates?: { src: string; caption: string; width: number; height: number }[];
  /** Our own references where the lesson shows; thumbnails link to the library. */
  examples?: string[];
};

/** How to draw. */
export const DRAWING_GUIDES: Guide[] = [
  {
    slug: "head-proportions",
    reading: [
      { id: "bargue-drawing-course", note: "Copy the Part II heads plate by plate - the same canon this guide teaches, line before shading." },
      { id: "vanderpoel-human-figure", note: "His head construction gives you the halfway line and the thirds in a few strokes." },
    ],
    plates: [
      { src: "/plates/bargue-anne.jpg", caption: "Charles Bargue, Cours de dessin (1868-71): the Anne of Brittany cast head as a straight-line block-in beside the finished drawing. Public domain.", width: 533, height: 400 },
      { src: "/plates/vanderpoel-front.jpg", caption: "John H. Vanderpoel, The Human Figure (1907): a head built from planes. Public domain; scan via Wikimedia Commons.", width: 468, height: 548 },
    ],
    examples: ["archive-cameron-front-gaze"],
    title: "Head Proportions: The Loomis Canon",
    summary: "A simple, memorable unit system for placing every feature: the eyes at half, the face in thirds, the head five eyes wide.",
    topic: "Face",
    minutes: 8,
    sections: [
      {
        heading: "The 3 × 3½ box",
        body: [
          "Andrew Loomis proposed a practical scale built on averages: the front view of the head fits a rectangle about three units wide (including the ears) and three and a half units tall. The side view fits a square of three and a half units.",
          "Pick any unit you like, such as the length of the nose. What matters is the ratio, not the size.",
        ],
        diagram: "loomis-front",
      },
      {
        heading: "Thirds of the face",
        bullets: [
          "Hairline → brow: one unit",
          "Brow → base of the nose: one unit",
          "Base of the nose → chin: one unit",
          "Crown → hairline: about half a unit (often hidden by hair, so estimate it)",
        ],
        tip: "The forehead is the third most often drawn too small. Check it first.",
      },
      {
        heading: "Eyes on the halfway line",
        body: [
          "Measured from the top of the skull to the chin, the eyes sit almost exactly in the middle. Beginners nearly always place them too high, because the forehead looks small and the hair hides the skull.",
        ],
        bullets: [
          "The head is about five eyes wide, with one eye-width between the eyes",
          "Nose width ≈ the distance between the inner eye corners",
          "Mouth corners line up with the pupils",
          "The lips meet about one third of the way from nose base to chin",
        ],
      },
      {
        heading: "Ears and the side view",
        body: [
          "The ears sit between the brow line and the base of the nose, just behind the vertical midpoint of the head in profile. Their tilt roughly parallels the nose bridge and the back of the jaw.",
        ],
        diagram: "loomis-side",
      },
      {
        heading: "Practice drill",
        bullets: [
          "Draw ten heads in two minutes each using only the ball, side plane, brow, nose and chin lines",
          "Open a front-view reference and choose Measures under Guide lines. Then switch to Head lines to see the same thirds wrapped round the ball",
          "Notice where the real person deviates from the canon. Those deviations are the likeness",
        ],
      },
    ],
    practice: [
      { label: "Front-view faces", href: "/library?angle=front&category=face" },
      { label: "Natural Hair, Front View", href: "/library/natural-hair-front" },
      { label: "Portrait class · 30 min", href: "/practice?preset=portrait-30" },
    ],
  },
  {
    slug: "turning-the-head",
    reading: [
      { id: "vanderpoel-human-figure", note: "Planes of the head: what changes on the page when the masses rotate away from you." },
      { id: "bargue-drawing-course", note: "Three-quarter heads to copy - watch the far eye shorten and the center line wrap." },
    ],
    examples: ["archive-cameron-oval-profile"],
    title: "Turning the Head: Three-Quarter, Profile & Tilt",
    summary: "How the center line wraps, why the far eye narrows, and how tilt bends every horizontal line.",
    topic: "Face",
    minutes: 7,
    sections: [
      {
        heading: "The center line wraps the form",
        body: [
          "In any view except straight on, the center line curves around the face. It bulges at the brow, dips at the eye sockets, juts out at the nose and lips and tucks back at the chin. Drawing it as a straight line is the fastest way to flatten a face.",
        ],
        diagram: "three-quarter",
      },
      {
        heading: "Three-quarter view",
        bullets: [
          "The far eye narrows and moves closer to the bridge of the nose",
          "The far cheek contour overlaps the far eye socket",
          "The near side plane, a big flat area from brow to jaw, comes into view",
          "Horizontal guidelines stay level only if the head isn't tilted",
        ],
      },
      {
        heading: "Tilting up and down",
        body: [
          "When the head tilts back, the brow, eye and mouth lines curve upward like smiles around the cylinder of the head, and the ears drop below the eye line. Tilting down reverses this: the lines curve like frowns and the ears rise.",
        ],
        tip: "The ears are your best tilt indicator. Place them before the features.",
      },
      {
        heading: "Profile",
        bullets: [
          "The head in profile fits roughly a square",
          "The eye sits back from the nose bridge and reads as an arrowhead shape",
          "The ear starts just behind the midpoint of the head's depth",
          "Measure the forehead–nose–chin angle with your pencil held at arm's length",
        ],
      },
      {
        heading: "Lost profile",
        body: [
          "Turned further away, the face shrinks to a cheek contour, the brow ridge and a few lashes. The ear, the corner of the jaw and the back of the skull carry the likeness, so draw those shapes with care.",
        ],
      },
    ],
    practice: [
      { label: "Three-quarter views", href: "/library?angle=three-quarter" },
      { label: "Profiles", href: "/library?angle=profile" },
      { label: "Four-view turnaround", href: "/library/sienna-turnaround" },
      { label: "All turnaround sheets", href: "/library?category=turnaround" },
    ],
  },
  {
    slug: "features",
    plates: [{ src: "/plates/bargue-eyes.jpg", caption: "Charles Bargue, Cours de dessin (1868-71), Part I plate 1: the eye in straight-line block-in, twelve views. Public domain.", width: 1000, height: 1304 }],
    examples: ["archive-cleo-freckles"],
    reading: [{ id: "bargue-drawing-course", note: "Copy plate by plate: the features first, then the whole head — line before shading." }],
    title: "Eyes, Nose, Lips & Ears",
    summary: "Draw features as forms, not symbols: spheres, wedges and planes that catch light.",
    topic: "Face",
    minutes: 9,
    sections: [
      {
        heading: "The eye is a sphere",
        bullets: [
          "The lids wrap around a ball. Show their thickness, especially the lower lid's shelf",
          "The upper lid covers the top of the iris, so the iris is rarely a full circle",
          "Upper lashes shade the eyeball, so the top of the white is darker than you think",
          "Place the catchlight on the same side in both eyes, overlapping pupil and iris",
        ],
      },
      {
        heading: "The nose as a wedge",
        bullets: [
          "Build it from a bridge plane, a ball at the tip and two wings",
          "The underside is usually in shadow; the nostrils are the darkest accents",
          "Describe the nose with value changes rather than outlines",
        ],
      },
      {
        heading: "Lips",
        bullets: [
          "The upper lip faces down and is usually darker; the lower lip faces up and catches light",
          "The line between the lips is the darkest line of the mouth, darkest at the corners",
          "Keep the corners soft and never outline the whole mouth",
        ],
      },
      {
        heading: "Ears",
        bullets: [
          "Think of a 'C' with a 'Y' inside (helix and antihelix)",
          "The top sits near the brow line and the lobe near the base of the nose",
          "Ears are often warmer and redder than the face, which watercolor captures beautifully",
        ],
        tip: "Practice features at twice life size. Mistakes become obvious and your hand loosens.",
      },
    ],
    practice: [
      { label: "Close-ups", href: "/library?shot=close-up" },
      { label: "Platinum Hair & Pale Eyes", href: "/library/platinum-closeup" },
      { label: "Lost profile (ear study)", href: "/library/lost-profile-silver" },
    ],
  },
  {
    slug: "figure-proportions",
    plates: [{ src: "/plates/bargue-leg.jpg", caption: "Charles Bargue, Cours de dessin (1868-71), Part I plate 25: the leg in line beside the finished tone. Public domain; scan via Wikimedia Commons.", width: 416, height: 557 }],
    examples: ["muse-revathi"],
    reading: [
      { id: "bridgman-constructive-anatomy", note: "Read the chapters on tilting masses and wedging before your next figure block-in." },
      { id: "vanderpoel-human-figure", note: "His planes of the head and trunk are the same simplification our canon uses." },
    ],
    title: "Figure Proportions & the Head-Count Canon",
    summary: "Measure the body in head-lengths: landmarks of the 7½ and 8-head figure, arms, widths and how to check them.",
    topic: "Figure",
    minutes: 8,
    sections: [
      {
        heading: "Measure in heads",
        body: [
          "Artists measure the body in head-lengths, from crown to chin. Real adults average about 7 to 7½ heads; the idealized academic figure is 8 heads tall, and fashion illustration stretches to 9 or more.",
        ],
      },
      {
        heading: "Landmarks of the 8-head figure",
        bullets: [
          "1: chin",
          "2: nipples",
          "3: navel",
          "4: crotch / pubic bone, the halfway point of the body",
          "5: mid-thigh, where the fingertips reach",
          "6: just below the knees",
          "7: mid-shin",
          "8: soles of the feet",
        ],
        diagram: "figure-8",
      },
      {
        heading: "Arms and widths",
        bullets: [
          "The elbow lines up with the waist and navel",
          "The wrist lines up with the crotch",
          "Arm span ≈ body height",
          "Shoulders are about two heads wide (often wider in men); hips about 1½–2 heads (often wider in women)",
        ],
        tip: "These are averages, not rules. Always measure the person in front of you.",
      },
      {
        heading: "Checking proportions",
        bullets: [
          "Hold your pencil at arm's length with the elbow locked and use the head as a ruler",
          "Use plumb lines (verticals) and level lines (horizontals) to align landmarks",
          "Switch on the Heads guide on any full-figure reference and fit it from crown to feet",
        ],
      },
    ],
    practice: [
      { label: "Full-body references", href: "/library?shot=full-body" },
      { label: "Contrapposto figure", href: "/library/contrapposto-figure" },
      { label: "Ballerina: Arms in Second", href: "/library/ballerina-second" },
    ],
  },
  {
    slug: "gesture",
    reading: [
      { id: "bridgman-constructive-anatomy", note: "Construction and movements: how the masses tilt and counter-tilt in a living pose." },
      { id: "vanderpoel-human-figure", note: "Proportion and balance to keep at hand while your 30-second gestures stay loose." },
    ],
    examples: ["archive-pavlova-leap"],
    title: "Gesture, Line of Action & Contrapposto",
    summary: "Capture movement and weight in seconds, then build every long drawing on top of it.",
    topic: "Figure",
    minutes: 7,
    sections: [
      {
        heading: "Gesture first",
        body: [
          "A gesture drawing captures movement, weight and direction in seconds. It is the skeleton every long study hangs on. Short poses of 30 seconds to 2 minutes train it better than anything else, which is why studio classes always begin with them.",
        ],
      },
      {
        heading: "The line of action",
        bullets: [
          "One long C- or S-curve that flows through the entire pose",
          "Exaggerate it slightly, because stiffness creeps in later anyway",
          "Then hang the head, ribcage and pelvis on it as simple masses",
        ],
      },
      {
        heading: "Contrapposto",
        body: [
          "When the weight shifts onto one leg, the hip on that side rises while the shoulder line tilts the opposite way. One side of the torso compresses, the other stretches. That counter-tilt makes a standing figure feel alive.",
        ],
        diagram: "contrapposto",
      },
      {
        heading: "Balance and plumb lines",
        bullets: [
          "In a standing pose, the pit of the neck sits above the weight-bearing foot",
          "If it doesn't, the figure will look like it's falling over",
          "Use the viewer's grid to drop a vertical from the neck and check",
        ],
      },
      {
        heading: "Rhythm",
        body: [
          "Forms flow into one another in alternating curves: the outer calf is high, the inner calf low, and the same goes for the thigh and forearm. Looking for these opposing rhythms keeps contours lively instead of symmetrical and stiff.",
        ],
      },
    ],
    practice: [
      { label: "Warm-up · 15 min", href: "/practice?preset=warmup-15" },
      { label: "Dance & gesture", href: "/library?q=dance" },
      { label: "Life-drawing class · 2 h", href: "/practice?preset=life-2h" },
    ],
  },
  {
    slug: "light-and-value",
    plates: [{ src: "/plates/cast-head-values.jpg", caption: "Plate 12: a cast head drawn twice - a hatched plan of the values beside the finished tone. Public-domain teaching plate (1920).", width: 600, height: 414 }],
    examples: ["rembrandt-elder"],
    reading: [
      { id: "cross-light-and-shade", note: "Start with the charcoal chapter: one light, one shadow, and the halftone between." },
      { id: "merrifield-handbook-light-shade", note: "An older, slower walk through tone — useful when your values keep jumping." },
      { id: "cross-freehand-drawing", note: "Shade put into practice with the pencil you already hold, plus the perspective that sits behind it." },
    ],
    title: "Light, Shadow & Value",
    summary: "Light family vs shadow family, the anatomy of light on form, value scales and edges.",
    topic: "Light & value",
    minutes: 8,
    sections: [
      {
        heading: "Two families",
        body: [
          "Every lit form splits into a light family and a shadow family. Keep the two groups clearly separate and a drawing reads as solid even with very little detail. Squinting merges small values into these big groups, and so does the viewer's Squint tool.",
        ],
      },
      {
        heading: "Light on form",
        bullets: [
          "Highlight: the mirror-like reflection of the light source",
          "Light and halftones: values that darken gradually as the form turns away",
          "Core shadow: the darkest band of the form shadow, where the light leaves",
          "Reflected light: bounce light inside the shadow, always darker than the light side",
          "Cast shadow: a sharper shape thrown onto another surface, darkest where it touches (occlusion)",
        ],
        diagram: "form-sphere",
      },
      {
        heading: "Value scales",
        body: [
          "A 9-step value scale from paper white to your darkest dark is a ruler for tone. Many studies need only three steps: light, middle and dark. The viewer's Values filter shows exactly that.",
        ],
        diagram: "value-scale",
      },
      {
        heading: "Edges",
        bullets: [
          "Hard edges: cast shadows, sharp planes and your focal area",
          "Soft edges: turning forms and form shadows",
          "Lost edges: where shadow and background share the same value",
        ],
        tip: "Value does the work and color gets the credit. Get the values right in grayscale first.",
      },
    ],
    practice: [
      { label: "Dramatic lighting", href: "/library?lighting=dramatic" },
      { label: "Monochrome references", href: "/library?q=monochrome" },
      { label: "Hard sunlight (notan)", href: "/library?lighting=hard-sun" },
    ],
  },
  {
    slug: "portrait-lighting",
    examples: ["archive-nadar-bernhardt"],
    reading: [{ id: "cross-light-and-shade", note: "Read the modelling chapters, then check the pattern on a portrait reference." }],
    title: "Portrait Lighting Patterns",
    summary: "Rembrandt, butterfly, loop, split and rim light: read a reference in seconds by its shadow shapes.",
    topic: "Light & value",
    minutes: 6,
    sections: [
      {
        heading: "Why patterns matter",
        body: [
          "Photographers name lighting setups by the shadow shape they create on the face. Once you recognize them, you can read a reference quickly and predict where every shadow shape belongs.",
        ],
        diagram: "lighting-patterns",
      },
      {
        heading: "The classic patterns",
        bullets: [
          "Rembrandt: key light ~45° to the side and above; a small triangle of light on the shadow cheek",
          "Butterfly (Paramount): key high and in front; a butterfly-shaped shadow under the nose",
          "Loop: slightly lower and to the side; the nose shadow forms a small loop toward the mouth corner",
          "Split: key at 90°; half the face falls into shadow, which is dramatic and ideal for value studies",
          "Rim / back light: light behind the sitter outlines the silhouette",
          "Broad vs short: lighting the side facing you widens a face; lighting the far side slims and sculpts it",
        ],
      },
      {
        heading: "Window light and hard sun",
        body: [
          "Window light gives soft, readable gradations, perfect for watercolor glazing. Hard sunlight throws crisp cast shadows, perfect for two-value notan studies.",
        ],
      },
    ],
    practice: [
      { label: "Rembrandt", href: "/library?lighting=rembrandt" },
      { label: "Butterfly", href: "/library?lighting=butterfly" },
      { label: "Split", href: "/library?lighting=split" },
      { label: "Window light", href: "/library?lighting=window" },
    ],
  },
  {
    slug: "pencil-workflow",
    plates: [{ src: "/plates/bargue-foot.jpg", caption: "Charles Bargue, Cours de dessin (1868-71), Part I plate 5: the foot as block-in, then outline, then finish - the order of work. Public domain; scan via Wikimedia Commons.", width: 416, height: 557 }],
    examples: ["graphite-edition-margarethe"],
    reading: [
      { id: "bargue-drawing-course", note: "The model plates are the workflow: envelope first, then the line earns its darkness." },
      { id: "cross-freehand-drawing", note: "Materials, grades and order of work — a term-long course in one slim book." },
    ],
    title: "Graphite Portrait Workflow",
    summary: "Materials, pencil grades and a seven-step process from envelope to lifted highlights.",
    topic: "Pencil",
    minutes: 9,
    sections: [
      {
        heading: "Materials",
        bullets: [
          "Pencils: 2H for construction, then HB, 2B, 4B, 6B (8B optional)",
          "Paper: smooth Bristol for fine blending, medium-tooth drawing paper for texture",
          "Erasers: kneaded for lifting and softening, a precision/mono eraser for sharp highlights",
          "Blenders: tortillon, stump, chamois or tissue. Use them sparingly",
        ],
        diagram: "pencil-grades",
      },
      {
        heading: "Seven steps",
        bullets: [
          "1. Envelope: block the overall shape with a few straight lines",
          "2. Construction: Loomis ball, center line, brow, nose and chin lines",
          "3. Shadow map: outline all shadow shapes as one connected mass",
          "4. Value masses: fill the shadow family with an even mid-tone",
          "5. Halftones: turn the forms from light into shadow",
          "6. Accents: the darkest darks (pupils, nostrils, lip line) and textures",
          "7. Lift highlights with a kneaded eraser instead of outlining them",
        ],
      },
      {
        heading: "Mark-making",
        bullets: [
          "Hatching and cross-hatching for directional, crisp tone",
          "Circulism (tiny overlapping circles) for smooth skin and textured hair",
          "Build up light layers rather than pressing hard. Pressure burnishes the paper and makes soft graphite shiny",
          "Rest your hand on a scrap sheet to avoid smudging",
        ],
      },
      {
        heading: "Common mistakes",
        bullets: [
          "Outlining features instead of shaping them with value",
          "Rendering details before the proportions are checked",
          "Too little range: being afraid of real darks",
        ],
        tip: "Mirror the reference (M) and look at your drawing in a mirror every 15 minutes. Errors jump out.",
      },
    ],
    practice: [
      { label: "Beginner references", href: "/library?difficulty=beginner" },
      { label: "Portrait class · 1 hour", href: "/practice?preset=portrait-60" },
    ],
  },
  {
    slug: "watercolor-workflow",
    reading: [
      { id: "cross-light-and-shade", note: "Chapters on charcoal, pencil and brush - the same light-to-dark structure a wash builds on." },
    ],
    examples: ["wash-edition-suhani"],
    title: "Watercolor Portrait Workflow",
    summary: "Paper, palette, water-to-pigment ratios and the three-wash method for fresh, luminous faces.",
    topic: "Watercolor",
    minutes: 10,
    sections: [
      {
        heading: "Materials",
        bullets: [
          "100% cotton cold-press paper, 300 gsm (140 lb), taped or stretched",
          "Round brushes (around sizes 4, 8 and 12) plus a small flat for lifting",
          "A limited portrait palette: Yellow Ochre, Raw Sienna, Burnt Sienna, Quinacridone Rose, French Ultramarine, Cobalt Blue",
          "Optional masking fluid for tiny highlights in jewelry and catchlights",
        ],
      },
      {
        heading: "Water-to-pigment ratio",
        body: [
          "Watercolor values come from dilution, not white paint. Teachers describe consistencies as tea (mostly water), milk, cream and butter (mostly pigment). The study viewer's Color panel suggests one for every sampled color.",
        ],
        diagram: "consistency",
      },
      {
        heading: "The three-wash method",
        bullets: [
          "Light H or HB drawing with minimal erasing, which scars the paper",
          "Wash 1: dilute, warm skin tone over the whole face, reserving highlights; drop cooler shadow color in wet-in-wet while damp",
          "Let it dry completely",
          "Wash 2: midtone shadows wet-on-dry (sides of the nose, eye sockets, under the cheekbones and chin)",
          "Wash 3: darkest accents in small areas (nostrils, eyelid crease, line between the lips, hair)",
          "Finish: lift soft highlights with a damp brush and add tiny details last",
        ],
      },
      {
        heading: "Edges and control",
        bullets: [
          "Wet-in-wet gives soft, blooming edges; wet-on-dry gives crisp ones",
          "Soften an edge immediately with a clean, damp brush",
          "Leave some lost edges where hair or shadow meets the background",
          "Stop early. Overworking is what turns washes muddy",
        ],
        tip: "Mix enough paint for the whole wash before you start. Running out halfway leaves hard edges.",
      },
    ],
    practice: [
      { label: "Watercolor value study · 45 min", href: "/practice?preset=watercolor-45" },
      { label: "Window-light references", href: "/library?lighting=window" },
    ],
  },
  {
    slug: "skin-tones",
    reading: [
      { id: "merrifield-handbook-light-shade", note: "An older, slower walk through tone: fix the values first and the skin color follows." },
    ],
    examples: ["archive-ethiopian-chief", "archive-emir-of-bukhara"],
    title: "Mixing Skin Tones in Watercolor",
    summary: "Skin is a colored neutral. Starting mixes for every complexion, warm lights, cool shadows and facial color zones.",
    topic: "Watercolor",
    minutes: 8,
    sections: [
      {
        heading: "Skin is a colored neutral",
        body: [
          "There is no tube color called skin. Every complexion is a chromatic neutral, a mix of red, yellow and blue in different proportions and densities. Use two pigments where you can and never more than three, or the mix turns to mud.",
        ],
      },
      {
        heading: "Warm lights, cool shadows",
        body: [
          "Under warm light, lit skin reads warm and the shadows go cooler, often slightly blue or violet. Shadows are not gray. They are a deeper, cooler version of the skin tone, so add a little blue or violet to the base mix instead of black.",
        ],
      },
      {
        heading: "Starting mixes by complexion",
        bullets: [
          "Very fair: dilute Raw Sienna with a touch of Light Red",
          "Light to medium: Raw Sienna + Light Red (about 2:1) with a hint of Ultramarine",
          "Medium: Burnt Sienna + Raw Sienna (1:1), with blue only in the shadows",
          "Medium-deep: Burnt Sienna dominant, more blue to deepen",
          "Deep: Burnt Umber + Ultramarine, warm yellow accents in the lights",
          "Very deep: Ultramarine + Burnt Umber in near-equal parts, Burnt Sienna glazed in lit areas",
        ],
        diagram: "skin-chart",
      },
      {
        heading: "Color zones of the face",
        bullets: [
          "Forehead: more yellow and golden",
          "Cheeks, nose and ears: redder, with more blood near the surface",
          "Jaw and chin: cooler, sometimes bluish or greenish, especially with beard shadow",
        ],
        tip: "Payne's Grey makes skin look ashen. Deepen with Burnt Umber or Ultramarine instead.",
      },
    ],
    practice: [
      { label: "Thoughtful Gaze (fair skin)", href: "/library/hand-on-cheek" },
      { label: "Wrapped Braids (deep skin)", href: "/library/braids-side-light" },
      { label: "Kundan Bride (warm skin)", href: "/library/kundan-bride" },
    ],
  },
  {
    slug: "drawing-hands",
    plates: [{ src: "/plates/bargue-hand.jpg", caption: "Charles Bargue, Cours de dessin (1868-71), Part I plate 11: hands on a block, with the shadow shapes kept as flat masses. Public domain; scan via Wikimedia Commons.", width: 416, height: 557 }],
    examples: ["hands-sheet"],
    reading: [{ id: "bridgman-hundred-hands", note: "Draw the wedges of the palm and fingers from his plates, one hand at a time." }],
    title: "Drawing Hands: Block, Wedge, Mitten",
    summary: "Build any hand from three simple shapes, then divide the fingers. Measurements, foreshortening, grips and older hands.",
    topic: "Figure",
    minutes: 9,
    sections: [
      {
        heading: "Three shapes before any finger",
        body: [
          "A hand looks hard because it has so many parts. Start with only three: a flat block for the palm, a wedge for the base of the thumb, and one mitten shape for all four fingers together.",
          "Get the tilt and size of those three right and the hand already reads. Fingers drawn one by one from the start nearly always drift.",
        ],
        diagram: "hand-blocks",
      },
      {
        heading: "Measurements worth remembering",
        bullets: [
          "An open hand is about as long as the face from chin to hairline. Most beginners draw hands too small",
          "Seen from the back, the middle finger is about half the length of the hand",
          "Seen from the palm the fingers look shorter, because the webbing between them starts higher up",
          "Each section of a finger is shorter than the one before it",
          "The tip of the thumb reaches about the middle of the index finger's first section",
        ],
        tip: "Hold your own hand over your face, heel on the chin. It is the fastest way to check the size.",
      },
      {
        heading: "Everything runs on arcs",
        bullets: [
          "The knuckles lie on a curve, and so do the joints and the fingertips",
          "Draw those arcs across the mitten before you divide it. The joints then line up by themselves",
          "In a relaxed hand each finger bends a little differently. Four parallel fingers look stiff",
          "The thumb turns sideways to the fingers: when you see the nails of the fingers, you see the thumbnail from the side",
        ],
      },
      {
        heading: "Foreshortening",
        body: [
          "A finger that points at you is a stack of short overlapping rings. Draw the nearest section first and complete, then let it cover part of the next one.",
        ],
        bullets: [
          "Measure the shape you see, not the finger you know",
          "Overlaps show depth better than shading does",
          "Check the empty shapes between the fingers: they are easier to judge than the fingers",
        ],
      },
      {
        heading: "Hands that hold something",
        bullets: [
          "Draw the object first, complete, as if the hand were made of glass",
          "Wrap the fingers round it, following its curve",
          "Put your darkest accent where skin meets object. That contact is what makes a grip look firm",
          "A light grip touches with the fingertips; a strong one closes the palm",
        ],
      },
      {
        heading: "Light, age and skin",
        bullets: [
          "Shade the hand as blocks first: top planes light, side planes dark",
          "Veins and tendons are soft ridges with a light side and a dark side, never outlines",
          "Wrinkles gather at the joints and curve round the finger",
          "On deep skin, look for the highlights on knuckles and nails and lift them out",
          "In colour, the knuckles and fingertips are usually a little redder than the back of the hand",
        ],
        tip: "Leave out most of what you see on an old hand. Three well-placed wrinkles say more than thirty.",
      },
    ],
    practice: [
      { label: "Drill: Hand Blocks", href: "/practice?drill=hand-blocks" },
      { label: "All hand references", href: "/library?category=hands" },
      { label: "Open Palm, Fingers Spread", href: "/library/hand-open-palm-spread" },
      { label: "Two Hands Round a Green Mug", href: "/library/hand-green-mug" },
    ],
  },
  {
    slug: "jewelry-hair-fabric",
    reading: [
      { id: "cross-freehand-drawing", note: "Controlled free-hand line - the patience that chains and fabric folds ask for." },
    ],
    examples: ["bridal-kundan"],
    title: "Jewelry, Hair & Fabric",
    summary: "Gold, gemstones and pearls; satin, velvet, knit and tulle; and hair drawn as masses, not strands.",
    topic: "Details",
    minutes: 8,
    sections: [
      {
        heading: "Metals",
        bullets: [
          "Metal is a mirror: very high contrast, with the darkest darks right next to the brightest lights",
          "Gold is ochre and umber values with sharp white glints; silver is cool grays with the same contrast",
          "Simplify chains and filigree into rhythms of light and dark dots",
        ],
      },
      {
        heading: "Gemstones and pearls",
        bullets: [
          "Transparent gems glow on the side away from the light, where light passes through, with a sharp highlight on the near side",
          "Set the stone's darkest value right against its brightest glint",
          "Pearls: a soft gradient, a crisp highlight and a band of reflected light near the lower edge",
        ],
      },
      {
        heading: "Fabrics",
        bullets: [
          "Satin: sharp, narrow highlight bands and fast value changes",
          "Velvet: brightest along the edges of folds and darkest where the surface faces you, the reverse of most fabrics",
          "Cotton and knit: soft transitions; suggest texture with rhythm, not every stitch",
          "Tulle and chiffon: transparent layers, so let the form show through with pale washes",
        ],
      },
      {
        heading: "Hair",
        bullets: [
          "Draw hair as big ribbon masses with a light side and a shadow side",
          "Light hair is drawn through its shadows; dark hair through its highlights",
          "Soft edges where hair meets skin or background, plus a few crisp strands for realism",
        ],
        tip: "Squint at jewelry. If a detail disappears, it doesn't need to be drawn.",
      },
    ],
    practice: [
      { label: "Jewelry references", href: "/library?q=jewelry" },
      { label: "Satin Gown, Golden Hour", href: "/library/garden-satin" },
      { label: "Curls in Warm Light", href: "/library/curls-warm-light" },
    ],
  },
];

/** Every guide: drawing first, then "Earn from your art" and its lessons from artists. */
export const GUIDES: Guide[] = [...DRAWING_GUIDES, ...BUSINESS_GUIDES, ...LESSON_GUIDES];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
