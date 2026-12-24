"use client";

import { useEffect, useRef, useState } from "react";
import { Headphones, Pause, Play, SkipBack, SkipForward, X } from "lucide-react";
import { WORDS, type Lang } from "@/lib/i18n";
import { RATES, Reader, type ReaderState } from "@/lib/reader";

const TROUBLE = { unsupported: "unsupported", "no-voice": "noVoice", failed: "failed" } as const;

/** Reads the element with id `target` aloud. `quiet` is for pages with a more important button. The controls stay at the bottom of the screen while it speaks. */
export function Listen({ target, lang = "en", quiet }: { target: string; lang?: Lang; quiet?: boolean }) {
  const t = WORDS[lang].listen;
  const reader = useRef<Reader>(null);
  const start = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<ReaderState>();
  useEffect(() => {
    const r = new Reader(lang, setState);
    reader.current = r;
    const leave = () => r.stop();
    window.addEventListener("pagehide", leave);
    return () => {
      window.removeEventListener("pagehide", leave);
      r.stop();
    };
  }, [lang]);

  const status = state?.status ?? "off";
  const playing = status === "playing";
  const trouble = status in TROUBLE ? t[TROUBLE[status as keyof typeof TROUBLE]] : "";
  return (
    <>
      <button
        ref={start}
        type="button"
        className={quiet ? "btn-outline" : "btn-primary"}
        onClick={() => {
          const page = document.getElementById(target);
          if (page) void reader.current?.start(page);
        }}
      >
        <Headphones className="h-5 w-5" /> {t.start}
      </button>
      <p role="status" className={trouble ? "order-last w-full text-sm text-fg" : "sr-only"}>
        {trouble}
      </p>
      {state && (playing || status === "paused") && (
        <section aria-label={t.player} className="fixed inset-x-0 bottom-0 z-50 border-t border-fg/15 bg-raised pb-[env(safe-area-inset-bottom)] text-fg shadow-[0_-8px_30px_rgba(0,0,0,0.18)]">
          <div className="h-1 bg-fg/10">
            <div className="h-full bg-brand" style={{ width: `${state.progress * 100}%` }} />
          </div>
          <div className="mx-auto flex max-w-shell flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2 sm:px-6">
            <p className="min-w-0 flex-1 basis-full truncate text-sm font-semibold sm:basis-0">{state.part}</p>
            <div className="flex items-center gap-1">
              <button type="button" className="btn-ghost w-11 px-0" aria-label={t.back} title={t.back} onClick={() => reader.current?.skip(-1)}>
                <SkipBack className="h-5 w-5" />
              </button>
              <button type="button" autoFocus className="btn-primary w-12 px-0" aria-label={playing ? t.pause : t.resume} title={playing ? t.pause : t.resume} onClick={() => (playing ? reader.current?.pause() : reader.current?.resume())}>
                {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </button>
              <button type="button" className="btn-ghost w-11 px-0" aria-label={t.next} title={t.next} onClick={() => reader.current?.skip(1)}>
                <SkipForward className="h-5 w-5" />
              </button>
            </div>
            <div className="ms-auto flex min-w-0 items-center gap-2 sm:ms-0">
              {state.voices.length > 1 && (
                <select className="field-sm hidden max-w-52 sm:block" aria-label={t.voice} value={state.voice} onChange={(e) => reader.current?.setVoice(e.target.value)}>
                  {state.voices.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name}
                    </option>
                  ))}
                </select>
              )}
              <select className="field-sm w-auto" aria-label={t.speed} value={state.rate} onChange={(e) => reader.current?.setRate(Number(e.target.value))}>
                {RATES.map((n) => (
                  <option key={n} value={n}>
                    {n}×
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="btn-ghost w-11 px-0"
                aria-label={t.stop}
                title={t.stop}
                onClick={() => {
                  reader.current?.stop();
                  start.current?.focus();
                }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
