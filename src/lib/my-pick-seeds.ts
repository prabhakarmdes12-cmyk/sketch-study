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
    shot: "close-up" | "head-shoulders" | "half-body" | "full-body" | "sheet" | "scene",
    angle: "front" | "three-quarter" | "profile" | "multi",
    lighting: "window" | "hard-sun" | "golden-hour" | "soft-studio" | "dramatic" | "warm-ambient",
    difficulty: "beginner" | "intermediate" | "advanced",
  ];
  category: "face" | "figure" | "turnaround" | "setting";
  tool?: "GPT Image";
  /** Black and white, so pencil only. */
  mono?: boolean;
  featured?: boolean;
  tags: string[];
  /** Replaces the default first pencil step. */
  firstStep?: string;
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
    name: "navy-kurti-garden", title: "Navy Kurti in the Garden", category: "figure",
    description: "A woman in a sheer navy kurti and white leggings stands among garden flowers, one hand resting at her waist.",
    view: ["full-body", "three-quarter", "golden-hour", "intermediate"], tags: ["indian", "kurti", "sheer-fabric", "layers", "standing", "garden", "bokeh", "outdoor", "direct-gaze"],
    focus: "One thin cloth shows three values: pale over the leggings, middle over skin, dark over the navy top. Match those three before you draw a fold.",
    landmarks: ["The hem sits about four heads below the top of the head", "The side slit opens over the hip and shows the full curve of the thigh", "The frame ends at the shins, so leave paper for the feet if you want to add them"],
    watercolor: ["Kurti: one thin wash of Indigo, then a second only where the cloth is doubled", "Leggings: bare paper with a blue-grey shadow down the inside", "Flowers: drop Rose and Cadmium Yellow into damp green"],
  },
  {
    name: "veil-bride", title: "Bride in Side Light", category: "face",
    description: "A bride in a thin tulle veil and a jewelled hairband looks at us from a dark hall, with low sun behind her.",
    view: ["half-body", "three-quarter", "dramatic", "advanced"], tags: ["bride", "veil", "tulle", "white-dress", "updo", "hairband", "rim-light", "dark-background", "costume-pair"],
    focus: "The veil has no colour of its own. Paint what is behind it, a little paler, and leave light lines only where the cloth folds.",
    landmarks: ["The eye line climbs to the right because the head tilts", "The hairband curves over the head and shows its roundness", "Only one ear shows, level with the eyes and nose"],
    watercolor: ["Skin: Raw Sienna + Rose, with Burnt Umber on the shadow side", "Veil: a thin grey-green glaze, with lifted lines for the folds", "Background: Prussian Blue + Burnt Umber, kept soft"],
  },
  {
    name: "red-gold-sari", title: "Red and Gold Sari in Side Light", featured: true, category: "face",
    description: "A woman in a red sari with a wide gold border and a sheer veil smiles slightly in a dark hall. It has the same light and pose as Bride in Side Light.",
    view: ["half-body", "three-quarter", "dramatic", "advanced"], tags: ["indian", "sari", "veil", "bindi", "gold-border", "traditional-dress", "updo", "rim-light", "dark-background", "costume-pair"],
    focus: "Draw this beside Bride in Side Light. The head and light barely change, so you can see what the colour and border do to the picture.",
    landmarks: ["The bindi sits on the centre line, just above the brows", "The gold border runs from the waist up to the shoulder in one long diagonal", "The border on the veil falls straight, so it works as a plumb line beside the face"],
    watercolor: ["Red: Pyrrol Scarlet, with Alizarin Crimson in the folds", "Gold: Yellow Ochre first, then Burnt Umber for the pattern", "White cloth: bare paper with a little warm red reflected into it"],
  },
  {
    name: "studio-kneel", title: "Kneeling Pose in the Art Studio", category: "figure",
    description: "A model kneels on a wooden table in a sunny art studio, one arm curved over her head and the other bent behind it.",
    view: ["full-body", "front", "window", "advanced"], tags: ["kneeling", "raised-arm", "life-model", "art-studio", "curly-hair", "bob", "denim", "bare-feet", "foreshortening"],
    focus: "The pose is one long S from the raised wrist, down the side of the body, to the knee. Draw that curve before any outline.",
    landmarks: ["The raised elbow is slightly higher than the top of the head", "The shoulders tilt one way and the hips tilt the other", "The two knees rest almost level on the table and carry the weight"],
    watercolor: ["Skin: Raw Sienna + Burnt Sienna, warmer at the knees and feet", "Denim: Ultramarine + Burnt Sienna, lifted along the seams", "Studio: pale grey and Raw Sienna, with the sun patches left as paper"],
  },
  {
    name: "emerald-pendant-roses", title: "Emerald Pendant Among Roses", category: "face",
    description: "A woman with a sharp black bob wears a diamond necklace with an emerald drop and a peach embroidered dress in a rose garden.",
    view: ["half-body", "three-quarter", "golden-hour", "intermediate"], tags: ["jewelry", "necklace", "emerald", "bob", "fringe", "embroidery", "roses", "garden", "direct-gaze"],
    focus: "The hair is the darkest shape and the necklace is the lightest. Place those two first and fit every other tone between them.",
    landmarks: ["The bob ends at about the level of the chin", "The fringe opens over one brow and hides part of the other", "The two rows of leaves meet in a V, and the drop hangs from its point"],
    watercolor: ["Hair: Indigo + Burnt Umber in one wet shape, with a lifted blue shine", "Dress: Naples Yellow + Rose, with the embroidery added dry", "Emerald: Viridian, darker at the edge, with one bare spark"],
  },
  {
    name: "dark-bob-quick", title: "Dark Bob, Low Light", category: "face",
    description: "A front view of a woman with a dark curly bob and a white strappy top against a dark room. The picture is small, so use it for quick studies.",
    view: ["half-body", "front", "warm-ambient", "beginner"], tags: ["quick-study", "low-key", "curly-hair", "bob", "dark-background", "bokeh", "direct-gaze", "plain-top"],
    focus: "Give this one ten minutes. Use three tones only: light for the top, middle for the skin, dark for the hair and room.",
    landmarks: ["The hair is widest at about the level of the mouth", "The parting is off centre, so one side of the hair is fuller", "The straps lead up to the slope of the shoulders"],
    watercolor: ["Skin: one wash of Raw Sienna + Burnt Sienna", "Hair and room: Burnt Umber + Indigo, letting the edges join", "Lights: lift two soft circles while the wash is damp"],
  },
  {
    name: "green-gold-blouse", title: "Green Blouse, Pink Sari", category: "face",
    description: "A woman with a loose brown updo touches her jaw. She wears a green blouse edged in gold and a sheer pink sari.",
    view: ["half-body", "three-quarter", "window", "advanced"], tags: ["sari", "embroidery", "gold-border", "updo", "loose-curls", "hands", "green", "direct-gaze"],
    focus: "The fingers barely touch the jaw. Keep the shadow between them small and soft, or the hand will look stuck on.",
    landmarks: ["The far eye sits close to the outer edge of the cheek", "The ear sits between the eye line and the base of the nose, half covered by hair", "The two gold borders meet in a V below the neck"],
    watercolor: ["Skin: very thin Rose + Naples Yellow, with a cool grey under the jaw", "Blouse: Viridian + Burnt Umber, with paper left for the gold", "Sari: a pale Rose glaze, with the pattern added when dry"],
  },
  {
    name: "red-lips-shoulder", title: "Red Lips, Over the Shoulder", category: "face",
    description: "A woman with a wavy ponytail and red lips looks back over her shoulder in a glossy pink high-necked top, on plain white.",
    view: ["head-shoulders", "three-quarter", "soft-studio", "intermediate"], tags: ["over-shoulder", "back-view", "ponytail", "wavy-hair", "red-lips", "glossy-fabric", "plain-background", "direct-gaze"],
    focus: "The body faces away and the head turns back. Draw the neck as a twisting cylinder, with the collar as a ring around it.",
    landmarks: ["The ear sits between the eye line and the base of the nose", "The ponytail starts high on the head and falls behind the near shoulder", "The chin points out past the collar, above the near shoulder"],
    watercolor: ["Skin: thin Rose + Raw Sienna, with a cool grey on the back", "Lips: Pyrrol Scarlet in one touch, with a bare highlight", "Glossy top: Rose + Burnt Sienna, with hard white shapes left as paper"],
  },
  {
    name: "map-reader-painted", title: "The Map Reader, Painted", featured: true, category: "figure",
    description: "A woman in a yellow floral dress and headscarf looks down at an old map, in a thick oil-paint style with folk patterns at the edges.",
    view: ["half-body", "profile", "golden-hour", "intermediate"], tags: ["painterly", "oil-style", "reading", "map", "headscarf", "floral-dress", "pattern", "yellow", "looking-down", "photo-painting-pair"],
    focus: "Compare it with The Map Reader, Photo. See how the paint version groups the leaves into bigger shapes and saves the sharp edges for the face.",
    landmarks: ["The head tips down, so the ear sits higher than the eye", "The gaze runs from the eye along a diagonal to the map", "The forearm is nearly level and makes a base for the pose"],
    watercolor: ["Dress: a flat wash of New Gamboge, with flowers added when dry", "Garden: Sap Green + Indigo in broad strokes", "Patterns: Burnt Sienna and Prussian Blue, drawn with the tip of the brush"],
  },
  {
    name: "map-reader-photo", title: "The Map Reader, Photo", category: "figure",
    description: "The photo-style version of The Map Reader: the same yellow floral dress, headscarf and old map, with the face turned to us.",
    view: ["half-body", "three-quarter", "golden-hour", "intermediate"], tags: ["map", "headscarf", "floral-dress", "pattern", "yellow", "pearl-earring", "garden", "bokeh", "direct-gaze", "photo-painting-pair"],
    focus: "The flowers bend with the cloth. Draw the folds and the sleeve first, then let each flower follow them.",
    landmarks: ["The body is almost side-on while the face turns to three-quarter", "The pearl hangs just below the ear, level with the nose", "The far hand is mostly hidden, so the near hand explains the grip"],
    watercolor: ["Dress: New Gamboge, with Raw Sienna in the shaded folds", "Map: Raw Sienna + a little Burnt Umber, with fine lines when dry", "Garden: wet-in-wet greens, with pale yellow lights lifted out"],
  },
  {
    name: "black-lace-sunlight", title: "Eyes Closed in Leaf Light", category: "figure",
    description: "A woman in a black lace dress with sheer sleeves sits in a garden, eyes closed and face lifted, with small spots of sun on her skin.",
    view: ["half-body", "three-quarter", "golden-hour", "advanced"], tags: ["dappled-light", "eyes-closed", "looking-up", "lace", "sheer-fabric", "puff-sleeves", "long-hair", "black-dress", "garden", "seated"],
    focus: "Model the face as if the sun spots were not there. Then lift or leave the spots, and bend each one over the cheek and neck.",
    landmarks: ["The head tips back, so the ear sits lower than the eye", "The line from chin to neck is long and open", "The puffed sleeve ends in a lace band above the elbow"],
    watercolor: ["Skin: mask the sun spots, then wash Raw Sienna + Rose over them", "Dress: Indigo + Burnt Umber, thinner where the arm shows through", "Hair: Burnt Umber, with a warm orange edge against the light"],
  },
  {
    name: "blonde-black-lace", title: "Black Lace, Blonde Waves", category: "figure",
    description: "A blonde woman in a black lace dress with puffed sleeves sits under a branch and looks down at us with her chin raised.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["dappled-light", "blonde", "wavy-hair", "lace", "puff-sleeves", "black-dress", "garden", "seated", "outdoor", "direct-gaze"],
    focus: "The pale hair needs dark around it. Darken the green behind each wave and the hair will appear without outlines.",
    landmarks: ["The raised chin drops the ear below the eye line", "The branch makes an arch that frames the head", "Both arms come forward and meet in the lap, out of view"],
    watercolor: ["Hair: Naples Yellow, with Raw Umber only in the deepest gaps", "Dress: Payne's Grey + Burnt Umber, with soft edges on the sleeve", "Skin: thin Rose + Naples Yellow, with cool leaf shadows on the chest"],
  },
  {
    name: "platinum-blue", title: "Platinum Hair on Blue-Grey", category: "face",
    description: "A woman with platinum hair and blue eyes faces us in a plain white strapless top, against a mottled blue-grey backdrop.",
    view: ["half-body", "front", "soft-studio", "intermediate"], tags: ["blonde", "platinum-hair", "blue-eyes", "cool-palette", "studio-backdrop", "plain-top", "direct-gaze"],
    focus: "Almost everything here is cool, so the lips and cheeks look warmer than they are. Mix the blues first, then judge the pinks beside them.",
    landmarks: ["The eyes sit close to the halfway line of the head", "The hair falls behind one shoulder and in front of the other", "The near shoulder is the largest light shape after the hair"],
    watercolor: ["Hair: bare paper, with a thin grey-green in the shadows", "Skin: Rose + Naples Yellow, cooled with Cobalt in the shade", "Backdrop: Indigo + Payne's Grey, mottled while wet"],
  },
  {
    name: "velvet-sheet", title: "Burgundy Velvet: Five-View Sheet", category: "turnaround",
    description: "A freckled woman with a ponytail in a burgundy velvet dress: front, side, two three-quarter views and one full-length view.",
    view: ["sheet", "multi", "soft-studio", "intermediate"], tags: ["turnaround", "proportions", "velvet", "ponytail", "freckles", "heels", "warm-cool-pair"],
    firstStep: "Work one panel at a time with 2H: the full-length view is at a much smaller scale, so level lines won't carry across the sheet",
    focus: "Velvet is dark where it faces you and light where it turns away. Look for the shine along the edges, not in the middle.",
    landmarks: ["The two three-quarter views are nearly the same pose: one in cool light, one in warm", "In the full-length view she is a little over seven heads tall, heels included", "There is no back view, so the ponytail and side view are your only clues to the back"],
    watercolor: ["Velvet: Alizarin Crimson + Burnt Umber, with soft lifted edges", "Skin: Rose + Raw Sienna, with freckles added when almost dry", "Warm view: a glaze of Naples Yellow + Rose over the dry wash"],
  },
  {
    name: "white-veil-sheet", title: "White Dress and Veil: Four-View Sheet", category: "turnaround",
    description: "A woman with very long black hair in a white dress and thin veil: front, side, three-quarter and full-length views.",
    view: ["sheet", "multi", "soft-studio", "intermediate"], tags: ["turnaround", "proportions", "bride", "veil", "white-dress", "long-hair", "sheer-fabric", "drapery"],
    firstStep: "Work one panel at a time with 2H: the full-length view is at a smaller scale, so level lines won't carry across the sheet",
    focus: "The veil hangs from the top of the head like a tent. Draw the head inside it first, then the few lines where the cloth touches and falls.",
    landmarks: ["In the full-length view she is about seven and a half heads tall, hem included", "The sash sits about two and a half heads below the top of the head", "The side view leaves out the sheer sleeve, so copy the sleeve from the other views"],
    watercolor: ["Dress: bare paper, with Cobalt + Burnt Sienna in the pleats", "Veil: one very thin grey glaze over the dry hair and wall", "Hair: Indigo + Burnt Umber, one shape on each side"],
  },
  {
    name: "sunlit-hands", title: "Two Hands in Window Light", featured: true, category: "face",
    description: "A woman holds both hands to her neck while bars of hard window light cross her face, arms and the wall behind.",
    view: ["half-body", "three-quarter", "hard-sun", "advanced"], tags: ["hands", "cast-shadow", "window-shadows", "tilted-head", "low-bun", "plain-top", "direct-gaze"],
    focus: "The shadow edge crosses the face, hands and arms. Follow it as one line: every bend tells you which way the form turns.",
    landmarks: ["The head tilts, so the eye line climbs to the right", "The wrists stand close together below the chin and open into a V", "The fingertips reach the jaw just below the ear"],
    watercolor: ["Light: a first wash of Naples Yellow + Rose over all the skin", "Shadow: Burnt Sienna + Ultramarine in one crisp shape on top", "Wall: a thin blue-grey, cut around the sun patches"],
  },
  {
    name: "silver-headpiece", title: "Silver Headpiece and Jeans", category: "figure",
    description: "A woman in a green top, blue jeans and a hanging silver headpiece stands with her hands behind her, crossed by window light.",
    view: ["half-body", "three-quarter", "hard-sun", "intermediate"], tags: ["standing", "headpiece", "jewelry", "denim", "cast-shadow", "window-shadows", "plain-background", "direct-gaze"],
    focus: "The body faces to one side while the head faces us. Mark the centre line on the head, chest and hips, and see how it turns.",
    landmarks: ["The headpiece hangs along the centre line of the forehead", "The bent elbow is about level with the hem of the top", "The hanging chains fall straight, so they work as plumb lines"],
    watercolor: ["Jeans: Ultramarine + Burnt Sienna, lighter on the front of the thigh", "Top: Sap Green + Naples Yellow, with a cooler green in the folds", "Silver: leave paper dots, then add Payne's Grey beside them"],
  },
  {
    name: "short-curls-smile", title: "Short Curls, Slight Smile", category: "face",
    description: "A woman with short black curls smiles slightly in window light, her face close to the front and the wall soft behind her.",
    view: ["head-shoulders", "front", "window", "intermediate"], tags: ["curly-hair", "short-hair", "deep-skin-tone", "smile", "window-shadows", "direct-gaze"],
    focus: "Block in the hair as one dark cloud, then break only its outline with curls. The inside can stay almost empty.",
    landmarks: ["The hair is about twice as wide as the face", "The jaw casts a shadow across the neck to the shoulder on the right", "The smile is in the corners of the mouth: they turn up while the lips stay closed"],
    watercolor: ["Skin: Burnt Sienna + Raw Sienna, then Burnt Umber + Rose for the shadow", "Hair: Indigo + Burnt Umber, very wet, pulled out with a fine brush", "Wall: Naples Yellow + a little grey, with soft bright patches"],
  },
];

const dimMap = dims as Record<string, number[]>;

export function makeMyPickReferences() {
  return drafts.map(({ name, view: [shot, angle, lighting, difficulty], tool = "Grok", mono, featured = false, tags, firstStep, focus, landmarks, watercolor, ...ref }) => {
    const file = `pick-${name}.jpg`;
    const [width, height] = dimMap[file];
    const noPerson = ref.category === "setting";
    const pencil = defaultNotes(lighting, ref.category).pencil;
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
          : firstStep ? [firstStep, ...pencil.slice(1)] : pencil,
        watercolor: watercolor ?? [],
      },
    };
  });
}
