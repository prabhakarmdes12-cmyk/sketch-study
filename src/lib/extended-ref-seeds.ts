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
