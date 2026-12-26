import { intervalLabel } from "./taxonomy";

/**
 * Hindi labels for the shared option lists in taxonomy.ts. The English lists stay the source of truth:
 * a test checks that every value in them has a Hindi label here.
 */
export const TAXONOMY_HI = {
  category: {
    face: "चेहरे और पोर्ट्रेट",
    figure: "आकृति और पोज़",
    turnaround: "घुमाव शीट",
    hands: "हाथ",
    setting: "दृश्य और पृष्ठभूमि",
  },
  angle: {
    front: "सामने से",
    "three-quarter": "तीन-चौथाई",
    profile: "पार्श्व (प्रोफ़ाइल)",
    "lost-profile": "खोई हुई प्रोफ़ाइल",
    multi: "कई दृश्य",
  },
  lighting: {
    rembrandt: "रेम्ब्रांट",
    butterfly: "बटरफ़्लाई",
    split: "स्प्लिट",
    window: "खिड़की की रोशनी",
    "hard-sun": "तेज़ धूप",
    "golden-hour": "सुनहरा समय",
    "soft-studio": "नरम स्टूडियो",
    dramatic: "नाटकीय / किआरोस्कुरो",
    "warm-ambient": "गुनगुनी परिवेश रोशनी",
  },
  gender: {
    woman: "महिलाएँ",
    man: "पुरुष",
  },
  phase: {
    warmup: "गर्म-अप",
    main: "मुख्य अभ्यास",
    cooldown: "ठंडा-डाउन",
  },
  grid: {
    none: "कोई नहीं",
    thirds: "तिहाई",
    "3": "3×3",
    "4": "4×4",
    "6": "6×6",
    "8": "8×8",
    golden: "स्वर्ण अनुपात",
    diag: "विकर्ण",
    cross: "क्रॉस",
  },
  shot: {
    "close-up": "क्लोज़-अप",
    "head-shoulders": "सिर और कंधे",
    "half-body": "आधा शरीर",
    "full-body": "पूरा शरीर",
    sheet: "कई दृश्यों की शीट",
    scene: "चौड़ा दृश्य",
  },
  difficulty: {
    beginner: "शुरुआती",
    intermediate: "मध्यम",
    advanced: "उन्नत",
  },
  ageGroup: {
    child: "बच्चे या किशोर",
    "young-adult": "युवा वयस्क",
    adult: "वयस्क",
    senior: "वरिष्ठ",
  },
  medium: {
    pencil: "पेंसिल",
    watercolor: "जलरंग",
    charcoal: "चारकोल",
    ink: "स्याही",
    mixed: "मिश्रित माध्यम",
    digital: "डिजिटल",
  },
  studyType: {
    gesture: "जेस्चर",
    construction: "बनावट / ब्लॉक-इन",
    value: "मान का अभ्यास",
    features: "नैन-नक्श का अभ्यास",
    color: "रंग का अभ्यास",
    finished: "पूरा चित्र",
  },
} as const;

export type TaxonomyGroup = keyof typeof TAXONOMY_HI;

/** The Hindi label for an option, or the English one when the language is English or the value has no Hindi. */
export function optionText(group: TaxonomyGroup, value: string, english: string, lang: "en" | "hi" = "en"): string {
  if (lang !== "hi") return english;
  const table: Record<string, string> = TAXONOMY_HI[group];
  return table[value] ?? english;
}

/** A time per pose in words, such as "30 सेकंड" or "2 मिनट". English uses the shared intervalLabel. */
export function intervalText(sec: number, lang: "en" | "hi" = "en"): string {
  if (lang !== "hi") return intervalLabel(sec);
  return sec < 60 ? `${sec} सेकंड` : `${Math.round((sec / 60) * 100) / 100} मिनट`;
}

/** Hindi names for the four study-rubric lines. */
const RUBRIC_LABEL_HI: Record<string, string> = {
  proportions: "अनुपात",
  values: "मान / छाया के आकार",
  edges: "किनारे",
  likeness: "समानता / मुद्रा",
};

/** The rubric line's name in the chosen language. */
export function rubricLabel(key: string, english: string, lang: "en" | "hi" = "en"): string {
  if (lang !== "hi") return english;
  return RUBRIC_LABEL_HI[key] ?? english;
}
