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

/** PostgreSQL when it is configured. Otherwise the built-in references plus the given browser data. */
export function openStore(snapshot?: BrowserSnapshot): Store {
  return db ? postgres : memoryStore(snapshot);
}
