import { and, asc, desc, eq, ilike, isNotNull, ne, or, sql, type SQL } from "drizzle-orm";
import { db as database } from "@/db";
import { runMigrations } from "@/db/migrate";
import { classPresets, favorites, images, practiceSessions, refs, studies, type PresetSegment, type RefRow, type StudyNotes, type StudyRubric } from "@/db/schema";
import { archiveBySlug, archiveByIds, archiveRelated, isArchiveSlug } from "./archive";
import { headFitFor } from "./head-fits";
import { imagesFirst, pickDaily } from "./ref-files";
import { seedRows } from "./seed-data";
import { buildProfile, type Exposure, type PracticeProfile } from "./insights";
import { rubricTrends, summarizeDays, type RubricTrend } from "./journal-math";
import type { RefLite } from "./taxonomy";

/**
 * The PostgreSQL side of the store. Pages reach it through openStore() and routes check `db` first,
 * so nothing here runs without a database.
 */
const db = database as NonNullable<typeof database>;

const g = globalThis as typeof globalThis & { __gwReady?: Promise<void> };

/** Applies pending migrations and upserts the curated seed references (once per process). */
export function ensureReady(): Promise<void> {
  if (!database) return Promise.reject(new Error("No database is configured."));
  if (!g.__gwReady) {
    g.__gwReady = (async () => {
      await runMigrations();
      await db
        .insert(refs)
        .values(seedRows())
        .onConflictDoUpdate({
          target: refs.slug,
          set: {
            title: sql`excluded.title`,
            description: sql`excluded.description`,
            src: sql`excluded.src`,
            width: sql`excluded.width`,
            height: sql`excluded.height`,
            category: sql`excluded.category`,
            shot: sql`excluded.shot`,
            angle: sql`excluded.angle`,
            lighting: sql`excluded.lighting`,
            gender: sql`excluded.gender`,
            ageGroup: sql`excluded.age_group`,
            difficulty: sql`excluded.difficulty`,
            mediums: sql`excluded.mediums`,
            tags: sql`excluded.tags`,
            palette: sql`excluded.palette`,
            notes: sql`excluded.notes`,
            credit: sql`excluded.credit`,
            creditUrl: sql`excluded.credit_url`,
            featured: sql`excluded.featured`,
            sortOrder: sql`excluded.sort_order`,
          },
        });
    })().catch((err) => {
      g.__gwReady = undefined;
      throw err;
    });
  }
  return g.__gwReady;
}

/**
 * Museum works are read from their index, not from this table. One gets a row the first time saved
 * work points at it, so the journal and favorites can join to it. Its ID is the same either way.
 */
async function keepArchiveRefs(ids: (number | null)[]) {
  const rows = archiveByIds(ids);
  if (rows.length) await db.insert(refs).values(rows).onConflictDoNothing();
}

export function toLite(r: RefRow): RefLite {
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    src: r.src,
    width: r.width,
    height: r.height,
    category: r.category,
    angle: r.angle,
    lighting: r.lighting,
    gender: r.gender,
    shot: r.shot,
    source: r.source,
    palette: r.palette,
    fit: headFitFor(r.src),
  };
}

// ---------- Library ----------

export type LibraryFilters = {
  category?: string;
  angle?: string;
  lighting?: string;
  shot?: string;
  difficulty?: string;
  medium?: string;
  gender?: string;
  ageGroup?: string;
  q?: string;
  favorites?: boolean;
  sort?: string;
};

export async function listRefs(f: LibraryFilters = {}): Promise<RefRow[]> {
  await ensureReady();
  const conds: SQL[] = [];
  if (f.category) conds.push(eq(refs.category, f.category));
  if (f.angle) conds.push(eq(refs.angle, f.angle));
  if (f.lighting) conds.push(eq(refs.lighting, f.lighting));
  if (f.shot) conds.push(eq(refs.shot, f.shot));
  if (f.difficulty) conds.push(eq(refs.difficulty, f.difficulty));
  if (f.gender) conds.push(eq(refs.gender, f.gender));
  if (f.ageGroup) conds.push(eq(refs.ageGroup, f.ageGroup));
  if (f.medium) conds.push(sql`${refs.mediums} @> ARRAY[${f.medium}]::text[]`);
  // Saved museum works show up among the favorites only; the rest are browsed at /archive.
  conds.push(f.favorites ? sql`${refs.id} IN (SELECT ref_id FROM favorites)` : ne(refs.source, "archive"));
  if (f.q) {
    const like = `%${f.q.trim()}%`;
    const qc = or(
      ilike(refs.title, like),
      ilike(refs.description, like),
      sql`array_to_string(${refs.tags}, ' ') ILIKE ${like}`,
    );
    if (qc) conds.push(qc);
  }
  const order: SQL[] =
    f.sort === "newest"
      ? [desc(refs.createdAt), desc(refs.id)]
      : f.sort === "difficulty"
        ? [
            sql`CASE ${refs.difficulty} WHEN 'beginner' THEN 1 WHEN 'intermediate' THEN 2 ELSE 3 END`,
            asc(refs.sortOrder),
          ]
        : [
            sql`CASE WHEN ${refs.source} = 'upload' THEN 0 ELSE 1 END`,
            desc(refs.createdAt),
            desc(refs.featured),
            desc(refs.sortOrder),
            desc(refs.id),
          ];
  const rows = await db
    .select()
    .from(refs)
    .where(conds.length ? and(...conds) : undefined)
    .orderBy(...order);
  return f.sort === "newest" || f.sort === "difficulty" ? rows : imagesFirst(rows);
}

export async function getFavoriteIds(): Promise<number[]> {
  await ensureReady();
  const rows = await db.select({ id: favorites.refId }).from(favorites);
  return rows.map((r) => r.id);
}

export async function getRefBySlug(slug: string): Promise<RefRow | undefined> {
  if (isArchiveSlug(slug)) return archiveBySlug(slug);
  await ensureReady();
  const [row] = await db.select().from(refs).where(eq(refs.slug, slug)).limit(1);
  return row;
}

export async function getRelated(ref: RefRow, limit = 4): Promise<RefRow[]> {
  if (ref.source === "archive") return archiveRelated(ref, limit);
  const rows = await db
    .select()
    .from(refs)
    .where(and(eq(refs.category, ref.category), ne(refs.id, ref.id), ne(refs.source, "archive")))
    .orderBy(
      sql`CASE WHEN ${refs.lighting} = ${ref.lighting} OR ${refs.angle} = ${ref.angle} THEN 0 ELSE 1 END`,
      desc(refs.featured),
      asc(refs.sortOrder),
    );
  return imagesFirst(rows).slice(0, limit);
}

export async function getStudiesForRef(refId: number) {
  await ensureReady();
  return db
    .select({
      id: studies.id,
      medium: studies.medium,
      studyType: studies.studyType,
      durationSec: studies.durationSec,
      rating: studies.rating,
      rubric: studies.rubric,
      notes: studies.notes,
      imageId: studies.imageId,
      createdAt: studies.createdAt,
    })
    .from(studies)
    .where(eq(studies.refId, refId))
    .orderBy(desc(studies.createdAt))
    .limit(12);
}

export async function getCategoryCounts(): Promise<Record<string, number>> {
  await ensureReady();
  const rows = await db
    .select({ category: refs.category, n: sql<number>`count(*)::int` })
    .from(refs)
    .where(ne(refs.source, "archive"))
    .groupBy(refs.category);
  return Object.fromEntries(rows.map((r) => [r.category, r.n]));
}

export async function getDailyChallenge() {
  await ensureReady();
  return pickDaily(await db.select().from(refs).where(eq(refs.source, "seed")).orderBy(asc(refs.sortOrder)));
}

// ---------- Journal ----------

export type JournalFilter = { ref?: string; drill?: string; angle?: string };

function filterConds(f: JournalFilter): SQL | undefined {
  const conds: SQL[] = [];
  if (f.ref) conds.push(eq(refs.slug, f.ref));
  if (f.drill) conds.push(eq(studies.drillId, f.drill));
  if (f.angle) conds.push(eq(refs.angle, f.angle));
  return conds.length ? and(...conds) : undefined;
}

function studiesWithRefs(f: JournalFilter, limit: number) {
  return db
    .select({
      id: studies.id,
      medium: studies.medium,
      studyType: studies.studyType,
      durationSec: studies.durationSec,
      rating: studies.rating,
      rubric: studies.rubric,
      drillId: studies.drillId,
      notes: studies.notes,
      imageId: studies.imageId,
      createdAt: studies.createdAt,
      refSlug: refs.slug,
      refTitle: refs.title,
      refSrc: refs.src,
      refAngle: refs.angle,
    })
    .from(studies)
    .leftJoin(refs, eq(studies.refId, refs.id))
    .where(filterConds(f))
    .orderBy(desc(studies.createdAt), desc(studies.id))
    .limit(limit);
}

export type JournalStudy = Awaited<ReturnType<typeof studiesWithRefs>>[number];

/** Subjects, drills and angles the student has logged, for the journal's filter menus. */
export async function getJournalFacets() {
  await ensureReady();
  const [byRef, byDrill, byAngle] = await Promise.all([
    db
      .select({ value: refs.slug, label: refs.title, n: sql<number>`count(*)::int` })
      .from(studies)
      .innerJoin(refs, eq(studies.refId, refs.id))
      .groupBy(refs.slug, refs.title)
      .orderBy(desc(sql`count(*)`), desc(sql`max(${studies.createdAt})`)),
    db
      .select({ value: studies.drillId, n: sql<number>`count(*)::int` })
      .from(studies)
      .where(isNotNull(studies.drillId))
      .groupBy(studies.drillId)
      .orderBy(desc(sql`count(*)`)),
    db
      .select({ value: refs.angle, n: sql<number>`count(*)::int` })
      .from(studies)
      .innerJoin(refs, eq(studies.refId, refs.id))
      .where(ne(refs.angle, ""))
      .groupBy(refs.angle)
      .orderBy(desc(sql`count(*)`)),
  ]);
  return { refs: byRef, drills: byDrill, angles: byAngle };
}

/** Matching studies oldest → newest: the raw material of an evolution strip. */
export async function getEvolution(f: JournalFilter): Promise<JournalStudy[]> {
  await ensureReady();
  return (await studiesWithRefs(f, 200)).reverse();
}

export async function getRubricTrends(): Promise<RubricTrend[]> {
  await ensureReady();
  const [fromStudies, fromSessions] = await Promise.all([
    db.select({ rubric: studies.rubric, at: studies.createdAt }).from(studies).where(isNotNull(studies.rubric)).orderBy(desc(studies.createdAt)).limit(300),
    db.select({ rubric: practiceSessions.rubric, at: practiceSessions.createdAt }).from(practiceSessions).where(isNotNull(practiceSessions.rubric)).orderBy(desc(practiceSessions.createdAt)).limit(300),
  ]);
  return rubricTrends([...fromStudies, ...fromSessions]);
}

/** How often, and how well, each angle / lighting / subject has been practiced. */
export async function getPracticeProfile(): Promise<PracticeProfile> {
  await ensureReady();
  const { rows } = await db.execute<Record<keyof Exposure, string>>(sql`
    SELECT category, angle, lighting,
      SUM(studies)::int AS studies, SUM(poses)::int AS poses, SUM(rated)::int AS rated, SUM(rating_sum)::int AS "ratingSum"
    FROM (
      SELECT r.category, r.angle, r.lighting, 1 AS studies, 0 AS poses,
        CASE WHEN s.rating IS NULL THEN 0 ELSE 1 END AS rated, COALESCE(s.rating, 0) AS rating_sum
      FROM studies s JOIN refs r ON r.id = s.ref_id
      UNION ALL
      SELECT r.category, r.angle, r.lighting, 0, 1, 0, 0
      FROM practice_sessions p CROSS JOIN LATERAL unnest(p.ref_ids) AS pose(ref_id) JOIN refs r ON r.id = pose.ref_id
    ) t GROUP BY category, angle, lighting
  `);
  return buildProfile(
    rows.map((r) => ({ category: r.category, angle: r.angle, lighting: r.lighting, studies: Number(r.studies), poses: Number(r.poses), rated: Number(r.rated), ratingSum: Number(r.ratingSum) })),
  );
}

export type DrillProgress = { times: number; last: Date; best: number | null };

/** Completions per drill. A drill counts once a study or timed session is saved for it. */
export async function getDrillProgress(): Promise<Record<string, DrillProgress>> {
  await ensureReady();
  const { rows } = await db.execute<{ drill_id: string; times: number; last: string | Date; best: number | null }>(sql`
    SELECT drill_id, COUNT(*)::int AS times, MAX(created_at) AS last, MAX(rating)::int AS best FROM (
      SELECT drill_id, created_at, rating FROM studies WHERE drill_id IS NOT NULL
      UNION ALL
      SELECT drill_id, created_at, (SELECT ROUND(AVG(v::numeric))::int FROM jsonb_each_text(rubric) AS score(k, v)) FROM practice_sessions WHERE drill_id IS NOT NULL
    ) t GROUP BY drill_id
  `);
  return Object.fromEntries(rows.map((r) => [r.drill_id, { times: Number(r.times), last: new Date(r.last), best: r.best === null ? null : Number(r.best) }]));
}

export async function getSessionsForDrill(drillId: string) {
  await ensureReady();
  return db.select().from(practiceSessions).where(eq(practiceSessions.drillId, drillId)).orderBy(desc(practiceSessions.createdAt)).limit(12);
}

/** Refs already drawn for a drill, so the next attempt can start with a fresh face. */
export async function getDrilledRefIds(drillId: string): Promise<number[]> {
  await ensureReady();
  const rows = await db.selectDistinct({ id: studies.refId }).from(studies).where(eq(studies.drillId, drillId));
  return rows.map((r) => r.id).filter((id): id is number => id !== null);
}

export async function getJournal(filter: JournalFilter = {}) {
  await ensureReady();
  const studyRows = await studiesWithRefs(filter, 120);

  const sessions = await db.select().from(practiceSessions).orderBy(desc(practiceSessions.createdAt)).limit(30);
  const favRows = await db
    .select({ ref: refs })
    .from(favorites)
    .innerJoin(refs, eq(favorites.refId, refs.id))
    .orderBy(desc(favorites.createdAt));
  const uploads = await db.select().from(refs).where(eq(refs.source, "upload")).orderBy(desc(refs.createdAt));

  const totals = await db.execute<{ study_sec: number; study_n: number; sess_sec: number; sess_n: number; poses: number }>(sql`
    SELECT
      (SELECT COALESCE(SUM(duration_sec), 0)::int FROM studies) AS study_sec,
      (SELECT COUNT(*)::int FROM studies) AS study_n,
      (SELECT COALESCE(SUM(total_sec), 0)::int FROM practice_sessions) AS sess_sec,
      (SELECT COUNT(*)::int FROM practice_sessions) AS sess_n,
      (SELECT COALESCE(SUM(poses), 0)::int FROM practice_sessions) AS poses
  `);

  const daily = await db.execute<{ day: string; sec: number }>(sql`
    SELECT day, SUM(sec)::int AS sec FROM (
      SELECT to_char((created_at AT TIME ZONE 'UTC')::date, 'YYYY-MM-DD') AS day, duration_sec AS sec FROM studies
      UNION ALL
      SELECT to_char((created_at AT TIME ZONE 'UTC')::date, 'YYYY-MM-DD') AS day, total_sec AS sec FROM practice_sessions
    ) t GROUP BY day ORDER BY day DESC LIMIT 400
  `);

  const byMedium = await db.execute<{ medium: string; n: number; sec: number }>(sql`
    SELECT medium, COUNT(*)::int AS n, COALESCE(SUM(duration_sec), 0)::int AS sec
    FROM studies GROUP BY medium ORDER BY n DESC
  `);

  const dayMap = new Map(daily.rows.map((r) => [r.day, Number(r.sec)]));
  const { streak, last28 } = summarizeDays(dayMap);

  const t = totals.rows[0] ?? { study_sec: 0, study_n: 0, sess_sec: 0, sess_n: 0, poses: 0 };
  return {
    studies: studyRows,
    sessions,
    favorites: favRows.map((f) => f.ref),
    uploads,
    stats: {
      totalSec: Number(t.study_sec) + Number(t.sess_sec),
      studyCount: Number(t.study_n),
      sessionCount: Number(t.sess_n),
      poses: Number(t.poses),
      streak,
      activeDays: dayMap.size,
    },
    last28,
    byMedium: byMedium.rows.map((r) => ({ medium: r.medium, n: Number(r.n), sec: Number(r.sec) })),
  };
}

// ---------- Mutations ----------

export function parseDataUrl(dataUrl: unknown): { mime: string; base64: string } | null {
  if (typeof dataUrl !== "string") return null;
  const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
  if (!m) return null;
  if (m[2].length > 12_000_000) return null; // ~9MB binary cap
  return { mime: m[1], base64: m[2] };
}

export async function storeImage(img: { mime: string; base64: string }, width: number, height: number) {
  const [row] = await db
    .insert(images)
    .values({ mime: img.mime, data: img.base64, width: Math.round(width) || 0, height: Math.round(height) || 0 })
    .returning({ id: images.id });
  return row.id;
}

export async function getImage(id: number) {
  await ensureReady();
  const [row] = await db
    .select({ mime: images.mime, data: images.data })
    .from(images)
    .where(eq(images.id, id))
    .limit(1);
  return row;
}

function slugify(s: string): string {
  const base = s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return `${base || "reference"}-${Math.random().toString(36).slice(2, 7)}`;
}

export type NewUpload = {
  title: string;
  description: string;
  category: string;
  shot: string;
  angle: string;
  lighting: string;
  gender: string;
  ageGroup: string;
  difficulty: string;
  mediums: string[];
  tags: string[];
  palette: string[];
  notes: StudyNotes;
  width: number;
  height: number;
  image: { mime: string; base64: string };
  credit?: string;
  creditUrl?: string | null;
};

/** Everything an uploaded reference stores apart from its picture. */
export function uploadFields(u: NewUpload) {
  return {
    slug: slugify(u.title),
    title: u.title,
    description: u.description,
    width: Math.round(u.width),
    height: Math.round(u.height),
    category: u.category,
    shot: u.shot,
    angle: u.angle,
    lighting: u.lighting,
    gender: u.gender,
    ageGroup: u.ageGroup,
    difficulty: u.difficulty,
    mediums: u.mediums,
    tags: u.tags,
    palette: u.palette,
    notes: u.notes,
    credit: u.credit?.trim().slice(0, 240) || "Your upload",
    creditUrl: u.creditUrl || null,
    source: "upload",
  };
}

export async function createUploadRef(u: NewUpload, owner: string | null) {
  await ensureReady();
  const imageId = await storeImage(u.image, u.width, u.height);
  const fields = uploadFields(u);
  await db.insert(refs).values({ ...fields, src: `/api/images/${imageId}`, imageId, ownerKey: owner });
  return fields.slug;
}

/** The upload that already came from this source page, so an import isn't added twice. */
export async function findUploadByCreditUrl(creditUrl: string): Promise<string | undefined> {
  await ensureReady();
  const [row] = await db
    .select({ slug: refs.slug })
    .from(refs)
    .where(and(eq(refs.creditUrl, creditUrl), eq(refs.source, "upload")))
    .limit(1);
  return row?.slug;
}

/** Removes an upload only for the visitor who made it. A null owner matches nothing. */
export async function deleteUploadRef(id: number, owner: string | null): Promise<boolean> {
  if (!owner) return false;
  await ensureReady();
  const [row] = await db
    .delete(refs)
    .where(and(eq(refs.id, id), eq(refs.source, "upload"), eq(refs.ownerKey, owner)))
    .returning({ imageId: refs.imageId });
  if (!row) return false;
  if (row.imageId) await db.delete(images).where(eq(images.id, row.imageId));
  return true;
}

export async function toggleFavorite(refId: number): Promise<boolean> {
  await ensureReady();
  const removed = await db.delete(favorites).where(eq(favorites.refId, refId)).returning({ id: favorites.refId });
  if (removed.length) return false;
  await keepArchiveRefs([refId]);
  await db.insert(favorites).values({ refId }).onConflictDoNothing();
  return true;
}

export async function createStudy(s: {
  refId: number | null;
  medium: string;
  studyType: string;
  durationSec: number;
  rating: number | null;
  rubric: StudyRubric | null;
  drillId: string | null;
  notes: string;
  image: { mime: string; base64: string; width: number; height: number } | null;
  owner: string | null;
}) {
  await ensureReady();
  await keepArchiveRefs([s.refId]);
  const imageId = s.image ? await storeImage(s.image, s.image.width, s.image.height) : null;
  const [row] = await db
    .insert(studies)
    .values({
      refId: s.refId,
      medium: s.medium,
      studyType: s.studyType,
      durationSec: s.durationSec,
      rating: s.rating,
      rubric: s.rubric,
      drillId: s.drillId,
      notes: s.notes,
      ownerKey: s.owner,
      imageId,
    })
    .returning({ id: studies.id });
  return row.id;
}

/** Removes a study only for the visitor who logged it. A null owner matches nothing. */
export async function deleteStudy(id: number, owner: string | null): Promise<boolean> {
  if (!owner) return false;
  await ensureReady();
  const [row] = await db
    .delete(studies)
    .where(and(eq(studies.id, id), eq(studies.ownerKey, owner)))
    .returning({ imageId: studies.imageId });
  if (!row) return false;
  if (row.imageId) await db.delete(images).where(eq(images.id, row.imageId));
  return true;
}

export async function createSession(s: { mode: string; label: string; poses: number; totalSec: number; refIds: number[]; drillId: string | null }) {
  await ensureReady();
  await keepArchiveRefs(s.refIds);
  const [row] = await db.insert(practiceSessions).values(s).returning({ id: practiceSessions.id });
  return row.id;
}

export async function rateSession(id: number, rubric: StudyRubric | null): Promise<boolean> {
  await ensureReady();
  const rows = await db.update(practiceSessions).set({ rubric }).where(eq(practiceSessions.id, id)).returning({ id: practiceSessions.id });
  return rows.length > 0;
}

// ---------- Class presets ----------

export async function listClassPresets() {
  await ensureReady();
  return db.select().from(classPresets).orderBy(asc(classPresets.createdAt), asc(classPresets.id));
}

export type NewClassPreset = { label: string; description: string; segments: PresetSegment[] };

export async function createClassPreset(p: NewClassPreset, owner: string | null) {
  await ensureReady();
  const [row] = await db.insert(classPresets).values({ ...p, ownerKey: owner }).returning();
  return row;
}

/** Edits a class only for the visitor who made it. Returns undefined for anyone else. */
export async function updateClassPreset(id: number, p: NewClassPreset, owner: string | null) {
  if (!owner) return undefined;
  await ensureReady();
  const [row] = await db
    .update(classPresets)
    .set({ ...p, updatedAt: new Date() })
    .where(and(eq(classPresets.id, id), eq(classPresets.ownerKey, owner)))
    .returning();
  return row;
}

/** Removes a class only for the visitor who made it. A null owner matches nothing. */
export async function deleteClassPreset(id: number, owner: string | null): Promise<boolean> {
  if (!owner) return false;
  await ensureReady();
  return (await db.delete(classPresets).where(and(eq(classPresets.id, id), eq(classPresets.ownerKey, owner))).returning({ id: classPresets.id })).length > 0;
}
