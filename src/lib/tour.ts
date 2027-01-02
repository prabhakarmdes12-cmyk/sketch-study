"use client";

import type { StudioWordKey } from "./studio-words";
import type { StudyMode } from "./study-modes";

// The first-visit tour. Its one flag lives in its own localStorage key, so clearing study data
// does not bring the tour back by accident, and the study backup format is unchanged.

export const TOUR_KEY = "gw-tour";
const EVENT = "gw-tour-change";

export const TOUR_STEPS: { mode: StudyMode; title: StudioWordKey; body: StudioWordKey }[] = [
  { mode: "values", title: "tourStep1Title", body: "tourStep1Body" },
  { mode: "construction", title: "tourStep2Title", body: "tourStep2Body" },
  { mode: "critique", title: "tourStep3Title", body: "tourStep3Body" },
];

export function readTourSeen(): boolean {
  try {
    return localStorage.getItem(TOUR_KEY) === "seen";
  } catch {
    return false;
  }
}

export function markTourSeen(): void {
  try {
    localStorage.setItem(TOUR_KEY, "seen");
    window.dispatchEvent(new Event(EVENT));
  } catch {
    // Storage blocked: the tour closes for this visit anyway (the component keeps that state).
  }
}

export function subscribeTour(listener: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === TOUR_KEY || e.key === null) listener();
  };
  window.addEventListener(EVENT, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, listener);
    window.removeEventListener("storage", onStorage);
  };
}
