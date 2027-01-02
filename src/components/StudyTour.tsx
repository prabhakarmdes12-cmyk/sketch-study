"use client";

import { useState, useSyncExternalStore } from "react";
import { CircleHelp, X } from "lucide-react";
import { studioWord } from "@/lib/studio-words";
import { TOUR_STEPS, markTourSeen, readTourSeen, subscribeTour } from "@/lib/tour";
import type { StudyMode } from "@/lib/study-modes";

type Props = { lang: "en" | "hi"; onMode: (mode: StudyMode) => void };

/**
 * A three-step first-visit tour in the Study tools panel. It shows once, then stays closed. The `?`
 * button replays it. "Show me" switches to the step's mode; the tour never changes the mode by itself.
 */
export function StudyTour({ lang, onMode }: Props) {
  // The server renders nothing here (seen = true), so the card never flashes for returning visitors.
  const seen = useSyncExternalStore(subscribeTour, readTourSeen, () => true);
  const [closed, setClosed] = useState(false);
  const [replaying, setReplaying] = useState(false);
  const [step, setStep] = useState(0);
  const w = (key: Parameters<typeof studioWord>[0]) => studioWord(key, lang);
  const open = replaying || (!seen && !closed);
  const current = TOUR_STEPS[step];
  const last = step === TOUR_STEPS.length - 1;

  function close() {
    markTourSeen();
    setClosed(true);
    setReplaying(false);
    setStep(0);
  }

  return (
    <>
      {open && (
        <section aria-label={w("tourLabel")} className="mb-4 rounded-xl border border-brand/40 bg-brand/5 p-4 text-sm">
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-ink">
              {w("tourLabel")} · {w("tourStep")} {step + 1}/{TOUR_STEPS.length}
            </p>
            <button type="button" onClick={close} aria-label={w("tourSkip")} className="text-muted hover:text-fg">
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 font-semibold">{w(current.title)}</p>
          <p className="mt-1 text-muted">{w(current.body)}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button type="button" className="tool-btn" onClick={() => onMode(current.mode)}>
              {w("tourShowMe")}
            </button>
            <span className="flex-1" />
            {step > 0 && (
              <button type="button" className="tool-btn" onClick={() => setStep(step - 1)}>
                {w("tourBack")}
              </button>
            )}
            {last ? (
              <button type="button" className="btn-primary min-h-10 px-4" onClick={close}>
                {w("tourDone")}
              </button>
            ) : (
              <button type="button" className="btn-primary min-h-10 px-4" onClick={() => setStep(step + 1)}>
                {w("tourNext")}
              </button>
            )}
            <button type="button" className="text-xs text-muted hover:text-fg" onClick={close}>
              {w("tourSkip")}
            </button>
          </div>
        </section>
      )}
      {!open && (
        <button
          type="button"
          onClick={() => {
            setStep(0);
            setReplaying(true);
          }}
          aria-label={w("tourReplay")}
          title={w("tourReplay")}
          className="mb-3 inline-flex items-center gap-1 text-xs text-muted hover:text-brand-ink"
        >
          <CircleHelp className="h-3.5 w-3.5" /> {w("tourLabel")}
        </button>
      )}
    </>
  );
}
