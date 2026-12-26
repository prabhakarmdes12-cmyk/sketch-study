import { DRILLS } from "./drills";
import { RUBRIC, type RubricKey } from "./rubric";
import { ANGLES, CATEGORIES, LIGHTINGS, labelFor, type Option } from "./taxonomy";
import { optionText, rubricLabel } from "./taxonomy-hi";

type Lang = "en" | "hi";
const pluralHi = (n: number) => `${n} अभ्यास`;

// Pure, client-safe reasoning about what a student should practice next.

export type Dimension = "angle" | "lighting" | "category";
export type Exposure = { category: string; angle: string; lighting: string; studies: number; poses: number; rated: number; ratingSum: number };
export type Practiced = { studies: number; poses: number; rated: number; average: number | null };
export type PracticeProfile = Record<Dimension, Record<string, Practiced>>;
type Subject = Record<Dimension, string>;

const DIMENSIONS: { key: Dimension; options: Option[]; weight: number }[] = [
  { key: "angle", options: ANGLES, weight: 0.4 },
  { key: "lighting", options: LIGHTINGS, weight: 0.35 },
  { key: "category", options: CATEGORIES, weight: 0.25 },
];

/** Multi-view sheets are a format and settings have no sitter, so neither counts as a gap. */
const NOT_A_SKILL = new Set(["multi", "turnaround", "setting"]);
const NONE: Practiced = { studies: 0, poses: 0, rated: 0, average: null };

export function buildProfile(rows: Exposure[]): PracticeProfile {
  const profile: PracticeProfile = { angle: {}, lighting: {}, category: {} };
  const sums = new Map<Practiced, number>();
  for (const row of rows) {
    for (const { key } of DIMENSIONS) {
      const p = (profile[key][row[key]] ??= { ...NONE });
      p.studies += row.studies;
      p.poses += row.poses;
      p.rated += row.rated;
      sums.set(p, (sums.get(p) ?? 0) + row.ratingSum);
      p.average = p.rated ? (sums.get(p) ?? 0) / p.rated : null;
    }
  }
  return profile;
}

/** 0–1: high for things rarely drawn or rated low. A quick timed pose counts as a quarter study. */
function need(p: Practiced = NONE): number {
  const rarity = 1 / (1 + p.studies + p.poses * 0.25);
  const weakness = p.average === null ? 0.5 : (5 - p.average) / 4;
  return rarity * 0.6 + weakness * 0.4;
}

export function needForSubject(r: Subject, profile: PracticeProfile): number {
  return DIMENSIONS.reduce((sum, d) => sum + d.weight * need(profile[d.key][r[d.key]]), 0);
}

/**
 * Weighted shuffle: weak subjects come up first most of the time, but the order still
 * varies between sessions so the queue never becomes a fixed list.
 */
export function orderByNeed<T extends Subject>(refs: T[], profile: PracticeProfile, random: () => number = Math.random): T[] {
  return refs
    .map((r) => ({ r, key: Math.pow(random(), 1 / Math.pow(Math.max(0.05, needForSubject(r, profile)), 4)) }))
    .sort((a, b) => b.key - a.key)
    .map((x) => x.r);
}

export type WeakSpot = { dimension: Dimension; value: string; label: string; reason: string };

function describe(p: Practiced): string {
  if (!p.studies && !p.poses) return "not drawn yet";
  if (!p.studies) return `${p.poses} quick pose${p.poses === 1 ? "" : "s"}, no studies`;
  const count = `${p.studies} ${p.studies === 1 ? "study" : "studies"}`;
  return p.average !== null && p.average < 3.5 ? `rated ${p.average.toFixed(1)}/5 over ${count}` : `only ${count}`;
}

/** The subjects the queue will favor, limited to what the library can actually offer. */
export function weakSpots(profile: PracticeProfile, available: Subject[], limit = 4): WeakSpot[] {
  return DIMENSIONS.flatMap(({ key, options, weight }) => {
    const present = new Set(available.map((r) => r[key]));
    return options
      .filter((o) => present.has(o.value) && !NOT_A_SKILL.has(o.value))
      .map((o) => {
        const p = profile[key][o.value] ?? NONE;
        return { spot: { dimension: key, value: o.value, label: o.label, reason: describe(p) }, score: need(p) * weight };
      });
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.spot);
}

export type Insight = { id: string; title: string; detail: string; href: string; action: string };

const plural = (n: number) => `${n} ${n === 1 ? "study" : "studies"}`;

/** "12 front studies but only 1 profile": the biggest imbalance in one dimension. */
function balanceInsight(dimension: "angle" | "lighting", options: Option[], profile: PracticeProfile, available: Subject[], lang: Lang): Insight | null {
  const present = new Set(available.map((r) => r[dimension]));
  const counts = options
    .filter((o) => present.has(o.value) && !NOT_A_SKILL.has(o.value))
    .map((o) => ({ ...o, p: profile[dimension][o.value] ?? NONE }));
  if (counts.length < 2) return null;
  const top = counts.reduce((a, b) => (b.p.studies > a.p.studies ? b : a));
  const low = counts.reduce((a, b) => (b.p.studies + b.p.poses * 0.25 < a.p.studies + a.p.poses * 0.25 ? b : a));
  if (top.p.studies < 3 || top.p.studies < (low.p.studies + 1) * 2) return null;
  const noun = dimension === "angle" ? "view" : "light";
  const name = (label: string) => (label.toLowerCase().endsWith("light") ? label.toLowerCase() : `${label.toLowerCase()} ${noun}`);
  return {
    id: `${dimension}-balance`,
    title: lang === "hi" ? `${optionText(dimension, low.value, labelFor(options, low.value), "hi")} में आपकी कमी है` : `${labelFor(options, low.value)} is your gap`,
    detail: lang === "hi"
      ? `आपने ${optionText(dimension, top.value, top.label, "hi")} पर ${pluralHi(top.p.studies)} दर्ज किए हैं, लेकिन ${optionText(dimension, low.value, low.label, "hi")} पर ${low.p.studies ? `केवल ${low.p.studies}` : "कोई नहीं"}।`
      : `You’ve logged ${plural(top.p.studies)} in ${name(top.label)} but ${low.p.studies ? `only ${low.p.studies}` : "none"} in ${name(low.label)}. ${low.description ?? ""}`.trim(),
    href: `/practice?${dimension}=${low.value}`,
    action: lang === "hi" ? "अभी इस पर अभ्यास करें" : "Practice this now",
  };
}

export function buildInsights(profile: PracticeProfile, trends: { key: RubricKey; count: number; average: number; change: number | null }[], available: Subject[], lang: Lang = "en"): Insight[] {
  const out: (Insight | null)[] = [balanceInsight("angle", ANGLES, profile, available, lang), balanceInsight("lighting", LIGHTINGS, profile, available, lang)];

  const rated = trends.filter((t) => t.count >= 3).sort((a, b) => a.average - b.average);
  const weakest = rated[0];
  if (weakest && weakest.average < 4) {
    const info = RUBRIC.find((r) => r.key === weakest.key);
    const drill = DRILLS.find((d) => d.focus === weakest.key);
    if (info && drill) {
      out.push({
        id: "rubric-weakest",
        title: lang === "hi" ? `${rubricLabel(info.key, info.label, "hi")} पर सबसे ज़्यादा काम चाहिए` : `${info.label} need${info.key === "likeness" ? "s" : ""} the most work`,
        detail: lang === "hi"
          ? `आपका औसत ${weakest.average.toFixed(1)}/5 है ${pluralHi(weakest.count)} में। “${drill.title}” इसी पर ${drill.minutes} मिनट में अभ्यास कराता है।`
          : `You average ${weakest.average.toFixed(1)}/5 over ${plural(weakest.count)}. “${drill.title}” trains exactly this in ${drill.minutes} minutes.`,
        href: `/learn/drills/${drill.id}`,
        action: lang === "hi" ? "अभ्यास खोलें" : "Open the drill",
      });
    }
  }

  const low = (["angle", "lighting"] as const)
    .flatMap((key) => Object.entries(profile[key]).map(([value, p]) => ({ key, value, p })))
    .filter((x) => x.p.rated >= 2 && (x.p.average ?? 5) < 3 && !NOT_A_SKILL.has(x.value) && available.some((r) => r[x.key] === x.value))
    .sort((a, b) => (a.p.average ?? 5) - (b.p.average ?? 5))[0];
  if (low && !out.some((i) => i?.href.endsWith(`=${low.value}`))) {
    const label = labelFor(low.key === "angle" ? ANGLES : LIGHTINGS, low.value);
    out.push({
      id: "lowest-rated",
      title: lang === "hi" ? `${optionText(low.key, low.value, label, "hi")} में आपको कठिनाई होती है` : `${label} is where you struggle`,
      detail: lang === "hi"
        ? `वहाँ आपके ${low.p.rated} अभ्यासों का औसत ${(low.p.average ?? 0).toFixed(1)}/5 है। कुछ छोटे दोहराव एक लंबे टुकड़े से ज़्यादा मदद करेंगे।`
        : `Your ${plural(low.p.rated)} there average ${(low.p.average ?? 0).toFixed(1)}/5. A few short repeats will help more than one long piece.`,
      href: `/practice?${low.key}=${low.value}`,
      action: lang === "hi" ? "अभी इस पर अभ्यास करें" : "Practice this now",
    });
  }
  return out.filter((i): i is Insight => i !== null);
}
