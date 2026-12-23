import { defaultNotes } from "./taxonomy";

export type ExtendedSeed = {
  slug: string;
  title: string;
  description: string;
  file: string;
  width: number;
  height: number;
  category: string;
  shot: string;
  angle: string;
  lighting: string;
  gender: string;
  ageGroup: string;
  difficulty: string;
  mediums: string[];
  tags: string[];
  credit: string;
  creditUrl: string;
  featured?: boolean;
  focus: string;
  landmarks: string[];
  pencil?: string[];
  watercolor?: string[];
};

const both = ["pencil", "watercolor"];
const pexels = (name: string) => `${name} · Pexels (Pexels License)`;
const met = (artist: string) => `The Metropolitan Museum of Art · ${artist} (Open Access, CC0)`;

const drafts: ExtendedSeed[] = [
  // Contemporary Pexels portraits: varied complexions, hair, expression and lighting.
  {
    slug: "paper-sculpture-portrait", title: "Paper Drapery, Violet Studio Light",
    description: "A wrapped portrait with a sculptural paper-like cloth, violet backdrop and strong face-to-shadow transition.",
    file: "paper-sculpture-portrait.jpg", width: 1068, height: 1600,
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["editorial", "drapery", "violet-light", "wrapped-fabric", "head-tilt"],
    credit: pexels("ph.galtri"), creditUrl: "https://www.pexels.com/photo/woman-wrapped-in-paper-sheet-11013647/",
    focus: "Treat the wrapped cloth as folded planes around the head, not a smooth tube. The violet ground and dark shadow form make a compact color/value study.",
    landmarks: ["The fabric edge crosses the crown and frames the brow", "The head tilt carries through the eye and mouth axes", "The darkest shape sits between the wrap and the jaw"],
    pencil: ["Block the head and wrap as two interlocking silhouettes", "Use broad value masses before suggesting individual folds"],
    watercolor: ["Lay the violet ground wet-in-wet around the silhouette", "Use a warm skin wash against the cool background, then glaze the cloth folds"],
  },
  {
    slug: "one-leg-studio-gesture", title: "Standing Balance, One-Leg Gesture",
    description: "A full-length studio pose balancing on one leg, with a lifted knee and long diagonal lines through the torso.",
    file: "one-leg-studio-gesture.jpg", width: 1068, height: 1600,
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["gesture", "balance", "one-leg", "full-body", "anatomy"],
    credit: pexels("ph.galtri"), creditUrl: "https://www.pexels.com/photo/smiling-woman-in-gray-costume-standing-on-one-leg-11540403/",
    focus: "Find the counterbalance: the lifted leg and arms compensate for the supporting leg. Check the plumb line before drawing anatomy.",
    landmarks: ["Drop a plumb line from the pit of the neck to the supporting foot", "The lifted knee points outward while its foot folds back", "The shoulders and pelvis counter-tilt"],
  },
  {
    slug: "raised-arms-silhouette", title: "Arms Raised, Graphic Silhouette",
    description: "A backlit black-and-white figure with arms lifted overhead, reduced to a clean gesture and negative-space study.",
    file: "raised-arms-silhouette.jpg", width: 1067, height: 1600,
    category: "figure", shot: "full-body", angle: "front", lighting: "hard-sun", gender: "woman", ageGroup: "adult", difficulty: "beginner",
    mediums: ["pencil"], tags: ["silhouette", "raised-arms", "gesture", "notan", "negative-space"],
    credit: pexels("Waldir Évora"), creditUrl: "https://www.pexels.com/photo/woman-posing-with-arms-raised-15037750/",
    focus: "The pose reads as a two-value design. Study the negative space between the arms and head before adding any interior detail.",
    landmarks: ["The arms make a pointed arch above the crown", "Elbows and wrists create a clear rhythm of bends", "The torso narrows toward the hips and supporting legs"],
  },
  {
    slug: "seated-man-noir", title: "Seated Man, Nocturne Monochrome",
    description: "A seated man in dark clothing against a near-black studio background, with side light carving the face and folded hands.",
    file: "seated-man-noir.jpg", width: 1067, height: 1600,
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "dramatic", gender: "man", ageGroup: "adult", difficulty: "advanced",
    mediums: both, tags: ["male-portrait", "seated", "monochrome", "chiaroscuro", "hands"],
    credit: pexels("Mohammad Kashkooli"), creditUrl: "https://www.pexels.com/photo/man-sitting-and-posing-in-black-and-white-15568482/",
    focus: "Separate the face and hands from the dark clothes using only a few controlled highlights. Let the background and jacket merge.",
    landmarks: ["The shoulder slope follows the relaxed seated posture", "Folded hands sit below the chin as a secondary focal point", "The lit cheek breaks sharply into the dark side plane"],
  },
  {
    slug: "mono-fashion-stance", title: "Monochrome Fashion Stance",
    description: "A full-length black-and-white model pose with a long vertical silhouette and sculptural fabric lines.",
    file: "mono-fashion-stance.jpg", width: 1067, height: 1600,
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["fashion", "full-body", "monochrome", "silhouette", "gesture"],
    credit: pexels("David Manzyk"), creditUrl: "https://www.pexels.com/photo/black-and-white-studio-shot-of-a-young-woman-posing-in-fashionable-outfit-19771909/",
    focus: "Read the outer contour and body rhythm first. The long outfit simplifies into a few connected light and dark shapes.",
    landmarks: ["The hip shift offsets the shoulders", "The fabric hem anchors the lower silhouette", "The neck and head angle lead back toward the face"],
  },
  {
    slug: "short-hair-soft-light", title: "Short Hair, Quiet Window Light",
    description: "A close portrait of a short-haired woman in a simple sweater, with a relaxed gaze and soft indoor light.",
    file: "short-hair-soft-light.jpg", width: 1067, height: 1600,
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "beginner",
    mediums: both, tags: ["short-hair", "soft-light", "natural-expression", "portrait"],
    credit: pexels("Anh Nguyen"), creditUrl: "https://www.pexels.com/photo/woman-standing-in-sweater-20867432/",
    focus: "Soft light reveals the cheek and jaw planes without hard cast shadows. Use the short haircut to see the skull shape clearly.",
    landmarks: ["The eye line follows the slight head turn", "The short fringe breaks the forehead contour", "The jaw turns into the neck through a soft edge"],
  },
  {
    slug: "vintage-phone-portrait", title: "Window Call, Vintage-Inspired Pose",
    description: "A black-and-white, 1920s-inspired studio scene with a seated woman and a rotary telephone; a contemporary period-fashion recreation.",
    file: "vintage-phone-portrait.jpg", width: 1067, height: 1600,
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "window", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["vintage-inspired", "telephone", "seated", "hands", "monochrome"],
    credit: pexels("Agustina Tolosa"), creditUrl: "https://www.pexels.com/photo/black-and-white-photography-of-a-woman-in-a-vintage-costume-24238623/",
    focus: "The telephone receiver, hand and cheek create a compact gesture. Treat the handset as a simple dark prop that supports the pose.",
    landmarks: ["The raised elbow leads to the receiver at the ear", "The face turns toward the handset", "The waist and seated hip make a relaxed S-curve"],
  },
  {
    slug: "checked-sari-portrait", title: "Checked Sari, Warm Interior",
    description: "A South Indian portrait in a checked sari with a bent arm and turned torso; a strong fabric-pattern and gesture reference.",
    file: "checked-sari-portrait.jpg", width: 1067, height: 1600,
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "warm-ambient", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["sari", "checks", "traditional-attire", "gesture", "fabric"],
    credit: pexels("Barathan Amuthan"), creditUrl: "https://www.pexels.com/photo/photo-of-a-woman-wearing-sari-dress-2723623/",
    focus: "The plaid pattern bends over the torso. Establish the shoulder-to-hip turn first, then let the checks follow the fabric planes.",
    landmarks: ["The forearm bends across the waist", "The sari border runs diagonally from shoulder to hip", "The far shoulder recedes behind the near arm"],
  },
  {
    slug: "red-traditional-portrait", title: "Red Brocade, Portrait of a Bride",
    description: "A close South Asian fashion portrait in vivid red traditional dress and gold jewelry; a study in warm skin and ornate highlights.",
    file: "red-traditional-portrait.jpg", width: 1067, height: 1600,
    category: "face", shot: "head-shoulders", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["traditional-attire", "red", "gold-jewelry", "front-view", "warm-skin"],
    credit: pexels("SKG Photography"), creditUrl: "https://www.pexels.com/photo/elegant-portrait-of-woman-in-red-traditional-attire-28820954/",
    focus: "Hold the face as the focal area while simplifying the brocade and jewelry into a few value patterns.",
    landmarks: ["The jewelry follows the centerline and brow arc", "The hairline frames both temples", "Gold ornaments catch small, high-contrast highlights"],
  },
  {
    slug: "afro-face-paint-study", title: "Afro Silhouette, Painted Marks",
    description: "A studio portrait with a sculptural afro and bold face-paint marks; a study in graphic pattern, facial planes and hair silhouette.",
    file: "afro-face-paint-study.jpg", width: 1200, height: 1500,
    category: "face", shot: "head-shoulders", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    mediums: both, tags: ["afro", "face-paint", "graphic-pattern", "hair-silhouette", "portrait"],
    credit: pexels("Ifeyinka Adeyemo"), creditUrl: "https://www.pexels.com/photo/striking-portrait-of-woman-with-face-paint-and-afro-29852963/",
    focus: "Map the hair mass and the painted shapes as large graphic forms before describing the features underneath.",
    landmarks: ["The afro creates a broad silhouette around the skull", "Face paint follows the cheek and brow planes", "Keep the eyes legible within the high-contrast pattern"],
  },
  {
    slug: "dreadlocks-profile-study", title: "Dreadlocks in Profile",
    description: "A dark, atmospheric profile with long locs; a clean study in nose-to-chin contour and hair rhythm.",
    file: "dreadlocks-profile-study.jpg", width: 1068, height: 1600,
    category: "face", shot: "head-shoulders", angle: "profile", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["profile", "dreadlocks", "hair-rhythm", "dark-background", "side-view"],
    credit: pexels("Ario Stories"), creditUrl: "https://www.pexels.com/photo/profile-portrait-of-woman-with-dreadlocks-30184540/",
    focus: "The profile edge is the likeness. Use the locs as overlapping cylinders and let their rhythm lead toward the face.",
    landmarks: ["Measure the forehead, nose tip and chin angles", "The ear is partially hidden by locs", "The neck emerges behind the jaw, not from its front edge"],
  },
  {
    slug: "red-lips-mood-portrait", title: "Red Lips, Low-Key Portrait",
    description: "A moody close portrait with red lips, dark background and a direct gaze; a controlled study in small color accents.",
    file: "red-lips-mood-portrait.jpg", width: 1069, height: 1600,
    category: "face", shot: "close-up", angle: "three-quarter", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["red-lips", "low-key", "dark-background", "expression", "close-up"],
    credit: pexels("Julia Iskova"), creditUrl: "https://www.pexels.com/photo/moody-portrait-of-young-woman-with-red-lips-31132431/",
    focus: "The red mouth is the only saturated accent. Keep the rest of the face in a restrained value range and protect the eye highlights.",
    landmarks: ["The lips sit between nose base and chin, not at the halfway point", "A soft key light shapes one cheek", "The far jaw edge merges into the background"],
  },
  {
    slug: "young-man-mono", title: "Young Man, Graphic Monochrome",
    description: "A close black-and-white portrait of a young man with an intense gaze and simple dark clothing.",
    file: "young-man-mono.jpg", width: 1067, height: 1600,
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "dramatic", gender: "man", ageGroup: "young-adult", difficulty: "intermediate",
    mediums: both, tags: ["male-portrait", "monochrome", "intense-gaze", "high-contrast", "head-study"],
    credit: pexels("Benoit Vacherie"), creditUrl: "https://www.pexels.com/photo/dramatic-black-and-white-portrait-of-young-man-32462166/",
    focus: "Let the brow, nose bridge and cheekbone build the likeness. Keep facial hair and clothing secondary to the gaze.",
    landmarks: ["The brow ridge shadows the upper eye socket", "The nose bridge turns into the far cheek plane", "The chin is framed by a soft jaw shadow"],
  },
  {
    slug: "sculptural-crouch-pose", title: "Crouched Fashion Pose on White",
    description: "A compact crouching pose in a simple dark outfit against a pale studio ground; a study in compression and negative space.",
    file: "sculptural-crouch-pose.jpg", width: 1200, height: 1500,
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    mediums: both, tags: ["crouching", "fashion", "negative-space", "full-body", "foreshortening"],
    credit: pexels("YI REN"), creditUrl: "https://www.pexels.com/photo/artistic-portrait-of-a-woman-in-black-dress-32466303/",
    focus: "The crouch compresses the torso and folds the legs into a compact shape. Draw the negative spaces between arm, thigh and torso.",
    landmarks: ["The head sits low over the bent knees", "The supporting hand and foot anchor the pose", "The near thigh foreshortens toward the viewer"],
  },
  {
    slug: "natural-afro-studio", title: "Natural Afro, Soft Studio Light",
    description: "A portrait of a woman with a rounded natural afro and a relaxed expression against a dark studio ground.",
    file: "natural-afro-studio.jpg", width: 1067, height: 1600,
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "beginner",
    mediums: both, tags: ["natural-hair", "afro", "soft-light", "dark-background", "portrait"],
    credit: pexels("Praise Nnadozie"), creditUrl: "https://www.pexels.com/photo/elegant-portrait-of-a-stylish-woman-with-afro-hair-38284796/",
    focus: "Treat the afro as a designed mass with a few edge curls. Keep the face planes soft and avoid outlining every coil.",
    landmarks: ["The hairline is partly hidden by the afro silhouette", "The near eye is wider than the far eye", "Soft cheek transitions sit between the brow and mouth accents"],
  },
  {
    slug: "embroidered-garment-study", title: "Embroidered Garment, Warm Editorial Light",
    description: "A South Asian fashion portrait with richly embroidered traditional clothing, warm low-key lighting and layered fabric.",
    file: "embroidered-garment-study.jpg", width: 1067, height: 1600,
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "warm-ambient", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    mediums: both, tags: ["traditional-attire", "embroidery", "warm-light", "fabric-folds", "full-body"],
    credit: pexels("Muneeb Malhotra"), creditUrl: "https://www.pexels.com/photo/elegant-south-asian-fashion-portrait-in-studio-39299441/",
    focus: "Separate garment structure from surface ornament. Draw the body and folds first; embroidery is a final pattern accent.",
    landmarks: ["The skirt mass hangs from the waist and expands toward the floor", "The sleeves and bodice create smaller patterned planes", "Warm key light picks out the near shoulder and face"],
  },
  {
    slug: "red-silhouette-dance", title: "Dance Silhouette in Red Light",
    description: "A dynamic figure silhouette against a saturated red field; useful for gesture, negative-space and two-value composition.",
    file: "red-silhouette-dance.jpg", width: 1200, height: 1500,
    category: "figure", shot: "full-body", angle: "profile", lighting: "dramatic", gender: "man", ageGroup: "adult", difficulty: "intermediate",
    mediums: ["pencil"], tags: ["silhouette", "dance", "red-background", "gesture", "notan"],
    credit: pexels("Ekam Juneja"), creditUrl: "https://www.pexels.com/photo/silhouette-of-a-model-in-red-studio-lighting-40142320/",
    focus: "Ignore interior detail and trace the action line through the bent torso, arm and leg. This reference is strongest as a graphic silhouette.",
    landmarks: ["The lifted arm and bent leg create opposing diagonals", "The head is turned into profile", "The weight sits over the bent supporting leg"],
  },
  {
    slug: "red-dress-window-light", title: "Red Dress, Window-Blind Light",
    description: "A woman in a red dress illuminated by a bright window pattern; a study in cast-shadow bands and warm skin against saturated cloth.",
    file: "red-dress-window-light.jpg", width: 1200, height: 1594,
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "hard-sun", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["red-dress", "window-light", "cast-shadow", "warm-skin", "editorial"],
    credit: pexels("Andry Sasongko"), creditUrl: "https://www.pexels.com/photo/elegant-portrait-of-woman-in-red-dress-by-window-light-41233591/",
    focus: "The window pattern bends over face and dress. Treat the cast-shadow edge as a plane change, not a decorative stripe.",
    landmarks: ["The turned face catches light along the nose and cheek", "The window bands cross the shoulder and bodice at different angles", "The red fabric folds radiate from the waist"],
  },
  {
    slug: "dark-editorial-red-dress", title: "Dark Editorial Portrait, Embroidered Red",
    description: "A low-key traditional fashion portrait with ornate red embroidery and a three-quarter face turned toward the light.",
    file: "dramatic-profile-portrait.jpg", width: 1067, height: 1600,
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    mediums: both, tags: ["editorial", "traditional-attire", "embroidery", "low-key", "warm-light"],
    credit: pexels("Andry Sasongko"), creditUrl: "https://www.pexels.com/photo/elegant-portrait-of-woman-in-dark-dramatic-lighting-41372351/",
    focus: "Let one warm facial plane emerge from the dark. The rich fabric should frame the face without competing with the eye and nose highlights.",
    landmarks: ["The near eye catches the key light", "The far cheek disappears into the shadow family", "Embroidered detail follows the shoulder and neckline"],
  },
  {
    slug: "full-length-south-asian-pose", title: "Traditional Dress, Full-Length Studio Pose",
    description: "A full-length portrait in traditional South Asian attire with a long vertical silhouette and embroidered skirt.",
    file: "full-length-south-asian.jpg", width: 1067, height: 1600,
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["traditional-attire", "full-body", "embroidery", "proportions", "gesture"],
    credit: pexels("Nupur Shah"), creditUrl: "https://www.pexels.com/photo/a-woman-in-traditional-clothes-posing-4472687/",
    focus: "Measure the figure before studying ornament. The long skirt creates a strong vertical counterweight to the head and shoulders.",
    landmarks: ["Use head-lengths from crown to hem", "The shoulder and hip angles establish the three-quarter turn", "The hands and skirt border provide small scale accents"],
  },

  // The Met Open Access: selected public-domain works, licensed CC0.
  {
    slug: "nadar-costume-self-portrait",
    title: "Nadar, Self-Portrait in Costume, 1862–64",
    description: "A full-length 19th-century studio photograph of Nadar in elaborate costume; a rare archival reference for drape, stance and period silhouette.",
    file: "met-nadar-costume-self-portrait.jpg", width: 976, height: 1600,
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "man", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["public-domain", "CC0", "archival-photograph", "19th-century", "costume", "full-body"],
    credit: met("Nadar"), creditUrl: "https://www.metmuseum.org/art/collection/search/285630",
    focus: "A staged self-portrait with theatrical clothing. Study the long costume silhouette and weight shift before describing the garment details.",
    landmarks: ["The head sits above a high collar and layered fabric", "One leg carries the stance while the other relaxes", "The costume hems form a strong vertical rhythm"],
  },
  {
    slug: "de-molard-self-portrait",
    title: "Louis-Adolphe Humbert de Molard, Self-Portrait, 1846–47",
    description: "An early photographic self-portrait in an oval mount, with a seated figure and dark clothing; a historical study of soft photographic values.",
    file: "met-de-molard-self-portrait.jpg", width: 1275, height: 1600,
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "dramatic", gender: "man", ageGroup: "adult", difficulty: "advanced",
    mediums: ["pencil"], tags: ["public-domain", "CC0", "daguerreotype", "self-portrait", "oval-frame", "monochrome"],
    credit: met("Louis-Adolphe Humbert de Molard"), creditUrl: "https://www.metmuseum.org/art/collection/search/286022",
    focus: "Early photography compresses the values into a narrow range. Study the eye, hand and collar against the oval dark field.",
    landmarks: ["The hand supports the chin and creates a strong cheek contact", "The oval mount frames the head and shoulders", "The near eye and nose bridge are the clearest lit planes"],
  },
  {
    slug: "roger-fenton-self-portrait",
    title: "Roger Fenton, Self-Portrait, 1852",
    description: "A seated early photograph of Roger Fenton with a camera and studio props; useful for portrait, hand and historical equipment studies.",
    file: "met-roger-fenton-self-portrait.jpg", width: 1233, height: 1600,
    category: "figure", shot: "half-body", angle: "front", lighting: "soft-studio", gender: "man", ageGroup: "adult", difficulty: "intermediate",
    mediums: both, tags: ["public-domain", "CC0", "archival-photograph", "photographer", "camera", "seated"],
    credit: met("Roger Fenton"), creditUrl: "https://www.metmuseum.org/art/collection/search/286386",
    focus: "The seated pose and camera props offer nested rectangles and a clear forearm gesture. Keep the background secondary.",
    landmarks: ["The forearm rests across the knee and leads toward the camera", "The head leans slightly into the shoulder line", "The camera box gives a simple geometric countershape"],
  },
  {
    slug: "fra-bartolomeo-portrait-man",
    title: "Fra Bartolomeo, Portrait of a Man, c. 1497",
    description: "A Renaissance portrait with red headwear, a dark robe and soft landscape; an Old Master reference for face planes and complementary color.",
    file: "met-fra-bartolomeo-man.jpg", width: 1241, height: 1600,
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", gender: "man", ageGroup: "adult", difficulty: "advanced",
    mediums: ["pencil", "watercolor"], tags: ["public-domain", "CC0", "renaissance", "old-master", "red-cap", "portrait"],
    credit: met("Fra Bartolomeo"), creditUrl: "https://www.metmuseum.org/art/collection/search/435615",
    focus: "Observe the calm frontal gaze and warm red cap against cool landscape. The painted edge hierarchy is a useful watercolor lesson.",
    landmarks: ["The cap edge follows the crown and dips above the brow", "The nose and near cheek carry warm light", "The distant landscape has softer edges than the face"],
  },
  {
    slug: "ferdinand-bol-portrait-woman",
    title: "Ferdinand Bol, Portrait of a Woman, 1642",
    description: "A Dutch Golden Age portrait with lace collar, folded hands and dramatic dark clothing; rich reference for hand anatomy and fabric value.",
    file: "met-ferdinand-bol-woman.jpg", width: 1308, height: 1600,
    category: "figure", shot: "half-body", angle: "front", lighting: "dramatic", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    mediums: both, tags: ["public-domain", "CC0", "dutch-master", "lace", "hands", "dark-fabric"],
    credit: met("Ferdinand Bol"), creditUrl: "https://www.metmuseum.org/art/collection/search/435689",
    focus: "The pale lace and hands emerge from a dark costume. Group the lace as a light mass before indicating individual patterns.",
    landmarks: ["The folded hands rest at the waist and align with the bodice center", "The white collar widens the shoulder silhouette", "The face is lit from the front-left with a soft shadow side"],
  },
  {
    slug: "eugene-carriere-self-portrait",
    title: "Eugène Carrière, Self-Portrait, c. 1893",
    description: "A softly atmospheric painted self-portrait in brown-gray tones; an edge and value study with a face emerging from shadow.",
    file: "met-eugene-carriere-self-portrait.jpg", width: 1287, height: 1600,
    category: "face", shot: "head-shoulders", angle: "front", lighting: "dramatic", gender: "man", ageGroup: "adult", difficulty: "advanced",
    mediums: ["pencil", "watercolor"], tags: ["public-domain", "CC0", "self-portrait", "tonal", "soft-edges", "old-master"],
    credit: met("Eugène Carrière"), creditUrl: "https://www.metmuseum.org/art/collection/search/435856",
    focus: "The likeness is built from a few soft value changes. Find the eye line and nose plane without outlining the head.",
    landmarks: ["The brow and nose remain the sharpest facial edges", "Hair and coat merge into a shared shadow", "The chin dissolves into the dark collar"],
  },
  {
    slug: "gustave-courbet-portrait-man",
    title: "Gustave Courbet, Portrait of a Man, c. 1862",
    description: "A painterly bearded portrait with a direct gaze and earthy palette; useful for facial hair, expression and broken brushwork.",
    file: "met-gustave-courbet-man.jpg", width: 1298, height: 1600,
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "dramatic", gender: "man", ageGroup: "adult", difficulty: "intermediate",
    mediums: ["pencil", "watercolor"], tags: ["public-domain", "CC0", "courbet", "beard", "earth-palette", "painterly"],
    credit: met("Gustave Courbet"), creditUrl: "https://www.metmuseum.org/art/collection/search/436019",
    focus: "Build the face from broad warm planes, then treat the beard as a single textured mass rather than individual hairs.",
    landmarks: ["The beard widens below the jaw and narrows at the chin", "The brow shadow gives the gaze its intensity", "The near cheek catches the warmest light"],
  },
  {
    slug: "fantin-latour-portrait-woman",
    title: "Henri Fantin-Latour, Portrait of a Woman, 1885",
    description: "A subdued portrait of a woman in dark clothing with a soft mottled background; an excellent low-chroma study of face and hands.",
    file: "met-fantin-latour-woman.jpg", width: 1317, height: 1600,
    category: "figure", shot: "half-body", angle: "front", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: ["pencil", "watercolor"], tags: ["public-domain", "CC0", "fantin-latour", "muted-palette", "hands", "soft-background"],
    credit: met("Henri Fantin-Latour"), creditUrl: "https://www.metmuseum.org/art/collection/search/436295",
    focus: "A quiet seated portrait where hands and face share attention. Keep the background soft so the figure reads through value, not contour.",
    landmarks: ["Hands gather near the lap as one small light accent", "The face sits within a dark hair-and-shoulder frame", "Background texture stays broad and low contrast"],
  },
  {
    slug: "frans-hals-portrait-woman",
    title: "Frans Hals, Portrait of a Woman, c. 1650",
    description: "A Dutch portrait with a lively face, lace collar and dark bodice; a study in lively brush marks and bright-on-dark edge control.",
    file: "met-frans-hals-woman.jpg", width: 1320, height: 1600,
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "advanced",
    mediums: ["pencil", "watercolor"], tags: ["public-domain", "CC0", "frans-hals", "lace", "brushwork", "portrait"],
    credit: met("Frans Hals"), creditUrl: "https://www.metmuseum.org/art/collection/search/436624",
    focus: "Notice how broken paint marks describe the lace without filling every gap. Follow the turn of the shoulders into the face.",
    landmarks: ["The head turns slightly while the shoulders remain nearly frontal", "The white collar creates the main light shape", "A few crisp brush accents define eyes and mouth"],
  },
  {
    slug: "hanneman-portrait-woman",
    title: "Adriaen Hanneman, Portrait of a Woman, c. 1653",
    description: "A Dutch portrait of a woman in a white lace collar and dark dress, composed against a architectural background.",
    file: "met-hanneman-woman.jpg", width: 1259, height: 1600,
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "soft-studio", gender: "woman", ageGroup: "adult", difficulty: "intermediate",
    mediums: ["pencil", "watercolor"], tags: ["public-domain", "CC0", "hanneman", "lace-collar", "dark-dress", "composition"],
    credit: met("Adriaen Hanneman"), creditUrl: "https://www.metmuseum.org/art/collection/search/436630",
    focus: "Study the portrait silhouette against the column and dark window. The white collar and face form two separate light anchors.",
    landmarks: ["The head turns slightly toward the light", "The lace collar curves around the neck cylinder", "The sleeve and arm create a diagonal toward the hands"],
  },
];

export function makeExtendedReferences() {
  return drafts.map(({ focus, landmarks, pencil, watercolor, ...ref }) => {
    const defaults = defaultNotes(ref.lighting, ref.category);
    return {
      ...ref,
      featured: ref.featured ?? true,
      notes: {
        focus,
        landmarks,
        pencil: pencil ?? defaults.pencil,
        watercolor: watercolor ?? defaults.watercolor,
      },
    };
  });
}
