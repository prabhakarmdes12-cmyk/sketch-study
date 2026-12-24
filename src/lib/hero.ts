import type { RefRow } from "@/db/schema";
import type { HeroSlide } from "@/components/HeroSlides";
import { analyzeColor, hexToRgb, rgbToLab } from "./colors";
import { isAiCredit } from "./taxonomy";

/** References whose finished study lines up with them. Positions are where to crop to 4:5, so the two faces meet. */
const PAIRS: [reference: string, study: string, medium: string, at?: string, studyAt?: string][] = [
  ["muse-vaidehi", "wash-edition-vaidehi", "Watercolor"],
  ["rembrandt-elder", "graphite-edition-rembrandt-elder", "Graphite", "object-[50%_40%]", "object-[50%_20%]"],
  ["muse-isolde", "graphite-edition-isolde", "Graphite"],
  ["muse-maren", "wash-edition-maren", "Watercolor"],
  ["muse-naina", "charcoal-edition-naina", "Charcoal", "object-[50%_45%]"],
  ["muse-padma", "wash-edition-padma", "Watercolor", "object-[50%_30%]"],
];

/** Photographs and a painting, for people who hide AI-generated pictures. */
const PHOTOS = ["rajasthan-rabari-red-turban", "ravi-varma-maharashtrian-lady", "uncommon-nappy-bctd", "amber-turban-portrait"];

const TOP = "object-[50%_20%]";

/** The strongest color that is neither very light nor very dark: the one worth mixing first. */
function mixOf(colors: string[]): HeroSlide["mix"] {
  const strength = (hex: string) => {
    const [L, a, b] = rgbToLab(hexToRgb(hex));
    return L > 25 && L < 75 ? Math.hypot(a, b) : -1;
  };
  const hex = [...colors].sort((a, b) => strength(b) - strength(a))[0] ?? "#6b4433";
  const { recipe, grade } = analyzeColor(hex);
  return { hex, pigments: recipe.pigments.join(" + "), grade };
}

export function heroSlides(rows: RefRow[]): HeroSlide[] {
  const bySlug = new Map(rows.map((r) => [r.slug, r]));
  const slide = (ref: RefRow, position = TOP): HeroSlide => ({
    slug: ref.slug,
    title: ref.title,
    credit: isAiCredit(ref.credit) ? "AI-generated reference" : (ref.credit ?? ""),
    reference: { src: ref.src, alt: ref.title, width: ref.width, height: ref.height, position },
    mix: mixOf(ref.palette),
  });
  const pairs = PAIRS.flatMap(([a, b, medium, at, studyAt]) => {
    const ref = bySlug.get(a);
    const study = bySlug.get(b);
    return ref && study ? [{ ...slide(ref, at), credit: "AI-generated reference and study", study: { src: study.src, alt: study.title, width: study.width, height: study.height, medium, position: studyAt ?? at ?? TOP } }] : [];
  });
  return pairs.length ? pairs : PHOTOS.flatMap((slug) => (bySlug.has(slug) ? [slide(bySlug.get(slug)!)] : []));
}
