import type { Metadata } from "next";
import type { RefRow } from "@/db/schema";
import { archiveFilters, archiveMaker, archivePage, archiveQuery, describeArchive } from "./archive";
import { ARCHIVE_KINDS, ARCHIVE_PERIODS, ARCHIVE_REGIONS, MUSEUMS, previewSrc } from "./archive-types";
import { ARCHIVE_SHORTCUTS, COLLECTIONS } from "./collections";
import { languagePaths, localPath } from "./hi";
import type { Lang } from "./i18n";
import { AGE_GROUPS, ANGLES, CATEGORIES, DIFFICULTIES, GENDERS, LIGHTINGS, MEDIUMS, SHOTS, isAiCredit, isOption, labelFor, type Option } from "./taxonomy";

/**
 * What search engines and link previews read: titles, descriptions, preferred addresses, share
 * pictures and structured data. Set SITE_URL when the site moves to its own domain.
 */
export const SITE_NAME = "Graphite & Wash by Prabhakar's Perspective";
export const SITE_URL = (process.env.SITE_URL || "https://sketch-study-one.vercel.app").replace(/\/+$/, "");
export const SITE_DESCRIPTION =
  "Face, figure and hand references for pencil and watercolor artists, with Loomis head guides, value tools, timed practice and thousands of museum portraits to draw.";

export const absolute = (path: string) => (/^https?:/.test(path) ? path : `${SITE_URL}${path}`);

/** Cuts at a word, so a description fits in a search result. */
export function clip(text: string, max = 155): string {
  const s = text.replace(/\s+/g, " ").trim();
  if (s.length <= max) return s;
  return `${s.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[\s,;:.–-]+$/, "")}…`;
}

const SHARE_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Graphite & Wash by Prabhakar's Perspective. A portrait of a woman in a red head wrap, beside the same portrait reduced to three values.",
};

type PageMeta = { title: string; description: string; path: string; image?: { url: string; width?: number; height?: number; alt: string }; type?: "website" | "article"; index?: boolean; lang?: Lang };

/** Everything one page tells search engines. `path` is the English address. A page kept out of search names no preferred address. */
export function pageMeta({ title, description: text, path: plain, image = SHARE_IMAGE, type = "website", index = true, lang = "en" }: PageMeta): Metadata {
  const path = localPath(plain, lang);
  const description = clip(text, 165);
  return {
    title,
    description,
    ...(index ? { alternates: { canonical: path, languages: languagePaths(plain) } } : { robots: { index: false, follow: true } }),
    openGraph: { type, siteName: SITE_NAME, locale: lang === "hi" ? "hi_IN" : "en_US", title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

// ---------- Filtered lists ----------

type Query = Record<string, string | string[] | undefined>;
export type Landing = { title: string; heading?: string; description: string; path: string; index: boolean };

const LIBRARY_NAMES: Record<string, string> = {
  face: "Face & portrait drawing references",
  figure: "Figure & pose drawing references",
  turnaround: "Character turnaround sheets",
  hands: "Hand drawing references",
  setting: "Background & setting references",
  front: "Front view head references",
  "three-quarter": "Three-quarter view references",
  profile: "Profile view references",
  "lost-profile": "Lost profile references",
  multi: "Multiple view references",
  woman: "Female drawing references",
  man: "Male drawing references",
  child: "Children & teens: drawing references",
  "young-adult": "Young adult drawing references",
  adult: "Adult drawing references",
  senior: "Older people: drawing references",
};

const LIBRARY_FACETS: Record<string, Option[]> = { category: CATEGORIES, angle: ANGLES, lighting: LIGHTINGS, shot: SHOTS, gender: GENDERS, ageGroup: AGE_GROUPS, difficulty: DIFFICULTIES, medium: MEDIUMS };
const LIBRARY: Landing = {
  title: "Face, figure & hand drawing references",
  description: "Portrait, figure and hand references sorted by head angle, lighting and difficulty. Open any one with a grid, value filters, head guides and watercolor mixes.",
  path: "/library",
  index: true,
};

/** One filter, or one collection, makes a page worth finding. Free searches and mixes of filters don't. */
export function libraryLanding(query: Query): Landing {
  const used = Object.entries(LIBRARY_FACETS).filter(([key, options]) => isOption(options, query[key]));
  const q = typeof query.q === "string" ? query.q.trim() : "";
  const extra = Boolean(q || query.favorites === "1" || query.sort === "newest" || query.sort === "difficulty");
  if (!used.length && !extra) return LIBRARY;
  const collection = COLLECTIONS.find(([, tag]) => tag === q);
  if (!used.length && collection && !query.favorites && !query.sort) {
    const heading = `${collection[0]}: drawing references`;
    return { title: heading, heading, description: clip(`${collection[0]}: a set of references to draw in pencil or watercolor. Study each one with a grid, value filters, head guides and a timer.`), path: `/library?q=${q}`, index: true };
  }
  if (used.length === 1 && !extra) {
    const [key, options] = used[0];
    const value = query[key] as string;
    const option = options.find((o) => o.value === value)!;
    const heading = LIBRARY_NAMES[value] ?? `${option.label}${key === "lighting" && !/light$/i.test(option.label) ? " light" : ""} drawing references`;
    return { title: heading, heading, description: clip(`${heading} for artists. ${option.description ? `${option.description} ` : ""}Study each one with a grid, value filters, head guides and a timer.`), path: `/library?${key}=${value}`, index: true };
  }
  return { ...LIBRARY, index: false };
}

const ARCHIVE: Landing = {
  title: "Museum portraits to draw",
  description: "Over 10,000 open access portraits and figures from the National Gallery of Art, the Met and Cleveland, sorted by head angle, region and period. Free to draw and share.",
  path: "/archive",
  index: true,
};

export function archiveLanding(query: Query): Landing {
  const filters = archiveQuery(query);
  const wanted = Math.floor(Number(query.page)) || 1;
  const { total, page } = archivePage(archiveFilters(filters), wanted, ARCHIVE_PER_PAGE);
  const path = `/archive${filters.size || page > 1 ? `?${[filters.toString(), page > 1 && `page=${page}`].filter(Boolean).join("&")}` : ""}`;
  const onPage = page > 1 ? `, page ${page}` : "";
  if (!filters.size) return { ...ARCHIVE, title: `${ARCHIVE.title}${onPage}`, path };
  const shortcut = ARCHIVE_SHORTCUTS.find(([, q]) => archiveQuery(Object.fromEntries(new URLSearchParams(q))).toString() === filters.toString());
  const single = filters.size === 1 && !filters.has("q");
  const heading = shortcut?.[0] ?? describeArchive(filters);
  return {
    title: `${heading}: museum art to draw${onPage}`,
    heading: shortcut || single ? heading : undefined,
    description: clip(`${heading}: ${total.toLocaleString("en")} open access works from the National Gallery of Art, the Met and Cleveland to study and draw, with a grid, value tools and a timer.`),
    path,
    index: total > 0 && Boolean(shortcut || single),
  };
}

export const ARCHIVE_PER_PAGE = 40;

/** Addresses of every list page worth finding, for the sitemap. */
export function landingPaths(): string[] {
  const one = (base: string, key: string, options: Option[]) => options.map((o) => `${base}?${key}=${o.value}`);
  const archive = [
    ...one("/archive", "kind", ARCHIVE_KINDS),
    ...one("/archive", "angle", ANGLES.filter((a) => a.value !== "multi")),
    ...one("/archive", "region", ARCHIVE_REGIONS),
    ...one("/archive", "period", ARCHIVE_PERIODS),
    ...one("/archive", "museum", MUSEUMS),
    ...ARCHIVE_SHORTCUTS.map(([, q]) => `/archive?${archiveQuery(Object.fromEntries(new URLSearchParams(q)))}`),
  ];
  return [
    ...["category", "angle", "lighting", "gender", "ageGroup", "shot"].flatMap((key) => one("/library", key, LIBRARY_FACETS[key])),
    ...COLLECTIONS.map(([, tag]) => `/library?q=${tag}`),
    ...new Set(archive),
  ];
}

// ---------- One reference ----------

const ARTIST_UNKNOWN = /^(un(known|identified)|anonymous)|\b(century|painter|artist|school|workshop)\b/i;
/** The named artist of a museum work. Empty for "Unknown artist", "German 15th Century" and the like. */
function artistOf(ref: RefRow): string {
  const who = ref.source === "archive" ? archiveMaker(ref.slug).artist : "";
  return ARTIST_UNKNOWN.test(who) ? "" : who;
}

const angleWords = (ref: Pick<RefRow, "angle">) => (ref.angle && ref.angle !== "multi" ? labelFor(ANGLES, ref.angle).toLowerCase() : "");

export function referenceMeta(ref: RefRow): Metadata {
  const museum = ref.source === "archive";
  const artist = artistOf(ref);
  const angle = angleWords(ref);
  const kind = { face: "portrait", figure: "figure", hands: "hand", setting: "background", turnaround: "turnaround" }[ref.category] ?? "drawing";
  const date = museum ? archiveMaker(ref.slug).date : "";
  const name = clip(ref.title, 56) + (artist ? ` by ${clip(artist, 30)}` : "") + (date && date.length <= 10 ? ` (${date})` : "");
  const title = museum ? `${name}${angle ? `, ${angle} view` : ""}` : `${name}: ${angle ? `${angle} ` : ""}${kind} reference`;
  const made = museum ? ref.credit.split(" · ").slice(0, -1).join(", ") : "";
  const description = clip(ref.description || `${ref.title}. ${made}. Draw it with a grid, value tools and a timer.`);
  // Other photographs of one sculpture are the same work, so they all name its main page.
  const main = museum ? ref.slug.replace(/^(nga-\d+)-\d$/, "$1") : ref.slug;
  const image = { url: previewSrc(ref.src), ...(museum ? {} : { width: ref.width, height: ref.height }), alt: altFor(ref) };
  const meta = pageMeta({ title, description, path: `/library/${main}`, image, index: ref.source !== "upload" });
  // A long title is cut in search results, so it goes without the site's name.
  return title.length > 50 ? { ...meta, title: { absolute: title } } : meta;
}

/** What a picture shows, for people who can't see it and for picture search. */
export function altFor(ref: Pick<RefRow, "title" | "description">): string {
  return ref.description ? clip(ref.description, 140) : ref.title;
}

/** The licence page for a credit line. Empty when the credit doesn't name one clear licence. */
export function licenseUrl(credit: string): string | undefined {
  if (isAiCredit(credit)) return undefined;
  if (/Pexels/.test(credit)) return "https://www.pexels.com/license/";
  if (/Pixabay/.test(credit)) return "https://pixabay.com/service/license-summary/";
  if (/CC0/.test(credit)) return "https://creativecommons.org/publicdomain/zero/1.0/";
  const cc = /CC (BY(?:-SA)?) (\d\.\d)/.exec(credit);
  if (cc) return `https://creativecommons.org/licenses/${cc[1].toLowerCase()}/${cc[2]}/`;
  if (/public domain(?! \()/i.test(credit)) return "https://creativecommons.org/publicdomain/mark/1.0/";
  return undefined;
}

// ---------- Structured data (schema.org) ----------

type Thing = Record<string, unknown>;
const PUBLISHER = { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL, logo: absolute("/icon-512.png") };

export function breadcrumbs(...trail: [name: string, path: string][]): Thing {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ...trail].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: absolute(path) })),
  };
}

export const siteData = (): Thing[] => [
  PUBLISHER,
  { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL, description: SITE_DESCRIPTION, inLanguage: "en", publisher: { "@id": PUBLISHER["@id"] } },
  {
    "@type": "WebApplication",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    image: absolute(SHARE_IMAGE.url),
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    featureList: ["Loomis head guide lines", "Value and squint filters", "Grids and measuring tools", "Timed drawing sessions", "Study journal", "Museum portrait search"],
  },
];

export const listData = (page: Landing, parent: [string, string]): Thing[] => [
  { "@type": "CollectionPage", name: page.title, description: page.description, url: absolute(page.path), isPartOf: { "@id": `${SITE_URL}/#website` } },
  breadcrumbs(parent, ...(page.heading ? [[page.heading, page.path] as [string, string]] : [])),
];

export function referenceData(ref: RefRow): Thing[] {
  if (ref.source === "upload") return [];
  const museum = ref.source === "archive";
  const path = `/library/${ref.slug}`;
  const license = licenseUrl(ref.credit);
  const picture = {
    "@type": "ImageObject",
    // Museum pictures are named at the museum's own address, so search engines fetch them from there.
    contentUrl: absolute(previewSrc(ref.src)),
    ...(museum ? {} : { width: ref.width, height: ref.height }),
    name: ref.title,
    description: altFor(ref),
    creditText: ref.credit,
    ...(license && { license }),
    ...(license && ref.creditUrl && { acquireLicensePage: ref.creditUrl }),
    ...(isAiCredit(ref.credit) && { digitalSourceType: "https://schema.org/TrainedAlgorithmicMediaDigitalSource" }),
  };
  const trail = breadcrumbs(museum ? ["Museum archive", "/archive"] : ["Library", "/library"], [ref.title, path]);
  if (!museum) return [{ ...picture, url: absolute(path), representativeOfPage: true }, trail];
  const artist = artistOf(ref);
  const [, medium] = ref.credit.split(" · ");
  return [
    {
      "@type": "VisualArtwork",
      name: ref.title,
      ...(ref.description && { description: ref.description }),
      ...(artist && { creator: { "@type": "Person", name: artist } }),
      ...(ref.credit.split(" · ").length > 3 && { artMedium: medium }),
      url: absolute(path),
      image: picture,
      license,
      isAccessibleForFree: true,
      ...(ref.creditUrl && { sameAs: ref.creditUrl }),
    },
    trail,
  ];
}

export function lessonData(lesson: { title: string; summary: string; minutes: number }, path: string, kind: "Guide" | "Drill", lang: Lang = "en"): Thing[] {
  return [
    {
      "@type": kind === "Guide" ? ["Article", "LearningResource"] : "LearningResource",
      ...(kind === "Guide" ? { headline: clip(lesson.title, 110) } : {}),
      name: lesson.title,
      description: lesson.summary,
      url: absolute(path),
      image: absolute(SHARE_IMAGE.url),
      learningResourceType: kind,
      timeRequired: `PT${lesson.minutes}M`,
      inLanguage: lang,
      isAccessibleForFree: true,
      author: { "@id": PUBLISHER["@id"], "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      publisher: PUBLISHER,
    },
    breadcrumbs(["Learn", "/learn"], [lesson.title, path]),
  ];
}
