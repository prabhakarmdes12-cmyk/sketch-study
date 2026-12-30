import type { RefRow } from "@/db/schema";
import { EMPTY_SNAPSHOT, FIRST_BROWSER_ID, type BrowserSnapshot } from "./browser-data";
import { archiveByIds, archiveBySlug, archiveRelated, isArchiveSlug } from "./archive";
import type { JournalFilter, JournalStudy, LibraryFilters } from "./data";
import { buildProfile } from "./insights";
import { rubricTrends, summarizeDays } from "./journal-math";
import { imagesFirst, pickDaily } from "./ref-files";
import { rubricAverage } from "./rubric";
import { seedRows } from "./seed-data";
import type { Store } from "./store";

/** Older than any upload, and the same for every seed, as in a freshly seeded database. */
const SEED_DATE = new Date("2026-01-01T00:00:00Z");

/**
 * Browsers store reference IDs, so a seed's ID must survive edits to the seed lists.
 * It therefore comes from the slug, not from the position in the list.
 */
function slugId(slug: string, taken: Set<number>): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < slug.length; i++) h = Math.imul(h ^ slug.charCodeAt(i), 0x01000193);
  let id = ((h >>> 0) % (FIRST_BROWSER_ID - 1)) + 1;
  // Museum works share the upper part of this range.
  while (taken.has(id) || archiveByIds([id]).length) id = (id % (FIRST_BROWSER_ID - 1)) + 1;
  taken.add(id);
  return id;
}

let seeds: RefRow[] | undefined;
function seedRefs(): RefRow[] {
  if (!seeds) {
    const taken = new Set<number>();
    seeds = seedRows().map((r) => ({ ...r, id: slugId(r.slug, taken), imageId: null, createdAt: SEED_DATE, ownerKey: null }));
  }
  return seeds;
}

const LEVEL: Record<string, number> = { beginner: 1, intermediate: 2 };
const byDate = (a: { createdAt: Date; id: number }, b: { createdAt: Date; id: number }) => b.createdAt.getTime() - a.createdAt.getTime() || b.id - a.id;
const newestFirst = (a: RefRow, b: RefRow) => b.createdAt.getTime() - a.createdAt.getTime() || b.sortOrder - a.sortOrder || b.id - a.id;

/** Counts rows per value, most frequent first; ties keep the order in which values first appear. */
function tally<T extends string>(values: T[]): { value: T; n: number }[] {
  const counts = new Map<T, number>();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  return [...counts].map(([value, n]) => ({ value, n })).sort((a, b) => b.n - a.n);
}

/** The store without a database: built-in references plus whatever the visitor's browser sent. */
export function memoryStore(snapshot: BrowserSnapshot = EMPTY_SNAPSHOT): Store {
  const refs: RefRow[] = [...seedRefs(), ...snapshot.refs.map((r) => ({ ...r, createdAt: new Date(r.createdAt), ownerKey: null }))];
  const studies = snapshot.studies.map((s) => ({ ...s, createdAt: new Date(s.createdAt) })).sort(byDate);
  const sessions = snapshot.sessions.map((s) => ({ ...s, createdAt: new Date(s.createdAt) })).sort(byDate);
  const favorites = [...snapshot.favorites].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  // Museum works live in their own index. Only those with saved work are looked up here.
  const museum = archiveByIds([...studies.map((s) => s.refId), ...favorites.map((f) => f.refId), ...sessions.flatMap((s) => s.refIds)]);
  const refById = new Map([...refs, ...museum].map((r) => [r.id, r]));
  const favoriteIds = favorites.map((f) => f.refId).filter((id) => refById.has(id));

  const joined = (f: JournalFilter): JournalStudy[] =>
    studies.flatMap(({ refId, ...s }) => {
      const ref = refId === null ? undefined : refById.get(refId);
      if ((f.ref && ref?.slug !== f.ref) || (f.drill && s.drillId !== f.drill) || (f.angle && ref?.angle !== f.angle)) return [];
      return [{ ...s, refSlug: ref?.slug ?? null, refTitle: ref?.title ?? null, refSrc: ref?.src ?? null, refAngle: ref?.angle ?? null }];
    });

  return {
    savedInBrowser: true,
    imageSrc: (id) => snapshot.images[id] ?? `/api/images/${id}`,

    async listRefs(f: LibraryFilters = {}) {
      const q = f.q?.trim().toLowerCase();
      const favs = new Set(favoriteIds);
      const rows = (f.favorites ? [...refs, ...museum] : refs).filter(
        (r) =>
          (!f.category || r.category === f.category) &&
          (!f.angle || r.angle === f.angle) &&
          (!f.lighting || r.lighting === f.lighting) &&
          (!f.shot || r.shot === f.shot) &&
          (!f.difficulty || r.difficulty === f.difficulty) &&
          (!f.gender || r.gender === f.gender) &&
          (!f.ageGroup || r.ageGroup === f.ageGroup) &&
          (!f.medium || r.mediums.includes(f.medium)) &&
          (!f.favorites || favs.has(r.id)) &&
          (!q || [r.title, r.description, r.tags.join(" ")].some((t) => t.toLowerCase().includes(q))),
      );
      if (f.sort === "newest") return rows.sort(newestFirst);
      if (f.sort === "difficulty") return rows.sort((a, b) => (LEVEL[a.difficulty] ?? 3) - (LEVEL[b.difficulty] ?? 3) || a.sortOrder - b.sortOrder);
      return imagesFirst(
        rows.sort(
          (a, b) =>
            Number(b.source === "upload") - Number(a.source === "upload") ||
            b.createdAt.getTime() - a.createdAt.getTime() ||
            Number(b.featured) - Number(a.featured) ||
            newestFirst(a, b),
        ),
      );
    },

    async getFavoriteIds() {
      return favoriteIds;
    },

    async getRefBySlug(slug) {
      return isArchiveSlug(slug) ? archiveBySlug(slug) : refs.find((r) => r.slug === slug);
    },

    async getRelated(ref, limit = 4) {
      if (ref.source === "archive") return archiveRelated(ref, limit);
      const distance = (r: RefRow) => (r.lighting === ref.lighting || r.angle === ref.angle ? 0 : 1);
      const rows = refs
        .filter((r) => r.category === ref.category && r.id !== ref.id)
        .sort((a, b) => distance(a) - distance(b) || Number(b.featured) - Number(a.featured) || a.sortOrder - b.sortOrder);
      return imagesFirst(rows).slice(0, limit);
    },

    async getStudiesForRef(refId) {
      return studies.filter((s) => s.refId === refId).slice(0, 12);
    },

    async getCategoryCounts() {
      return Object.fromEntries(tally(refs.map((r) => r.category)).map((c) => [c.value, c.n]));
    },

    async getDailyChallenge() {
      return pickDaily(refs);
    },

    async getJournalFacets() {
      const rows = joined({});
      const slugs = rows.flatMap((s) => (s.refSlug ? [s.refSlug] : []));
      const titles = new Map(rows.map((s) => [s.refSlug, s.refTitle]));
      return {
        refs: tally(slugs).map((r) => ({ ...r, label: titles.get(r.value) ?? r.value })),
        drills: tally(rows.flatMap((s) => (s.drillId ? [s.drillId] : []))),
        angles: tally(rows.flatMap((s) => (s.refAngle ? [s.refAngle] : []))),
      };
    },

    async getEvolution(f) {
      return joined(f).slice(0, 200).reverse();
    },

    async getRubricTrends() {
      const rated = (rows: { rubric: (typeof studies)[number]["rubric"]; createdAt: Date }[]) => rows.filter((r) => r.rubric).slice(0, 300).map((r) => ({ rubric: r.rubric, at: r.createdAt }));
      return rubricTrends([...rated(studies), ...rated(sessions)]);
    },

    async getPracticeProfile() {
      const subject = (refId: number | null, counts: { studies: number; poses: number; rated: number; ratingSum: number }) => {
        const r = refId === null ? undefined : refById.get(refId);
        return r ? [{ category: r.category, angle: r.angle, lighting: r.lighting, ...counts }] : [];
      };
      return buildProfile([
        ...studies.flatMap((s) => subject(s.refId, { studies: 1, poses: 0, rated: s.rating === null ? 0 : 1, ratingSum: s.rating ?? 0 })),
        ...sessions.flatMap((s) => s.refIds.flatMap((id) => subject(id, { studies: 0, poses: 1, rated: 0, ratingSum: 0 }))),
      ]);
    },

    async getDrillProgress() {
      const progress: Awaited<ReturnType<Store["getDrillProgress"]>> = {};
      for (const row of [...studies, ...sessions]) {
        if (!row.drillId) continue;
        const average = "rating" in row ? row.rating : rubricAverage(row.rubric);
        const score = average === null ? null : Math.round(average);
        const p = (progress[row.drillId] ??= { times: 0, last: row.createdAt, best: null });
        p.times++;
        if (row.createdAt > p.last) p.last = row.createdAt;
        if (score !== null) p.best = Math.max(p.best ?? 0, score);
      }
      return progress;
    },

    async getSessionsForDrill(drillId) {
      return sessions.filter((s) => s.drillId === drillId).slice(0, 12);
    },

    async getDrilledRefIds(drillId) {
      return [...new Set(studies.flatMap((s) => (s.drillId === drillId && s.refId !== null ? [s.refId] : [])))];
    },

    async getJournal(filter: JournalFilter = {}) {
      const dayMap = new Map<string, number>();
      for (const [at, sec] of [...studies.map((s) => [s.createdAt, s.durationSec] as const), ...sessions.map((s) => [s.createdAt, s.totalSec] as const)]) {
        const day = at.toISOString().slice(0, 10);
        dayMap.set(day, (dayMap.get(day) ?? 0) + sec);
      }
      const { streak, last28 } = summarizeDays(dayMap);
      const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
      return {
        studies: joined(filter).slice(0, 120),
        sessions: sessions.slice(0, 30),
        favorites: favoriteIds.flatMap((id) => refById.get(id) ?? []),
        uploads: refs.filter((r) => r.source === "upload").sort(byDate),
        stats: {
          totalSec: sum([...dayMap.values()]),
          studyCount: studies.length,
          sessionCount: sessions.length,
          poses: sum(sessions.map((s) => s.poses)),
          streak,
          activeDays: dayMap.size,
        },
        last28,
        byMedium: tally(studies.map((s) => s.medium)).map((m) => ({ medium: m.value, n: m.n, sec: sum(studies.filter((s) => s.medium === m.value).map((s) => s.durationSec)) })),
      };
    },

    async listClassPresets() {
      return snapshot.presets
        .map((p) => ({ ...p, createdAt: new Date(p.createdAt), updatedAt: new Date(p.updatedAt), ownerKey: null }))
        .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime() || a.id - b.id);
    },
  };
}
