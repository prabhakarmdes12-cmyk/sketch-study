import type { StudyRubric } from "@/db/schema";
import { RUBRIC, type RubricKey } from "./rubric";

// Pure sums behind the journal, shared by the database and browser stores.

export type RubricTrend = { key: RubricKey; count: number; average: number; /** Last 5 scores minus everything before. */ change: number | null };

export function rubricTrends(rated: { rubric: StudyRubric | null; at: Date }[]): RubricTrend[] {
  const rows = [...rated].sort((a, b) => b.at.getTime() - a.at.getTime());
  const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;
  return RUBRIC.map(({ key }) => {
    const scores = rows.map((r) => r.rubric?.[key]).filter((v): v is number => typeof v === "number");
    const recent = scores.slice(0, 5);
    const earlier = scores.slice(5);
    return { key, count: scores.length, average: scores.length ? mean(scores) : 0, change: earlier.length ? mean(recent) - mean(earlier) : null };
  });
}

function utcDay(offset = 0): string {
  const d = new Date(Date.now() - offset * 86_400_000);
  return d.toISOString().slice(0, 10);
}

/** Current streak and the last four weeks, from practice seconds keyed by UTC day. */
export function summarizeDays(dayMap: Map<string, number>) {
  let streak = 0;
  let offset = dayMap.has(utcDay(0)) ? 0 : 1;
  while (dayMap.has(utcDay(offset))) {
    streak++;
    offset++;
  }
  const last28 = Array.from({ length: 28 }, (_, i) => {
    const day = utcDay(27 - i);
    return { day, sec: dayMap.get(day) ?? 0 };
  });
  return { streak, last28 };
}
