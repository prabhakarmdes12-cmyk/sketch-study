import dims from "./ref-dims.json";
import { defaultNotes } from "./taxonomy";

/**
 * Pictures supplied by the site owner, all AI-generated. The credit names the tool that made each one:
 * the Grok files by their mark or file name, the necklace picture by the content credentials inside the file.
 */
type PickDraft = {
  name: string;
  title: string;
  description: string;
  view: [
    shot: "close-up" | "head-shoulders" | "half-body" | "full-body" | "scene",
    angle: "front" | "three-quarter" | "profile",
    lighting: "window" | "golden-hour" | "soft-studio" | "dramatic" | "warm-ambient",
    difficulty: "beginner" | "intermediate" | "advanced",
  ];
  category: "face" | "figure" | "setting";
  tool?: "GPT Image";
  /** Black and white, so pencil only. */
  mono?: boolean;
  featured?: boolean;
  tags: string[];
  focus: string;
  landmarks: string[];
  watercolor?: string[];
};

const drafts: PickDraft[] = [
  {
    name: "royal-lace", title: "Diamond Collar and Black Lace", featured: true, tool: "GPT Image", category: "face",
    description: "A woman turns away from the light in a tiered diamond collar and black lace, against a dark gilded room.",
    view: ["half-body", "three-quarter", "dramatic", "advanced"], tags: ["jewelry", "necklace", "lace", "updo", "low-key", "dark-background"],
    focus: "The collar is a curved net, not a flat pattern. Draw its outer edge first, then the rows, then only a few full flowers.",
    landmarks: ["The head turns well past the shoulders, which pulls the neck into a long diagonal", "The largest drop hangs near the centre of the chest", "The far eye is almost hidden by the bridge of the nose"],
    watercolor: ["Skin: Burnt Sienna + Raw Sienna, with Ultramarine in the neck shadow", "Diamonds: reserve the lights, then dot in Payne's Grey", "Background: Burnt Umber + Ultramarine in two rich layers, with Yellow Ochre for the gilding"],
  },
  {
    name: "marsh-braid", title: "White Dress on the Marsh", featured: true, category: "figure",
    description: "A woman with a long red-brown braid looks back at us from a flooded, golden marsh, in a painterly finish.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["painterly", "landscape", "braid", "white-dress", "drapery", "outdoor"],
    focus: "The light dress sits on dark ground and the darker hair sits on pale sky. Keep those two contrasts and the figure will stand out.",
    landmarks: ["The horizon crosses just below the shoulder", "The body is in profile while the face turns to three-quarter", "One hand grips the other arm behind the back, near the elbow"],
    watercolor: ["Sky: a thin wash of Cobalt + a little Rose", "Grass: Raw Sienna into Burnt Umber while it is still damp", "Dress: bare paper with Raw Sienna and blue-grey in the folds"],
  },
  {
    name: "charcoal-ponytail", title: "Charcoal Ponytail", category: "face", mono: true,
    description: "A black-and-white portrait in a charcoal style: a high ponytail, long loose waves and a plain T-shirt.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["charcoal", "monochrome", "ponytail", "wavy-hair", "t-shirt", "direct-gaze"],
    focus: "Study how the marks change: smooth on the skin, long on the hair, rough in the background.",
    landmarks: ["The parting leads down to the bridge of the nose", "The ear lines up with the space between the eyes and the mouth", "The near shoulder is the closest form and carries the clearest folds"],
  },
  {
    name: "red-top-back", title: "Over the Shoulder in Red", category: "figure",
    description: "A back view in a flower garden, in a red off-shoulder top and black denim shorts, with the face turned back to us.",
    view: ["half-body", "three-quarter", "golden-hour", "intermediate"], tags: ["back-view", "over-shoulder", "bun", "denim", "garden", "red", "outdoor"],
    focus: "The spine is the line of action. Follow it from the neck, down the groove of the back, to the waistband.",
    landmarks: ["The chin sits just above the near shoulder", "The near shoulder blade shows as a soft plane above the red edge", "The top edge of the red fabric curves around the back like a tape"],
    watercolor: ["Red: Cadmium Red, with Alizarin Crimson in the folds", "Garden: drop greens and pinks into wet paper and leave them soft", "Denim: Indigo + Burnt Umber, lifted along the seams"],
  },
  {
    name: "brown-dress", title: "Brown Dress, Arm Behind", category: "figure",
    description: "A smiling woman with long waves stands side-on in a plain brown dress against a warm, empty wall.",
    view: ["half-body", "three-quarter", "soft-studio", "beginner"], tags: ["side-view", "wavy-hair", "smile", "plain-background", "dress", "standing"],
    focus: "With no background to help, the outline does the work. Compare the front edge of the body with the back edge before you shade.",
    landmarks: ["The ear stays almost above the shoulder", "The far hand holds the near arm just below the elbow", "The hair falls to about the level of the elbow"],
    watercolor: ["Dress: Burnt Umber + Alizarin Crimson", "Skin: Raw Sienna + Rose, with a warmer mix at the elbow", "Wall: one flat wash of Naples Yellow, very thin"],
  },
  {
    name: "embroidered-bodice", title: "Embroidered Bodice in the Garden", category: "figure",
    description: "A woman in a laced, embroidered bodice and a layered lace skirt lifts one arm behind her head among the flowers.",
    view: ["half-body", "three-quarter", "golden-hour", "advanced"], tags: ["costume", "embroidery", "lace", "layered-skirt", "bun", "garden", "raised-arm"],
    focus: "The two bent arms make two triangles of background. Draw those empty shapes and the pose will fall into place.",
    landmarks: ["The raised elbow is about level with the mouth", "The lacing runs down the front of the bodice and shows how the body turns", "The hand on the hip marks the top of the skirt"],
    watercolor: ["Bodice: Burnt Sienna + Rose, embroidered with a fine dry brush", "Skirt: thin layers of Raw Sienna and a grey-green", "Background: loose wet-in-wet greens with a few lifted lights"],
  },
  {
    name: "pink-skirt-garden", title: "Grey Tee and Pink Skirt", category: "figure",
    description: "A woman with very long black hair stands side-on in a flower garden, one hand holding the other arm behind her back.",
    view: ["half-body", "three-quarter", "golden-hour", "intermediate"], tags: ["side-view", "long-hair", "garden", "bokeh", "standing", "outdoor"],
    focus: "The hair is one large dark shape. Get its outline right and add only a few strands at the edge.",
    landmarks: ["The hair reaches almost to the waistband", "The arms cross behind the back at the level of the waist", "The skirt hem swings out wider at the back than at the front"],
    watercolor: ["Hair: Indigo + Burnt Umber, one wet shape with a lifted blue shine", "Skirt: Rose + a little Raw Sienna", "Lights behind: lift soft circles out of a damp wash"],
  },
  {
    name: "jasmine-courtyard", title: "Jasmine Courtyard at Sunset", category: "setting",
    description: "Low sun warms an old stone courtyard full of white blossom and clay pots. There is no person, so it works as a background.",
    view: ["scene", "front", "golden-hour", "intermediate"], tags: ["background", "courtyard", "architecture", "flowers", "perspective", "no-person"],
    focus: "Group the leaves into three masses: dark in front, middle green in the centre, gold at the top. Paint the masses, not the leaves.",
    landmarks: ["The path narrows towards the dark doorway and leads the eye in", "The flat roof line gives you the true horizontal", "The pots get smaller with distance and show the scale"],
    watercolor: ["Sky: Naples Yellow into a little Cadmium Orange", "Leaves: Sap Green + Burnt Sienna, with bare paper for the blossom", "Stone: Raw Sienna, with a cool violet-grey in the shade"],
  },
  {
    name: "forest-dancer", title: "Dancer Among Bromeliads", category: "figure",
    description: "A dancer in a dark leotard, sheer pink skirt and ballet slippers lifts one foot behind her in a tropical garden.",
    view: ["full-body", "three-quarter", "golden-hour", "advanced"], tags: ["dance", "ballet", "curly-hair", "balance", "sheer-fabric", "tropical", "outdoor"],
    focus: "She balances on one leg. Drop a plumb line from the pit of the neck and check that it lands near the standing foot, just outside the frame.",
    landmarks: ["The lifted shin is almost horizontal", "The hands meet in front of the skirt", "The hem swings back towards the lifted leg"],
    watercolor: ["Skin: Burnt Sienna + Raw Sienna, with green reflected into the shadows", "Skirt: Rose, thin enough to show the leg through it", "Leaves: Sap Green + Indigo, with sharp edges only in front"],
  },
  {
    name: "rainy-street", title: "White Shirt on a Rainy Street", category: "figure",
    description: "A woman in a white shirt, tie, pleated grey skirt, white socks and black lace-up shoes stands on a wet city street at dusk.",
    view: ["full-body", "three-quarter", "warm-ambient", "intermediate"], tags: ["street", "rain", "reflections", "shirt", "tie", "pleats", "bob", "standing"],
    focus: "This is a full figure with both feet visible, so measure it. Mark the head height and step it down to the shoes.",
    landmarks: ["The waistband sits a little above the bend of the elbow", "The pleats open out from the hips to the hem", "Both hands are held behind the back"],
    watercolor: ["Street: Payne's Grey laid wet, with orange and pink dropped in", "Shirt: bare paper with a cool violet-grey in the folds", "Reflections: pull each light straight down with a damp brush"],
  },
  {
    name: "rain-profile", title: "Profile in the Rain", category: "figure",
    description: "A clean side view of a woman in a white shirt and grey tie, one hand at her collar and one on her hip.",
    view: ["half-body", "profile", "warm-ambient", "intermediate"], tags: ["street", "rain", "shirt", "tie", "bun", "hands", "bokeh"],
    focus: "Draw the profile as one line from the hairline to the collar. The angles of the nose, lips and chin matter more than their details.",
    landmarks: ["The ear sits behind the middle of the head", "The bun continues the slope from the chin up through the ear", "The elbow on the right is the widest point of the pose"],
    watercolor: ["Skin: Burnt Sienna + Raw Sienna, with a red glow at the back of the neck", "Shirt: bare paper, with folds in thin Cobalt + Burnt Sienna", "Lights: soft wet circles of red, green and amber"],
  },
  {
    name: "gold-sari-jasmine", title: "Gold Sari, Jasmine Braid", featured: true, category: "figure",
    description: "A woman in a cream and gold silk sari holds a dance-like hand gesture, a string of jasmine along her braid.",
    view: ["half-body", "front", "dramatic", "advanced"], tags: ["indian", "sari", "silk", "jasmine", "braid", "bindi", "hands", "traditional-dress"],
    focus: "Follow the gold border. It crosses the chest, turns over the shoulder and shows every change in the form below.",
    landmarks: ["The bindi, nose and chin share one centre line", "The two hands sit one above the other in front of the waist", "The braid falls in front of the shoulder to below the elbow"],
    watercolor: ["Silk: Naples Yellow, with Raw Umber in the folds", "Border: Yellow Ochre + Burnt Sienna, with bare sparks for the shine", "Background: Indigo + Burnt Umber, soft at the edges"],
  },
  {
    name: "banyan-lake-sari", title: "Sari Under the Banyan", category: "figure",
    description: "A woman in a cream and gold sari stands by a still lake at sunset, under the hanging roots of a banyan tree.",
    view: ["half-body", "front", "golden-hour", "intermediate"], tags: ["sari", "silk", "jasmine", "braid", "bindi", "banyan", "lake", "outdoor", "traditional-dress"],
    focus: "The tree frames her with a dark arch. Block in that arch before the figure so her pale sari has something to stand against.",
    landmarks: ["The branch passes well above her head", "The braid hangs in front and ends below the crossed hands", "The far shore is about level with the shoulders"],
    watercolor: ["Sky and water: one Rose and Naples Yellow wash for both", "Tree: Burnt Umber + Ultramarine, dry brush for the bark", "Sari: bare paper, warm on the lake side and cool under the tree"],
  },
  {
    name: "emerald-necklace", title: "Emerald Necklace and Gold Silk", featured: true, category: "face",
    description: "A softly smiling woman wears a long diamond and emerald necklace, a small nose stud and jasmine in her hair.",
    view: ["head-shoulders", "front", "window", "intermediate"], tags: ["indian", "jewelry", "necklace", "sari", "silk", "jasmine", "nose-ring", "smile"],
    focus: "The necklace makes a long U that follows the neck and chest. Draw the U and the spacing of the discs before you add any stones.",
    landmarks: ["The discs grow larger towards the centre", "The smile lifts the lower lids a little", "Loose curls frame the face on both sides"],
    watercolor: ["Skin: Raw Sienna + Burnt Sienna, with Rose on the cheeks", "Silk: Yellow Ochre + Quinacridone Gold", "Emeralds: single touches of Viridian, last of all"],
  },
  {
    name: "red-top-front", title: "Red Top, Raised Arm", category: "figure",
    description: "A front view in a garden: a red off-shoulder top, one arm behind the head and one hand on the hip.",
    view: ["half-body", "three-quarter", "golden-hour", "intermediate"], tags: ["raised-arm", "bun", "garden", "red", "bokeh", "outdoor", "direct-gaze"],
    focus: "The raised arm lifts one shoulder and drops the other. Set the angle of the shoulders first, then the opposite angle of the hips.",
    landmarks: ["The collarbones meet at the pit of the neck, below the chin", "The raised forearm passes behind the head at about chin level", "The thumb on the hip points forward"],
    watercolor: ["Red: Cadmium Red in one wash, with Alizarin Crimson in the shade", "Skin: thin Rose + Naples Yellow, with a little red reflected under the chin", "Garden: soft greens, kept paler than the hair"],
  },
  {
    name: "grey-tie-portrait", title: "Grey Tie, City Lights", category: "face",
    description: "A woman with loose curls and a high bun looks straight at us, her fingers resting beside the knot of a grey tie.",
    view: ["head-shoulders", "three-quarter", "warm-ambient", "intermediate"], tags: ["street", "shirt", "tie", "bun", "curls", "hands", "bokeh", "direct-gaze"],
    focus: "The head tilts, so the eyes, nose and mouth all tilt with it. Draw the centre line first and keep each feature square to it.",
    landmarks: ["The eye line slopes down to the right", "The collar points frame the knot of the tie", "The fingers lie almost flat across the chest"],
    watercolor: ["Skin: Burnt Sienna + Raw Sienna, cooler near the jaw", "Tie: Payne's Grey, one flat shape", "Lights: drop amber and red into a wet grey wash"],
  },
  {
    name: "laugh-behind-hand", title: "Laughing Behind Her Hand", category: "face",
    description: "Eyes closed and head down, a woman laughs and half covers her mouth, with blurred evening lights behind her.",
    view: ["head-shoulders", "three-quarter", "warm-ambient", "advanced"], tags: ["expression", "laughing", "eyes-closed", "hands", "bun", "curls", "bokeh"],
    focus: "A real laugh pushes the cheeks up until the eyes close. Draw the cheek first and let the lids curve over it.",
    landmarks: ["The closed lids are two downward curves", "The fingertips reach the side of the nose", "The hand is about as long as the face from chin to brow"],
    watercolor: ["Skin: Burnt Sienna + Rose, warmer on the cheeks and fingertips", "Hand: paint the gaps between the fingers in one darker mix", "Shirt: bare paper with pale grey folds"],
  },
  {
    name: "neon-street", title: "Neon Street, Hand on Hip", category: "figure",
    description: "A woman in a white shirt, grey tie and pleated skirt with a frilled hem poses on a wet street under neon signs.",
    view: ["half-body", "three-quarter", "warm-ambient", "intermediate"], tags: ["street", "neon", "rain", "shirt", "tie", "pleats", "bun", "raised-arm"],
    focus: "The arms zigzag and the pleats run straight. Get the big angles of the arms first, then rule the pleats lightly from the waist.",
    landmarks: ["The raised elbow is about level with the chin", "The tie hangs straight and gives you a true vertical to check against", "The pleats spread wider towards the hem"],
    watercolor: ["Street: Indigo + Burnt Umber, very wet", "Neon: clean Rose and Cobalt on dry white paper", "Skirt: Payne's Grey, with a darker stroke inside each pleat"],
  },
];

const dimMap = dims as Record<string, number[]>;

export function makeMyPickReferences() {
  return drafts.map(({ name, view: [shot, angle, lighting, difficulty], tool = "Grok", mono, featured = false, tags, focus, landmarks, watercolor, ...ref }) => {
    const file = `pick-${name}.jpg`;
    const [width, height] = dimMap[file];
    const noPerson = ref.category === "setting";
    return {
      ...ref,
      slug: `pick-${name}`,
      file,
      width,
      height,
      shot,
      angle,
      lighting,
      gender: noPerson ? "none" : "woman",
      ageGroup: noPerson ? "none" : "adult",
      difficulty,
      mediums: mono ? ["pencil"] : ["pencil", "watercolor"],
      tags: ["my-pick", "ai-generated", ...tags],
      credit: `Supplied by the site owner · made with ${tool} (AI-generated)`,
      // Private creations, so there is no source page to link.
      creditUrl: null,
      featured,
      notes: {
        focus,
        landmarks,
        pencil: noPerson
          ? ["Rule the roof line and the edges of the path with 2H", "Mass the leaves in three tones with 2B before any detail", "Save 4B for the doorway and the gaps under the pots"]
          : defaultNotes(lighting, ref.category).pencil,
        watercolor: watercolor ?? [],
      },
    };
  });
}
