"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export type ShortcutGroup = { title: string; keys: [key: string, action: string][] };

export const STUDY_SHORTCUTS: ShortcutGroup[] = [
  {
    title: "See",
    keys: [
      ["M", "Mirror the reference"],
      ["V", "Value posterize: 2 → 3 → 5 → off"],
      ["C", "Color / grayscale"],
      ["B", "Squint blur"],
      ["T", "Terminator & core shadow"],
    ],
  },
  {
    title: "Measure",
    keys: [
      ["G", "Next grid"],
      ["L", "Head lines (Loomis)"],
      ["S", "Planar head (Asaro)"],
      ["H", "Hang plumb lines"],
      ["A", "Angle sighting"],
      ["P", "Eyedropper"],
      ["← ↑ ↓ →", "Nudge the last handle (Shift: bigger steps)"],
    ],
  },
  {
    title: "Session",
    keys: [
      ["Space", "Start / pause the timer"],
      ["F", "Fullscreen studio"],
      ["Z", "Zen mode, without browser fullscreen"],
      ["D", "Compare: side by side → overlay → difference"],
      ["+ / −", "Zoom in / out"],
      ["0", "Fit the image"],
      ["?", "Show or hide this sheet"],
    ],
  },
];

export const PRACTICE_SHORTCUTS: ShortcutGroup[] = [
  {
    title: "Session",
    keys: [
      ["Space", "Pause / resume"],
      ["→", "Next pose"],
      ["←", "Previous pose"],
      ["F", "Fullscreen"],
      ["?", "Show or hide this sheet"],
    ],
  },
  {
    title: "See",
    keys: [
      ["M", "Mirror the reference"],
      ["V", "Value posterize"],
      ["C", "Color / grayscale"],
      ["B", "Squint blur"],
      ["G", "Next grid"],
      ["L", "Proportion guide"],
      ["S", "Planar head (Asaro)"],
    ],
  },
];

/** Native modal: traps focus, closes on Esc and sits above fullscreen content. */
export function ShortcutsDialog({ groups, onClose }: { groups: ShortcutGroup[]; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-label="Keyboard shortcuts"
      className="m-auto w-[min(92vw,760px)] rounded-2xl bg-canvas p-0 text-fg shadow-2xl backdrop:bg-black/60"
    >
      <div className="p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl">Keyboard shortcuts</h2>
          <button type="button" onClick={onClose} className="rounded-full p-2 text-muted hover:bg-fg/5" aria-label="Close shortcuts">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {groups.map((g) => (
            <section key={g.title}>
              <h3 className="label">{g.title}</h3>
              <dl className="mt-2 space-y-2 text-sm">
                {g.keys.map(([key, action]) => (
                  <div key={key} className="flex items-baseline gap-3">
                    <dt className="w-20 shrink-0">
                      <kbd className="rounded-md border border-fg/20 bg-surface-2 px-2 py-0.5 font-mono text-xs whitespace-nowrap">{key}</kbd>
                    </dt>
                    <dd className="text-muted">{action}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </div>
    </dialog>
  );
}

/** True when a key press belongs to a form field, a focused control or an open dialog. */
export function isTypingTarget(e: KeyboardEvent): boolean {
  const t = e.target;
  if (!(t instanceof HTMLElement)) return false;
  if (t.closest("dialog") || t.isContentEditable || t.matches("textarea, select, input:not([type=checkbox]):not([type=range])")) return true;
  // Keyboard users still activate a focused control with Space and move sliders with arrows.
  if (e.key === " ") return t.matches("button:focus-visible, a:focus-visible, summary:focus-visible, input[type=checkbox]:focus-visible");
  return e.key.startsWith("Arrow") && t.matches("input[type=range]");
}
