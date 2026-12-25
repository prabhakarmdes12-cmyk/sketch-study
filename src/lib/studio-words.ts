/**
 * Hindi labels for the study workspace and the practice player: the toolbar, the side-panel headings
 * and the practice controls. Keys are stable names; the English is kept beside each one for review.
 * The pages that use them are not yet under /hi, so these words are ready but not shown yet.
 */
export type StudioWordKey = keyof typeof STUDIO_WORDS;

export const STUDIO_WORDS = {
  timerStart: { en: "Start timer", hi: "टाइमर शुरू करें" },
  timerPause: { en: "Pause timer", hi: "टाइमर रोकें" },
  grayscale: { en: "Grayscale", hi: "ग्रेस्केल" },
  valuePosterize: { en: "Value posterize", hi: "मान का सरलीकरण" },
  notan: { en: "Value posterize (notan)", hi: "मान का सरलीकरण (नोटन)" },
  squintBlur: { en: "Squint blur", hi: "आँखें सिकोड़कर धुंधलापन" },
  mirror: { en: "Mirror", hi: "दर्पण पलटें" },
  grid: { en: "Grid", hi: "ग्रिड" },
  none: { en: "None", hi: "कोई नहीं" },
  squint: { en: "Squint", hi: "आँखें सिकोड़ें" },
  plumbLines: { en: "Plumb lines", hi: "सूत-रेखाएँ" },
  angle: { en: "Angle", hi: "कोण" },
  headLines: { en: "Head lines", hi: "सिर की रेखाएँ" },
  planes: { en: "Planes", hi: "सिर के तल" },
  heads: { en: "Heads", hi: "सिर का माप" },
  terminator: { en: "Terminator", hi: "छाया की सीमा" },
  terminatorAndCore: { en: "Terminator & core shadow", hi: "छाया की सीमा और मूल छाया" },
  charcoal: { en: "Charcoal", hi: "चारकोल" },
  watercolor: { en: "Watercolor", hi: "जलरंग" },
  oilPastel: { en: "Oil pastel", hi: "ऑयल पेस्टल" },
  eyedropper: { en: "Eyedropper", hi: "रंग-चुनिंदा" },
  shortcuts: { en: "Shortcuts", hi: "शॉर्टकट" },
  zoomOut: { en: "Zoom out", hi: "ज़ूम घटाएँ" },
  zoomIn: { en: "Zoom in", hi: "ज़ूम बढ़ाएँ" },
  fit: { en: "Fit image", hi: "चित्र फिट करें" },
  actualSize: { en: "Actual size", hi: "असली आकार" },
  seeDrawnOrPainted: { en: "See it drawn or painted", hi: "चित्र या पेंटिंग के रूप में देखें" },
  buildInFourSteps: { en: "Build it up in four steps", hi: "चार चरणों में बनाएँ" },
  guideLines: { en: "Guide lines", hi: "मार्गदर्शक रेखाएँ" },
  compareWithDrawing: { en: "Compare with your drawing", hi: "अपने चित्र से तुलना करें" },
  logThisStudy: { en: "Log this study", hi: "यह अभ्यास दर्ज करें" },
  studyNotes: { en: "Study notes", hi: "अभ्यास के नोट्स" },
  selfCritique: { en: "Self-critique", hi: "स्व-समीक्षा" },
  paperSize: { en: "Paper size", hi: "कागज़ का आकार" },
  swapOrientation: { en: "Swap orientation", hi: "दिशा बदलें" },
  fullscreen: { en: "Fullscreen", hi: "पूर्ण स्क्रीन" },
  exit: { en: "Exit", hi: "बाहर निकलें" },
  medium: { en: "Medium", hi: "माध्यम" },
  studyType: { en: "Study type", hi: "अभ्यास का प्रकार" },
  tabTools: { en: "Study tools", hi: "अभ्यास उपकरण" },
  tabColor: { en: "Color & value", hi: "रंग और मान" },
  tabLog: { en: "Timer & log", hi: "टाइमर और लॉग" },
  styleWatercolor: { en: "Watercolor style", hi: "जलरंग शैली" },
  styleOilPastel: { en: "Oil pastel style", hi: "ऑयल पेस्टल शैली" },
  gray: { en: "Gray", hi: "ग्रे" },
  values: { en: "Values", hi: "मान" },
  portrait: { en: "Portrait", hi: "सीधा" },
  landscape: { en: "Landscape", hi: "आड़ा" },
  keyboardShortcuts: { en: "Keyboard shortcuts", hi: "कीबोर्ड शॉर्टकट" },
  fullscreenStudio: { en: "Open fullscreen studio", hi: "पूर्ण स्क्रीन स्टूडियो खोलें" },
  exitZen: { en: "Exit zen mode", hi: "ज़ेन मोड से बाहर निकलें" },
} as const;

/** The Hindi label for a key, or the English one when the language is not Hindi. */
export function studioWord(key: StudioWordKey, lang: "en" | "hi" = "en"): string {
  return lang === "hi" ? STUDIO_WORDS[key].hi : STUDIO_WORDS[key].en;
}
