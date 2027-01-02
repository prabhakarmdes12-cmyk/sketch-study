/**
 * Two languages: English at the plain address, Hindi at the same address under /hi. Only pages whose words
 * are translated exist in Hindi (see hi/index.ts). To add a language, add it here and give it a words file.
 */
export type Lang = "en" | "hi";

/** A translated guide: words only. Links, tools, diagrams and order always come from the English guide. */
export type SectionWords = {
  heading: string;
  artist?: { name: string; who: string; did: string; learn: string; source: string };
  body?: string[];
  steps?: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
  scripts?: { label: string; text: string }[];
  tip?: string;
};
export type GuideWords = { title: string; summary: string; short: string[]; sections: SectionWords[]; practice: string[]; sources?: string[] };

export const pathLang = (path: string): Lang => (/^\/hi(\/|$)/.test(path) ? "hi" : "en");
export const plainPath = (path: string) => path.replace(/^\/hi(?=\/|$)/, "") || "/";

/** Where the Hindi part of the site begins, for pages that have no Hindi version of their own. */
export const HINDI_HOME = "/hi/learn/earn-from-art";

const en = {
  skip: "Skip to content",
  menu: "Menu",
  main: "Main",
  addReference: "Add reference",
  light: "Switch to light theme",
  dark: "Switch to dark theme",
  sounds: "Interface sounds",
  soundsOff: "Turn interface sounds off",
  soundsOn: "Turn interface sounds on",
  nav: { "/library": "Library", "/archive": "Museum", "/sources": "Find images", "/candidates": "Candidates", "/practice": "Practice", "/camera": "Camera", "/learn": "Learn", "/masters": "Masters", "/journal": "Journal" } as Record<string, string>,
  footer: {
    about: "Study faces and figures in pencil and watercolor. Look longer, measure better and paint fresher.",
    study: "Study",
    faces: "Face references",
    figures: "Figure references",
    find: "Find & create images",
    candidates: "Candidate discovery",
    practice: "Timed practice",
    camera: "Painter’s camera",
    guides: "Study guides",
    earn: "Earn from your art",
    credits: "Credits",
    creditsText: "Stock photographs via Pexels (each reference links to its original page). Study models marked “AI-generated” were created for this atelier. Proportion canon after Andrew Loomis. Prabhakar’s Perspective photographs are credited to Prabhakar’s Perspective (facebook.com/PrabhakarsPerspective).",
  },
  guide: {
    earn: "Earn from your art",
    all: "All guides",
    onPage: "On this page",
    inShort: "In short",
    doThis: "Do this",
    readStory: "Read the story:",
    sources: "Sources, checked December 2026",
    practise: "Put it into practice",
    read: "Read next",
    openArchive: "Open at Internet Archive",
    plates: "Plates to copy",
    seeIt: "See it in the library",
    inEnglish: "",
    min: "min",
    lesson: (n: number) => `Lesson ${n}`,
    chapter: (n: number) => `Chapter ${n}`,
    lessonOf: (n: number, all: number, min: number) => `Lessons from artists · Lesson ${n} of ${all} · ${min} min read`,
    chapterOf: (n: number, all: number, min: number) => `Earn from your art · Chapter ${n} of ${all} · ${min} min read`,
  },
  copy: { copy: "Copy", copied: "Copied", failed: "Select and copy" },
  done: (n: number, all: number) => `${n} of ${all} done`,
  listen: {
    start: "Listen to this page",
    player: "Read aloud",
    pause: "Pause",
    resume: "Continue",
    back: "Previous part",
    next: "Next part",
    stop: "Stop listening",
    speed: "Speed",
    voice: "Voice",
    unsupported: "This browser can't read aloud. Open the page in Chrome, Edge or Safari.",
    failed: "The voice didn't start. Check the volume and try once more, or open the page in Chrome or Edge.",
    noVoice: "This device has no English voice yet. Chrome and Edge on a computer bring their own. On a phone, add one in Settings, under text-to-speech.",
  },
};

export type Words = typeof en;

const hi: Words = {
  skip: "सीधे सामग्री पर जाएँ",
  menu: "मेन्यू",
  main: "मुख्य",
  addReference: "रेफ़रेंस जोड़ें",
  light: "हल्का रूप चुनें",
  dark: "गहरा रूप चुनें",
  sounds: "बटन की आवाज़",
  soundsOff: "बटन की आवाज़ बंद करें",
  soundsOn: "बटन की आवाज़ चालू करें",
  nav: { "/library": "लाइब्रेरी", "/archive": "संग्रहालय", "/sources": "चित्र खोजें", "/candidates": "नए सुझाव", "/practice": "अभ्यास", "/camera": "कैमरा", "/learn": "सीखें", "/masters": "उस्ताद", "/journal": "डायरी" },
  footer: {
    about: "पेंसिल और वॉटरकलर में चेहरे और शरीर बनाना सीखिए। देर तक देखिए, बेहतर नापिए, ताज़गी से रंगिए।",
    study: "अध्ययन",
    faces: "चेहरों के रेफ़रेंस",
    figures: "शरीर के रेफ़रेंस",
    find: "चित्र खोजें और बनाएँ",
    candidates: "नए सुझाव",
    practice: "समय बाँधकर अभ्यास",
    camera: "कलाकार का कैमरा",
    guides: "चित्र बनाने की गाइड",
    earn: "कला से कमाई",
    credits: "आभार",
    creditsText: "फ़ोटो Pexels से (हर रेफ़रेंस अपने मूल पेज से जुड़ा है)। जिन चित्रों पर “AI-generated” लिखा है, वे इसी साइट के लिए बनाए गए हैं। अनुपात एंड्रयू लूमिस के अनुसार।",
  },
  guide: {
    earn: "कला से कमाई",
    all: "सभी गाइड",
    onPage: "इस पेज पर",
    inShort: "थोड़े में",
    doThis: "यह कीजिए",
    readStory: "पूरी कहानी पढ़िए (अंग्रेज़ी में):",
    sources: "स्रोत (अंग्रेज़ी में), दिसंबर 2026 में जाँचे गए",
    practise: "अब करके देखिए",
    read: "आगे की पढ़ाई",
    openArchive: "इंटरनेट आर्काइव में खोलें",
    plates: "नकल के लिए प्लेटें",
    seeIt: "लाइब्रेरी में देखिए",
    inEnglish: "अंग्रेज़ी में",
    min: "मिनट",
    lesson: (n) => `पाठ ${n}`,
    chapter: (n) => `अध्याय ${n}`,
    lessonOf: (n, all, min) => `कलाकारों से सीख · पाठ ${n} / ${all} · ${min} मिनट`,
    chapterOf: (n, all, min) => `कला से कमाई · अध्याय ${n} / ${all} · ${min} मिनट`,
  },
  copy: { copy: "कॉपी करें", copied: "कॉपी हो गया", failed: "चुनकर कॉपी करें" },
  done: (n, all) => `${all} में से ${n} पूरे`,
  listen: {
    start: "यह पेज सुनिए",
    player: "पढ़कर सुनाना",
    pause: "रोकें",
    resume: "आगे सुनें",
    back: "पिछला हिस्सा",
    next: "अगला हिस्सा",
    stop: "सुनना बंद करें",
    speed: "रफ़्तार",
    voice: "आवाज़",
    unsupported: "यह ब्राउज़र पढ़कर नहीं सुना सकता। पेज को Chrome, Edge या Safari में खोलिए।",
    failed: "आवाज़ शुरू नहीं हुई। आवाज़ का बटन देखकर एक बार फिर कोशिश कीजिए, या पेज को Chrome या Edge में खोलिए।",
    noVoice: "इस डिवाइस में अभी हिन्दी आवाज़ नहीं है। कंप्यूटर पर Chrome और Edge अपनी हिन्दी आवाज़ साथ लाते हैं। फ़ोन की सेटिंग में “Text-to-speech” (iPhone में Accessibility, फिर Spoken Content) खोलकर हिन्दी आवाज़ जोड़िए।",
  },
};

export const WORDS: Record<Lang, Words> = { en, hi };
