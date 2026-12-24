"use client";

import { useSyncExternalStore } from "react";

const values = new Map<string, unknown>();
const listeners = new Set<() => void>();

function subscribe(run: () => void) {
  listeners.add(run);
  return () => void listeners.delete(run);
}

/** A value remembered in this browser. `clean` turns whatever was stored into a safe value, and must not change between renders. */
export function useSaved<T>(key: string, first: T, clean: (stored: unknown) => T) {
  const read = () => {
    if (!values.has(key)) {
      let stored: T = first;
      try {
        const text = localStorage.getItem(key);
        if (text) stored = clean(JSON.parse(text));
      } catch {
        // Blocked or damaged storage: start from the defaults.
      }
      values.set(key, stored);
    }
    return values.get(key) as T;
  };
  const save = (next: T) => {
    values.set(key, next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // It still holds until the page is closed.
    }
    listeners.forEach((run) => run());
  };
  return [useSyncExternalStore(subscribe, read, () => first), save] as const;
}
