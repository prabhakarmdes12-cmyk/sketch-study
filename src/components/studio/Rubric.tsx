import type { StudyRubric } from "@/db/schema";
import { RUBRIC, SCORE_WORDS, type RubricKey } from "@/lib/rubric";
import { rubricLabel } from "@/lib/taxonomy-hi";

/** Quick-tap 1–5 for each line. Tapping the current score clears it, so every line stays optional. */
export function RubricInput({ value, onChange, criteria }: { value: StudyRubric; onChange: (next: StudyRubric) => void; criteria?: Partial<Record<RubricKey, string>> }) {
  return (
    <div className="space-y-2.5">
      {RUBRIC.map(({ key, label, question }) => {
        const score = value[key] ?? 0;
        return (
          <fieldset key={key}>
            <legend className="flex w-full items-baseline justify-between gap-2 text-xs">
              <span className="font-semibold text-fg">{label}</span>
              <span className="text-muted">{score ? SCORE_WORDS[score] : "Not rated"}</span>
            </legend>
            <p className="text-xs leading-snug text-muted">{criteria?.[key] ? `Aim: ${criteria[key]}` : question}</p>
            <div className="mt-1 grid grid-cols-5 gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={score === n}
                  aria-label={`${label}: ${n} of 5, ${SCORE_WORDS[n]}`}
                  onClick={() => onChange({ ...value, [key]: score === n ? undefined : n })}
                  className={`h-8 rounded-lg border text-xs font-semibold transition pointer-coarse:h-11 ${
                    score && n <= score ? "border-brand bg-brand text-white" : "border-fg/10 bg-surface text-muted hover:border-fg/30"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}

/** Read-only scores. Shows only the lines the student rated. */
export function RubricBars({ rubric, className = "", lang = "en" }: { rubric: StudyRubric; className?: string; lang?: "en" | "hi" }) {
  return (
    <dl className={`space-y-1 ${className}`}>
      {RUBRIC.filter(({ key }) => rubric[key]).map(({ key, label }) => (
        <div key={key} className="grid grid-cols-[1fr_64px_1rem] items-center gap-2 text-xs text-muted">
          <dt className="truncate">{rubricLabel(key, label, lang)}</dt>
          <dd className="h-1.5 overflow-hidden rounded-full bg-fg/10" aria-hidden>
            <div className="h-full rounded-full bg-amber" style={{ width: `${((rubric[key] ?? 0) / 5) * 100}%` }} />
          </dd>
          <dd className="text-end font-semibold text-fg">{rubric[key]}</dd>
        </div>
      ))}
    </dl>
  );
}
