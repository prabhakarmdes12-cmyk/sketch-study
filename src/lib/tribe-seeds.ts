import { muse } from "./muse-seeds";
import { pexels, type StudyDraft } from "./study-set-drafts";

/**
 * Tribal and indigenous peoples from every inhabited continent. The photographs are real and freely
 * licensed; a people is named only when the photographer or archive names it. The "muse" pictures
 * are AI-generated, for peoples no good free photograph was found for.
 */
const photo = (id: string, by: string) => ({ ...pexels(id), slug: `tribes-${id}`, credit: `${by} · Pexels (Pexels License)` });

const commons = (name: string, page: string, credit: string) => ({
  slug: `tribes-${name}`,
  file: `tribes-${name}.jpg`,
  credit: `${credit} · Wikimedia Commons`,
  creditUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(page.replaceAll(" ", "_"))}`,
});

const africa: StudyDraft[] = [
  {
    ...photo("36048572", "ross green"), title: "Maasai Woman, White Collar", featured: true, who: ["woman", "adult"],
    description: "A Maasai woman in Kenya smiles at us in a wide white bead collar and a blue checked cloth.",
    view: ["half-body", "front", "soft-studio", "beginner"], tags: ["maasai", "kenya", "africa", "beadwork", "collar", "smile", "direct-gaze", "earrings", "shaved-head", "deep-skin-tone", "blue-and-red"],
    focus: "The collar is a flat disc seen at an angle. Draw it as one ellipse round the neck, then hang the beads on it.",
    landmarks: ["The shaved head shows the true shape of the skull", "The collar is wider than the head is tall", "The checks bend where the cloth folds over the arms"],
  },
  {
    ...photo("16863349", "Collines Omondi"), title: "Samburu Elder, Hands Together", featured: true, who: ["woman", "senior"],
    description: "A Samburu elder at Wamba, Kenya, laughs with her eyes closed and her palms pressed over a huge bead collar.",
    view: ["half-body", "front", "hard-sun", "intermediate"], tags: ["samburu", "kenya", "africa", "elder", "beadwork", "collar", "closed-eyes", "joy", "hands", "deep-skin-tone", "bold-colour"],
    focus: "Put in the collar as rings of colour, not single beads. Add a few true beads near the hands, where the eye lands.",
    landmarks: ["The hands stand on the centre line, under the chin", "Each ring of the collar is a wider ellipse", "The silver leaf hangs between the brows"],
  },
  {
    ...photo("37453027", "alvin demule"), title: "Stacked Beads on Black", featured: true, who: ["woman", "adult"],
    description: "A woman touches her temple and looks straight at us over a tall stack of green, red and yellow beads. Her people aren't recorded.",
    view: ["half-body", "front", "dramatic", "advanced"], tags: ["africa", "beadwork", "necklace", "direct-gaze", "hands", "bangles", "dark-background", "low-key", "deep-skin-tone", "bold-colour"],
    focus: "Dark skin on a dark wall. Find the few places where light touches the forehead, nose and cheek, and build out from those.",
    landmarks: ["The beads hide the whole neck", "The raised forearm leans in at the left edge", "White cloth at the bottom is the lightest shape"],
  },
  {
    ...photo("31771427", "Saleh Baba Basharu"), title: "Wodaabe Man, Festival Paint", featured: true, who: ["man", "young-adult"],
    description: "A Wodaabe man in Niger opens his eyes and shows his teeth, as dancers do at festivals. Red paint, white dots and a wrapped turban frame it.",
    view: ["head-shoulders", "front", "soft-studio", "intermediate"], tags: ["wodaabe", "niger", "africa", "face-paint", "turban", "expression", "wide-eyes", "teeth", "earrings", "festival", "red-and-green", "bold-colour"],
    focus: "This face is symmetrical on purpose. Rule a light centre line down the white stripe and check both sides against it.",
    landmarks: ["White shows all round each iris", "Dark lips make the teeth look brighter", "The turban is wider than the face"],
  },
  {
    ...photo("29274867", "Audu Samson"), title: "Fulani Woman in Indigo", who: ["woman", "young-adult"], category: "figure",
    description: "A Fulani woman in striped indigo cloth stands with folded hands in a ruined blue corridor at Minna, Nigeria.",
    view: ["half-body", "front", "dramatic", "intermediate"], tags: ["fulani", "nigeria", "africa", "indigo", "turban", "curly-hair", "necklace", "direct-gaze", "hands", "standing", "perspective", "blue"],
    focus: "Everything is blue except skin and coral. Mix three blues, warm, plain and dark, and keep the red for the necklace.",
    landmarks: ["Both walls run back to a point behind her head", "The folded hands sit at the waist", "The stripes follow the turn of the sleeve"],
  },
  {
    ...photo("41057745", "Lilyas Shots"), title: "Profile with Striped Headwrap", featured: true, who: ["woman", "young-adult"],
    description: "A woman in profile rests her chin on a hennaed hand, in a striped wrap and beads. The page names no community.",
    view: ["head-shoulders", "profile", "soft-studio", "intermediate"], tags: ["africa", "beadwork", "headwrap", "henna", "hands", "looking-away", "plain-background", "elegant", "deep-skin-tone"],
    focus: "Draw the profile as one unbroken line from headband to chin. The pale wall makes that edge very clear.",
    landmarks: ["The headband slopes down towards the ear", "The fingertips meet the chin, not the cheek", "The wrap adds as much height as the whole face"],
  },
  {
    ...photo("8411524", "Salvatore Gebbia"), title: "White Dots, Yellow Leaves", featured: true, who: ["woman", "young-adult"],
    description: "Rows of white paint dots cross a young woman's forehead and cheeks, with sunlit leaves behind. Her people aren't recorded.",
    view: ["close-up", "front", "soft-studio", "intermediate"], tags: ["africa", "face-paint", "dots", "direct-gaze", "headband", "beadwork", "serious", "leaves", "yellow", "deep-skin-tone"],
    focus: "The dots work like a map of the face. Their rows curve and close up where the forehead turns away.",
    landmarks: ["The rows bend over the brow like bands on a ball", "Bare skin round the eyes makes them look deeper", "The bead band cuts straight across the hairline"],
  },
  {
    ...commons("hamer-girl", "Girl from Hamer Tribe, Ethiopia (15206067001).jpg", "Rod Waddington, 2014, cropped · CC BY-SA 2.0"), title: "Hamer Girl, Omo Valley", featured: true, who: ["none", "child"],
    description: "A Hamer girl in southern Ethiopia glances sideways under a fringe of ochre-red twists and a beaded band.",
    view: ["head-shoulders", "front", "hard-sun", "intermediate"], tags: ["hamer", "ethiopia", "omo-valley", "africa", "ochre-hair", "beadwork", "necklace", "looking-away", "sideways-glance", "savanna", "deep-skin-tone"],
    focus: "The face points one way and the eyes another. Set the head first, then slide both irises to the same side.",
    landmarks: ["The fringe is a row of small cylinders with one curved lower edge", "The neck beads stack up to the jaw", "The band sits on the widest part of the head"],
  },
  {
    ...photo("35087904", "İnci Çınaroğlu"), title: "Indigo Turban, Blue Sky", who: ["man", "adult"],
    description: "A man wrapped in a great indigo turban and face veil lifts a hand in hard desert sun. His people aren't recorded.",
    view: ["half-body", "front", "hard-sun", "beginner"], tags: ["desert", "africa", "turban", "veil", "indigo", "cast-shadow", "hands", "negative-space", "blue"],
    focus: "A gift for a big, simple start: one dark shape on one flat blue. Get that outline right and it is half done.",
    landmarks: ["Only a small triangle of face shows", "The turban is about twice as wide as the head", "The scarf's tail falls straight down the front"],
  },
  {
    ...muse("katuvee"), title: "Katuvee: Red Ochre", who: ["woman", "adult"],
    description: "A Himba woman of northern Namibia looks into low sun, with ochre on her skin and long clay-covered braids.",
    view: ["half-body", "three-quarter", "golden-hour", "intermediate"], tags: ["himba", "namibia", "africa", "ochre-hair", "braids", "looking-away", "hide-clothing", "savanna", "rim-light", "red-and-gold", "bold-colour"],
    focus: "Paint skin and braids in one red-brown wash. While it is wet, drop cooler colour into the shadow side.",
    landmarks: ["The braids fan out from the crown and end in dark tufts", "Light runs down the left side of the face", "The dome of the hut repeats the curve of her head"],
  },
  {
    ...muse("xoma"), title: "Xoma: The First Fire", who: ["man", "senior"], category: "figure",
    description: "A San grandfather blows on smoking grass in his cupped hands at dusk in the Kalahari, and his grandson leans in to watch.",
    view: ["scene", "three-quarter", "dramatic", "advanced"], tags: ["san", "kalahari", "namibia", "africa", "two-people", "grandfather", "boy", "firelight", "campfire", "dusk", "hands", "smoke", "blue-and-orange", "bold-colour"],
    focus: "The fire lights everything from below. Turn your usual shading upside down: bright under the chin, dark on the brow.",
    landmarks: ["The two heads almost touch", "The cupped hands are the centre of the pair", "One small tree balances the whole right side"],
  },
  {
    ...muse("itto"), title: "Itto: Spinning Wool", who: ["woman", "senior"], category: "figure",
    description: "An Amazigh grandmother of the High Atlas spins white wool in her doorway, with amber beads and silver brooches.",
    view: ["half-body", "front", "golden-hour", "advanced"], tags: ["amazigh", "berber", "morocco", "africa", "elder", "spinning", "wool", "hands", "headscarf", "amber", "silver-jewellery", "smile", "wrinkles", "working-life", "pink-and-blue"],
    focus: "Follow the thread. It joins the two hands, so place both hands before you draw the cape.",
    landmarks: ["The spindle and the thread make a wide V", "The two brooches sit level, below the collarbones", "The blue door is one plain dark upright"],
  },
  {
    ...muse("nomvula"), title: "Nomvula: The Red Hat", featured: true, who: ["woman", "adult"],
    description: "A married Zulu woman of KwaZulu-Natal looks out over the hills in a tall red isicholo hat and a wide beaded collar.",
    view: ["half-body", "three-quarter", "golden-hour", "beginner"], tags: ["zulu", "south-africa", "africa", "hat", "beadwork", "collar", "smile", "looking-away", "hills", "deep-skin-tone", "red-and-green", "bold-colour"],
    focus: "The hat is a cone that opens upwards and leans back. Find its two ellipses, the wide top and the small base, and join them.",
    landmarks: ["The hat leans back in line with the jaw", "The white band follows the hairline and wraps round the skull", "The black cloth is one plain shape, so the collar shines"],
  },
  {
    ...muse("esther"), title: "Esther: Painting the House", featured: true, who: ["woman", "senior"], category: "figure",
    description: "A Southern Ndebele grandmother paints flat bright shapes with black outlines on her white wall, wrapped in a striped blanket.",
    view: ["half-body", "profile", "soft-studio", "intermediate"], tags: ["ndebele", "south-africa", "africa", "elder", "painting", "mural", "geometric", "blanket", "stripes", "neck-rings", "hands", "standing", "working-life", "deep-skin-tone", "bold-colour"],
    focus: "The wall is flat and the woman is round. Paint the shapes with even colour, and let the stripes bend over her shoulder.",
    landmarks: ["The painting arm slopes up from the blanket to the brush", "The stripes fall from the shoulder and spread at the hem", "Clean white wall in front of the face makes the profile clear"],
  },
  {
    ...muse("ghali"), title: "Ghali: The Indigo Veil", featured: true, who: ["man", "adult"],
    description: "A Tuareg man of the Aïr Mountains in Niger meets our eyes over an indigo tagelmust, the turban and veil in one cloth.",
    view: ["half-body", "front", "golden-hour", "intermediate"], tags: ["tuareg", "niger", "sahara", "africa", "turban", "veil", "eyes", "direct-gaze", "drapery", "folds", "amulet", "desert", "blue-and-orange", "bold-colour"],
    focus: "Only the eyes show, so the cloth must tell you where the head is. Draw the whole egg shape first, then wrap the folds round it.",
    landmarks: ["The ridge in the veil shows where the nose is", "The folds of the turban curve like bands on a ball", "The gap for the eyes is about a third as tall as it is wide"],
  },
];

const asia: StudyDraft[] = [
  {
    ...photo("30952492", "Anusree GS"), title: "Naga Elder, Horn and Shell", featured: true, who: ["man", "senior"],
    description: "A Naga elder from Nagaland, India, looks steadily at us in a horn-trimmed headdress, a chin strap of claws and heavy red beads.",
    view: ["head-shoulders", "front", "soft-studio", "advanced"], tags: ["naga", "nagaland", "india", "asia", "elder", "headdress", "horn", "shell", "beadwork", "direct-gaze", "wrinkles", "serious", "red-and-black"],
    focus: "Don't let the ornaments win. Finish the eyes and mouth first, and keep the headdress a little simpler than it is.",
    landmarks: ["The strap draws the whole outline of the jaw", "The two horns rise and lean away from each other", "The mouth turns down at both corners"],
  },
  {
    ...photo("30952348", "Anusree GS"), title: "Naga Man in Blue Smoke", who: ["man", "adult"], category: "figure",
    description: "A man in Naga festival dress sits with folded hands and looks away, his fan headdress sharp against blue smoke.",
    view: ["half-body", "three-quarter", "soft-studio", "intermediate"], tags: ["naga", "nagaland", "india", "asia", "headdress", "feather", "shawl", "smoke", "looking-away", "seated", "festival", "red-and-blue"],
    focus: "Lay a pale blue wash over everything behind him. Every hard edge then belongs to the man.",
    landmarks: ["The rods spread from one point behind the head", "The single feather doubles his height", "The shawl makes a broad, calm triangle"],
  },
  {
    ...photo("4511247", "Ganta Srinivas"), title: "Bonda Woman Smiling", featured: true, who: ["woman", "adult"],
    description: "A Bonda woman of Odisha, India, smiles against a cracked clay wall, in silver neck rings, a beaded cap and hundreds of bright strands.",
    view: ["half-body", "front", "window", "intermediate"], tags: ["bonda", "odisha", "india", "asia", "beadwork", "neck-rings", "silver-jewellery", "earrings", "smile", "direct-gaze", "red-and-yellow", "bold-colour"],
    focus: "Three textures, three marks: long strokes for the strands, short dabs for the cap, clean ellipses for the silver.",
    landmarks: ["The silver rings are slightly tilted ellipses", "The bead cap covers the hair down to the brow", "The clay cracks point in towards her"],
  },
  {
    ...photo("3646394", "Parij Photography"), title: "Tattooed Face, Odisha", featured: true, who: ["woman", "adult"],
    description: "A woman from Odisha, India, frowns into the light. Fine tattooed lines cross her forehead, nose and cheeks. Her people aren't recorded.",
    view: ["half-body", "front", "soft-studio", "advanced"], tags: ["odisha", "india", "asia", "face-tattoo", "nose-ring", "earrings", "direct-gaze", "sari", "wind-in-hair", "purple-and-green"],
    focus: "Model the face completely before the tattoos. Then draw the lines over the form, so they bend with it.",
    landmarks: ["The forehead lines meet above the bridge of the nose", "The squint pulls the brows down and in", "The green scarf falls from one shoulder only"],
  },
  {
    ...photo("9256402", "Rockwell branding agency"), title: "Brass Neck Rings, Myanmar", featured: true, who: ["woman", "senior"],
    description: "An older woman in Myanmar wears a tall coil of brass and a bright pink and green headscarf. Kayan women wear coils like this, but the page doesn't name her people.",
    view: ["half-body", "front", "window", "beginner"], tags: ["myanmar", "asia", "neck-rings", "brass", "headscarf", "fringe", "direct-gaze", "dark-background", "middle-aged", "pink-and-turquoise", "bold-colour"],
    focus: "The coil is a cylinder. Three values will do it: one bright stripe, one middle tone, one dark edge.",
    landmarks: ["The coil is nearly as tall as the face", "It gets wider as it nears the shoulders", "The scarf hangs in two flat panels on either side"],
  },
  {
    ...photo("34128348", "Son Hoa Nguyen"), title: "Hmong Woman, Looking Down", featured: true, who: ["woman", "young-adult"],
    description: "A young Hmong woman in Lào Cai, Vietnam, looks down past her loose fringe, in embroidery and a silver coin necklace.",
    view: ["head-shoulders", "three-quarter", "soft-studio", "intermediate"], tags: ["hmong", "vietnam", "asia", "looking-down", "long-hair", "loose-strands", "silver-jewellery", "embroidery", "high-key", "gentle"],
    focus: "The dark hair frames a very pale face. Draw the hair as two big shapes, then lift out a few strands across the eye.",
    landmarks: ["The parting starts high and falls to one side", "The lashes hide the eyes almost completely", "The head bends, so the forehead looks tall"],
  },
  {
    ...photo("34107020", "Son Hoa Nguyen"), title: "Hmong Woman at the Market", who: ["woman", "adult"], category: "figure",
    description: "A Hmong woman in a pink and blue patterned jacket and pleated skirt leans by a tree at a market in Lào Cai, Vietnam.",
    view: ["full-body", "front", "soft-studio", "intermediate"], tags: ["hmong", "vietnam", "asia", "market", "embroidery", "headscarf", "pleats", "standing", "hands", "pink-and-blue", "bold-colour"],
    focus: "The pattern follows the body. Draw the sleeve as a tube first, and let the bands wrap round it.",
    landmarks: ["The tree leans the opposite way to her body", "The folded hands meet at the waist", "The skirt opens out below the hands like a bell"],
  },
  {
    ...photo("6408365", "Julia Volk"), title: "Eagle Hunter, Mongolia", featured: true, who: ["man", "adult"], category: "figure",
    description: "A mounted hunter in thick pale fur looks up beside his golden eagle, against a white Mongolian sky.",
    view: ["half-body", "three-quarter", "soft-studio", "advanced"], tags: ["mongolia", "asia", "eagle", "bird", "fur", "hat", "rider", "gloves", "winter", "looking-up", "high-key", "negative-space"],
    focus: "Two shapes, dark bird and pale coat, with a small gap between them. Draw the gap as carefully as the shapes.",
    landmarks: ["The eagle is as tall as the man's head and chest", "Both heads turn the same way", "The gloved fist sits level with his elbow"],
  },
  {
    ...muse("zarin"), title: "Zarin: Cowrie Headdress", who: ["woman", "young-adult"],
    description: "A Kalash woman from the Chitral valleys of Pakistan looks back over her shoulder, in cowrie shells, orange beads and a black robe.",
    view: ["half-body", "three-quarter", "soft-studio", "advanced"], tags: ["kalash", "chitral", "pakistan", "asia", "cowrie", "headdress", "braids", "beadwork", "embroidery", "freckles", "looking-back", "black-and-orange", "bold-colour"],
    focus: "The robe is almost pure black, so it can stay flat. Spend your time on the face and the first two rows of shells.",
    landmarks: ["The shoulder points away while the face turns back", "The shell rows follow the curve of the skull", "The long braid divides the back in two"],
  },
  {
    ...muse("meihua"), title: "Meihua: Silver Crown", who: ["woman", "young-adult"],
    description: "A Miao woman from Guizhou, China, stands in clean profile under a tall silver crown of birds and flowers.",
    view: ["head-shoulders", "profile", "soft-studio", "advanced"], tags: ["miao", "guizhou", "china", "asia", "silver-jewellery", "crown", "headdress", "neck-rings", "embroidery", "looking-down", "mist", "elegant", "cool-colour"],
    focus: "Silver is only contrast. Put small darks right beside clean paper and it will shine without any grey paint.",
    landmarks: ["The crown is taller than the face", "The tassels end just above the eye", "The knot of hair balances the profile"],
  },
  {
    ...muse("kolya"), title: "Kolya and the White Puppy", who: ["none", "child"], category: "figure",
    description: "A Nenets boy of eight on the Siberian tundra laughs and hugs a fluffy white puppy in his reindeer-fur coat.",
    view: ["half-body", "front", "golden-hour", "beginner"], tags: ["nenets", "siberia", "arctic", "asia", "boy", "puppy", "dog", "fur", "hood", "joy", "smile", "snow", "winter", "tent"],
    focus: "Two kinds of fur. Leave the puppy as paper with a few blue shadows, and use short broken strokes for the coat.",
    landmarks: ["The hood makes a ring round the face", "Laughing cheeks push the eyes into curves", "The puppy's nose points at his chin"],
  },
  {
    ...muse("yamyang"), title: "Yamyang: Lines of Ziro", featured: true, who: ["woman", "senior"],
    description: "An Apatani elder of the Ziro valley in Arunachal Pradesh turns to the window. She has the face tattoo and nose plugs of her generation.",
    view: ["head-shoulders", "three-quarter", "window", "advanced"], tags: ["apatani", "arunachal-pradesh", "india", "asia", "elder", "face-tattoo", "nose-plug", "wrinkles", "white-hair", "topknot", "looking-away", "shawl", "dark-background", "low-key"],
    focus: "The tattooed line is a ready-made centre line. See how it bends over the brow, dips at the bridge and runs down the nose.",
    landmarks: ["The far cheek ends just past the eye", "Fine wrinkles fan out from the corner of the near eye", "The hair is pulled up, so the skull shape is clear"],
  },
  {
    ...muse("ramon"), title: "Ramon: Above the Terraces", featured: true, who: ["man", "senior"], category: "figure",
    description: "An Ifugao farmer rests on a stone wall at sunrise and looks across flooded rice terraces in the Philippine Cordillera.",
    view: ["full-body", "three-quarter", "golden-hour", "advanced"], tags: ["ifugao", "philippines", "asia", "elder", "rice-terraces", "seated", "walking-stick", "hands", "barefoot", "hat", "looking-away", "mist", "landscape", "morning", "working-life"],
    focus: "Work from far to near: pale hills, soft mist, clear terraces, then the man. Each step gets darker and sharper.",
    landmarks: ["The hands meet on the stick, just above the knees", "The stripes of the wrap bend over the knees and show their form", "His gaze runs level across the empty valley"],
  },
  {
    ...muse("agnes"), title: "Agnes: Hornbill Dance", featured: true, who: ["woman", "young-adult"], category: "figure",
    description: "A Kenyah Dayak woman of Borneo dances slowly on a longhouse veranda with a fan of hornbill feathers in each hand.",
    view: ["full-body", "front", "window", "intermediate"], tags: ["dayak", "kenyah", "borneo", "asia", "dance", "movement", "feather", "headdress", "beadwork", "barefoot", "arms-open", "long-hair", "looking-down", "smile", "full-figure", "black-and-yellow"],
    focus: "Draw one long curve from head to feet first, then one line through both arms. The pose is finished before any beads.",
    landmarks: ["The two arms make one slope, low on the left and high on the right", "The black dress is one shape from chest to hem", "The painted tree spreads out from behind her head and shoulders"],
  },
  {
    ...muse("buya"), title: "Buya: Silver Cap", featured: true, who: ["woman", "senior"],
    description: "An Akha woman of the northern Thai hills smiles towards the window under a cap of silver studs and hanging beads.",
    view: ["head-shoulders", "three-quarter", "window", "intermediate"], tags: ["akha", "thailand", "asia", "headdress", "silver", "beadwork", "smile", "looking-away", "embroidery", "laugh-lines", "bamboo", "dark-background", "low-key"],
    focus: "Don't draw every stud. Follow three or four rows round the cap, then put sharp lights only on the side near the window.",
    landmarks: ["The rows of studs curve with the skull", "The bead strings hang straight down, so they show how far the head tips back", "The lifted chin makes one clean line from jaw to neck"],
  },
  {
    ...muse("meifam"), title: "Mei Fam: Red Thread", featured: true, who: ["woman", "adult"], category: "figure",
    description: "A Red Dao woman near Sa Pa in northern Vietnam sews in her doorway, with rice terraces fading into mist beyond.",
    view: ["half-body", "three-quarter", "window", "intermediate"], tags: ["red-dao", "vietnam", "asia", "sewing", "embroidery", "hands", "headdress", "tassels", "seated", "looking-down", "rice-terraces", "mist", "working-life", "red-and-blue", "bold-colour"],
    focus: "The red cloth, the hands and the red thread carry the story. Keep every other colour a little greyer so the eye finds those three.",
    landmarks: ["Her gaze falls straight to the needle", "The door frame splits the picture into a dark half and a pale half", "The thumbs and first fingers of both hands meet the thread"],
  },
  {
    ...muse("altan"), title: "Altan and the Chestnut Horse", featured: true, who: ["woman", "adult"], category: "figure",
    description: "A Mongolian herder in a green silk deel rests a hand on her horse's neck and looks across the autumn steppe.",
    view: ["full-body", "three-quarter", "golden-hour", "advanced"], tags: ["mongolian", "mongolia", "nomad", "asia", "horse", "animal", "standing", "full-figure", "deel", "hat", "braid", "looking-away", "steppe", "ger", "landscape", "green-and-orange"],
    focus: "Draw the woman and the horse as one big shape first. The arm and the rein join them at the top and bottom.",
    landmarks: ["Her head is only a little higher than the horse's ears", "The orange sash marks the waist and the middle of the group", "Both cast their shadows to the right on the grass"],
  },
  {
    ...muse("ekashi"), title: "Ekashi: Snow and Beard", featured: true, who: ["man", "senior"],
    description: "An Ainu elder of Hokkaido looks into falling snow in an embroidered bark-cloth robe and a crown of wood shavings. Ekashi means elder.",
    view: ["half-body", "three-quarter", "soft-studio", "advanced"], tags: ["ainu", "hokkaido", "japan", "asia", "elder", "white-beard", "white-hair", "crown", "robe", "embroidery", "snow", "winter", "looking-away", "high-key", "brown-and-blue"],
    focus: "Leave the beard as bare paper and shade the robe behind it. The dark robe draws the beard for you.",
    landmarks: ["The beard is longer than the whole face", "Its strands fall from the cheek in long waves", "The white curls on the robe repeat the waves of the beard"],
  },
];

const americas: StudyDraft[] = [
  {
    ...commons("swallow-bird", "Swallow Bird- Crow Indian- Edward S. Curtis.jpg", "Edward S. Curtis, 1908 · public domain"), title: "Swallow Bird, Crow Nation, 1908", featured: true, who: ["man", "young-adult"],
    description: "Swallow Bird of the Crow looks hard into the lens, his hair swept up and row on row of beads across his chest.",
    view: ["half-body", "front", "dramatic", "advanced"], mono: true, tags: ["crow-nation", "native-american", "north-america", "1900s", "curtis", "feather", "beadwork", "necklace", "direct-gaze", "serious", "strong-planes"],
    focus: "The light falls from above and carves the cheekbones. Block the shadow under brow and cheek as one shape.",
    landmarks: ["The swept hair adds a third to the head's height", "The bead rows hang in deeper and deeper curves", "The two long hair pipes frame the neck"],
  },
  {
    ...commons("tsatsalatsa", "Edward S. Curtis Collection People 077.jpg", "Edward S. Curtis, 1912, cropped · public domain"), title: "Tsatsalatsa, Skokomish, 1912", featured: true, who: ["woman", "young-adult"],
    description: "Tsatsalatsa of the Skokomish, in today's Washington State, lifts her chin a little above a thick fur wrap.",
    view: ["head-shoulders", "front", "dramatic", "intermediate"], mono: true, tags: ["skokomish", "native-american", "north-america", "1910s", "curtis", "fur", "braids", "earrings", "direct-gaze", "strong-planes", "calm"],
    focus: "A slow, soft picture. Use the side of the pencil for the fur and save the sharp point for eyes and lips.",
    landmarks: ["The raised chin makes the eyelids look heavy", "The wide cheekbones are the widest part of the face", "The fur starts right under the jaw and hides the neck"],
  },
  {
    ...commons("uwat", "Edward S. Curtis Collection People 085.jpg", "Edward S. Curtis, 1930 · public domain"), title: "Uwat, Comanche, 1930", featured: true, who: ["man", "senior"],
    description: "Uwat, a Comanche elder, faces us with thin wrapped braids and a face full of deep lines.",
    view: ["head-shoulders", "front", "dramatic", "advanced"], mono: true, tags: ["comanche", "native-american", "north-america", "1930s", "curtis", "elder", "wrinkles", "braids", "serious", "direct-gaze"],
    focus: "Wrinkles are small folds with a light side and a dark side. Shade them that way and never as plain lines.",
    landmarks: ["The lines run out from the eyes towards the ears", "The brow folds press down on the lids", "The mouth is one straight, firm line"],
  },
  {
    ...commons("nowadluk", "Inuit Woman 1907 Crisco edit 2.jpg", "Lomen Bros., Nome, c. 1907, restored by Crisco 1492 · public domain"), title: "Nowadluk, Inupiat, c. 1907", featured: true, who: ["woman", "young-adult"],
    description: "Nowadluk (Nora) Ootenna of Alaska turns towards the camera in a flowered parka with a pale fur ruff.",
    view: ["half-body", "three-quarter", "window", "intermediate"], mono: true, tags: ["inupiat", "alaska", "arctic", "north-america", "1900s", "fur", "parka", "direct-gaze", "smile", "centre-parting", "pattern"],
    focus: "A large, clean file, so you can zoom in. Study how the cheek turns from light into the soft edge of the ruff.",
    landmarks: ["The parting shows how far the head is turned", "The far cheek ends just past the eye", "The flowers get narrower as the sleeve turns away"],
  },
  {
    ...commons("alaska-fur-hood", "Portrait of Eskimo woman with chin tattoo wearing an elaborate fur parka, Alaska, between 1903 and 1908 (AL+CA 41).jpg", "B. B. Dobbs, Nome, 1903–08, University of Washington · public domain"), title: "Fur Hood and Chin Tattoo, Alaska", who: ["woman", "young-adult"],
    description: "An Alaska Native woman looks out of a wild halo of fur, with fine tattooed lines on her chin. Her name isn't recorded.",
    view: ["half-body", "three-quarter", "window", "intermediate"], mono: true, tags: ["alaska", "arctic", "north-america", "1900s", "fur", "hood", "parka", "face-tattoo", "direct-gaze", "calm"],
    focus: "The hood is a sunburst. Flick each stroke outward from the face, and let the ends fade away.",
    landmarks: ["The hood is about three times as wide as the face", "The hair falls close to both cheeks", "The white trim marks the slope of shoulder and chest"],
  },
  {
    ...photo("28820284", "Soly Moses"), title: "Powwow Dancer, Cabazon", featured: true, who: ["none", "adult"], category: "figure",
    description: "A Native American dancer in green, blue and red regalia is caught mid-step at a powwow in Cabazon, California.",
    view: ["full-body", "profile", "soft-studio", "advanced"], tags: ["native-american", "north-america", "powwow", "dance", "movement", "regalia", "feather", "fringe", "blue-and-green", "bold-colour"],
    focus: "Catch the lean and the bent knee first with three quick lines. The feathers and fringe only show which way it all moves.",
    landmarks: ["Head, hips and standing foot make a gentle curve", "The feather fan is as wide as the back is long", "The fringe swings behind the step"],
  },
  {
    ...photo("26841021", "Antropologo En Ruta"), title: "Flowers at Chinchero", featured: true, who: ["woman", "young-adult"], category: "figure",
    description: "A young woman in a wide red hat and woven shawl bends to purple flowers in a field at Chinchero, near Cusco in Peru.",
    view: ["half-body", "three-quarter", "soft-studio", "intermediate"], tags: ["andes", "peru", "cusco", "south-america", "hat", "braids", "shawl", "flowers", "looking-down", "gentle", "red-and-purple", "bold-colour"],
    focus: "The hat is a tilted ellipse, and it decides everything. Get its angle right and the head will sit under it.",
    landmarks: ["The hat is wider than her shoulders look", "Her gaze runs straight down to the hand", "Soft flowers in front push her further back"],
  },
  {
    ...photo("19960169", "Alex Aparicio"), title: "Felt Hat, Cusco", featured: true, who: ["woman", "adult"],
    description: "A Peruvian woman in a tall grey felt hat, striped shawl and wine-red cardigan looks off to the side in Cusco.",
    view: ["head-shoulders", "three-quarter", "soft-studio", "intermediate"], tags: ["andes", "peru", "cusco", "south-america", "hat", "shawl", "looking-away", "strong-nose", "wrinkles", "knitwear", "red-and-brown"],
    focus: "The brim casts a soft shadow to the cheekbone. Join hat, hair and that shadow into one dark mass.",
    landmarks: ["The hat's crown is as tall as the face", "The strong nose sets the character of the profile", "The knot of the shawl sits under the hair"],
  },
  {
    ...photo("3593514", "Shiwa Yachachin"), title: "Grandmother of the Andes", who: ["woman", "senior"], category: "figure",
    description: "An old woman with a striped carrying cloth on her back sits smiling at the mountains under heavy cloud in Peru.",
    view: ["half-body", "profile", "soft-studio", "intermediate"], tags: ["andes", "peru", "south-america", "elder", "hat", "carrying", "shawl", "mountains", "clouds", "seated", "smile", "landscape", "stripes"],
    focus: "Keep the land grey and quiet. The striped cloth is the only strong colour, so paint it last.",
    landmarks: ["Her back and the mountain slope run the same way", "The face is lighter than the cloud behind it", "The stripes bend round the load on her back"],
  },
  {
    ...muse("rayen"), title: "Rayen: Mapuche Silver", who: ["woman", "adult"],
    description: "A Mapuche woman of southern Chile meets our eyes in a black cloak and heavy silver, with misty araucaria trees behind.",
    view: ["half-body", "front", "window", "intermediate"], tags: ["mapuche", "chile", "south-america", "silver-jewellery", "braids", "ribbon", "cloak", "direct-gaze", "serious", "middle-aged", "mist", "lake", "strong-planes", "cool-colour"],
    focus: "Keep the cloak as one flat dark. Then the face, the brooch and the chest plate read as three light steps going down.",
    landmarks: ["Brooch and pendant hang on the centre line", "The coins follow the curve of the forehead", "The braids frame the silver on both sides"],
  },
  {
    ...muse("concepcion"), title: "Concepción: The Backstrap Loom", featured: true, who: ["woman", "adult"], category: "figure",
    description: "A Tz'utujil Maya weaver by Lake Atitlán in Guatemala kneels at her loom in a wound red headdress and an embroidered blouse.",
    view: ["full-body", "three-quarter", "window", "advanced"], tags: ["maya", "tzutujil", "guatemala", "central-america", "weaving", "loom", "hands", "kneeling", "embroidery", "headdress", "looking-down", "smile", "volcano", "lake", "working-life", "red-and-purple", "bold-colour"],
    focus: "Start with the big triangle of the kneeling body, then run the loom out from it as one long flat shape.",
    landmarks: ["The knees, hips and head make a steady triangle", "Both hands rest on the same wooden rod", "The volcano stands between her face and the post"],
  },
  {
    ...muse("raimundo"), title: "Raimundo: White Feathers", featured: true, who: ["man", "adult"],
    description: "A Yawanawá man of Acre in the Brazilian rainforest lifts his chin under a crown of white, blue and yellow feathers.",
    view: ["head-shoulders", "three-quarter", "dramatic", "intermediate"], tags: ["yawanawa", "amazon", "brazil", "south-america", "feather", "headdress", "face-paint", "beadwork", "collar", "long-hair", "looking-away", "rainforest", "strong-planes", "blue-and-white", "bold-colour"],
    focus: "Every feather points back to one spot inside the head. Mark that spot, then draw the feathers out from it like spokes.",
    landmarks: ["The red lines bend where the cheek turns to the side of the face", "The band crosses the brow and runs back above the ear", "The black hair joins the dark forest behind"],
  },
];

const europeAndOceania: StudyDraft[] = [
  {
    ...commons("sami-family", "Saami Family 1900.jpg", "Detroit Publishing Co., c. 1896–1900, Library of Congress · public domain"), title: "Sami Family by Their Tent, Norway", featured: true, category: "figure",
    description: "Ingrid Sarri and Nils Andersen Inga stand with family by their tent near Lødingen, a dog asleep in front. An early colour print.",
    view: ["scene", "front", "soft-studio", "advanced"], tags: ["sami", "norway", "arctic", "europe", "1890s", "family", "group", "tent", "dog", "landscape", "photochrom"],
    focus: "The tent is a big pyramid and the family steps down its side. Lay in that triangle before any person.",
    landmarks: ["The poles cross well above the tent", "The standing heads reach about two thirds of its height", "The dark opening separates the people from the second tent"],
  },
  {
    ...muse("aslak"), title: "Aslak: Blue Hour", who: ["man", "senior"], category: "figure",
    description: "A Sami herder in a blue tunic stands in the snow at dusk with one mitten on his reindeer's neck and a lasso on his shoulder.",
    view: ["half-body", "three-quarter", "dramatic", "advanced"], tags: ["sami", "norway", "arctic", "europe", "reindeer", "antlers", "herder", "snow", "winter", "beard", "dusk", "looking-away", "working-life", "blue-and-pink", "bold-colour"],
    focus: "Start with a wash from deep blue to pink. The man and the reindeer go on top, and the snow is what you leave out.",
    landmarks: ["The arm joins man and animal in one shape", "The antlers rise as high as his chest", "The horizon passes behind his shoulders"],
  },
  {
    ...muse("hinemoa"), title: "Hinemoa: Weaving Flax", who: ["woman", "senior"], category: "figure",
    description: "A Maori weaver of seventy works green flax strips on her lap beside a big window in New Zealand.",
    view: ["half-body", "three-quarter", "window", "advanced"], tags: ["maori", "new-zealand", "oceania", "elder", "weaving", "basket", "hands", "working-life", "white-hair", "greenstone", "looking-down", "smile", "green"],
    focus: "Hands first: they are the story. Draw each as a mitten shape, then split off the fingers that hold the strip.",
    landmarks: ["Her eyes, hands and weaving fall on one line", "The flax strips fan out from the woven middle", "The window lights only one side of the hair"],
  },
  {
    ...muse("walter"), title: "Walter: Last Light, Kimberley", who: ["man", "senior"],
    description: "An Aboriginal Australian stockman looks out from under his old felt hat as the sun leaves the red ranges.",
    view: ["head-shoulders", "three-quarter", "golden-hour", "intermediate"], tags: ["aboriginal-australian", "australia", "kimberley", "oceania", "elder", "hat", "white-beard", "looking-away", "rim-light", "neckerchief", "strong-planes", "deep-skin-tone", "red-and-blue"],
    focus: "White beard, dark skin and a hat shadow: three clear values. Name them before you touch the paper.",
    landmarks: ["The brim's shadow ends just under the eyes", "The bright edge runs down cheek and beard", "The brim is about twice as wide as the face"],
  },
  {
    ...muse("philip"), title: "Philip: Huli Wig", featured: true, who: ["man", "adult"],
    description: "A Huli man of the Papua New Guinea highlands looks straight at us in yellow face paint and a great crescent wig edged with daisies.",
    view: ["head-shoulders", "front", "soft-studio", "intermediate"], tags: ["huli", "papua-new-guinea", "oceania", "wig", "face-paint", "feather", "flowers", "beard", "necklace", "direct-gaze", "serious", "mist", "deep-skin-tone", "yellow-and-red", "bold-colour"],
    focus: "Four big flat shapes make this: dark crescent, yellow face, black beard, green behind. Cut them out cleanly before any detail.",
    landmarks: ["The wig's two points hang level with the mouth", "The row of daisies is one smooth arch", "The red stripe marks the centre line down to the tip of the nose"],
  },
  {
    ...photo("11507166", "Jeffry Surianto"), title: "Painted Spirals, Papua", featured: true, who: ["man", "young-adult"], category: "figure",
    description: "A man in Papua, Indonesia, stands square to us with white spirals across his chest and a broad headdress of dark feathers.",
    view: ["half-body", "front", "soft-studio", "intermediate"], tags: ["papua", "indonesia", "oceania", "body-paint", "face-paint", "headdress", "feather", "torso", "anatomy", "direct-gaze", "standing", "green-background", "deep-skin-tone"],
    focus: "The paint shows the anatomy. Each spiral bends over the chest muscle, so draw the torso first and paint on top.",
    landmarks: ["The spirals sit on the two chest muscles", "The headdress is wider than his shoulders", "The centre line runs from chin to navel"],
  },
  {
    ...photo("37842418", "Andi saiful Sidik"), title: "Orange Feathers in the Forest", featured: true, who: ["woman", "young-adult"],
    description: "A woman with painted curls on her face and chest looks up out of a deep green forest under an orange feather crown. Her people aren't recorded.",
    view: ["head-shoulders", "three-quarter", "soft-studio", "intermediate"], tags: ["oceania", "body-paint", "face-paint", "feather", "headdress", "curly-hair", "looking-away", "forest", "deep-skin-tone", "orange-and-green"],
    focus: "Orange against green does the work here. Keep the forest soft and grey, so the feathers can be the one bright note.",
    landmarks: ["The feathers fan out from the centre of the band", "The painted curl circles the cheekbone", "The dark hair merges into the shadow behind her"],
  },
];

export const tribes: StudyDraft[] = [...africa, ...asia, ...americas, ...europeAndOceania];
