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
  {
    name: "kaya", title: "Kaya: Head Turnaround, Long Braid",
    description: "A Lakota model in a rust T-shirt, with one thick black braid down her back, in five head views.",
    view: ["head", "soft-studio", "beginner"], tags: ["native-american", "braid", "black-hair", "strong-cheekbones"],
    focus: "The braid starts behind the skull, so it moves from hidden to centre as she turns. Draw its line before the plaits.",
    landmarks: ["The cheekbone makes the outer edge of the face in the three-quarter view", "The braid begins level with the mouth", "The ear covers the space between the eyes and the nose base"],
    watercolor: ["Skin: Raw Sienna + Burnt Sienna", "Hair: Indigo + Burnt Umber, leaving one soft shine on the crown", "T-shirt: Light Red in one wash, darker under the arm"],
  },
  {
    name: "ximena", title: "Ximena: Huipil and Indigo Skirt",
    description: "A Zapotec model from Oaxaca in an embroidered blouse and full skirt, with a red ribbon in her braided crown, in five standing views.",
    view: ["full", "soft-studio", "intermediate"], tags: ["mexican", "oaxaca", "traditional-dress", "embroidery", "braids", "standing"],
    focus: "The red band on the skirt is an ellipse. Curve it a little more than you expect and the skirt turns round.",
    landmarks: ["She is about six and a half heads tall", "The flowers follow the square neck at the front and the back", "The blouse hem cuts the figure near the middle"],
    watercolor: ["Skirt: Indigo + Ultramarine, with darker lines in the gathers", "Flowers: drops of Permanent Rose, then a few darker centres", "Blouse: leave it white and shade with thin grey-violet"],
  },
  {
    name: "linh", title: "Linh: Jade Ao Dai Turnaround",
    description: "A slim Vietnamese model in a pale jade ao dai over white trousers, with waist-length hair, in five standing views.",
    view: ["full", "soft-studio", "intermediate"], tags: ["vietnamese", "ao-dai", "traditional-dress", "long-hair", "silk", "standing"],
    focus: "The tunic is two long panels, one in front and one behind. The white strip at the side shows where they part.",
    landmarks: ["The side slit opens at the waist and is widest to see in profile", "Her hair lies in front of the shoulders in the first two views and behind in the rest", "The sleeve ends at the wrist, level with the top of the thigh"],
    watercolor: ["Tunic: Viridian + Raw Sienna, very thin, with a second layer in the folds", "Trousers: white paper with pale green-grey shadows", "Hair: one long dark wash, lifted once along the shine"],
  },
  {
    name: "freya", title: "Freya: Athletic Full-Length Turnaround",
    description: "A Danish model with a rower's build, in navy sportswear, so the shoulder, arm and leg muscles are easy to read in five views.",
    view: ["full", "soft-studio", "intermediate"], tags: ["athletic", "muscular", "anatomy", "ponytail", "standing", "body-type"],
    focus: "Use her to learn muscle rhythm. The bulges on the two sides of an arm or a leg are never level with each other.",
    landmarks: ["She is about eight heads tall", "The outer calf sits higher than the inner calf", "From behind, the straps leave the shoulder blades open to view"],
    watercolor: ["Skin: Raw Sienna + Rose, cooler in the shadows between muscles", "Navy: Indigo, one wash with a darker side", "Keep the light side of each limb as bare paper"],
  },
  {
    name: "amara", title: "Amara: Head Turnaround, Yellow Headwrap",
    description: "A Senegalese model with very deep skin and a mustard headwrap knotted at the back, in five head views on dark teal.",
    view: ["head", "window", "advanced"], tags: ["senegalese", "deep-skin-tone", "headwrap", "drapery", "low-key"],
    focus: "The folds all travel to one knot. Find the knot in the last view, then trace the folds back to the forehead.",
    landmarks: ["The wrap adds height and depth to the skull but leaves the ear lobe free", "The front edge runs from the forehead down behind the ear", "Highlights sit on the forehead, nose and cheekbone"],
    watercolor: ["Headwrap: New Gamboge + Raw Sienna, with Burnt Umber in the folds", "Skin: Burnt Umber + Ultramarine + a touch of Alizarin", "Wall: Viridian + Indigo, laid dark in one go"],
  },
  {
    name: "kenji", title: "Kenji: Head Turnaround, Silver Temples",
    description: "A Japanese model in his fifties with swept-back greying hair, light stubble and an indigo linen shirt, in five head views.",
    view: ["head", "window", "intermediate"], gender: "man", tags: ["japanese", "grey-hair", "stubble", "mature", "wrinkles"],
    focus: "Lines on an older face mark changes of plane. Shade the plane first and add the line last, if you still need it.",
    landmarks: ["The hair is lightest at the temples", "The band collar shows the tilt of the neck", "In profile the brow stands further forward than the eye"],
    watercolor: ["Hair: Payne's Grey, dry brush over white paper", "Shirt: Indigo + a little Burnt Sienna", "Stubble: a pale grey glaze, with no single hairs"],
  },
  {
    name: "leilani", title: "Leilani: Seated Turnaround",
    description: "A Samoan model with a full figure sits on a wooden stool in a coral dress, hands on her thighs, in five views.",
    view: ["full", "warm-ambient", "intermediate"], tags: ["samoan", "seated", "curvy", "body-type", "foreshortening", "bun"],
    focus: "From the front the thighs point straight at us and look very short. The profile shows how long they really are.",
    landmarks: ["The seat of the stool is level in every view", "The knees are lower than the hips", "The back leans forward very slightly from the hips"],
    watercolor: ["Dress: Cadmium Red Light + Rose, thinner where the light hits", "Stool: Burnt Umber, with one dark line under the seat", "Wall: a very pale wash of Raw Sienna"],
  },
  {
    name: "aisyah", title: "Aisyah: Hijab Drapery Turnaround",
    description: "A Malaysian model in a dusty-rose hijab, in five views that show how the cloth falls over head, chest and back.",
    view: ["head", "soft-studio", "beginner"], tags: ["malaysian", "hijab", "drapery", "pink", "traditional-dress"],
    focus: "The cloth hangs from two places, the crown and the shoulders. All the big folds run between them.",
    landmarks: ["The folds make deep U shapes under the chin", "The cloth reaches further down the back than the chest", "The face opening narrows to a thin slice in the fourth view"],
    watercolor: ["Cloth: Quinacridone Rose + a little Burnt Sienna in one pale wash", "Folds: the same mix, stronger, with one soft and one hard edge", "Skin: Raw Sienna + Rose, warmer than the cloth"],
  },
  {
    name: "meera", title: "Meera: Bharatanatyam Half-Sit Turnaround",
    description: "A Tamil dancer holds the aramandi half-sit in a green and gold silk costume with ankle bells, in five views.",
    view: ["full", "warm-ambient", "advanced"], tags: ["indian", "tamil", "bharatanatyam", "dancer", "traditional-dress", "jewelry", "symmetry"],
    focus: "Two shapes hold the pose: a triangle from the waist to the elbows and a diamond from the hips to the feet.",
    landmarks: ["The head, belt and pleated fan share one centre line", "The knees go out over the feet, not forward", "The second and fourth views turn only a little, so compare them closely with the front and the back"],
    watercolor: ["Silk: Viridian + a little Burnt Umber", "Gold: Yellow Ochre first, then Burnt Sienna shadows and paper-white sparks", "Wall: Burnt Sienna + Light Red, so the green stands out"],
  },
  {
    name: "noor", title: "Noor: Tailored Half-Body Turnaround",
    description: "A Lebanese model with a sleek dark bob, in a charcoal suit and white T-shirt, in five views to the thigh.",
    view: ["half", "window", "intermediate"], tags: ["lebanese", "bob", "suit", "tailoring", "neutral-tones"],
    focus: "A jacket has its own bones: shoulder, lapel and hem. Block it like a box and let the body show only at the waist.",
    landmarks: ["The hair ends just above the shoulders in every view", "The lapels meet the button near the waist", "The centre back seam shows how far she has turned"],
    watercolor: ["Suit: Payne's Grey + Burnt Umber, one even wash", "T-shirt: bare paper, the brightest shape on the page", "Wall: Cobalt + a little Burnt Sienna, with soft cast shadows"],
  },
  {
    name: "chiyo", title: "Chiyo: Kimono and Obi Turnaround",
    description: "A Japanese model in a slate-blue kimono with a pale gold obi, in five standing views that show how the sleeves and the drum knot sit.",
    view: ["full", "soft-studio", "intermediate"], tags: ["japanese", "kimono", "traditional-dress", "obi", "bun", "standing"],
    focus: "A kimono hides the waist and makes one long column. Start with a tall box, then add the sleeves as two flat panels.",
    landmarks: ["Her left side of the collar always crosses on top", "The knot stands out behind only in the side and back views", "The sleeve opens at the wrist and hangs well below it"],
    watercolor: ["Kimono: Cobalt + Payne's Grey, one even wash", "Obi: Yellow Ochre + a little Raw Umber", "Keep the inner collar and the socks as bare paper"],
  },
  {
    name: "anaya", title: "Anaya: Maroon Lehenga Turnaround",
    description: "A North Indian model in a maroon blouse and wide skirt with a gold hem, her long plait down her back, in five standing views.",
    view: ["full", "soft-studio", "intermediate"], tags: ["indian", "lehenga", "traditional-dress", "embroidery", "braid", "standing", "red"],
    focus: "The skirt is a cone. Its gold hem is a wide ellipse, so the pattern gets narrower and closer at both sides.",
    landmarks: ["The waistband is the narrowest point in every view", "The fingertips hang above the gold hem", "The plait ends near the bottom of the blouse"],
    watercolor: ["Maroon: Alizarin Crimson + Burnt Umber", "Gold: Yellow Ochre dots over a dry wash, then a few dark gaps", "Paint the ivory wall very thin so the skirt edge stays sharp"],
  },
  {
    name: "kabir", title: "Kabir: Kurta and Turban Turnaround",
    description: "A Punjabi model with a full beard, an orange turban and an off-white kurta, in five standing views on olive grey.",
    view: ["full", "window", "intermediate"], gender: "man", tags: ["indian", "punjabi", "turban", "beard", "kurta", "traditional-dress", "standing"],
    focus: "The turban is a solid form with its own turn. Follow the folds from the peak at the forehead round to the back.",
    landmarks: ["The kurta hem falls at the knees", "The side slit opens below the hand", "The beard hides the jaw, so place the chin before you draw it"],
    watercolor: ["Turban: Cadmium Orange, with Burnt Sienna between the folds", "Kurta: warm white paper with shadows of Raw Umber + Cobalt", "The dark wall draws the white edge for you, so paint it early"],
  },
  {
    name: "elena", title: "Elena: Pregnant Figure Turnaround",
    description: "A Spanish model, late in pregnancy, in a fitted terracotta dress, turned from front to back in six steps.",
    view: ["full", "soft-studio", "intermediate"], tags: ["pregnant", "maternity", "body-type", "bun", "standing", "six-view"],
    focus: "The weight in front changes the whole pose. The lower back curves in and the shoulders move back to balance it.",
    landmarks: ["The belly is furthest forward a little below the elbow", "From the front, only the shading shows how round the belly is", "From behind you can hardly tell that she is pregnant"],
    watercolor: ["Dress: Light Red + Raw Sienna in one warm wash", "Belly: soften the shadow edge with a damp brush", "Skin: the same mix, thinner, with a little Rose"],
  },
  {
    name: "rosa", title: "Rosa: Full-Length Turnaround, Age 75",
    description: "A Peruvian woman in her seventies with a short white plait, in a berry cardigan and wool skirt, in five standing views.",
    view: ["full", "soft-studio", "intermediate"], senior: true, tags: ["peruvian", "white-hair", "wrinkles", "knitwear", "body-type", "standing"],
    focus: "Age shows in the posture before it shows in the face. Note the short neck, the rounded back and the thicker waist.",
    landmarks: ["She is about six and a half heads tall", "In profile the head sits forward of the shoulders", "The cardigan hem ends level with the wrists"],
    watercolor: ["Cardigan: Alizarin Crimson + Cadmium Red, with a rough, dry second layer for the wool", "Skirt: Payne's Grey + Burnt Umber", "Hair: bare paper with pale blue-grey between the strands"],
  },
  {
    name: "zuri", title: "Zuri: Kneeling Turnaround",
    description: "A Kenyan model with a shaved head sits back on her heels, hands on her thighs, in five views on deep ochre.",
    view: ["full", "window", "advanced"], tags: ["kenyan", "kneeling", "deep-skin-tone", "shaved-head", "foreshortening", "feet"],
    focus: "The legs fold into a low wedge under the body. Draw the wedge first, then stand the upper body on it.",
    landmarks: ["From the front the thighs are so short that the knees sit just below the hands", "In profile the seat rests on the heels", "The last view shows both soles side by side"],
    watercolor: ["Wall: Yellow Ochre + Burnt Umber, laid first and left to dry", "Skin: Burnt Umber + Ultramarine, warmed with Burnt Sienna", "White top: bare paper with ochre reflected into the shadows"],
  },
  {
    name: "nadia", title: "Nadia: Walking Turnaround",
    description: "A tall Ukrainian model in a black roll-neck and camel trousers, caught in one stride from four sides.",
    view: ["full", "soft-studio", "advanced"], tags: ["ukrainian", "walking", "gesture", "ponytail", "movement", "four-view"],
    focus: "The left leg leads in every view. Mark the front heel and the back toe first, because they decide the balance.",
    landmarks: ["The head stays over the space between the two feet in profile", "The back heel is lifted and the back knee is bent", "From the front the stride almost disappears, and only the foot heights show it"],
    watercolor: ["Trousers: Raw Sienna + Burnt Umber, darker on the back leg", "Roll-neck: Ultramarine + Burnt Umber, with a few lost edges", "Add one soft grey shadow under each foot"],
  },
  {
    name: "imani", title: "Imani: Head Turnaround, Round Afro",
    description: "A Jamaican model with a large round afro, light freckles and a cobalt top, in five head views.",
    view: ["head", "window", "intermediate"], tags: ["jamaican", "afro", "curly-hair", "natural-hair", "freckles", "blue"],
    focus: "The hair is a ball with the skull inside it. Draw the skull lightly first so the face does not end up too low.",
    landmarks: ["The hair is about as wide in profile as from the front", "The ear is mostly covered, with only the lobe showing", "The fourth view shows just a sliver of cheek"],
    watercolor: ["Hair: dab Indigo + Burnt Umber with a damp sponge at the edge", "Skin: Burnt Sienna + Raw Sienna, with a cool light on the cheek", "Top: pure Cobalt or Ultramarine in one wash"],
  },
  {
    name: "mei", title: "Mei: Petite Full-Length Turnaround",
    description: "A petite Chinese model in her late thirties, with a black pixie cut and a belted green dress, in five standing views.",
    view: ["full", "soft-studio", "beginner"], tags: ["chinese", "petite", "body-type", "pixie-cut", "short-hair", "dress", "standing"],
    focus: "A small person does not have a bigger head on the page. Measure the head against the body and trust the number.",
    landmarks: ["She is about six and a half heads tall, even in heels", "The belt is level with the elbows", "The hem ends at the knees in every view"],
    watercolor: ["Dress: Viridian + a little Burnt Sienna", "Fold shadows: the same green with Indigo", "Shoes: almost the same tint as the skin, so draw their edges with care"],
  },
  {
    name: "clara", title: "Clara: Head Tilts, Up to Down",
    description: "A French model keeps the same three-quarter turn and tips her head from the ceiling to the floor in five steps.",
    view: ["head", "window", "advanced"], tags: ["french", "head-tilt", "foreshortening", "bun", "neck", "downcast"],
    focus: "Only the tilt changes here. Look up and the brow, nose and mouth lines curve upwards; look down and they curve the other way.",
    landmarks: ["The ear sits low against the face when she looks up and high when she looks down", "The first view shows the underside of the jaw and the nostrils", "The last view is mostly hair, with the features packed close together"],
    watercolor: ["Skin: Raw Sienna + Rose, cooler under the jaw", "Hair: Burnt Umber + Ultramarine, with a lifted shine on the parting", "Top: Viridian + Payne's Grey, simple and flat"],
  },
  {
    name: "tenzin", title: "Tenzin: Tibetan Chuba Turnaround",
    description: "A Tibetan woman in her forties wears a navy wool robe, a striped woven apron and turquoise beads, in five standing views.",
    view: ["full", "soft-studio", "intermediate"], tags: ["tibetan", "chuba", "traditional-dress", "apron", "braid", "jewelry", "standing"],
    focus: "Heavy wool hides the body and falls as one bell shape. Draw the bell first, then tie it in at the waist.",
    landmarks: ["She is about seven heads tall", "The apron hangs only in front, so it narrows to a strip by the fourth view", "Both plaits end a little above the waist"],
    watercolor: ["Wool: Indigo + a little Burnt Umber, with soft edges", "Apron: thin bands of red, ochre and blue over a dry pale wash", "Beads: Cobalt Turquoise and Cadmium Red, each with a paper-white dot"],
  },
  {
    name: "thandi", title: "Thandi: Beaded Collar Turnaround",
    description: "A full-figured Xhosa woman in her fifties in white cotton, a black headscarf and a wide beaded collar, in five standing views.",
    view: ["full", "soft-studio", "beginner"], tags: ["south-african", "xhosa", "traditional-dress", "beadwork", "headwrap", "deep-skin-tone", "body-type", "standing"],
    focus: "The collar is a flat ring that lies on the shoulders. It is a wide curve in front and a narrow tilted ellipse from the side.",
    landmarks: ["She is about six heads tall, counting the headscarf", "The two pairs of black bands curve with the hem", "In profile the chest and the seat balance each other"],
    watercolor: ["Wall: Light Red + Naples Yellow, laid first around the white dress", "Dress: bare paper, with the wall colour reflected into the shadows", "Skin: Burnt Umber + Ultramarine, warmed with Burnt Sienna"],
  },
  {
    name: "yusuf", title: "Yusuf: Head Turnaround, Silver Moustache",
    description: "A Turkish man in his sixties with a bald crown, silver sides and a full moustache, in five head views on olive green.",
    view: ["head", "window", "intermediate"], gender: "man", senior: true, tags: ["turkish", "bald", "moustache", "beard", "wrinkles", "knitwear", "skull"],
    focus: "The bald crown lets you see the real skull. Draw the ball and the flat side plane before you add the hair.",
    landmarks: ["The skull is far longer from front to back than it is wide", "The hairline runs from above the ear round the back of the head", "The moustache hides the upper lip and juts out in profile"],
    watercolor: ["Skin: Raw Sienna + Light Red, with a pale cool light on the crown", "Hair: paper white with strokes of Payne's Grey", "Wall: Sap Green + Burnt Umber, darker beside the lit side of the face"],
  },
  {
    name: "sofia", title: "Sofia: Cross-Legged Turnaround",
    description: "A Greek woman in a blue linen shirt sits cross-legged with her hands on her knees, in five views.",
    view: ["full", "soft-studio", "advanced"], tags: ["greek", "seated", "cross-legged", "foreshortening", "curly-hair", "linen", "feet"],
    focus: "The base is a low triangle and the body stands on it like a column. Place both knees first, because they set the width.",
    landmarks: ["From the front the knees are wider than the shoulders", "The feet cross under the opposite knees", "From behind the shirt hides the seat and only the knees show at the sides"],
    watercolor: ["Shirt: Cobalt + a touch of Cerulean, with a second layer in the folds", "Trousers: bare paper with warm sand reflected from below", "Floor: Raw Sienna, darker right under the legs"],
  },
  {
    name: "nalini", title: "Nalini: Red-Bordered Sari Turnaround, Age 70",
    description: "A Bengali woman in her seventies in a white cotton sari with a red border, with a silver bun and round glasses, in five standing views.",
    view: ["full", "soft-studio", "intermediate"], senior: true, tags: ["indian", "bengali", "sari", "traditional-dress", "white-hair", "glasses", "bindi", "standing"],
    focus: "The red border is your map. It crosses the body, climbs over the left shoulder and drops down the back.",
    landmarks: ["She is about seven and a half heads tall", "The loose end hangs behind to below the knee", "The pleats fall from the waist just left of centre in the picture"],
    watercolor: ["Border and blouse: Alizarin Crimson + Cadmium Red", "Sari: bare paper, with thin green-grey in the folds", "Wall: Sap Green + Cobalt, thinned until it is quiet"],
  },
  {
    name: "camila", title: "Camila: Deep Squat Turnaround",
    description: "A Colombian athlete holds a deep squat with both arms straight out in front, in five views on light grey.",
    view: ["full", "soft-studio", "advanced"], tags: ["colombian", "squat", "athletic", "sportswear", "foreshortening", "dynamic-pose", "bun"],
    focus: "Find the balance first. In profile, the arms reach forward to balance the hips, which sit well behind the heels.",
    landmarks: ["The thighs are nearly level with the floor", "From the front each arm shrinks to a hand and a short sleeve", "From behind the arms disappear completely"],
    watercolor: ["Shirt: Alizarin Crimson + Burnt Umber", "Leggings: Ultramarine + Burnt Umber, with a lifted light along the thigh", "Shoes: bare paper and one cool grey shadow"],
  },
  {
    name: "petra", title: "Petra: Head Turnaround with Glasses",
    description: "A Czech woman with cropped platinum hair and round black glasses, in five head views on dusty blue.",
    view: ["head", "window", "intermediate"], tags: ["czech", "glasses", "short-hair", "blonde", "skull", "blue-background"],
    focus: "Glasses are two ellipses on a bent bar. As the head turns, the far lens gets narrower first.",
    landmarks: ["The arm of the glasses runs to the top of the ear", "In profile the lens stands clear of the eye", "From behind you see no glasses at all, only the crown and both ears"],
    watercolor: ["Skin: Rose + Naples Yellow, very pale", "Hair: bare paper with a little Raw Umber at the nape", "Frames: neat Ultramarine + Burnt Umber with a fine brush, last"],
  },
  {
    name: "hina", title: "Hina: Shalwar Kameez and Dupatta Turnaround",
    description: "A Pakistani woman in a teal embroidered kameez and white shalwar, a thin white dupatta over her hair, in five standing views.",
    view: ["full", "soft-studio", "intermediate"], tags: ["pakistani", "shalwar-kameez", "dupatta", "traditional-dress", "embroidery", "veil", "standing"],
    focus: "The dupatta is thin cloth hanging from two places: the head and the shoulders. Draw its folds straight down from those points.",
    landmarks: ["She is a little over seven heads tall", "The kameez ends at the knees and its side slits open from the hips", "From behind the two ends of the dupatta hang like straight panels"],
    watercolor: ["Kameez: Phthalo Blue + Viridian, dulled with a little Burnt Sienna", "Embroidery: white gouache, or lines masked before the wash", "Dupatta: bare paper, with teal showing faintly through"],
  },
  {
    name: "dao", title: "Dao: Thai Wai Greeting Turnaround",
    description: "A Thai woman in violet silk and a gold sash presses her palms together in a wai, in five half-body views.",
    view: ["half", "soft-studio", "intermediate"], tags: ["thai", "wai", "hands", "silk", "traditional-dress", "orchid", "bun", "gold-background"],
    focus: "The forearms and the pressed hands make a triangle. Watch it close as she turns, until only the elbows are left.",
    landmarks: ["The fingertips point up at the pit of the neck", "The sash crosses from her left shoulder to her right hip, front and back", "The elbows stay level with the belt"],
    watercolor: ["Silk: Dioxazine Violet + Rose, with a lifted sheen on the sleeves", "Sash: Yellow Ochre, then a Burnt Umber pattern", "Orchid: bare paper with a dot of New Gamboge"],
  },
  {
    name: "kofi", title: "Kofi: Kente Cloth Turnaround",
    description: "An Ashanti man in his late forties wears a large kente cloth over one shoulder, in five standing views.",
    view: ["full", "soft-studio", "advanced"], gender: "man", tags: ["ghanaian", "ashanti", "kente", "traditional-dress", "drapery", "pattern", "beard", "deep-skin-tone", "standing"],
    focus: "Find the big folds before the pattern. The bands bend and break at every fold, and that is what makes the cloth look heavy.",
    landmarks: ["He is a little under seven heads tall", "The right shoulder is bare in front and behind", "The cloth covers the left arm and ends just above the ankles"],
    watercolor: ["Cloth: one wash of New Gamboge, then blocks of green and red on dry paper", "Folds: a thin glaze of Burnt Umber over the pattern", "Skin: Burnt Umber + Ultramarine, with Burnt Sienna on the shoulder"],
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
