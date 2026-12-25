/** Free public-domain drawing books on the Internet Archive, kept beside the guides they carry further.
 * Every identifier was checked against the live Internet Archive search API in December 2026;
 * all seven are published before 1931, so the scans are free to read and to quote from. */

export type ShelfBook = {
  id: string;
  title: string;
  author: string;
  year: string;
  /** Internet Archive item id. */
  identifier: string;
  /** One line, our words, on why the book is here. */
  why: string;
  /** Guides it supports. */
  related: string[];
};

export const BOOK_SHELF: ShelfBook[] = [
  {
    id: "bridgman-constructive-anatomy",
    title: "Constructive Anatomy",
    author: "George B. Bridgman",
    year: "1920",
    identifier: "constructiveanat00briduoft",
    why: "Bridgman builds the figure from wedging masses — the clearest old book on why forms lock into each other.",
    related: ["figure-proportions", "gesture"],
  },
  {
    id: "vanderpoel-human-figure",
    title: "The Human Figure",
    author: "John H. Vanderpoel",
    year: "1907",
    identifier: "human-figure-john-vanderpoel",
    why: "The body from its large planes before any detail — the same simplification our guides keep asking you to see.",
    related: ["figure-proportions", "gesture", "head-proportions", "turning-the-head"],
  },
  {
    id: "bargue-drawing-course",
    title: "Drawing Course (Cours de dessin)",
    author: "Charles Bargue & Jean-Léon Gérôme",
    year: "1868–71",
    identifier: "CharlesBargueDrawingCourse",
    why: "197 plates to copy in order — casts, then masters. The classic way to steady a line.",
    related: ["pencil-workflow", "features", "head-proportions", "turning-the-head"],
  },
  {
    id: "bridgman-hundred-hands",
    title: "The Book of a Hundred Hands",
    author: "George B. Bridgman",
    year: "1920",
    identifier: "TheBookOfAHundredHands",
    why: "Every knuckle and wedge of the hand, drawn from the bones out.",
    related: ["drawing-hands"],
  },
  {
    id: "cross-freehand-drawing",
    title: "Free-hand Drawing, Light and Shade and Free-hand Perspective",
    author: "Anson K. Cross",
    year: "1904",
    identifier: "freehanddrawingl00cros",
    why: "A teacher's manual on drawing what you see — proportion, tone and perspective in one short course.",
    related: ["light-and-value", "pencil-workflow", "jewelry-hair-fabric"],
  },
  {
    id: "cross-light-and-shade",
    title: "Light and Shade",
    author: "Anson K. Cross",
    year: "1897",
    identifier: "lightandshadewi01crosgoog",
    why: "Chapters on charcoal, pencil and brush: how light models a form and where the shadow sits.",
    related: ["light-and-value", "portrait-lighting", "watercolor-workflow"],
  },
  {
    id: "merrifield-handbook-light-shade",
    title: "Handbook of Light and Shade",
    author: "Mary P. Merrifield",
    year: "1880",
    identifier: "handbookoflights00merr",
    why: "An 1880 tone manual: laying light and shade over a model drawing, step by step.",
    related: ["light-and-value", "skin-tones"],
  },
];

/** Cover thumbnail served by the Internet Archive (hotlinked — the scan never leaves their server). */
export const coverSrc = (b: ShelfBook) => `https://archive.org/services/img/${b.identifier}`;

/** Where the whole book opens. */
export const bookSrc = (b: ShelfBook) => `https://archive.org/details/${b.identifier}`;

export const bookById = (id: string) => BOOK_SHELF.find((b) => b.id === id);
