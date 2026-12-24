"use client";

import { useSaved } from "@/components/useSaved";
import { PLAN } from "@/lib/business-guides";

const NONE: string[] = [];
const ALL = PLAN.flatMap((p) => p.tasks.map((t) => t.id));
const clean = (stored: unknown) => (Array.isArray(stored) ? ALL.filter((id) => stored.includes(id)) : NONE);

export function PlanChecklist() {
  const [done, save] = useSaved("gw-art-plan", NONE, clean);
  return (
    <div className="mt-5" data-testid="plan">
      <div className="text-sm font-medium text-fg" aria-live="polite">
        {done.length} of {ALL.length} done
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-fg/10">
        <div className="h-full rounded-full bg-brand" style={{ width: `${(done.length / ALL.length) * 100}%` }} />
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {PLAN.map((step) => (
          <fieldset key={step.weeks} className="card min-w-0 p-5">
            <legend className="sr-only">
              {step.weeks}: {step.title}
            </legend>
            <div className="eyebrow">{step.weeks}</div>
            <div className="mt-1 font-display text-lg text-fg">{step.title}</div>
            {step.tasks.map((t) => (
              <label key={t.id} className="mt-3 flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
                <input type="checkbox" className="mt-0.5 shrink-0 accent-brand" checked={done.includes(t.id)} onChange={(e) => save(e.target.checked ? [...done, t.id] : done.filter((id) => id !== t.id))} />
                <span className={done.includes(t.id) ? "text-muted line-through" : "text-fg"}>{t.text}</span>
              </label>
            ))}
          </fieldset>
        ))}
      </div>
    </div>
  );
}
