"use client";

import { useSyncExternalStore } from "react";

export const GUIDE_COLORS = [
  { value: "red", label: "Red", hex: "#ff3b30" },
  { value: "green", label: "Green", hex: "#2fe05a" },
  { value: "yellow", label: "Yellow", hex: "#ffd60a" },
  { value: "blue", label: "Blue", hex: "#38bdf8" },
  { value: "white", label: "White", hex: "#ffffff" },
] as const;

export const GUIDE_WEIGHTS = [
  { value: "thin", label: "Thin", px: 1.5 },
  { value: "medium", label: "Medium", px: 2.5 },
  { value: "bold", label: "Bold", px: 4 },
] as const;

export type GuideStyle = {
  color: (typeof GUIDE_COLORS)[number]["value"];
  weight: (typeof GUIDE_WEIGHTS)[number]["value"];
  /** Hairline, nose, mouth, cheek and side-plane cross, on top of the main shapes. */
  detail: boolean;
  names: boolean;
};

const KEY = "gw-guide-style";
const FIRST: GuideStyle = { color: "red", weight: "medium", detail: true, names: false };
const listeners = new Set<() => void>();
let current: GuideStyle | undefined;

function read(): GuideStyle {
  if (current) return current;
  let saved: Partial<GuideStyle> = {};
  try {
    saved = (JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {}) as Partial<GuideStyle>;
  } catch {
    // Blocked or damaged storage: start from the defaults.
  }
  return (current = {
    color: GUIDE_COLORS.find((c) => c.value === saved.color)?.value ?? FIRST.color,
    weight: GUIDE_WEIGHTS.find((w) => w.value === saved.weight)?.value ?? FIRST.weight,
    detail: saved.detail ?? FIRST.detail,
    names: saved.names ?? FIRST.names,
  });
}

function update(change: Partial<GuideStyle>) {
  current = { ...read(), ...change };
  try {
    localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    // The choice still holds until the page is closed.
  }
  listeners.forEach((run) => run());
}

function subscribe(run: () => void) {
  listeners.add(run);
  return () => void listeners.delete(run);
}

/** How the head lines look, remembered in this browser and shared by the study page and timed practice. */
export function useGuideStyle() {
  return [useSyncExternalStore(subscribe, read, () => FIRST), update] as const;
}
