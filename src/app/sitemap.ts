import type { MetadataRoute } from "next";
import { archiveSearch } from "@/lib/archive";
import { BUSINESS_PATH } from "@/lib/business-guides";
import { DRILLS } from "@/lib/drills";
import { GUIDES } from "@/lib/guides";
import { HINDI_PATHS, languagePaths } from "@/lib/hi";
import { hasImageFile } from "@/lib/ref-files";
import { seedRows } from "@/lib/seed-data";
import { absolute, landingPaths } from "@/lib/seo";

const xml = (s: string) => s.replace(/&/g, "&amp;");

/** No dates: the site doesn't record when a page last changed, and a made-up date is worse than none. */
export default function sitemap(): MetadataRoute.Sitemap {
  const refs = [...new Map(seedRows().filter(hasImageFile).map((r) => [r.slug, r])).values()];
  const pages = ["/", "/library", "/archive", "/practice", "/camera", "/learn", BUSINESS_PATH, "/masters", "/sources", "/candidates", ...GUIDES.map((g) => `/learn/${g.slug}`), ...DRILLS.map((d) => `/learn/drills/${d.id}`), ...landingPaths()];
  const languages = (path: string) => {
    const paths = languagePaths(path);
    return paths && { alternates: { languages: Object.fromEntries(Object.entries(paths).map(([lang, p]) => [lang, absolute(p)])) } };
  };
  return [
    ...pages.map((path) => ({ url: xml(absolute(path)), ...languages(path) })),
    ...HINDI_PATHS.map((path) => ({ url: absolute(`/hi${path}`), ...languages(path) })),
    ...refs.map((r) => ({ url: absolute(`/library/${r.slug}`), images: [absolute(r.src)] })),
    // Works the museum describes. The rest have only a title, so they are left for crawlers to find.
    ...archiveSearch({}).filter((r) => r.description).map((r) => ({ url: absolute(`/library/${r.slug}`) })),
  ];
}
