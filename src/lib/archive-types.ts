/** One museum work, with short keys because the index holds thousands. Built by scripts/build-archive.ts. */
export type ArchiveRecord = {
  /** Object number. The National Gallery of Art's own; the other museums' are moved up to stay apart (see ID_SPACE). */
  i: number;
  /** Which museum. Left out for the National Gallery of Art. */
  c?: "met" | "cma";
  /** Cleveland's accession number, which its page and pictures are filed under. */
  n0?: string;
  /** Image ID: see galleryImage. */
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
  /** Where the work comes from. */
  r: string;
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

/** Object numbers of each museum start here, so all of them fit below ten million. */
export const ID_SPACE = { met: 1_000_000, cma: 2_000_000 } as const;

export const MUSEUMS = [
  { value: "nga", label: "National Gallery of Art", credit: "National Gallery of Art, Washington" },
  { value: "met", label: "The Met", credit: "The Metropolitan Museum of Art, New York" },
  { value: "cma", label: "Cleveland Museum of Art", credit: "The Cleveland Museum of Art" },
];

/**
 * A picture's address on its museum's own server: full size for study, or a small preview.
 * "met.<department>.<file>" and "cma.<accession number>" name the other museums' pictures;
 * anything else is an image ID at the National Gallery of Art.
 */
export function galleryImage(id: string, size: "study" | "preview"): string {
  const [museum, ...rest] = id.split(".");
  if (museum === "met") return `https://images.metmuseum.org/CRDImages/${rest[0]}/${size === "study" ? "original" : "web-large"}/${encodeURIComponent(rest.slice(1).join("."))}`;
  if (museum === "cma") return `https://openaccess-cdn.clevelandart.org/${rest.join(".")}/${rest.join(".")}_${size === "study" ? "print" : "web"}.jpg`;
  return `https://api.nga.gov/iiif/${id}/full/!${size === "study" ? "1600,1600" : "600,600"}/0/default.jpg`;
}

/** Small previews of museum pictures come straight from the gallery. Every other address is unchanged. */
export const previewSrc = (src: string) => (src.startsWith(ARCHIVE_SRC) ? galleryImage(decodeURIComponent(src.slice(ARCHIVE_SRC.length)), "preview") : src);

export const ARCHIVE_KINDS = [
  { value: "painting", label: "Paintings" },
  { value: "drawing", label: "Drawings" },
  { value: "print", label: "Prints & etchings" },
  { value: "photograph", label: "Early photographs" },
  { value: "sculpture", label: "Sculptures" },
  { value: "medal", label: "Medals & reliefs" },
];

export const ARCHIVE_REGIONS = [
  { value: "europe", label: "Europe" },
  { value: "east-asia", label: "East Asia" },
  { value: "south-asia", label: "South Asia" },
  { value: "se-asia", label: "South-East Asia" },
  { value: "west-asia", label: "West Asia" },
  { value: "ancient", label: "Ancient Egypt, Greece & Rome" },
  { value: "americas", label: "The Americas" },
  { value: "africa", label: "Africa" },
];

export const ARCHIVE_PERIODS = [
  { value: "1", label: "Before 1500" },
  { value: "1500", label: "1500s" },
  { value: "1600", label: "1600s" },
  { value: "1700", label: "1700s" },
  { value: "1800", label: "1800s" },
  { value: "1900", label: "1900 onwards" },
];
