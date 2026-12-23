import type { RefRow } from "@/db/schema";
import { dayNumber, promptForDay } from "./taxonomy";

/** Names of the files in public/refs at build time (see next.config.ts). Empty means unknown. */
const files = new Set((process.env.REF_FILES ?? "").split("\n").filter(Boolean));

/** False when a curated reference points at an image file that isn't in the project. */
export function hasImageFile(ref: { src: string }): boolean {
  return !files.size || !ref.src.startsWith("/refs/") || files.has(ref.src.slice(6));
}

/** Same order, with references that have no image file moved to the end. */
export function imagesFirst<T extends { src: string }>(refs: T[]): T[] {
  return [...refs.filter(hasImageFile), ...refs.filter((r) => !hasImageFile(r))];
}

/** Today's challenge: one curated reference with a sitter and a picture. Expects curated order. */
export function pickDaily(rows: RefRow[]) {
  const pool = rows.filter((r) => r.source === "seed" && r.category !== "setting" && hasImageFile(r)).sort((a, b) => a.sortOrder - b.sortOrder);
  const day = dayNumber();
  return { ref: pool.length ? pool[(day * 5 + 3) % pool.length] : undefined, prompt: promptForDay(day) };
}
