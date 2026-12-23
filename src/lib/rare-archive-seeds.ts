import dims from "./ref-dims.json";
import { defaultNotes } from "./taxonomy";

/**
 * Rare photographs from museum and library archives, all made before 1931.
 * creditUrl points at the holding institution's record or the Wikimedia Commons page.
 * Scans were cropped to the picture area; nothing was colourised or retouched here.
 */
type ArchiveDraft = {
  slug: string;
  title: string;
  description: string;
  category: "face" | "figure";
  shot: "close-up" | "head-shoulders" | "half-body" | "full-body";
  angle: "front" | "three-quarter" | "profile" | "lost-profile";
  lighting: "rembrandt" | "window" | "hard-sun" | "soft-studio" | "dramatic";
  gender?: "man";
  ageGroup?: "young-adult" | "senior";
  difficulty: "beginner" | "intermediate" | "advanced";
  /** True when the picture has colour worth painting from. */
  colour?: boolean;
  tags: string[];
  credit: string;
  creditUrl: string;
  focus: string;
  landmarks: string[];
};

const LOC = "Library of Congress, no known restrictions";
const PD = "public domain";
const commons = (page: string) => `https://commons.wikimedia.org/wiki/${page}`;
const duBois = `Photographer unrecorded, 1899–1900 · W. E. B. Du Bois albums · ${LOC}`;

const drafts: ArchiveDraft[] = [
  {
    slug: "archive-persian-lace-veil", title: "Persian Woman in a Lace Veil",
    description: "A sheer patterned veil falls over an embroidered jacket while the sitter looks past the camera, photographed in Antoin Sevruguin's Tehran studio.",
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "soft-studio", difficulty: "advanced",
    tags: ["persian", "veil", "lace", "iran", "19th-century"],
    credit: `Antoin Sevruguin, late 19th century · ${PD}`, creditUrl: commons("File:Antoin_Sevruguin_Iranian_woman_SI.jpg"),
    focus: "The veil is transparent, so its value depends on what sits behind it. Paint the hair and jacket first, then lay the lace over them as a lighter, broken tone.",
    landmarks: ["The far eye almost touches the bridge of the nose", "The veil's front edge runs parallel to the fringe", "The shoulders face us more than the head does"],
  },
  {
    slug: "archive-kurdish-fur-hat", title: "Kurdish Woman in a Curled Fur Hat",
    description: "A dark curled hat, tilted head and embroidered coat make one strong triangular shape, with folded hands closing the bottom.",
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["kurdish", "hat", "embroidery", "iran"],
    credit: `Antoin Sevruguin, late 19th century · ${PD}`, creditUrl: commons("File:Antoin_Sevruguin_1_kurdish_woman.jpg"),
    focus: "The face is nearly one light value. Let the hat and coat describe it, and keep the shadow down the side of the nose very quiet.",
    landmarks: ["The head tilts, so slope the eye and mouth lines together", "The hat is about as tall as the face from brow to lip", "The hands sit on the coat's centre line"],
  },
  {
    slug: "archive-white-turban-pernambuco", title: "White Turban, Pernambuco",
    description: "A tall white turban and bare shoulder frame a calm face turned slightly away, from Alberto Henschel's studio in north-east Brazil.",
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["afro-brazilian", "turban", "brazil", "1860s"],
    credit: `Alberto Henschel, c. 1869 · ${PD}`, creditUrl: "https://brasilianafotografica.bn.gov.br/?tag=alberto-henschel",
    focus: "The turban is the lightest shape and the skin the darkest. Keep the highlights on brow and cheek well below the white of the cloth.",
    landmarks: ["The turban adds nearly a full face-length above the brow", "The cheekbone catches the clearest highlight", "The neck leans forward into the shoulder line"],
  },
  {
    slug: "archive-patterned-turban", title: "Patterned Turban, Brazil",
    description: "A frontal portrait with a softly wrapped patterned turban, drop earrings and an open neckline. The gaze carries the picture.",
    category: "face", shot: "head-shoulders", angle: "front", lighting: "soft-studio", difficulty: "beginner",
    tags: ["afro-brazilian", "turban", "brazil", "1870s", "direct-gaze"],
    credit: `Alberto Henschel, c. 1870 · ${PD}`, creditUrl: commons("File:Alberto_Henschel_-_Negra_com_turbante.jpg"),
    focus: "A clear frontal head for practising symmetry. Check the small difference between the two brows; it gives the portrait its expression.",
    landmarks: ["Eyes, nose and mouth sit on one vertical axis", "Earrings hang level with the base of the nose", "The collarbones form a shallow V under the neck"],
  },
  {
    slug: "archive-baiana-resting", title: "Baiana Resting on Her Hand",
    description: "A seated woman from Bahia rests her cheek on her fingers, with lace, beads, bangles and a striped shawl.",
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "soft-studio", difficulty: "advanced",
    tags: ["afro-brazilian", "lace", "jewelry", "seated-pose", "brazil", "1880s"],
    credit: `Marc Ferrez, 1885 · ${PD}`, creditUrl: commons("File:Negra_da_Bahia,_1885._Foto_de_Marc_Ferrez.jpg"),
    focus: "The arm, head and table build a stable triangle. Draw that structure before the lace, then suggest the pattern only where light meets shadow.",
    landmarks: ["The elbow rests directly under the head", "The lace collar follows the shoulder's curve", "The second forearm crosses near the waist"],
  },
  {
    slug: "archive-freckled-face-arapaho", title: "Freckled Face, Arapaho Woman",
    description: "A half-length portrait in an elk-tooth dress with a bone breastplate. Frontal, composed and full of repeated rhythm.",
    category: "face", shot: "half-body", angle: "front", lighting: "soft-studio", difficulty: "advanced",
    tags: ["arapaho", "native-american", "beadwork", "1890s", "direct-gaze"],
    credit: `F. A. Rinehart studio, 1899 · ${LOC}`, creditUrl: "https://www.loc.gov/item/2007684706/",
    focus: "Hundreds of light marks sit on one dark dress. Map the dress as a single value and place the ornaments along its folds.",
    landmarks: ["The centre parting, choker and breastplate share one axis", "Ornament rows curve around the shoulders", "The hands meet at the base of the breastplate"],
  },
  {
    slug: "archive-zitkala-sa-looking-out", title: "Zitkala-Ša, Hand to Brow",
    description: "The Yankton Dakota writer and musician raises her hand to shade her eyes, her long hair falling the length of the frame.",
    category: "figure", shot: "half-body", angle: "profile", lighting: "dramatic", ageGroup: "young-adult", difficulty: "intermediate",
    tags: ["zitkala-sa", "native-american", "long-hair", "hands", "1890s"],
    credit: `Gertrude Käsebier, c. 1898 · Smithsonian, ${PD}`, creditUrl: "https://americanhistory.si.edu/collections/object/nmah_1006126",
    focus: "Hair, sleeve and background merge into one dark. Look for the few places where the profile, hand and beads come out of it.",
    landmarks: ["The hand sits level with the brow", "Nose, lips and chin step back in a gentle rhythm", "The hair drops almost vertically past the waist"],
  },
  {
    slug: "archive-zitkala-sa-floral-wall", title: "Zitkala-Ša with a Book",
    description: "A dark head against pale flowered wallpaper, a white gathered dress and an open book. The light arrives gently from the side.",
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "window", ageGroup: "young-adult", difficulty: "advanced",
    tags: ["zitkala-sa", "native-american", "pattern", "book", "1890s"],
    credit: `Gertrude Käsebier, c. 1898 · Smithsonian, ${PD}`, creditUrl: "https://americanhistory.si.edu/collections/object/nmah_1006129",
    focus: "The wall is busy but light, and the head is simple but dark. Keep the flowers paler than the dress shadows so they stay behind her.",
    landmarks: ["The hair makes one dark shape against the wall", "The sleeve's puff ends just above the elbow", "The hands rest at the lower third"],
  },
  {
    slug: "archive-odor-of-pomegranates", title: "The Odor of Pomegranates",
    description: "A woman lifts a pomegranate towards her face against a patterned curtain. Her pale gown pours to the lower edge in long folds.",
    category: "figure", shot: "full-body", angle: "profile", lighting: "dramatic", difficulty: "advanced",
    tags: ["symbolist", "drapery", "pomegranate", "pictorialist", "1900s"],
    credit: `Zaida Ben-Yusuf, c. 1900 · ${LOC}`, creditUrl: "https://www.loc.gov/item/98501302/",
    focus: "One sweeping S-curve runs from the raised fruit, through the back, to the train of the gown. Find that line before anything else.",
    landmarks: ["The fruit is held level with the mouth", "The two forearms form an open diamond", "The gown widens to roughly three times the hip width"],
  },
  {
    slug: "archive-the-rose", title: "The Rose",
    description: "A very tall, narrow portrait of a long-haired woman in a brocade gown, holding a rose whose stem runs almost to her knees.",
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["pictorialist", "rose", "gown", "vertical-composition", "1900s"],
    credit: `Eva Watson-Schütze, 1905 · National Museum of Women in the Arts, ${PD}`, creditUrl: "https://nmwa.org/art/collection/rose/",
    focus: "The narrow format makes the figure feel like a column. Copy the frame's proportions first, then measure the figure against it.",
    landmarks: ["Hair parting, rose stem and dress seam repeat one vertical", "The gown flares into a long triangle", "The head is only about an eighth of the figure"],
  },
  {
    slug: "archive-kasebier-lydig-back", title: "Rita de Acosta Lydig from Behind",
    description: "A back view in a satin gown with the head turned into profile. The neck and shoulder line are the real subject.",
    category: "figure", shot: "half-body", angle: "lost-profile", lighting: "window", difficulty: "advanced",
    tags: ["back-view", "neck-and-shoulders", "satin", "camera-work", "1900s"],
    credit: `Gertrude Käsebier, 1905 · ${LOC}`, creditUrl: "https://www.loc.gov/item/2005696463",
    focus: "Compare the soft, matte skin of the back with the sharp breaks of light on satin. Use lost edges for one and crisp edges for the other.",
    landmarks: ["The spine's shadow leads up into the hairline", "The strap makes the strongest diagonal", "The profile sits directly above the near shoulder"],
  },
  {
    slug: "archive-kasebier-mrs-evans", title: "Mrs. Evans in Profile",
    description: "A low-toned platinum portrait: dark smooth hair, a fine necklace and folded hands at the end of a long arm.",
    category: "face", shot: "half-body", angle: "profile", lighting: "window", difficulty: "intermediate",
    tags: ["pictorialist", "hands", "necklace", "low-key", "1900s"],
    credit: `Gertrude Käsebier, early 1900s · The Met, ${PD}`, creditUrl: "https://www.metmuseum.org/art/collection/search/260985",
    focus: "Nothing here is white. Cover the paper with a mid-grey first and lift out the cheek, chest and hands.",
    landmarks: ["The bun sits level with the mouth", "The necklace marks the turn of the neck", "The folded hands sit directly under the chin"],
  },
  {
    slug: "archive-cameron-oval-profile", title: "Julia Jackson, Oval Profile",
    description: "Julia Margaret Cameron's celebrated profile: a strong neck, sculptural jaw and side light on an oval dark ground.",
    category: "face", shot: "head-shoulders", angle: "profile", lighting: "dramatic", ageGroup: "young-adult", difficulty: "beginner",
    tags: ["victorian", "neck-and-shoulders", "oval", "1860s"],
    credit: `Julia Margaret Cameron, 1867 · ${PD}`, creditUrl: commons("File:Julia_Margaret_Cameron_-_Mrs._Herbert_Duckworth_-_Google_Art_Project.jpg"),
    focus: "A near-perfect cast-drawing exercise. The lit plane of face and neck is one shape; the shadow edge down the cheek and neck muscle is the other.",
    landmarks: ["The neck muscle runs from behind the ear to the collar's pit", "The jaw angle sits just below mouth level", "The profile looks out towards the right edge of the oval"],
  },
  {
    slug: "archive-cameron-front-gaze", title: "Julia Jackson, Loose Hair",
    description: "Head-on, softly focused and side-lit, with loose hair dissolving into the dark. One of the great frontal faces in photography.",
    category: "face", shot: "head-shoulders", angle: "front", lighting: "rembrandt", ageGroup: "young-adult", difficulty: "intermediate",
    tags: ["victorian", "direct-gaze", "soft-focus", "loose-hair", "1860s"],
    credit: `Julia Margaret Cameron, c. 1868 · LACMA, ${PD}`, creditUrl: "https://collections.lacma.org/object/144639",
    focus: "Only the eyes and nose have firm edges. Hold back everywhere else and let the hair disappear into the background.",
    landmarks: ["One side of the face falls about three values darker", "The eyes sit on the midpoint of the head", "The centre parting continues the line of the nose"],
  },
  {
    slug: "archive-nadar-bernhardt", title: "Sarah Bernhardt in Velvet",
    description: "Nadar wraps the young actress in a great sweep of velvet and leaves one shoulder bare, so all attention goes to the head.",
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "soft-studio", ageGroup: "young-adult", difficulty: "intermediate",
    tags: ["actress", "drapery", "velvet", "curly-hair", "paris", "1860s"],
    credit: `Nadar, c. 1864 · Getty Museum record, ${PD}`, creditUrl: "https://www.getty.edu/art/collection/object/1045A6",
    focus: "Velvet reverses normal shading: its edges glow and its centre stays dark. Compare that with the smooth turn of the shoulder.",
    landmarks: ["The pyramid's peak is the top of the curls", "The earring sits below the outer corner of the eye", "The bare shoulder breaks the drapery's long diagonal"],
  },
  {
    slug: "archive-cleo-freckles", title: "Cléo de Mérode, Close",
    description: "A tightly cropped face with visible freckles, wide-set eyes and a fur collar. Unusually direct for its date.",
    category: "face", shot: "close-up", angle: "three-quarter", lighting: "soft-studio", ageGroup: "young-adult", difficulty: "beginner",
    tags: ["dancer", "freckles", "direct-gaze", "belle-epoque", "paris", "1890s"],
    credit: `Paul Nadar, 1894 · ${PD}`, creditUrl: commons("File:Cl%C3%A9o_de_M%C3%A9rode,_par_Paul_Nadar.jpg"),
    focus: "Shadows are very light, so accuracy of placement does the work. Add freckles last, following the curve of the cheeks.",
    landmarks: ["The eyes sit a little more than one eye-width apart", "The hair masks both temples", "The head tilts slightly, so nothing is quite level"],
  },
  {
    slug: "archive-castiglione-frame", title: "Scherzo di Follia",
    description: "The Countess of Castiglione looks through an oval frame held to one eye. A picture about looking, directed by its own sitter.",
    category: "face", shot: "close-up", angle: "three-quarter", lighting: "soft-studio", difficulty: "advanced",
    tags: ["mask", "hands", "surreal", "paris", "1860s"],
    credit: `Pierre-Louis Pierson, 1861–67 · The Met, ${PD}`, creditUrl: "https://www.metmuseum.org/art/collection/search/285608",
    focus: "The framed eye is the focal point. Make it your sharpest edge and strongest contrast, and simplify the hair into large masses.",
    landmarks: ["The frame hides the bridge of the nose", "The wrist rises directly from the lower edge", "The visible eye sits just right of centre"],
  },
  {
    slug: "archive-thomson-elder-canton", title: "Elder Woman of Canton",
    description: "A silver-haired woman rests her chin on a crooked finger. Deep lines, a coiled bun and a large curled earring in clean profile.",
    category: "face", shot: "half-body", angle: "profile", lighting: "soft-studio", ageGroup: "senior", difficulty: "advanced",
    tags: ["chinese", "elder", "hands", "wrinkles", "1860s"],
    credit: `John Thomson, 1869 · Wellcome Collection, ${PD}`, creditUrl: "https://wellcomecollection.org/works/y5f2x3h5",
    focus: "Age shows in structure first: cheekbone, eye socket and the hollow below. Place those planes, then a few of the lines.",
    landmarks: ["The bun balances the face like a second, smaller head", "The finger supports the chin from below", "The forearm forms the picture's main vertical"],
  },
  {
    slug: "archive-kimbei-snow-costume", title: "Snow Costume",
    description: "A figure in a heavy winter kimono and blue hood holds a wide paper umbrella in a painted studio snowfall.",
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", difficulty: "intermediate", colour: true,
    tags: ["japanese", "kimono", "umbrella", "hand-tinted", "1880s"],
    credit: `Kusakabe Kimbei, 1880s · ${PD}`, creditUrl: commons("File:Kusakabe_Kimbei_-_86_Snow_costume.jpg"),
    focus: "The umbrella is a perfect ellipse exercise and the darkest shape in the picture. Balance it against the narrow standing figure.",
    landmarks: ["The umbrella's axis tilts behind the head", "The figure is a simple tapering column", "The hand on the shaft sits at chest height"],
  },
  {
    slug: "archive-koboto-santaro", title: "Koboto Santaro in Armour",
    description: "A commander stands in full armour with a drawn blade, vignetted against a bare studio wall.",
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "man", difficulty: "advanced", colour: true,
    tags: ["japanese", "samurai", "armour", "costume", "1860s"],
    credit: `Felice Beato, 1860s · Wellcome Collection, ${PD}`, creditUrl: commons("File:Koboto_Santaro,_a_Japanese_military_commander_Wellcome_V0037661.jpg"),
    focus: "Reduce the armour to a few plates and one silhouette. The gap between arm and body matters more than the lacing.",
    landmarks: ["The shoulder plates double the width of the head", "Both feet carry equal weight", "The blade's diagonal points out of the figure"],
  },
  {
    slug: "archive-gauhar-jaan-blue-sari", title: "Gauhar Jaan in a Blue Sari",
    description: "The Calcutta singer stands with folded arms in a gold-bordered blue sari, from a tinted postcard of the early 1900s.",
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", difficulty: "intermediate", colour: true,
    tags: ["indian", "sari", "singer", "calcutta", "hand-tinted", "1900s"],
    credit: `Photographer unrecorded, early 1900s · ${PD}`, creditUrl: commons("Category:Gauhar_Jaan"),
    focus: "Follow the gold border as it wraps the body. It explains the hip, the knee and the turn of the feet more clearly than any outline.",
    landmarks: ["The folded arms sit at the natural waist", "The weight rests on one leg and the other knee pushes the cloth", "The border crosses the thigh on a diagonal"],
  },
  {
    slug: "archive-emir-of-bukhara", title: "Emir of Bukhara",
    description: "Alim Khan sits in a floral blue silk robe before a carved orange door: a real colour photograph from 1911.",
    category: "figure", shot: "full-body", angle: "front", lighting: "soft-studio", gender: "man", difficulty: "intermediate", colour: true,
    tags: ["central-asian", "silk", "early-colour", "seated-pose", "1910s"],
    credit: `Sergei Prokudin-Gorskii, 1911 · colour rendering by Walt Frankhauser · ${LOC}`, creditUrl: "https://www.loc.gov/item/2018681317",
    focus: "Blue robe against orange door is a pure complementary pair. Mute the wall and ground so those two colours can do the work.",
    landmarks: ["The seated figure fits inside a wide triangle", "The belt marks the middle of the robe", "The door's edge runs just behind the turban"],
  },
  {
    slug: "archive-armenian-artvin", title: "Armenian Woman of Artvin",
    description: "A woman in a wine-red velvet dress and blue jacket stands in spring woodland, photographed in natural colour more than a century ago.",
    category: "figure", shot: "full-body", angle: "front", lighting: "window", difficulty: "intermediate", colour: true,
    tags: ["armenian", "early-colour", "velvet", "outdoor", "1910s"],
    credit: `Sergei Prokudin-Gorskii, 1905–15 · ${LOC}`, creditUrl: "https://www.loc.gov/pictures/collection/prok/item/2018679910/",
    focus: "Open shade gives soft, even light. Set the red dress against its green surroundings and grey both a little near the edges.",
    landmarks: ["The jacket ends at the natural waist", "The clasped hands sit on the centre line", "Gold trim traces the vertical edges of the dress"],
  },
  {
    slug: "archive-ethiopian-chief", title: "An Ethiopian Chief",
    description: "The artist's model J. Alexandre Skeete poses in a striped robe with his head lifted. The arch-shaped mount adds to its monumentality.",
    category: "figure", shot: "half-body", angle: "front", lighting: "dramatic", gender: "man", difficulty: "advanced",
    tags: ["pictorialist", "drapery", "torso", "heroic-pose", "1890s"],
    credit: `F. Holland Day, c. 1897 · The Met, ${PD}`, creditUrl: "https://www.metmuseum.org/art/collection/search/267557",
    focus: "A lifted head shows the underside of jaw and nose. Place those planes first, then let the robe's stripes describe the arms.",
    landmarks: ["The eye line curves upwards on the lifted head", "The collarbones and breastbone form a T", "Robe stripes wrap both forearms"],
  },
  {
    slug: "archive-nijinsky-faun", title: "Nijinsky as the Faun",
    description: "The dancer arches backwards with grapes raised, one heel lifted. A flat, frieze-like pose from the 1912 ballet.",
    category: "figure", shot: "full-body", angle: "profile", lighting: "dramatic", gender: "man", difficulty: "advanced",
    tags: ["dancer", "ballet", "gesture", "line-of-action", "1910s"],
    credit: `Adolf de Meyer, 1912 · ${PD}`, creditUrl: commons("File:Faun_moving_right,_head_back._Photograph_1912_by_Adolf_de_Meyer_from_%22Nijinsky-_L'Apres-midid'un_Faune%22,_1912.jpg"),
    focus: "One backwards bow runs from heel to crown. Draw it in a single stroke and hang the limbs from it.",
    landmarks: ["The head tips back until the chin points forward", "The rear heel is off the ground", "Hips and shoulders both face sideways"],
  },
  {
    slug: "archive-pavlova-leap", title: "Anna Pavlova Mid-Dance",
    description: "Pavlova crosses the frame with both arms wide and a loose tunic flying. The dark ground isolates the silhouette.",
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "dramatic", difficulty: "advanced",
    tags: ["dancer", "ballet", "gesture", "movement", "1910s"],
    credit: `Arnold Genthe, 1915 · ${LOC}`, creditUrl: "https://www.loc.gov/item/2018708711",
    focus: "Treat this as a two-minute gesture. Arms make one long line and the legs a wide triangle beneath it.",
    landmarks: ["Hand to hand is wider than the body is tall here", "Both knees are bent", "The tunic trails behind the direction of travel"],
  },
  {
    slug: "archive-loie-fuller-garden", title: "Loie Fuller, Wing of Silk",
    description: "Loie Fuller throws her silk into a wing and a wave on a park lawn. The body almost vanishes inside the movement.",
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "hard-sun", difficulty: "intermediate",
    tags: ["dancer", "drapery", "movement", "outdoor", "1900s"],
    credit: `Samuel Joshua Beckett, c. 1900 · The Met, ${PD}`, creditUrl: "https://www.metmuseum.org/art/collection/search/285696",
    focus: "Draw the dark garden, not the white silk. The fabric's shape appears by itself if the background is accurate.",
    landmarks: ["The raised wing starts at a hidden arm", "The lower cloth spirals around the legs", "The dark trees meet the silk along its brightest edge"],
  },
  {
    slug: "archive-isadora-leaning", title: "Isadora Duncan, Leaning",
    description: "Isadora Duncan leans on a carved chair, head on hand, her white dress running diagonally out of the frame.",
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "soft-studio", difficulty: "beginner",
    tags: ["dancer", "seated-pose", "white-dress", "1900s"],
    credit: `Bain News Service, early 1900s · ${LOC}`, creditUrl: commons("File:Isadora_Duncan_ggbain_05654.jpg"),
    focus: "A bold light-on-dark silhouette. Block the white dress as one diagonal wedge before touching the face.",
    landmarks: ["The elbow, head and shoulder form a small triangle", "The dress widens towards the lower left", "The second hand hangs over the chair arm"],
  },
  {
    slug: "archive-isadora-veil", title: "Isadora Duncan with a Veil",
    description: "The same sitter, turned towards the light beneath a long white veil, with one hand hanging over the edge of a table.",
    category: "figure", shot: "half-body", angle: "three-quarter", lighting: "soft-studio", difficulty: "intermediate",
    tags: ["dancer", "veil", "white-dress", "seated-pose", "1900s"],
    credit: `Bain News Service, early 1900s · ${LOC}`, creditUrl: commons("File:Isadora_Duncan_LC-DIG-ggbain-05653.jpg"),
    focus: "White veil on white dress, separated only by faint greys. Save pure paper for the dress and drop the veil a step darker.",
    landmarks: ["The head tilts gently towards the light", "The veil falls outside the shoulder line", "The hanging hand marks the lower right"],
  },
  {
    slug: "archive-du-bois-fur-lapels", title: "Woman with Fur Lapels, Georgia",
    description: "A composed bust portrait in a buttoned bodice and pale fur lapels, from the albums W. E. B. Du Bois showed in Paris in 1900.",
    category: "face", shot: "half-body", angle: "three-quarter", lighting: "soft-studio", difficulty: "beginner",
    tags: ["african-american", "paris-exposition", "fur", "1890s"],
    credit: duBois, creditUrl: "https://www.loc.gov/item/99472197/",
    focus: "An ideal three-quarter head: features are clear and light is even. The two pale lapels lead the eye straight up to the face.",
    landmarks: ["The far cheek is only slightly visible past the nose", "The upswept hair adds a quarter of the head's height", "The row of buttons shows the turn of the torso"],
  },
  {
    slug: "archive-du-bois-plumed-hat", title: "Woman in a Plumed Hat, Georgia",
    description: "White plumes, ruffled sleeves and a steady frontal gaze. A quiet face held inside an extravagant silhouette.",
    category: "face", shot: "half-body", angle: "front", lighting: "soft-studio", ageGroup: "young-adult", difficulty: "intermediate",
    tags: ["african-american", "paris-exposition", "hat", "ruffles", "1890s"],
    credit: duBois, creditUrl: "https://www.loc.gov/item/99472123/",
    focus: "The costume is wide and detailed, the face small and simple. Spend your sharpest edges on the eyes and keep the ruffles loose.",
    landmarks: ["The hat brim sits just above the brow", "The sleeves are almost four heads wide together", "The bow of the collar marks the centre line"],
  },
  {
    slug: "archive-du-bois-oval-portrait", title: "Oval Portrait, Georgia",
    description: "A frontal woman in a gathered checked blouse, set in an oval. Side light gives her face a clear, gentle turn.",
    category: "face", shot: "half-body", angle: "front", lighting: "window", difficulty: "beginner",
    tags: ["african-american", "paris-exposition", "oval", "1890s"],
    credit: duBois, creditUrl: "https://www.loc.gov/item/99472247/",
    focus: "Dark skin on a light ground. Work with close values in the face and let the highlights on forehead, nose and cheek model the form.",
    landmarks: ["The high collar hides the pit of the neck", "The puffed sleeves reach the oval's edge", "The gathers radiate from the collar"],
  },
  {
    slug: "archive-du-bois-feather-hat", title: "Woman in a Feathered Hat, Georgia",
    description: "A tilted hat heavy with dark feathers, a feather boa and a small lift of the chin.",
    category: "face", shot: "head-shoulders", angle: "three-quarter", lighting: "soft-studio", ageGroup: "young-adult", difficulty: "intermediate",
    tags: ["african-american", "paris-exposition", "hat", "feathers", "1890s"],
    credit: duBois, creditUrl: "https://www.loc.gov/item/98517070/",
    focus: "Two dark feather masses frame one light face. Get the tilt of the hat right and the attitude follows.",
    landmarks: ["The hat's axis leans against the head's tilt", "The hat is taller than the face", "The white shirt front points to the chin"],
  },
  {
    slug: "archive-atlanta-steps", title: "Four Women on the Steps, Atlanta",
    description: "Four friends sit in a row on the steps of Atlanta University, straw hats tilted and long skirts overlapping.",
    category: "figure", shot: "full-body", angle: "three-quarter", lighting: "window", ageGroup: "young-adult", difficulty: "advanced",
    tags: ["african-american", "paris-exposition", "group", "seated-pose", "outdoor", "1890s"],
    credit: `Thomas E. Askew, 1899–1900 · ${LOC}`, creditUrl: "https://www.loc.gov/item/95507126/",
    focus: "Treat four people as one long shape with four accents. Alternating light blouses and dark skirts give the group its rhythm.",
    landmarks: ["The hats form a gentle wave", "Each figure overlaps the next at the skirt", "The heads turn in different directions"],
  },
];

const dimMap = dims as Record<string, number[]>;

export function makeRareArchiveReferences() {
  return drafts.map(({ focus, landmarks, colour, tags, gender, ageGroup, ...ref }) => {
    const file = `${ref.slug}.jpg`;
    const defaults = defaultNotes(ref.lighting, ref.category);
    const [width, height] = dimMap[file];
    return {
      ...ref,
      file,
      width,
      height,
      gender: gender ?? "woman",
      ageGroup: ageGroup ?? "adult",
      mediums: colour ? ["pencil", "watercolor"] : ["pencil"],
      tags: ["rare-archive", "archival-photograph", "public-domain", ...(colour ? [] : ["monochrome"]), ...tags],
      featured: true,
      notes: { focus, landmarks, pencil: defaults.pencil, watercolor: defaults.watercolor },
    };
  });
}
