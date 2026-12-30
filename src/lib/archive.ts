import { readFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import type { RefRow } from "@/db/schema";
import { ARCHIVE_KINDS, ARCHIVE_PERIODS, ARCHIVE_REGIONS, ARCHIVE_SRC, ID_SPACE, MUSEUMS, type ArchiveRecord } from "./archive-types";
import { ANGLES, GENDERS, SHOTS, dayNumber, isOption, labelFor } from "./taxonomy";

/**
 * The museum archive: open access works from the National Gallery of Art, the Met and Cleveland. The index
 * is a file made by scripts/build-archive.ts; the pictures stay on each museum's own server. Each work
 * can be read as an ordinary reference, so every study tool, the timer and the journal accept it.
 */

/** Museum IDs sit between the built-in references and browser uploads (browser-data.ts). */
const FIRST_ID = 1_000_000_000;
/** Other photographs of the same work: photograph n is this many IDs further on. */
const VIEW_STEP = 10_000_000;
const SLUG = /^(?:(nga)-(\d{1,7})(?:-([1-9]))?|(met)-(\d{1,6})|(cma)-(\d{4}\.[\w.]{1,20}))$/;
const ADDED = new Date("2025-12-01T00:00:00Z");

type Loaded = { list: ArchiveRecord[]; byId: Map<number, ArchiveRecord>; byAccession: Map<string, ArchiveRecord>; images: Set<string>; text: Map<number, string> };
let loaded: Loaded | undefined;

function load(): Loaded {
  if (!loaded) {
    const list = JSON.parse(gunzipSync(readFileSync(join(process.cwd(), "data/archive.json.gz"))).toString("utf8")) as ArchiveRecord[];
    loaded = {
      list,
      byId: new Map(list.map((r) => [r.i, r])),
      byAccession: new Map(list.flatMap((r) => (r.n0 ? [[r.n0, r] as const] : []))),
      images: new Set(list.flatMap((r) => [r.u, ...(r.v ?? []).map((v) => v[0])])),
      text: new Map(list.map((r) => [r.i, plain(` ${r.t} ${r.a} ${r.k} ${r.x} ${labelFor(ARCHIVE_REGIONS, r.r)}`)])),
    };
  }
  return loaded;
}

/** Lower case without accents or punctuation, so "Durer" finds Dürer. */
const plain = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ");

export const archiveSize = () => load().list.length;
export const isArchiveImage = (uuid: string) => load().images.has(uuid);
export const isArchiveSlug = (slug: string) => SLUG.test(slug);

// ---------- A museum work as a reference ----------

const APPROACH: Record<ArchiveRecord["m"], { focus: string; pencil: string[]; watercolor: string[] }> = {
  painting: {
    focus: "Copy the big light and dark shapes before the features. The painter already simplified them for you.",
    pencil: ["Squint, then draw only two values: everything lit and everything in shadow.", "Find the sharpest edge. It is where the painter wanted you to look.", "Leave the clothes as flat shapes until the head is right."],
    watercolor: ["Mix the shadow colour of the skin first, then dilute it for the light side.", "Old varnish yellows a painting, so cool your mix a little.", "Keep the background a single wash."],
  },
  drawing: {
    focus: "Follow the order of the marks: which lines came first, and which were pressed harder at the end?",
    pencil: ["Copy the direction of the strokes as well as the shapes.", "Mark where the line gets heavier. It usually turns under or into shadow.", "Stop where the artist stopped. Unfinished parts are choices."],
    watercolor: ["Use one brown or grey for the whole study.", "Leave the paper white for every light."],
  },
  print: {
    focus: "The printmaker had only lines. See how their spacing makes a dark, and how they bend around the form.",
    pencil: ["Map three values first: open paper, spaced lines, crossed lines.", "Curve your hatching across the cheek as the print does.", "Copy one small area at full care instead of the whole sheet."],
    watercolor: ["Turn the line work into three flat washes.", "Let each wash dry before the next, so the edges stay crisp."],
  },
  photograph: {
    focus: "Early lenses and long exposures gave plain light and still faces. Look for the one clear shadow side.",
    pencil: ["Measure the head against the shoulders first; old poses are stiffer than they look.", "Group the dark clothes into one shape.", "Keep the softest pencil for the darkest accents."],
    watercolor: ["Use a single warm brown to match the print.", "Lift out the highlights while the wash is damp."],
  },
  sculpture: {
    focus: "Stone and metal have no colour to distract you. Draw where each surface turns away from the light.",
    pencil: ["Block the head as a box, then cut the planes.", "Draw the shadow edge as one line from brow to chin.", "Keep reflected light darker than anything in the light."],
    watercolor: ["Paint the shadow as one connected shape.", "Warm the reflected light slightly, and leave the lit side bare."],
  },
  medal: {
    focus: "A profile in low relief. Get the outline from forehead to chin right, and the likeness follows.",
    pencil: ["Draw a vertical line first, then place brow, nose, lips and chin against it.", "Shade only the thin shadow along one side of the raised edge."],
    watercolor: ["Use one bronze mix in three strengths.", "Leave the lettering as a texture."],
  },
};

const LANDMARKS: Record<string, string[]> = {
  front: ["Line through the brows and line through the eyes: are they level?", "Five eye-widths across the head", "Base of the nose halfway from brow to chin"],
  "three-quarter": ["The centre line has moved: check it at brow, nose, lips and chin", "The far eye is narrower and close to the bridge of the nose", "The far cheek edge against the background"],
  profile: ["The ear sits behind the middle of the head", "Slope of the forehead against the slope of the nose", "Distance from the chin back to the neck"],
  "lost-profile": ["The ear and jaw corner lead the drawing", "Only the tip of the brow, cheek and nose shows", "The neck joins high at the back of the skull"],
};

const MATERIAL_TAGS: Record<ArchiveRecord["m"], string[]> = {
  painting: ["painting"], drawing: ["drawing"], print: ["print"], photograph: ["photograph", "monochrome"], sculpture: ["sculpture"], medal: ["medal", "relief"],
};

const slugOf = (r: ArchiveRecord, view = 0) => (r.c === "met" ? `met-${r.i - ID_SPACE.met}` : r.c === "cma" ? `cma-${r.n0}` : `nga-${r.i}${view ? `-${view}` : ""}`);

const pageOf = (r: ArchiveRecord) =>
  r.c === "met" ? `https://www.metmuseum.org/art/collection/search/${r.i - ID_SPACE.met}` : r.c === "cma" ? `https://clevelandart.org/art/${r.n0}` : `https://www.nga.gov/collection/art-object-page.${r.i}.html`;

const museumOf = (r: ArchiveRecord) => MUSEUMS.find((m) => m.value === (r.c ?? "nga"))!;

function toRef(r: ArchiveRecord, view = 0): RefRow {
  const [uuid, width, height] = view ? r.v![view - 1] : [r.u, r.w, r.h];
  const how = APPROACH[r.m];
  return {
    ownerKey: null,
    id: FIRST_ID + view * VIEW_STEP + r.i,
    slug: slugOf(r, view),
    title: r.t,
    description: r.x,
    src: ARCHIVE_SRC + encodeURIComponent(uuid),
    imageId: null,
    width,
    height,
    category: r.f === "head-shoulders" ? "face" : "figure",
    shot: r.f,
    // The gallery describes only its main photograph, so nothing is claimed about the others.
    angle: view ? "" : r.g,
    lighting: "",
    gender: r.s || "none",
    ageGroup: r.o ? "senior" : "adult",
    difficulty: "intermediate",
    mediums: r.m === "painting" ? ["pencil", "watercolor"] : ["pencil"],
    tags: ["museum-archive", ...MATERIAL_TAGS[r.m]],
    palette: [],
    notes: { focus: how.focus, landmarks: (view ? undefined : LANDMARKS[r.g]) ?? ["Top of the head, chin and shoulder line", "Tilt of the head against a true vertical", "The largest dark shape"], pencil: how.pencil, watercolor: how.watercolor },
    credit: `${[r.a, r.d].filter(Boolean).join(", ")} · ${r.k ? `${r.k} · ` : ""}${museumOf(r).credit} · Open access (CC0)`,
    creditUrl: pageOf(r),
    featured: false,
    source: "archive",
    sortOrder: 0,
    createdAt: ADDED,
  };
}

function find(slug: string): { r?: ArchiveRecord; view: number } {
  const [, , nga, view, , met, , cma] = SLUG.exec(slug) ?? [];
  const { byId, byAccession } = load();
  return { r: cma ? byAccession.get(cma) : byId.get(met ? ID_SPACE.met + Number(met) : Number(nga)), view: Number(view ?? 0) };
}

export function archiveBySlug(slug: string): RefRow | undefined {
  const { r, view } = find(slug);
  return r && view <= (r.v?.length ?? 0) ? toRef(r, view) : undefined;
}

/** The museum works among these IDs, each once. */
export function archiveByIds(ids: (number | null)[]): RefRow[] {
  const wanted = [...new Set(ids)].filter((id): id is number => id !== null && id >= FIRST_ID && id < FIRST_ID + 10 * VIEW_STEP);
  return wanted.flatMap((id) => {
    const view = Math.floor((id - FIRST_ID) / VIEW_STEP);
    const r = load().byId.get((id - FIRST_ID) % VIEW_STEP);
    return r && view <= (r.v?.length ?? 0) ? toRef(r, view) : [];
  });
}

/** The artist and date on their own, without the nationality and dates some museums add to a name. */
export function archiveMaker(slug: string): { artist: string; date: string } {
  const { r } = find(slug);
  return { artist: r?.a.replace(/\s*\([\s\S]*$/, "").trim() ?? "", date: r?.d ?? "" };
}

/** Every photograph of the same work, the main one first. */
export function archiveViews(slug: string): RefRow[] {
  const { r } = find(slug);
  return r ? [toRef(r), ...(r.v ?? []).map((_, i) => toRef(r, i + 1))] : [];
}

// ---------- Search ----------

const KEYS = ["kind", "angle", "shot", "gender", "period", "region", "museum", "hands", "older", "views", "q"] as const;
export type ArchiveFilters = Partial<Record<(typeof KEYS)[number], string>>;

/** Known filters from a page address, in a fixed order. Anything else is dropped. */
export function archiveQuery(query: Record<string, string | string[] | undefined>): URLSearchParams {
  const options = { kind: ARCHIVE_KINDS, angle: ANGLES, shot: SHOTS, gender: GENDERS, period: ARCHIVE_PERIODS, region: ARCHIVE_REGIONS, museum: MUSEUMS };
  const out = new URLSearchParams();
  for (const key of KEYS) {
    const raw = query[key];
    const v = typeof raw === "string" ? raw.trim() : "";
    if (key === "q" ? v : key in options ? isOption(options[key as keyof typeof options], v) : v === "1") out.set(key, v.slice(0, 60));
  }
  return out;
}

export const archiveFilters = (q: URLSearchParams) => Object.fromEntries(q) as ArchiveFilters;

export function archiveSearch(f: ArchiveFilters): RefRow[] {
  return match(f).map((r) => toRef(r));
}

function match(f: ArchiveFilters): ArchiveRecord[] {
  const { list, text } = load();
  const words = f.q ? plain(f.q).split(" ").filter(Boolean) : [];
  const from = Number(f.period) || 0;
  // The first period is open at its start and the last at its end. Years before 1 CE are negative; 0 is unknown.
  const inPeriod = (y: number) => (from === 1 ? y !== 0 && y < 1500 : from === 1900 ? y >= 1900 : y >= from && y < from + 100);
  return list.filter(
    (r) =>
      (!f.kind || r.m === f.kind) &&
      (!f.angle || r.g === f.angle) &&
      (!f.shot || r.f === f.shot) &&
      (!f.gender || f.gender === "none" || r.s === f.gender) &&
      (!from || inPeriod(r.y)) &&
      (!f.region || r.r === f.region) &&
      (!f.museum || (r.c ?? "nga") === f.museum) &&
      (!f.hands || r.n === 1) &&
      (!f.older || r.o === 1) &&
      (!f.views || (r.v?.length ?? 0) > 1) &&
      words.every((w) => text.get(r.i)!.includes(` ${w}`)),
  );
}

/** One page of results. Only the works on the page are turned into references. */
export function archivePage(f: ArchiveFilters, page: number, size: number) {
  const found = match(f);
  const pages = Math.max(1, Math.ceil(found.length / size));
  const at = Math.min(Math.max(1, page), pages);
  return { rows: found.slice((at - 1) * size, at * size).map((r) => toRef(r)), total: found.length, page: at, pages };
}

/** Repeatable shuffle: the same seed gives the same order. */
function shuffled<T>(items: T[], seed: number): T[] {
  const a = [...items];
  let s = seed >>> 0 || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = Math.floor((s / 2 ** 32) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const POOL = 300;
/** Works for a timed session. A long list is cut to a set that stays the same all day. */
export function archivePool(query: URLSearchParams) {
  const found = match(archiveFilters(query));
  return { total: found.length, rows: shuffled(found, dayNumber() * 7919 + 1).slice(0, POOL).map((r) => toRef(r)) };
}

/** A few of the better works for one page, different from page to page but steady on each. */
export function pickFor(slug: string, rows: RefRow[], n: number): RefRow[] {
  const seed = [...slug].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7);
  return shuffled(rows.slice(0, 60), seed).slice(0, n);
}

/** Works with the same angle, framing and sitter; then the same angle and framing. Without an angle, the same kind and region. */
export function archiveRelated(ref: RefRow, limit: number): RefRow[] {
  const { r } = find(ref.slug);
  const f: ArchiveFilters = ref.angle || !r ? { angle: ref.angle, shot: ref.shot } : { kind: r.m, region: r.r, shot: ref.shot };
  const others = (rows: RefRow[]) => rows.filter((r) => r.id % VIEW_STEP !== ref.id % VIEW_STEP);
  const close = pickFor(ref.slug, others(archiveSearch({ ...f, gender: ref.gender })), limit);
  return close.length === limit ? close : pickFor(ref.slug, others(archiveSearch(f)), limit);
}

/** The filters in words, such as "Paintings · Profile · Women". */
export function describeArchive(query: URLSearchParams): string {
  const f = archiveFilters(query);
  return (
    [
      labelFor(ARCHIVE_KINDS, f.kind),
      labelFor(ANGLES, f.angle),
      labelFor(SHOTS, f.shot),
      labelFor(GENDERS, f.gender),
      labelFor(ARCHIVE_PERIODS, f.period),
      labelFor(ARCHIVE_REGIONS, f.region),
      labelFor(MUSEUMS, f.museum),
      f.hands && "Hands mentioned",
      f.older && "Older sitters",
      f.views && "Several sides",
      f.q && `“${f.q}”`,
    ]
      .filter(Boolean)
      .join(" · ") || "Every work"
  );
}
