import { BUSINESS_PATH } from "../business-guides";
import { getGuide, type Guide } from "../guides";
import type { GuideWords, Lang } from "../i18n";
import { BUSINESS_HI } from "./business";
import { LESSONS_HI } from "./lessons";

const WORDS_HI: Record<string, GuideWords> = { ...BUSINESS_HI, ...LESSONS_HI };

export const HINDI_SLUGS = Object.keys(WORDS_HI);
/** Plain addresses that also exist under /hi. */
export const HINDI_PATHS = [BUSINESS_PATH, ...HINDI_SLUGS.map((s) => `/learn/${s}`)];

const isHindi = new Set(HINDI_PATHS);

/** The address in this language, or the English one when there is no translation. */
export const localPath = (path: string, lang: Lang) => (lang === "hi" && isHindi.has(path) ? `/hi${path}` : path);

/** For <link rel="alternate" hreflang>. */
export const languagePaths = (path: string) => (isHindi.has(path) ? { en: path, hi: `/hi${path}`, "x-default": path } : undefined);

/** Lays the Hindi words over the English guide, and stops the build if a line is missing or left over. */
function translate(g: Guide, w: GuideWords): Guide {
  const same = <T>(where: string, a: T[] | undefined, b: unknown[] | undefined) => {
    if (a?.length !== b?.length) throw new Error(`Hindi words for ${g.slug} don't match the English: ${where} has ${b?.length ?? 0} lines, expected ${a?.length ?? 0}`);
    return a;
  };
  same("short", g.short, w.short);
  same("sections", g.sections, w.sections);
  return {
    ...g,
    title: w.title,
    summary: w.summary,
    short: w.short,
    practice: same("practice", g.practice, w.practice)!.map((p, i) => ({ ...p, label: w.practice[i] })),
    sources: same("sources", g.sources, w.sources)?.map((s, i) => ({ ...s, label: w.sources![i] })),
    sections: g.sections.map((s, i) => {
      const t = w.sections[i];
      const at = `section ${i + 1}`;
      for (const key of ["body", "steps", "bullets", "scripts"] as const) same<unknown>(`${at} ${key}`, s[key], t[key]);
      same(`${at} table`, s.table?.rows, t.table?.rows);
      s.table?.rows.forEach((row, r) => same(`${at} row ${r + 1}`, row, t.table!.rows[r]));
      same(`${at} table head`, s.table?.head, t.table?.head);
      if (!s.tip !== !t.tip || !s.artist !== !t.artist) throw new Error(`Hindi words for ${g.slug}, ${at}: tip or artist doesn't match`);
      return { ...s, ...t, artist: s.artist && { ...s.artist, ...t.artist } };
    }),
  };
}

const guides = new Map(HINDI_SLUGS.map((slug) => [slug, translate(getGuide(slug)!, WORDS_HI[slug])]));

export const guideIn = (slug: string, lang: Lang) => (lang === "hi" ? guides.get(slug) : getGuide(slug));
