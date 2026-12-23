import { pexels, type StudyDraft } from "./study-set-drafts";
import type { FaceDraft } from "./world-face-seeds";
import { commons, PD } from "./world-star-seeds";

/**
 * "Art director's picks": the most beautiful pictures we could find with a clear free licence,
 * about ten for each category. The ten turnarounds of the set are in turnaround-seeds.ts.
 * Every draft gets the collection tag here.
 */
const picked = <T extends { tags: string[] }>(drafts: T[]): T[] => drafts.map((d) => ({ ...d, tags: ["art-director", ...d.tags] }));

export const pickedStars: FaceDraft[] = picked([
  {
    ...commons("monica-bellucci-nehr", "Monica Bellucci by Eric Nehr.jpg", "Eric Nehr, 2009 · CC BY-SA 4.0"), title: "Monica Bellucci by Eric Nehr", adult: true, featured: true,
    description: "She sits with her arms round one knee and looks off to the right, long dark hair falling over a striped shirt.",
    view: ["half-body", "three-quarter", "soft-studio", "advanced"], mono: true, tags: ["actress", "italy", "2000s", "long-hair", "hands", "seated", "looking-away"],
    focus: "Hair, sleeve and knee make one big triangle, and the face sits near its top. Place that triangle before anything else.",
    landmarks: ["The hair falls in one long dark slope to the left", "The hand rests on the raised knee, just under the chin", "The far cheek is a thin sliver beyond the nose"],
  },
  {
    ...commons("monica-bellucci-2009", "Monica Bellucci, Women's World Awards 2009 b.jpg", "Manfred Werner (Tsui), 2009 · CC BY-SA 3.0"), title: "Monica Bellucci, Vienna, 2009", adult: true, featured: true,
    description: "A close portrait with her head tipped, dark hair parted in the middle and a fine silver pendant.",
    view: ["head-shoulders", "front", "soft-studio", "intermediate"], tags: ["actress", "italy", "2000s", "long-hair", "head-tilt", "necklace"],
    focus: "The head tips, so tilt the eye line and the mouth line by the same amount. Check them against each other before shading.",
    landmarks: ["Two sheets of dark hair frame an oval face", "The upper lids are heavy and nearly straight", "The pendant hangs below the pit of the neck"],
  },
  {
    ...commons("ava-gardner", "Ava Gardner Show Boat 1951.jpg", `MGM publicity photograph, 1951 · ${PD}`), title: "Ava Gardner in Show Boat, 1951", featured: true,
    description: "Bare shoulders, a black ribbon at the throat and hair pinned up in soft rolls, in flawless studio light.",
    view: ["head-shoulders", "front", "soft-studio", "intermediate"], mono: true, tags: ["actress", "hollywood", "usa", "1950s", "updo", "choker", "bare-shoulders"],
    focus: "The black ribbon cuts the neck in two. Draw it as a curve that wraps round a cylinder and the whole neck turns solid.",
    landmarks: ["The arched brows are the darkest marks above the mouth", "One coil of hair drops onto the shoulder at the left", "The chin has a soft cleft and a clear shadow under it"],
  },
  {
    ...commons("gene-tierney", "Studio publicity Gene Tierney.jpg", `Studio publicity photograph, 1940s · ${PD}`), title: "Gene Tierney, 1940s", featured: true,
    description: "Wide cheekbones, pale eyes and dark waves, with black cloth sweeping up from below.",
    view: ["head-shoulders", "front", "dramatic", "intermediate"], mono: true, tags: ["actress", "hollywood", "usa", "1940s", "waves", "cheekbones", "high-contrast"],
    focus: "Black hair and black cloth leave the face as one light shape. Cut that shape out first and the likeness is half done.",
    landmarks: ["The cheekbones are the widest part of the face", "The eyes slant up a little at the outer corners", "The shoulder at the right makes a hard edge against the light wall"],
  },
  {
    ...commons("veronica-lake", "Veronica Lake Paramount.jpg", `Paramount Pictures, 1943 · ${PD}`), title: "Veronica Lake by a Striped Column, 1943", featured: true,
    description: "Her long blonde wave falls over one shoulder as she leans on a black and white striped column.",
    view: ["half-body", "front", "dramatic", "advanced"], mono: true, tags: ["actress", "hollywood", "usa", "1940s", "blonde", "long-hair", "head-tilt", "stripes", "composition"],
    focus: "The stripes curve round the column and the hair curves the other way. Let these two sets of lines do the work.",
    landmarks: ["The head leans to the left and the body slants with it", "The hair starts at a side part and ends below the shoulder", "The stripes bend more the further they are from eye level"],
  },
  {
    ...commons("lana-turner", "Lana Turner 1944 portrait.png", `Published in Screenland, 1944 · ${PD}`), title: "Lana Turner in a Black Veil, 1944", featured: true,
    description: "A sheer black veil edged with lace falls from her blonde curls to the bottom of the picture.",
    view: ["half-body", "three-quarter", "dramatic", "advanced"], mono: true, tags: ["actress", "hollywood", "usa", "1940s", "veil", "lace", "blonde", "drapery"],
    focus: "Shade the arm and shoulder first as if there were no veil. Then lay one even grey over them and darken only the folds.",
    landmarks: ["The chin lifts, so the underside of the jaw shows", "The veil doubles into black where it folds", "A raised hand holds the lace beside the cheek"],
  },
  {
    ...commons("natalie-wood", "Natalie Wood publicity 1963.jpg", `Warner Bros., 1963 · ${PD}`), title: "Natalie Wood, Hand to Her Chin, 1963", featured: true,
    description: "One hand floats under her chin, with a long string of pearls against a black dress.",
    view: ["half-body", "front", "soft-studio", "advanced"], mono: true, tags: ["actress", "hollywood", "usa", "1960s", "hand-on-chin", "pearls", "fringe"],
    focus: "Face and hand have to be the same size family. Measure the hand from wrist to knuckles against the distance from chin to brow.",
    landmarks: ["The bent wrist makes a clear corner", "The pearls hang straight, so use them as a plumb line", "The fringe hides the hairline and most of the forehead"],
  },
  {
    ...commons("cyd-charisse", "Cyd Charisse - 1949.jpg", `Studio publicity portrait, 1949 · ${PD}`), title: "Cyd Charisse in a Spangled Veil, 1949", featured: true,
    description: "The dancer smiles from under a clear net veil sewn with tiny dark spangles.",
    view: ["head-shoulders", "front", "soft-studio", "intermediate"], mono: true, tags: ["actress", "dancer", "hollywood", "usa", "1940s", "veil", "smile"],
    focus: "Draw the veil with its edges and dots only. The dots follow the folds, so they show its shape without any shading.",
    landmarks: ["The dark, rolled hair frames the brow", "The veil hangs clear of the cheek on both sides", "The collarbones make two soft lines above the bodice"],
  },
  {
    ...commons("grace-kelly", "Grace Kelly MGM photo.jpg", `Metro-Goldwyn-Mayer, c. 1954 · ${PD}`), title: "Grace Kelly in Lace, c. 1954", featured: true,
    description: "She tips her head and looks straight out, short waves brushed back, in a stiff lace top with a cloth flower.",
    view: ["half-body", "three-quarter", "soft-studio", "beginner"], mono: true, tags: ["actress", "hollywood", "usa", "1950s", "lace", "blonde", "head-tilt", "high-key"],
    focus: "Most of this picture is light. Keep the face nearly white and let the eyes, lips and hair shadows carry it.",
    landmarks: ["A line from brow to chin leans to the right", "The jaw has a clear corner below the ear", "The top edge of the lace makes a wide, shallow curve"],
  },
  {
    ...commons("lupita-nyongo-2026", "LupitaNyongo-byPhilipRomano3.jpg", "Philip Romano, 2026 · CC BY-SA 4.0"), title: "Lupita Nyong'o in Gold, 2026", adult: true, featured: true,
    description: "Hair swept high, a wide collar of pearls and stone, and a gold bodice at a New York premiere.",
    view: ["half-body", "front", "soft-studio", "intermediate"], tags: ["actress", "kenya", "mexico", "2020s", "deep-skin-tone", "gold", "necklace", "bare-shoulders"],
    focus: "On deep skin the highlights describe the form. Map the light on the forehead, nose, collarbones and shoulders before the darks.",
    landmarks: ["The hair adds about half a head of height", "The collar hides most of the neck", "Shoulders and elbows make a wide diamond"],
  },
  {
    ...commons("penelope-cruz-venice", "Penelope Cruz Venice Film Festival.jpg", "Colleen Sturtevant, WikiPortraits, 2026 · CC BY-SA 4.0"), title: "Penélope Cruz, Venice, 2026", adult: true, featured: true,
    description: "A honey-blonde bob with a fringe and a red dress stand out from a dark, blurred street.",
    view: ["head-shoulders", "three-quarter", "window", "intermediate"], tags: ["actress", "spain", "2020s", "blonde", "bob", "fringe", "red"],
    focus: "Red, honey and dark green are the whole picture. Paint those three as flat shapes first and mix every skin tone between them.",
    landmarks: ["The fringe opens over the forehead like a curtain", "The bob ends just above the shoulder", "The head turns to the left and the shoulders stay behind it"],
  },
  {
    ...commons("deepika-padukone-cannes", "Deepika Padukone Cannes 2018.jpg", "Georges Biard, 2018 · CC BY-SA 3.0"), title: "Deepika Padukone, Cannes, 2018", adult: true, featured: true,
    description: "She smiles in bright daylight, with long side-swept waves, a square earring and white lace.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["india-portrait", "actress", "india", "2010s", "long-hair", "waves", "smile", "white-lace"],
    focus: "A smile lifts the cheeks and narrows the eyes. Draw the cheek shapes first, then fit the eyes above them.",
    landmarks: ["Hair falls forward on one side and is tucked back on the other", "The earring hangs level with the mouth", "The lace holds its own pattern even where it turns into shade"],
  },
  {
    ...commons("aishwarya-rai-cannes", "Aishwarya Rai Cannes 2017.jpg", "Georges Biard, 2017 · CC BY-SA 3.0"), title: "Aishwarya Rai in Pale Blue, Cannes, 2017", adult: true, featured: true,
    description: "One hand rests at her neck above an ice-blue, off-shoulder gown on the red carpet.",
    view: ["half-body", "front", "hard-sun", "advanced"], tags: ["india-portrait", "actress", "india", "2010s", "blue", "gown", "long-hair", "hand-at-neck"],
    focus: "The bent arm crosses in front of the body. Draw the forearm as a tube that comes towards you, and keep the elbow the nearest point.",
    landmarks: ["Raised hand, chin and far shoulder make a triangle", "The hair is one dark mass behind both cheeks", "Cool blue cloth reflects up under the arm"],
  },
]);

export const pickedFigures: StudyDraft[] = picked([
  {
    slug: "director-wine-robe-window", title: "Wine Robe Against the Window", ...pexels("8516917"), featured: true, who: ["woman", "adult"],
    description: "A woman in a loose wine-red robe leans back on a sill with low sun coming through the panes behind her.",
    view: ["half-body", "three-quarter", "golden-hour", "intermediate"], tags: ["backlight", "window", "robe", "red", "looking-down", "painterly"],
    focus: "The light is behind her, so the front of the body is one quiet shadow. Keep it simple and save white paper for the glass.",
    landmarks: ["The wide sleeves make a triangle with the head at its point", "Her head turns down to one shoulder", "The window bars give you upright and level lines to check against"],
  },
  {
    slug: "director-arched-balance", title: "Balance on One Foot", ...pexels("26781136"), featured: true, who: ["woman", "young-adult"],
    description: "A dancer in a dark blue leotard arches back on her toes, one arm up and one out, on pure black.",
    view: ["full-body", "three-quarter", "dramatic", "advanced"], tags: ["dance", "ballet", "balance", "arch", "black-background", "gesture"],
    focus: "One long curve runs from the raised hand through the ribs to the standing toes. Draw that line first, in one stroke.",
    landmarks: ["The head hangs back towards the low arm", "The bent knee points right and balances the reach to the left", "The standing foot is almost under the chest"],
  },
  {
    slug: "director-white-tulle-back", title: "White Tulle, Turning Away", ...pexels("8462931"), featured: true, who: ["woman", "young-adult"],
    description: "Seen from behind, a ballerina lifts one arm while her white skirt swings out against a dark curtain.",
    view: ["full-body", "lost-profile", "soft-studio", "intermediate"], tags: ["dance", "ballet", "back-view", "tulle", "white", "movement"],
    focus: "The skirt still swings after the body has stopped. Slant its hem and let the folds fan out from the waist.",
    landmarks: ["The spine makes a soft S from bun to waist", "The raised arm carries on the line of the back", "The shoulder blade shows between the straps on the lifted side"],
  },
  {
    slug: "director-white-wings", title: "Dress Like Wings", ...pexels("34609525"), featured: true, who: ["woman", "young-adult"],
    description: "A dancer on pointe throws the sides of a white dress up into two great wings on black.",
    view: ["full-body", "front", "dramatic", "intermediate"], tags: ["dance", "ballet", "pointe", "symmetry", "drapery", "white", "black-background"],
    focus: "It is one big shape: a wide V on a thin stem. Draw the outside edge of the whole white shape before the body in it.",
    landmarks: ["The folds run from each hand down to the hips", "Both feet meet on one point below the head", "The arms rise a little above the shoulders"],
  },
  {
    slug: "director-sheer-skirt", title: "Sheer Skirt, Open Arms", ...pexels("31337076"), featured: true, mono: true, who: ["woman", "young-adult"],
    description: "A barefoot dancer opens her arms as a sheer skirt lifts round her in a wide ring.",
    view: ["full-body", "front", "soft-studio", "intermediate"], tags: ["dance", "ballet", "sheer-fabric", "movement", "barefoot"],
    focus: "You see the legs through the cloth. Draw them lightly, lay a pale tone over them, and pick out only the edges of the fabric.",
    landmarks: ["The arms make one long line with a dip at the neck", "The skirt is about as wide as she is tall", "Her face turns sideways along one arm"],
  },
  {
    slug: "director-veil-in-the-air", title: "Veil in the Air", ...pexels("31337091"), featured: true, mono: true, who: ["woman", "young-adult"],
    description: "She leans back and lifts a long gauzy cloth that hangs in the air behind her arm.",
    view: ["full-body", "three-quarter", "dramatic", "advanced"], tags: ["dance", "ballet", "sheer-fabric", "movement", "diagonal", "negative-space"],
    focus: "Body and cloth make two slants that meet at the feet, like an open book. Get the angle between them right first.",
    landmarks: ["The lifted hand is the highest point and the cloth starts near it", "The other arm points down, away from the cloth", "Dark dots on the gauze help you follow its folds"],
  },
  {
    slug: "director-rim-lit-ballerina", title: "Ballerina in Rim Light", ...pexels("17295116"), featured: true, who: ["woman", "young-adult"],
    description: "A lamp behind her head leaves a ballerina nearly black, with a thin bright line along one arm.",
    view: ["half-body", "three-quarter", "dramatic", "beginner"], tags: ["dance", "ballet", "silhouette", "rim-light", "backlight", "tutu"],
    focus: "Fill the figure in as one dark shape, then lift out the bright lines with a clean eraser. Do not draw any inside detail.",
    landmarks: ["Loose hair glows round the head", "The raised hand is a little higher than the crown", "The skirt catches light only on its left half"],
  },
  {
    slug: "director-red-dress-dunes", title: "Red Dress on the Dunes", ...pexels("28601585"), featured: true, who: ["woman", "young-adult"],
    description: "Kneeling on rippled sand, a woman in red lets long white and brown scarves stream in the wind.",
    view: ["full-body", "three-quarter", "hard-sun", "advanced"], tags: ["kneeling", "desert", "wind", "red", "drapery", "composition", "outdoors"],
    focus: "The wind blows everything to the left. Draw the scarves as ribbons with a front and a back, and keep the body small and upright.",
    landmarks: ["Raised arm, head and hip stack in one line", "The horizon passes behind her head", "The ripples in the sand get closer together with distance"],
  },
  {
    slug: "director-maroon-sari", title: "Maroon Sari by Carved Balconies", ...pexels("34211594"), featured: true, who: ["woman", "young-adult"],
    description: "A woman in a plain maroon sari and dark blouse holds her pleats out and looks away past carved stone.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["india", "sari", "drapery", "looking-away", "architecture", "red"],
    focus: "All the long folds start at two places: the shoulder and the hand at the waist. Find those two points and pull every fold from them.",
    landmarks: ["The sari crosses the chest from waist to shoulder", "The hand at the waist gathers the cloth", "The balconies behind are soft and pale, so keep them to one wash"],
  },
  {
    slug: "director-white-peony-chair", title: "White Flower, Black Dress", ...pexels("7897231"), featured: true, who: ["woman", "young-adult"],
    description: "Seated in a wooden armchair, a woman in a black slip holds one large white bloom to her chest.",
    view: ["half-body", "front", "soft-studio", "intermediate"], tags: ["seated", "flower", "hands", "symmetry", "black-dress", "dark-background"],
    focus: "Everything is almost symmetrical, so small differences matter. Draw a centre line and compare left with right as you go.",
    landmarks: ["Flower, hands and face line up on the centre", "The arms of the chair repeat the bend of her elbows", "The long stem drops straight down from the fingers"],
  },
]);

export const pickedHands: StudyDraft[] = picked([
  {
    slug: "director-hand-white-rose", title: "Hand with a White Bloom", ...pexels("18782578"), featured: true, who: ["none", "adult"],
    description: "A hand comes out of the dark and holds one white flower by its long, thin stem.",
    view: ["close-up", "three-quarter", "dramatic", "intermediate"], tags: ["flower", "holding", "black-background", "minimal", "negative-space"],
    focus: "The empty black is part of the design. Place the hand low in the corner and leave the rest of the page alone.",
    landmarks: ["The stem rests between the thumb and the fingers", "The fingertips step down one after another along the stem", "The brightest light is on the flower, not on the skin"],
  },
  {
    slug: "director-hand-meets-shadow", title: "Fingers Meet Their Shadow", ...pexels("18725571"), featured: true, who: ["woman", "adult"],
    description: "A hand with red nails touches a sunlit wall just where its long shadow begins.",
    view: ["close-up", "profile", "hard-sun", "beginner"], tags: ["shadow", "sunlight", "pointing", "minimal", "red-nails"],
    focus: "Draw the shadow as carefully as the hand. It is the same shape pulled longer, and both touch at the fingertips.",
    landmarks: ["The wrist drops and the first finger reaches ahead", "The shadow's fingers are longer than the real ones", "The strip of light has straight, slanting edges"],
  },
  {
    slug: "director-hand-window-light", title: "Raised Hand in Window Light", ...pexels("4314604"), featured: true, who: ["woman", "adult"],
    description: "A bare arm reaches up a white wall crossed by the soft shadow of a window frame.",
    view: ["close-up", "front", "window", "intermediate"], tags: ["shadow", "sunlight", "reaching", "forearm", "relaxed-hand", "minimal"],
    focus: "Shadow lines bend where they cross the wrist and palm. Those bends show the form better than an outline can.",
    landmarks: ["The first finger stands up and the others curl in turn", "The wrist is much narrower than the palm", "The arm leans to the left as it rises"],
  },
  {
    slug: "director-hand-violin", title: "Violinist's Left Hand", ...pexels("7095514"), featured: true, who: ["none", "adult"],
    description: "Fingers curl over the strings of a violin near its carved scroll, in warm, low light.",
    view: ["close-up", "three-quarter", "warm-ambient", "advanced"], tags: ["music", "violin", "holding", "instrument", "dark-background"],
    focus: "Draw the neck of the violin first as a straight bar. The fingers then have something to hook over.",
    landmarks: ["The knuckles line up beside the strings", "Each fingertip comes straight down on a string", "The scroll at the bottom is about as wide as three fingers"],
  },
  {
    slug: "director-henna-on-green", title: "Henna Hands on Green Silk", ...pexels("40347701"), featured: true, who: ["woman", "young-adult"],
    description: "Two hands covered in fine henna rest crossed on a dark green dress with gold dots.",
    view: ["close-up", "front", "soft-studio", "advanced"], tags: ["india", "henna", "mehndi", "bridal", "crossed-hands", "pattern"],
    focus: "Model the hands with plain light and shade first. Add the henna last and let its lines curve with the fingers.",
    landmarks: ["One hand lies flat across the back of the other", "The fingers fan out downwards from both knuckles", "The henna stops a little below the elbow in a clear band"],
  },
  {
    slug: "director-bridal-hand-held", title: "Bridal Hand, Held", ...pexels("11111940"), featured: true, who: ["none", "adult"],
    description: "A groom's palm supports a bride's hand, with red nails, a round jewel and a stack of bangles.",
    view: ["close-up", "three-quarter", "warm-ambient", "advanced"], tags: ["india", "wedding", "henna", "mehndi", "bangles", "two-hands", "red"],
    focus: "One hand is a cup and the other lies in it. Draw the plain hand underneath first, then the decorated one on top.",
    landmarks: ["His thumb comes up on one side and his fingers on the other", "The bangles are ovals that follow the forearm", "The round jewel sits on the back of her hand"],
  },
  {
    slug: "director-wedding-hands-grey", title: "Two Rings, Side by Side", ...pexels("19287307"), featured: true, mono: true, who: ["none", "adult"],
    description: "A groom's hand and a bride's hand hang together, one on dark wool and one on glittering lace.",
    view: ["close-up", "front", "soft-studio", "intermediate"], tags: ["wedding", "rings", "two-hands", "texture", "contrast"],
    focus: "Compare the two: his knuckles are square and hers taper. Use harder edges for one hand and softer ones for the other.",
    landmarks: ["The fingers of both hands point down together", "Black sleeve and pale dress split the picture in half", "The two rings sit on nearly the same slant"],
  },
  {
    slug: "director-ring-soft-knit", title: "Loose Fist in Cream Knit", ...pexels("10095146"), featured: true, who: ["woman", "adult"],
    description: "A softly closed hand with one bright ring rests on a cream sweater in pale light.",
    view: ["close-up", "front", "soft-studio", "beginner"], tags: ["ring", "fist", "foreshortening", "high-key", "knitwear"],
    focus: "The fingers fold towards you, so you see short blocks, not long tubes. Draw four boxes in a row and round their corners.",
    landmarks: ["The knuckles make a low arch", "The thumb tucks in at the left side", "The second joints of the fingers face straight out"],
  },
  {
    slug: "director-hand-night-blue", title: "Hand on Midnight Blue", ...pexels("34997573"), featured: true, who: ["woman", "adult"],
    description: "Long fingers with pale nails and a gold ring catch the light in front of deep blue.",
    view: ["close-up", "three-quarter", "dramatic", "intermediate"], tags: ["ring", "relaxed-hand", "chiaroscuro", "blue", "long-nails"],
    focus: "Only the tops of the fingers are lit. Leave the gaps between them black and the light alone will build the hand.",
    landmarks: ["The fingers spread like a fan from the wrist", "Each knuckle has its own small highlight", "The bracelet marks where the wrist turns into shade"],
  },
  {
    slug: "director-palms-together", title: "Palms Together, Two People", ...pexels("18735121"), featured: true, mono: true, who: ["none", "adult"],
    description: "A couple press their hands together between two blurred faces.",
    view: ["close-up", "profile", "window", "intermediate"], tags: ["couple", "two-hands", "touch", "soft-focus", "wedding"],
    focus: "Only the hands are sharp. Keep the two faces as soft, grey shapes and put every hard edge in the middle.",
    landmarks: ["The two forearms make an upside-down V", "Her fingers lie over the back of his", "The gap between the faces frames the hands"],
  },
]);

export const pickedPlaces: StudyDraft[] = picked([
  {
    slug: "director-blue-palace-room", title: "Blue Room, Udaipur", ...pexels("28047769"), featured: true,
    description: "Turquoise walls, scalloped arches and a glass lamp surround a single chair at the end of a carpet.",
    view: ["scene", "front", "window", "advanced"], tags: ["india", "rajasthan", "palace", "interior", "blue", "perspective"],
    focus: "The chair is the point everything leads to. Rule the floor stripes towards it and the room falls into place.",
    landmarks: ["The horizon passes just above the seat of the chair", "The arches on the left get narrower towards the back", "Orange wood and lamp glass set off the blue"],
  },
  {
    slug: "director-scalloped-arcade", title: "Scalloped Arches, Pools of Light", ...pexels("14088616"), featured: true,
    description: "Sun falls through a row of arches and leaves a line of bright shapes along a quiet corridor.",
    view: ["scene", "front", "hard-sun", "intermediate"], tags: ["india", "rajasthan", "palace", "arches", "cast-shadow", "perspective"],
    focus: "Draw the light, not the shadow. Each bright patch on the floor is an arch lying down, squashed by perspective.",
    landmarks: ["The front arch frames the whole view", "The bright patches shrink towards a dark door", "The inlaid floor border points at the same door"],
  },
  {
    slug: "director-carved-colonnade", title: "Carved Colonnade, Jaipur", ...pexels("29406307"), featured: true,
    description: "A pale arch covered in fine pattern opens onto columns, long shadows and a sunny yard.",
    view: ["scene", "front", "hard-sun", "advanced"], tags: ["india", "rajasthan", "palace", "columns", "ornament", "perspective"],
    focus: "Suggest the pattern in one small area near the light and leave the rest to the viewer's eye.",
    landmarks: ["The columns get shorter on both sides towards the green trees", "Shadows cross the floor in slanting bars", "The carved arch is the lightest and nearest shape"],
  },
  {
    slug: "director-spiral-skylight", title: "Up the Spiral to the Skylight", ...pexels("30258514"), featured: true, mono: true,
    description: "Looking straight up a dark, winding stair to a round glass roof like an eye.",
    view: ["scene", "front", "dramatic", "intermediate"], tags: ["staircase", "spiral", "looking-up", "ellipse", "black-and-white"],
    focus: "It is a set of ovals, each inside the next and a little off centre. Draw all of them lightly before the railing.",
    landmarks: ["The skylight sits above and to the right of the centre", "The railing gets finer as it winds up", "The outer walls are almost black"],
  },
  {
    slug: "director-ribbon-stairs", title: "Ribbon Staircase", ...pexels("35336841"), featured: true, mono: true,
    description: "Smooth curved walls sweep up beside glowing steps in cool silver tones.",
    view: ["scene", "three-quarter", "soft-studio", "advanced"], tags: ["staircase", "modern", "curves", "architecture", "edges"],
    focus: "There are only curves here. Draw each edge from the shoulder in one stroke and shade away from it.",
    landmarks: ["The steps turn from right to left as they rise", "The top edge of the wall makes one long S", "The light sits under each step"],
  },
  {
    slug: "director-library-arches", title: "Library Through the Arches", ...pexels("40427735"), featured: true,
    description: "Wooden arches open one behind another, past walls of old books, to a lit open volume.",
    view: ["scene", "front", "warm-ambient", "intermediate"], tags: ["library", "books", "wood", "interior", "perspective", "symmetry"],
    focus: "Paint the books as bands of broken colour. Pick out a few spines near the front and none at the back.",
    landmarks: ["Each arch is a smaller copy of the one in front", "The open book is in the exact centre", "The floorboards lead straight to it"],
  },
  {
    slug: "director-gondola-bridge", title: "Gondola and the Bridge of Sighs", ...pexels("36611754"), featured: true,
    description: "A gondolier steers along green water between white palace walls, towards the little covered bridge.",
    view: ["scene", "three-quarter", "window", "advanced"], tags: ["italy", "venice", "water", "boat", "bridge", "perspective"],
    focus: "Three light walls, one dark boat. Put the darkest dark on the gondola and keep the walls to two pale washes.",
    landmarks: ["Rooflines and waterlines meet just under the bridge", "The oar crosses the line of the boat", "Reflections in the water run straight down"],
  },
  {
    slug: "director-forest-sunbeams", title: "Sunbeams in the Forest", ...pexels("29347332"), featured: true,
    description: "Low sun splits into rays between tall trunks and lands on a leafy path.",
    view: ["scene", "front", "golden-hour", "intermediate"], tags: ["forest", "mist", "sun-rays", "trees", "path", "autumn"],
    focus: "Each row of trees behind is paler and bluer. Work from the back to the front and let every layer dry.",
    landmarks: ["The rays spread from one point behind the trunk on the left", "The near trunks are the darkest shapes", "The path climbs from the lower right into the mist"],
  },
  {
    slug: "director-morning-path-hue", title: "Morning Path, Hue", ...pexels("33352918"), featured: true,
    description: "A quiet path in Vietnam runs into golden haze under an arch of leaves.",
    view: ["scene", "front", "golden-hour", "beginner"], tags: ["vietnam", "path", "mist", "trees", "sunrise", "soft-light"],
    focus: "Lose the end of the path in light. Soften the edges with clean water there and keep crisp leaves for the top corners.",
    landmarks: ["The path narrows to a point a little below the sun", "Dark leaves on both sides make a frame", "The ground is lighter the further away it is"],
  },
  {
    slug: "director-crystal-staircase", title: "Crystal Chandelier, Double Stair", ...pexels("30803381"), featured: true,
    description: "Two curved flights rise past marble columns and a huge crystal chandelier under a glass roof.",
    view: ["scene", "front", "window", "advanced"], tags: ["palace", "staircase", "chandelier", "columns", "symmetry", "gold"],
    focus: "Draw half and mirror it. The chandelier marks the centre line, so rule it first and measure outwards.",
    landmarks: ["The two flights curve in towards the middle", "The columns stand in pairs on each side", "The glass roof is the brightest area"],
  },
]);
