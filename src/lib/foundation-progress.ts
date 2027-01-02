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

function writeLocal(done: number[]): void {
  try {
    localStorage.setItem(FOUNDATION_KEY, JSON.stringify({ done }));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    // Storage is full or blocked: the checkmark just does not persist.
  }
}

/** Turned on once the server has confirmed a database is in use. */
let serverOn = false;

async function saveToServer(done: number[]): Promise<void> {
  try {
    await fetch("/api/foundation", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ done }) });
  } catch {
    // Offline: the browser copy is kept and the next change will try again.
  }
}

export function writeDone(done: number[]): void {
  writeLocal(done);
  if (serverOn) void saveToServer(done);
}

/**
 * Loads progress from the database when one is set up, and merges it with this browser's copy
 * so nothing ticked offline is lost. Without a database this does nothing.
 */
export async function syncFoundation(): Promise<void> {
  try {
    const res = await fetch("/api/foundation", { cache: "no-store" });
    if (!res.ok) return;
    const data = (await res.json()) as { done?: unknown; storage?: unknown };
    if (data.storage === "browser" || !Array.isArray(data.done)) return;
    serverOn = true;
    const server = parseDone(JSON.stringify({ done: data.done }));
    const merged = [...new Set([...server, ...parseDone(readFoundationRaw())])].sort((a, b) => a - b);
    writeLocal(merged);
    if (merged.length !== server.length || merged.some((d, i) => d !== server[i])) await saveToServer(merged);
  } catch {
    // The server did not answer: this browser keeps its own copy.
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
