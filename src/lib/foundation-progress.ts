"use client";

// Which days of the 30-day track are done. Kept in its own localStorage key, so it does not
// change the study backup format. Works the same with or without a database.

export const FOUNDATION_KEY = "gw-foundation";
const EVENT = "gw-foundation-change";

/** Raw saved text, used as the version stamp for useSyncExternalStore. */
export function readFoundationRaw(): string | null {
  try {
    return localStorage.getItem(FOUNDATION_KEY);
  } catch {
    return null;
  }
}

export function parseDone(raw: string | null, length = 30): number[] {
  if (!raw) return [];
  try {
    const v = JSON.parse(raw) as { done?: unknown };
    if (!Array.isArray(v.done)) return [];
    return [...new Set(v.done.filter((d): d is number => Number.isInteger(d) && d >= 1 && d <= length))].sort((a, b) => a - b);
  } catch {
    return [];
  }
}

export function writeDone(done: number[]): void {
  try {
    localStorage.setItem(FOUNDATION_KEY, JSON.stringify({ done }));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    // Storage is full or blocked: the checkmark just does not persist.
  }
}

export function subscribeFoundation(listener: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === FOUNDATION_KEY || e.key === null) listener();
  };
  window.addEventListener(EVENT, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** The first day not yet done, or the last day when all are done. */
export function currentDay(done: number[], length = 30): number {
  for (let d = 1; d <= length; d++) if (!done.includes(d)) return d;
  return length;
}
