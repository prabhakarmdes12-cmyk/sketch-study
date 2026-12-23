/** One museum work, with short keys because the index holds thousands. Built by scripts/build-archive.ts. */
export type ArchiveRecord = {
  /** The gallery's own object number. */
  i: number;
  /** Image ID on the gallery's image service. */
  u: string;
  w: number;
  h: number;
  /** Title, artist, date as written, first year. */
  t: string;
  a: string;
  d: string;
  y: number;
  /** Kind of work, then its materials. */
  m: "painting" | "drawing" | "print" | "photograph" | "sculpture" | "medal";
  k: string;
  /** Angle, framing and sitter, in the library's own terms. Empty when the gallery doesn't say. */
  g: string;
  f: string;
  s: string;
  /** 1 when the sitter is described as old. */
  o: 0 | 1;
  /** 1 when the description mentions the hands. */
  n: 0 | 1;
  /** Description. */
  x: string;
  /** Other photographs of the same sculpture: image ID, width, height. */
  v?: [string, number, number][];
  /** How useful it is likely to be as a study, for the default order. */
  q: number;
};

/** Address of a museum picture on this site. Same origin, so the value and colour tools can read its pixels. */
export const ARCHIVE_SRC = "/api/archive/";

/** The gallery's own image service, at a chosen size. */
export const galleryImage = (uuid: string, size: string) => `https://api.nga.gov/iiif/${uuid}/full/!${size}/0/default.jpg`;

/** Small previews of museum pictures come straight from the gallery. Every other address is unchanged. */
export const previewSrc = (src: string) => (src.startsWith(ARCHIVE_SRC) ? galleryImage(src.slice(ARCHIVE_SRC.length), "600,600") : src);

export const ARCHIVE_KINDS = [
  { value: "painting", label: "Paintings" },
  { value: "drawing", label: "Drawings" },
  { value: "print", label: "Prints & etchings" },
  { value: "photograph", label: "Early photographs" },
  { value: "sculpture", label: "Sculptures" },
  { value: "medal", label: "Medals & reliefs" },
];

export const ARCHIVE_PERIODS = [
  { value: "1500", label: "Before 1600" },
  { value: "1600", label: "1600s" },
  { value: "1700", label: "1700s" },
  { value: "1800", label: "1800s" },
  { value: "1900", label: "1900 onwards" },
];
