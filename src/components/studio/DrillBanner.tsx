"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, GraduationCap } from "lucide-react";
import type { Drill } from "@/lib/drills";
import { RUBRIC } from "@/lib/rubric";

/** The brief for a running drill: goal, tickable steps and what it is judged on. */
export function DrillBanner({ drill }: { drill: Drill }) {
  const [done, setDone] = useState<number[]>([]);
  return (
    <details open className="card mb-4 border-brand/30 bg-brand/5 p-4">
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-1 [&::-webkit-details-marker]:hidden">
        <GraduationCap className="h-5 w-5 text-brand-ink" />
        <span className="font-display text-lg">Drill: {drill.title}</span>
        <span className="chip">{drill.minutes} min</span>
        <span className="chip">Trains {RUBRIC.find((r) => r.key === drill.focus)?.label.toLowerCase()}</span>
        <span className="ms-auto text-xs text-muted">
          {done.length}/{drill.steps.length} steps
        </span>
      </summary>
      <p className="mt-2 text-sm text-muted">{drill.why}</p>
      <ol className="mt-3 grid gap-2 md:grid-cols-2">
        {drill.steps.map((s, i) => {
          const on = done.includes(i);
          return (
            <li key={i}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setDone((d) => (on ? d.filter((x) => x !== i) : [...d, i]))}
                className="flex w-full gap-2.5 rounded-xl p-2 text-start text-sm hover:bg-surface-2"
              >
                <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${on ? "bg-brand text-white" : "bg-surface text-fg ring-1 ring-fg/15"}`}>
                  {on ? <Check className="h-3 w-3" /> : i + 1}
                </span>
                <span className={on ? "text-muted line-through" : "text-fg"}>{s}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <Link href={`/learn/drills/${drill.id}`} className="mt-2 inline-block text-xs font-semibold text-brand-ink hover:underline">
        Drill page and history →
      </Link>
    </details>
  );
}
