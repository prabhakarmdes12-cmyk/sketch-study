import { db } from "@/db";
import type { BrowserSnapshot } from "./browser-data";
import {
  getCategoryCounts,
  getDailyChallenge,
  getDrilledRefIds,
  getDrillProgress,
  getEvolution,
  getFavoriteIds,
  getJournal,
  getJournalFacets,
  getPracticeProfile,
  getRefBySlug,
  getRelated,
  getRubricTrends,
  getSessionsForDrill,
  getStudiesForRef,
  listClassPresets,
  listRefs,
} from "./data";
import { memoryStore } from "./memory-store";
import { pickDaily } from "./ref-files";
import { isAiCredit } from "./taxonomy";

const postgres = {
  /** True when saved work lives in the visitor's browser instead of a database. */
  savedInBrowser: false as boolean,
  /** Address of a stored picture. */
  imageSrc: (id: number): string => `/api/images/${id}`,
  getCategoryCounts,
  getDailyChallenge,
  getDrilledRefIds,
  getDrillProgress,
  getEvolution,
  getFavoriteIds,
  getJournal,
  getJournalFacets,
  getPracticeProfile,
  getRefBySlug,
  getRelated,
  getRubricTrends,
  getSessionsForDrill,
  getStudiesForRef,
  listClassPresets,
  listRefs,
};

/** Everything a page can read. Both stores answer the same questions with the same shapes. */
export type Store = typeof postgres;

/**
 * The same store without AI pictures in anything it suggests or lists. A direct link to one still
 * opens, and the journal still shows work made from one.
 */
function withoutAi(store: Store): Store {
  const keep = <T extends { credit: string }>(rows: T[]) => rows.filter((r) => !isAiCredit(r.credit));
  const listRefs: Store["listRefs"] = async (filters) => keep(await store.listRefs(filters));
  return {
    ...store,
    listRefs,
    getRelated: async (ref, limit = 4) => keep(await store.getRelated(ref, Infinity)).slice(0, limit),
    getDailyChallenge: async () => pickDaily(await listRefs()),
    async getCategoryCounts() {
      const counts: Record<string, number> = {};
      for (const r of await listRefs()) counts[r.category] = (counts[r.category] ?? 0) + 1;
      return counts;
    },
  };
}

/** PostgreSQL when it is configured. Otherwise the built-in references plus the given browser data. */
export function openStore(snapshot?: BrowserSnapshot, noAi = false): Store {
  const store = db ? postgres : memoryStore(snapshot);
  return noAi ? withoutAi(store) : store;
}

/** True when everyone who visits sees what one person adds. Without a database, only their browser does. */
export const isShared = () => db !== null;
