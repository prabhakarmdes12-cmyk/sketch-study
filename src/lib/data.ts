import { and, asc, desc, eq, ilike, ne, or, sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { favorites, images, practiceSessions, refs, studies, type RefRow, type StudyNotes } from "@/db/schema";
import { seedRows } from "./seed-data";
import { dayNumber, promptForDay, type RefLite } from "./taxonomy";

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS "images" (
  "id" serial PRIMARY KEY NOT NULL,
  "mime" text NOT NULL,
  "data" text NOT NULL,
  "width" integer DEFAULT 0 NOT NULL,
  "height" integer DEFAULT 0 NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE TABLE IF NOT EXISTS "refs" (
  "id" serial PRIMARY KEY NOT NULL,
  "slug" text NOT NULL,
  "title" text NOT NULL,
  "description" text DEFAULT '' NOT NULL,
  "src" text NOT NULL,
  "image_id" integer,
  "width" integer NOT NULL,
  "height" integer NOT NULL,
  "category" text NOT NULL,
  "shot" text NOT NULL,
  "angle" text NOT NULL,
  "lighting" text NOT NULL,
  "gender" text DEFAULT 'woman' NOT NULL,
  "age_group" text DEFAULT 'adult' NOT NULL,
  "difficulty" text DEFAULT 'intermediate' NOT NULL,
  "mediums" text[] DEFAULT '{}'::text[] NOT NULL,
  "tags" text[] DEFAULT '{}'::text[] NOT NULL,
  "palette" text[] DEFAULT '{}'::text[] NOT NULL,
  "notes" jsonb,
  "credit" text DEFAULT '' NOT NULL,
  "credit_url" text,
  "featured" boolean DEFAULT false NOT NULL,
  "source" text DEFAULT 'seed' NOT NULL,
  "sort_order" integer DEFAULT 0 NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "refs_slug_unique" UNIQUE("slug"),
  CONSTRAINT "refs_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action
);
CREATE INDEX IF NOT EXISTS "refs_category_idx" ON "refs" USING btree ("category");
CREATE TABLE IF NOT EXISTS "studies" (
  "id" serial PRIMARY KEY NOT NULL,
  "ref_id" integer,
  "medium" text NOT NULL,
  "study_type" text NOT NULL,
  "duration_sec" integer DEFAULT 0 NOT NULL,
  "rating" integer DEFAULT 3 NOT NULL,
  "notes" text DEFAULT '' NOT NULL,
  "image_id" integer,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "studies_ref_id_refs_id_fk" FOREIGN KEY ("ref_id") REFERENCES "public"."refs"("id") ON DELETE set null ON UPDATE no action,
  CONSTRAINT "studies_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action
);
CREATE INDEX IF NOT EXISTS "studies_created_idx" ON "studies" USING btree ("created_at");
CREATE TABLE IF NOT EXISTS "favorites" (
  "ref_id" integer PRIMARY KEY NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "favorites_ref_id_refs_id_fk" FOREIGN KEY ("ref_id") REFERENCES "public"."refs"("id") ON DELETE cascade ON UPDATE no action
);
CREATE TABLE IF NOT EXISTS "practice_sessions" (
  "id" serial PRIMARY KEY NOT NULL,
  "mode" text NOT NULL,
  "label" text NOT NULL,
  "poses" integer DEFAULT 0 NOT NULL,
  "total_sec" integer DEFAULT 0 NOT NULL,
  "ref_ids" integer[] DEFAULT '{}'::integer[] NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
`;

const g = globalThis as typeof globalThis & { __gwReady?: Promise<void> };

/** Creates tables if missing and upserts the curated seed references (once per process). */
export function ensureReady(): Promise<void> {
  if (!g.__gwReady) {
    g.__gwReady = (async () => {
      await db.execute(sql.raw(SCHEMA_SQL));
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
  if (f.medium) conds.push(sql`${refs.mediums} @> ARRAY[${f.medium}]::text[]`);
  if (f.favorites) conds.push(sql`${refs.id} IN (SELECT ref_id FROM favorites)`);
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
  return db
    .select()
    .from(refs)
    .where(conds.length ? and(...conds) : undefined)
    .orderBy(...order);
}

export async function getFavoriteIds(): Promise<number[]> {
  await ensureReady();
  const rows = await db.select({ id: favorites.refId }).from(favorites);
  return rows.map((r) => r.id);
}

export async function getRefBySlug(slug: string): Promise<RefRow | undefined> {
  await ensureReady();
  const [row] = await db.select().from(refs).where(eq(refs.slug, slug)).limit(1);
  return row;
}

export async function getRelated(ref: RefRow, limit = 4): Promise<RefRow[]> {
  return db
    .select()
    .from(refs)
    .where(and(eq(refs.category, ref.category), ne(refs.id, ref.id)))
    .orderBy(
      sql`CASE WHEN ${refs.lighting} = ${ref.lighting} OR ${refs.angle} = ${ref.angle} THEN 0 ELSE 1 END`,
      desc(refs.featured),
      asc(refs.sortOrder),
    )
    .limit(limit);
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
    .groupBy(refs.category);
  return Object.fromEntries(rows.map((r) => [r.category, r.n]));
}

export async function getDailyChallenge() {
  await ensureReady();
  const pool = await db.select().from(refs).where(eq(refs.source, "seed")).orderBy(asc(refs.sortOrder));
  const day = dayNumber();
  const ref = pool.length ? pool[(day * 5 + 3) % pool.length] : undefined;
  return { ref, prompt: promptForDay(day) };
}

// ---------- Journal ----------

function utcDay(offset = 0): string {
  const d = new Date(Date.now() - offset * 86_400_000);
  return d.toISOString().slice(0, 10);
}

export async function getJournal() {
  await ensureReady();
  const studyRows = await db
    .select({
      id: studies.id,
      medium: studies.medium,
      studyType: studies.studyType,
      durationSec: studies.durationSec,
      rating: studies.rating,
      notes: studies.notes,
      imageId: studies.imageId,
      createdAt: studies.createdAt,
      refSlug: refs.slug,
      refTitle: refs.title,
      refSrc: refs.src,
    })
    .from(studies)
    .leftJoin(refs, eq(studies.refId, refs.id))
    .orderBy(desc(studies.createdAt))
    .limit(120);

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
  let streak = 0;
  let offset = dayMap.has(utcDay(0)) ? 0 : 1;
  while (dayMap.has(utcDay(offset))) {
    streak++;
    offset++;
  }
  const last28 = Array.from({ length: 28 }, (_, i) => {
    const day = utcDay(27 - i);
    return { day, sec: dayMap.get(day) ?? 0 };
  });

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

export async function createUploadRef(u: NewUpload) {
  await ensureReady();
  const imageId = await storeImage(u.image, u.width, u.height);
  const slug = slugify(u.title);
  await db.insert(refs).values({
    slug,
    title: u.title,
    description: u.description,
    src: `/api/images/${imageId}`,
    imageId,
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
  });
  return slug;
}

export async function deleteUploadRef(id: number): Promise<boolean> {
  await ensureReady();
  const [row] = await db
    .delete(refs)
    .where(and(eq(refs.id, id), eq(refs.source, "upload")))
    .returning({ imageId: refs.imageId });
  if (!row) return false;
  if (row.imageId) await db.delete(images).where(eq(images.id, row.imageId));
  return true;
}

export async function toggleFavorite(refId: number): Promise<boolean> {
  await ensureReady();
  const removed = await db.delete(favorites).where(eq(favorites.refId, refId)).returning({ id: favorites.refId });
  if (removed.length) return false;
  await db.insert(favorites).values({ refId }).onConflictDoNothing();
  return true;
}

export async function createStudy(s: {
  refId: number | null;
  medium: string;
  studyType: string;
  durationSec: number;
  rating: number;
  notes: string;
  image: { mime: string; base64: string; width: number; height: number } | null;
}) {
  await ensureReady();
  const imageId = s.image ? await storeImage(s.image, s.image.width, s.image.height) : null;
  const [row] = await db
    .insert(studies)
    .values({
      refId: s.refId,
      medium: s.medium,
      studyType: s.studyType,
      durationSec: s.durationSec,
      rating: s.rating,
      notes: s.notes,
      imageId,
    })
    .returning({ id: studies.id });
  return row.id;
}

export async function deleteStudy(id: number): Promise<boolean> {
  await ensureReady();
  const [row] = await db.delete(studies).where(eq(studies.id, id)).returning({ imageId: studies.imageId });
  if (!row) return false;
  if (row.imageId) await db.delete(images).where(eq(images.id, row.imageId));
  return true;
}

export async function createSession(s: { mode: string; label: string; poses: number; totalSec: number; refIds: number[] }) {
  await ensureReady();
  const [row] = await db.insert(practiceSessions).values(s).returning({ id: practiceSessions.id });
  return row.id;
}
