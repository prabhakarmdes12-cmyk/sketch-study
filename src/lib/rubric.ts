import type { StudyRubric } from "@/db/schema";

export type RubricKey = keyof StudyRubric;

export const RUBRIC: { key: RubricKey; label: string; question: string }[] = [
  { key: "proportions", label: "Proportions", question: "Do the big measurements and tilts match?" },
  { key: "values", label: "Value / shadow shapes", question: "Do the light and shadow families stay separate?" },
  { key: "edges", label: "Edges", question: "Are soft, firm and lost edges where they should be?" },
  { key: "likeness", label: "Likeness / gesture", question: "Does it feel like this person, in this pose?" },
];

export const SCORE_WORDS = ["", "Way off", "Shaky", "Okay", "Solid", "Nailed it"];

/** Keeps known keys with whole scores 1–5; returns null when nothing was rated. */
export function cleanRubric(input: unknown): StudyRubric | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const raw = input as Record<string, unknown>;
  const out: StudyRubric = {};
  for (const { key } of RUBRIC) {
    const v = raw[key];
    if (typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= 5) out[key] = v;
  }
  return Object.keys(out).length ? out : null;
}

export function rubricAverage(r: StudyRubric | null | undefined): number | null {
  if (!r) return null;
  const scores = RUBRIC.map(({ key }) => r[key]).filter((v): v is number => typeof v === "number");
  return scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null;
}
