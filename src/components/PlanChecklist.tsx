"use client";

import { useSaved } from "@/components/useSaved";
import { FIRST_WEEK } from "@/lib/artist-lessons";
import { PLAN } from "@/lib/business-guides";
import { PLAN_HI } from "@/lib/hi/plan";
import { WORDS, type Lang } from "@/lib/i18n";

type Step = { weeks: string; title: string; tasks: { id: string; text: string }[] };

const NONE: string[] = [];

function list(key: string, steps: Step[]) {
  const all = steps.flatMap((p) => p.tasks.map((t) => t.id));
  return { key, steps, all, clean: (stored: unknown) => (Array.isArray(stored) ? all.filter((id) => stored.includes(id)) : NONE) };
}

const LISTS = { plan: list("gw-art-plan", PLAN), week: list("gw-art-week", FIRST_WEEK) };

export function PlanChecklist({ which = "plan", lang = "en" }: { which?: keyof typeof LISTS; lang?: Lang }) {
  const { key, steps, all: ALL, clean } = LISTS[which];
  const [done, save] = useSaved(key, NONE, clean);
  const say = (key: string, text: string) => (lang === "hi" ? (PLAN_HI[key] ?? text) : text);
  return (
    <div className="mt-5" data-testid="plan">
      <div className="text-sm font-medium text-fg" aria-live="polite">
        {WORDS[lang].done(done.length, ALL.length)}
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-fg/10">
        <div className="h-full rounded-full bg-brand" style={{ width: `${(done.length / ALL.length) * 100}%` }} />
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {steps.map((step) => (
          <fieldset key={step.weeks} className="card min-w-0 p-5">
            <legend className="sr-only">
              {say(step.weeks, step.weeks)}: {say(step.title, step.title)}
            </legend>
            <div data-say className="eyebrow">
              {say(step.weeks, step.weeks)}
            </div>
            <div data-say className="mt-1 font-display text-lg text-fg">
              {say(step.title, step.title)}
            </div>
            {step.tasks.map((t) => (
              <label key={t.id} className="mt-3 flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
                <input type="checkbox" className="mt-0.5 shrink-0 accent-brand" checked={done.includes(t.id)} onChange={(e) => save(e.target.checked ? [...done, t.id] : done.filter((id) => id !== t.id))} />
                <span data-say className={done.includes(t.id) ? "text-muted line-through" : "text-fg"}>
                  {say(t.id, t.text)}
                </span>
              </label>
            ))}
          </fieldset>
        ))}
      </div>
    </div>
  );
}
