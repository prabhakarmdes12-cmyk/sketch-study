// Server-side Wikimedia Commons search and exact-title verification.
// We never trust a user-supplied image URL: imports resolve an exact File title
// through the Commons API and check the license again before downloading.

type MetaValue = { value?: string };
type ImageInfo = {
  width?: number;
  height?: number;
  mime?: string;
  url?: string;
  thumburl?: string;
  descriptionurl?: string;
  extmetadata?: Record<string, MetaValue>;
};
type Page = { index?: number; title?: string; missing?: boolean; imageinfo?: ImageInfo[] };
type ApiResult = { error?: { code?: string; info?: string }; query?: { pages?: Page[] } };

const API = "https://commons.wikimedia.org/w/api.php";
const USER_AGENT = "GraphiteAndWash/1.0 (human-initiated art study search and import)";

export type CommonsItem = {
  title: string;
  name: string;
  artist: string;
  license: string;
  licenseUrl: string;
  pageUrl: string;
  thumbnailUrl: string;
  width: number;
  height: number;
  description: string;
  restrictions: string;
  attributionRequired: boolean;
};

type ResolvedCommonsItem = CommonsItem & { downloadUrl: string; originalUrl: string };

function decodeEntities(value: string): string {
  const named: Record<string, string> = {
    amp: "&",
    quot: '"',
    apos: "'",
    lt: "<",
    gt: ">",
    nbsp: " ",
    ndash: "–",
    mdash: "—",
    hellip: "…",
  };
  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, raw: string) => {
    if (raw.startsWith("#x") || raw.startsWith("#X")) {
      const cp = Number.parseInt(raw.slice(2), 16);
      return cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : match;
    }
    if (raw.startsWith("#")) {
      const cp = Number.parseInt(raw.slice(1), 10);
      return cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : match;
    }
    return named[raw.toLowerCase()] ?? " ";
  });
}

function plain(value: string | undefined, max = 240): string {
  return decodeEntities((value ?? "").replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function isSupportedCommonsLicense(value: string): boolean {
  const lic = value.trim();
  return /^(?:public domain(?:\b.*)?|cc0(?:\s+\d+(?:\.\d+)?)?|cc by(?:-sa)?(?:\s+\d+(?:\.\d+)?)?)$/i.test(lic);
}

function isWikimediaFileUrl(input: string | undefined): input is string {
  if (!input) return false;
  try {
    const url = new URL(input);
    return url.protocol === "https:" && ["upload.wikimedia.org", "thumb.wikimedia.org"].includes(url.hostname);
  } catch {
    return false;
  }
}

async function requestCommons(params: Record<string, string>): Promise<Page[]> {
  const url = new URL(API);
  Object.entries({
    action: "query",
    format: "json",
    formatversion: "2",
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
    ...params,
  }).forEach(([key, value]) => url.searchParams.set(key, value));
  const response = await fetch(url.toString(), {
    headers: { "User-Agent": USER_AGENT, "Api-User-Agent": USER_AGENT },
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error(`Commons returned ${response.status}. Please try again later.`);
  const result = (await response.json()) as ApiResult;
  if (result.error) {
    if (result.error.code?.includes("too-busy")) throw new Error("Commons search is busy. Try again, paste a specific Commons file URL, or upload a file instead.");
    throw new Error(plain(result.error.info ?? "Commons could not complete this request.", 180));
  }
  return result.query?.pages ?? [];
}

function toItem(page: Page): ResolvedCommonsItem | null {
  const info = page.imageinfo?.[0];
  if (!page.title?.startsWith("File:") || !info || page.missing) return null;
  if (!info.mime || !["image/jpeg", "image/png", "image/webp"].includes(info.mime)) return null;
  if ((info.width ?? 0) < 600 || (info.height ?? 0) < 600) return null;
  const meta = info.extmetadata ?? {};
  const license = plain(meta.LicenseShortName?.value, 80);
  if (!isSupportedCommonsLicense(license) || plain(meta.NonFree?.value, 10).toLowerCase() === "true") return null;
  const originalUrl = isWikimediaFileUrl(info.url) ? info.url : null;
  const downloadUrl = isWikimediaFileUrl(info.thumburl) ? info.thumburl : originalUrl;
  if (!downloadUrl || !originalUrl) return null;
  const pageUrl = info.descriptionurl?.startsWith("https://commons.wikimedia.org/wiki/File:")
    ? info.descriptionurl
    : `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replaceAll(" ", "_"))}`;
  const licenseUrl = meta.LicenseUrl?.value?.startsWith("https://") ? meta.LicenseUrl.value : "";
  const name = page.title.replace(/^File:/, "").replace(/\.(jpe?g|png|webp)$/i, "").replaceAll("_", " ").slice(0, 110);
  return {
    title: page.title,
    name,
    artist: plain(meta.Attribution?.value || meta.Artist?.value || "Wikimedia Commons contributor", 120),
    license,
    licenseUrl,
    pageUrl,
    thumbnailUrl: downloadUrl,
    originalUrl,
    downloadUrl,
    width: info.width ?? 0,
    height: info.height ?? 0,
    description: plain(meta.ImageDescription?.value, 260),
    restrictions: plain(meta.Restrictions?.value, 120),
    attributionRequired: plain(meta.AttributionRequired?.value, 10).toLowerCase() === "true",
  };
}

export function normalizeCommonsTitle(input: string): string {
  const trimmed = input.trim();
  let title = trimmed;
  if (/^https?:\/\//i.test(trimmed)) {
    const url = new URL(trimmed);
    if (url.protocol !== "https:" || url.hostname !== "commons.wikimedia.org" || !url.pathname.startsWith("/wiki/File:")) {
      throw new Error("Paste a Wikimedia Commons file page URL (commons.wikimedia.org/wiki/File:...).");
    }
    title = decodeURIComponent(url.pathname.slice("/wiki/".length)).replaceAll("_", " ");
  } else if (!trimmed.startsWith("File:")) {
    title = `File:${trimmed}`;
  }
  if (title.length < 8 || title.length > 260 || /[<>\r\n]/.test(title) || !/\.(?:jpe?g|png|webp)$/i.test(title)) {
    throw new Error("Use a Commons JPEG, PNG or WebP file page URL or exact File: name.");
  }
  return title;
}

export async function resolveCommonsImage(input: string): Promise<ResolvedCommonsItem> {
  const title = normalizeCommonsTitle(input);
  const pages = await requestCommons({ titles: title, iiurlwidth: "1400" });
  const item = pages.map(toItem).find((x): x is ResolvedCommonsItem => Boolean(x));
  if (!item) throw new Error("That file is unavailable, too small, or not clearly public domain / CC0 / CC BY / CC BY-SA. Try another Commons image.");
  return item;
}

export async function searchCommonsImages(query: string): Promise<CommonsItem[]> {
  const q = query.trim().slice(0, 90);
  if (q.length < 2) return [];
  const pages = await requestCommons({
    generator: "search",
    gsrnamespace: "6",
    gsrsearch: `${q} filetype:bitmap`,
    gsrlimit: "24",
    iiurlwidth: "480",
  });
  return pages
    .sort((a, b) => (a.index ?? 1000) - (b.index ?? 1000))
    .map(toItem)
    .filter((x): x is ResolvedCommonsItem => Boolean(x))
    .slice(0, 18)
    .map(({ downloadUrl: _downloadUrl, originalUrl: _originalUrl, ...item }) => item);
}

/** Fetches only a Commons-resolved file URL with a strict host and byte cap. */
export async function downloadCommonsImage(item: ResolvedCommonsItem): Promise<Buffer> {
  for (const url of [item.downloadUrl, item.originalUrl]) {
    if (!isWikimediaFileUrl(url)) continue;
    try {
      const response = await fetch(url, {
        headers: { "User-Agent": USER_AGENT, "Api-User-Agent": USER_AGENT },
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(25_000),
      });
      if (!response.ok || !response.body) continue;
      const declaredSize = Number(response.headers.get("content-length") ?? 0);
      if (declaredSize > 12_000_000) continue;
      const chunks: Uint8Array[] = [];
      const reader = response.body.getReader();
      let total = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.byteLength;
        if (total > 12_000_000) {
          await reader.cancel();
          throw new Error("Image exceeded the 12 MB import limit.");
        }
        chunks.push(value);
      }
      if (total > 0) return Buffer.concat(chunks.map((x) => Buffer.from(x)));
    } catch {
      // Wikimedia's thumbnail servers sometimes return 429; try the original.
    }
  }
  throw new Error("Commons could not deliver this image. Download it from Commons and use Add reference, or try later.");
}
