"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { CircleCheck, Clock } from "lucide-react";
import { currentDay, parseDone, readFoundationRaw, subscribeFoundation, syncFoundation, writeDone } from "@/lib/foundation-progress";
import type { TrackCard } from "@/lib/foundation-track";

type Props = { days: TrackCard[]; variant: "today" | "checklist"; length?: number };

/** The 30-day track: one "today" card for the home page, or the full checklist for /learn. */
export function FoundationTrack({ days, variant, length = 30 }: Props) {
  // Until the browser answers, nothing is marked done; the server renders the same empty state.
  const raw = useSyncExternalStore(subscribeFoundation, readFoundationRaw, () => null);
  const done = parseDone(raw, length);
  const today = currentDay(done, length);
  const toggle = (day: number) => writeDone(done.includes(day) ? done.filter((d) => d !== day) : [...done, day]);

  // Pull progress from the database when one is set up; without it this does nothing.
  useEffect(() => {
    void syncFoundation();
  }, []);

  if (variant === "today") {
    const card = days.find((d) => d.day === today);
    if (!card) return null;
    const finished = done.length === length;
    return (
      <div className="card flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="eyebrow">Today&apos;s step in the 30-day track</p>
          <h2 className="mt-2 font-display text-2xl">
            Day {card.day} of {length}: {card.title}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {card.goal} · {card.timed ? "Timed session" : `${card.mode}, ${card.minutes} min`}
          </p>
          <p className="mt-2 text-xs text-muted">
            {done.length} of {length} done
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={card.href} className="btn-primary min-h-11">
            {finished ? "Review the track" : "Start today"}
          </Link>
          {!finished && (
            <button type="button" className="btn-ghost min-h-11" onClick={() => toggle(card.day)}>
              <CircleCheck className="h-4 w-4" /> Mark day {card.day} done
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <ol className="space-y-2">
      {days.map((d, i) => {
        const isDone = done.includes(d.day);
        const showPhase = i === 0 || days[i - 1].phase !== d.phase;
        return (
          <li key={d.day}>
            {showPhase && <p className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wide text-muted first:mt-0">{d.phase}</p>}
            <div className={`card flex items-center gap-3 p-3 ${d.day === today ? "ring-2 ring-brand/50" : ""}`}>
              <button
                type="button"
                aria-pressed={isDone}
                aria-label={`Day ${d.day} done`}
                onClick={() => toggle(d.day)}
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 text-sm font-semibold tabular-nums ${isDone ? "border-success bg-success text-white" : "border-fg/20"}`}
              >
                {isDone ? <CircleCheck className="h-4 w-4" /> : d.day}
              </button>
              <div className="min-w-0 flex-1">
                <Link href={d.href} className="font-medium hover:underline">
                  {d.title}
                </Link>
                <p className="truncate text-xs text-muted">{d.goal}</p>
              </div>
              <span className="hidden shrink-0 items-center gap-1 text-xs text-muted sm:flex">
                <Clock className="h-3.5 w-3.5" /> {d.timed ? "Timed" : `${d.minutes} min · ${d.mode}`}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
