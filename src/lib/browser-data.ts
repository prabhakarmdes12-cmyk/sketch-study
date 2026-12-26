import type { ClassPresetRow, PresetSegment, RefRow, SessionRow, StudyNotes, StudyRow, StudyRubric } from "@/db/schema";
import { cleanRubric } from "./rubric";

// The shape of saved work when there is no database: what the browser keeps, what it sends to have
// a page rendered, and the changes the API routes hand back for it to apply. Client-safe.

/** Dates travel as ISO strings, in localStorage and in requests. */
/** Browser copies never carry the owner mark: it only exists on the server, where the visitor key is checked. */
type Stored<T> = { [K in Exclude<keyof T, "ownerKey">]: T[K] extends Date ? string : T[K] };

export type BrowserData = {
  refs: Stored<RefRow>[];
  studies: Stored<StudyRow>[];
  favorites: { refId: number; createdAt: string }[];
  sessions: Stored<SessionRow>[];
  presets: Stored<ClassPresetRow>[];
};

/** Saved work plus a page-lifetime address for each stored picture, keyed by image ID. */
export type BrowserSnapshot = BrowserData & { images: Record<string, string> };

export const EMPTY_SNAPSHOT: BrowserSnapshot = { refs: [], studies: [], favorites: [], sessions: [], presets: [], images: {} };

/** Seed IDs stay below this, so an upload kept in the browser can never share one. */
export const FIRST_BROWSER_ID = 1_100_000_000;

/** Marks uploads that only this browser has, so the server knows not to answer "not found" itself. */
export const BROWSER_SLUG = "mine-";

/** One validated write. The server checks it; the browser stores it. */
export type BrowserChange =
  | { type: "add-ref"; ref: Omit<BrowserData["refs"][number], "id" | "src" | "imageId" | "createdAt" | "featured" | "sortOrder">; image: string }
  | { type: "delete-ref"; id: number }
  | { type: "add-study"; study: Omit<BrowserData["studies"][number], "id" | "imageId" | "createdAt">; image: string | null }
  | { type: "delete-study"; id: number }
  | { type: "toggle-favorite"; refId: number }
  | { type: "add-session"; session: Omit<BrowserData["sessions"][number], "id" | "rubric" | "createdAt"> }
  | { type: "rate-session"; id: number; rubric: StudyRubric | null }
  | { type: "save-preset"; id: number | null; preset: { label: string; description: string; segments: PresetSegment[] } }
  | { type: "delete-preset"; id: number };

// ---------- Reading a snapshot sent by a browser ----------

type Raw = Record<string, unknown>;
const MAX_ROWS = 5000;

const text = (v: unknown, fallback = "") => (typeof v === "string" ? v : fallback);
const optionalText = (v: unknown) => (typeof v === "string" && v ? v : null);
const whole = (v: unknown) => (Number.isInteger(v) ? (v as number) : 0);
const id = (v: unknown) => (Number.isInteger(v) && (v as number) > 0 ? (v as number) : null);
const texts = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
const object = (v: unknown): Raw => (v && typeof v === "object" && !Array.isArray(v) ? (v as Raw) : {});

/** Rows that have an ID and a real date. Anything else in the list is dropped. */
function rows(v: unknown, idKey = "id"): Raw[] {
  if (!Array.isArray(v)) return [];
  return v.map(object).filter((r) => id(r[idKey]) && !Number.isNaN(Date.parse(text(r.createdAt)))).slice(0, MAX_ROWS);
}

function notes(v: unknown): StudyNotes | null {
  const n = object(v);
  return typeof n.focus === "string" ? { focus: n.focus, landmarks: texts(n.landmarks), pencil: texts(n.pencil), watercolor: texts(n.watercolor) } : null;
}

function segments(v: unknown): PresetSegment[] {
  if (!Array.isArray(v)) return [];
  return v.map(object).filter((s) => whole(s.seconds) > 0).map((s) => ({
    kind: s.kind === "break" ? "break" : undefined,
    phase: s.phase === "warmup" || s.phase === "main" || s.phase === "cooldown" ? s.phase : undefined,
    count: id(s.count) ?? undefined,
    seconds: whole(s.seconds),
    tip: optionalText(s.tip) ?? undefined,
    view: s.view === "values3" || s.view === "gray" ? s.view : undefined,
  }));
}

/** Rebuilds a snapshot field by field, so damaged or edited storage can't break a page. */
export function readSnapshot(input: unknown): BrowserSnapshot {
  const raw = object(input);
  const images = Object.fromEntries(Object.entries(object(raw.images)).filter((e): e is [string, string] => typeof e[1] === "string" && e[1].startsWith("blob:")));
  return {
    images,
    refs: rows(raw.refs).map((r) => {
      const creditUrl = optionalText(r.creditUrl);
      return {
        id: whole(r.id),
        slug: text(r.slug),
        title: text(r.title, "Untitled"),
        description: text(r.description),
        // Without its picture the address leads nowhere, and the page shows its "missing" tile.
        src: images[String(r.imageId)] ?? `/api/images/${whole(r.imageId)}`,
        imageId: id(r.imageId),
        width: Math.max(1, whole(r.width)),
        height: Math.max(1, whole(r.height)),
        category: text(r.category),
        shot: text(r.shot),
        angle: text(r.angle),
        lighting: text(r.lighting),
        gender: text(r.gender),
        ageGroup: text(r.ageGroup),
        difficulty: text(r.difficulty),
        mediums: texts(r.mediums),
        tags: texts(r.tags),
        palette: texts(r.palette),
        notes: notes(r.notes),
        credit: text(r.credit),
        creditUrl: creditUrl?.startsWith("https://") ? creditUrl : null,
        featured: false,
        source: "upload",
        sortOrder: 0,
        createdAt: text(r.createdAt),
      };
    }),
    studies: rows(raw.studies).map((s) => ({
      id: whole(s.id),
      refId: id(s.refId),
      medium: text(s.medium),
      studyType: text(s.studyType),
      durationSec: whole(s.durationSec),
      rating: id(s.rating),
      rubric: cleanRubric(s.rubric),
      drillId: optionalText(s.drillId),
      notes: text(s.notes),
      // A photo that is no longer stored reads as "No photo attached".
      imageId: images[String(s.imageId)] ? whole(s.imageId) : null,
      createdAt: text(s.createdAt),
    })),
    favorites: rows(raw.favorites, "refId").map((f) => ({ refId: whole(f.refId), createdAt: text(f.createdAt) })),
    sessions: rows(raw.sessions).map((s) => ({
      id: whole(s.id),
      mode: text(s.mode),
      label: text(s.label),
      poses: whole(s.poses),
      totalSec: whole(s.totalSec),
      refIds: Array.isArray(s.refIds) ? s.refIds.filter((n): n is number => Boolean(id(n))) : [],
      drillId: optionalText(s.drillId),
      rubric: cleanRubric(s.rubric),
      createdAt: text(s.createdAt),
    })),
    presets: rows(raw.presets).map((p) => ({
      id: whole(p.id),
      label: text(p.label),
      description: text(p.description),
      segments: segments(p.segments),
      createdAt: text(p.createdAt),
      updatedAt: text(p.updatedAt, text(p.createdAt)),
    })).filter((p) => p.segments.length > 0),
  };
}
