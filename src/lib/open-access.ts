// Server-side Open Access gallery adapters. User input is an API id, never an
// arbitrary image URL. Each import is resolved again before its bytes are fetched.

export type GalleryProvider = "openverse" | "artic";

export type MuseumItem = {
  id: string;
  provider: GalleryProvider;
  name: string;
  artist: string;
  license: string;
  licenseUrl: string;
  pageUrl: string;
  thumbnailUrl: string;
  width: number;
  height: number;
  description: string;
  source: string;
  date?: string;
};

type ResolvedMuseumItem = MuseumItem & { downloadUrl: string };
type UnknownRecord = Record<string, unknown>;

const UA = "GraphiteAndWash/1.0 (human-initiated open-access art study)";
const MAX_BYTES = 12_000_000;

function text(value: unknown, max = 240): string {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";
}

function https(value: unknown): string | null {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

async function json<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: { "User-Agent": UA, "AIC-User-Agent": UA },
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(25_000),
  });
  if (!response.ok) throw new Error(`Gallery returned HTTP ${response.status}. Please try again later.`);
  return (await response.json()) as T;
}

function licenseLabel(license: string, version: string): string {
  switch (license) {
    case "cc0": return "CC0 1.0";
    case "pdm": return "Public Domain Mark 1.0";
    case "by": return `CC BY ${version || ""}`.trim();
    case "by-sa": return `CC BY-SA ${version || ""}`.trim();
    default: return "";
  }
}

type OpenverseRecord = {
  id?: string;
  title?: string;
  creator?: string;
  license?: string;
  license_version?: string;
  license_url?: string;
  foreign_landing_url?: string;
  source?: string;
  provider?: string;
  width?: number;
  height?: number;
  attribution?: string;
  mature?: boolean;
};

function toOpenverse(raw: OpenverseRecord): ResolvedMuseumItem | null {
  if (!raw.id || !/^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(raw.id) || raw.mature === true) return null;
  const license = licenseLabel(text(raw.license, 20).toLowerCase(), text(raw.license_version, 10));
  if (!license) return null;
  const pageUrl = https(raw.foreign_landing_url);
  if (!pageUrl) return null;
  const id = raw.id.toLowerCase();
  const source = text(raw.source || raw.provider, 60) || "Openverse";
  const artist = text(raw.creator, 120) || text(raw.attribution, 120) || source;
  const downloadUrl = `https://api.openverse.org/v1/images/${id}/thumb/`;
  return {
    id,
    provider: "openverse",
    name: text(raw.title, 110) || `Openverse image ${id.slice(0, 8)}`,
    artist,
    license,
    licenseUrl: https(raw.license_url) ?? "https://creativecommons.org/",
    pageUrl,
    thumbnailUrl: downloadUrl,
    downloadUrl,
    width: Number(raw.width) || 0,
    height: Number(raw.height) || 0,
    description: text(raw.attribution, 260),
    source,
  };
}

type ArticRecord = {
  id?: number;
  title?: string;
  image_id?: string;
  artist_title?: string;
  artist_display?: string;
  date_display?: string;
  is_public_domain?: boolean;
};

function toArtic(raw: ArticRecord, iiifBase: string): ResolvedMuseumItem | null {
  if (!raw.id || !raw.is_public_domain || !raw.image_id || !/^[0-9a-f-]{36}$/i.test(raw.image_id)) return null;
  try {
    const base = new URL(iiifBase);
    if (base.protocol !== "https:" || base.hostname !== "www.artic.edu") return null;
  } catch {
    return null;
  }
  const id = String(raw.id);
  const imageId = raw.image_id.toLowerCase();
  const downloadUrl = `https://www.artic.edu/iiif/2/${imageId}/full/843,/0/default.jpg`;
  const artist = text(raw.artist_title || raw.artist_display, 120) || "Art Institute of Chicago";
  const date = text(raw.date_display, 60);
  return {
    id,
    provider: "artic",
    name: text(raw.title, 110) || `Artwork ${id}`,
    artist,
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    pageUrl: `https://www.artic.edu/artworks/${id}`,
    thumbnailUrl: downloadUrl,
    downloadUrl,
    width: 0,
    height: 0,
    description: `${artist}. ${text(raw.title, 110)}${date ? `, ${date}` : ""}. The Art Institute of Chicago.`,
    source: "Art Institute of Chicago",
    date,
  };
}

export async function searchOpenAccess(provider: GalleryProvider, query: string): Promise<MuseumItem[]> {
  const q = query.trim().slice(0, 90);
  if (q.length < 2) return [];
  if (provider === "openverse") {
    const url = new URL("https://api.openverse.org/v1/images/");
    url.searchParams.set("q", q);
    url.searchParams.set("license", "cc0,pdm,by,by-sa");
    url.searchParams.set("mature", "false");
    url.searchParams.set("page_size", "20");
    const data = await json<{ results?: OpenverseRecord[] }>(url.toString());
    return (data.results ?? []).map(toOpenverse).filter((x): x is ResolvedMuseumItem => Boolean(x)).slice(0, 18)
      .map(({ downloadUrl: _downloadUrl, ...item }) => item);
  }
  const url = new URL("https://api.artic.edu/api/v1/artworks/search");
  url.searchParams.set("q", q);
  url.searchParams.set("query[term][is_public_domain]", "true");
  url.searchParams.set("limit", "20");
  url.searchParams.set("fields", "id,title,image_id,artist_title,artist_display,date_display,is_public_domain");
  const data = await json<{ data?: ArticRecord[]; config?: { iiif_url?: string } }>(url.toString());
  const base = data.config?.iiif_url ?? "https://www.artic.edu/iiif/2";
  return (data.data ?? []).map((raw) => toArtic(raw, base)).filter((x): x is ResolvedMuseumItem => Boolean(x)).slice(0, 18)
    .map(({ downloadUrl: _downloadUrl, ...item }) => item);
}

export async function resolveOpenAccess(provider: GalleryProvider, id: string): Promise<ResolvedMuseumItem> {
  if (provider === "openverse") {
    if (!/^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(id)) throw new Error("Use a valid Openverse image id.");
    const raw = await json<OpenverseRecord>(`https://api.openverse.org/v1/images/${id.toLowerCase()}/`);
    const item = toOpenverse(raw);
    if (!item) throw new Error("This Openverse image is not clearly public domain / CC0 / CC BY / CC BY-SA.");
    return item;
  }
  if (!/^\d{1,9}$/.test(id)) throw new Error("Use a valid Art Institute artwork id.");
  const url = new URL(`https://api.artic.edu/api/v1/artworks/${id}`);
  url.searchParams.set("fields", "id,title,image_id,artist_title,artist_display,date_display,is_public_domain");
  const data = await json<{ data?: ArticRecord; config?: { iiif_url?: string } }>(url.toString());
  if (!data.data) throw new Error("Art Institute artwork was not found.");
  const item = toArtic(data.data, data.config?.iiif_url ?? "https://www.artic.edu/iiif/2");
  if (!item) throw new Error("This artwork is not marked public domain or has no usable image.");
  return item;
}

async function download(url: string, host: "api.openverse.org" | "www.artic.edu"): Promise<Buffer> {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error("Invalid gallery image URL.");
  }
  if (parsed.protocol !== "https:" || parsed.hostname !== host || url.length > 1800) throw new Error("Unsupported gallery image host.");
  if (host === "api.openverse.org" && !/^\/v1\/images\/[0-9a-f-]{36}\/thumb\/$/i.test(parsed.pathname)) throw new Error("Unsupported Openverse thumbnail path.");
  if (host === "www.artic.edu" && !/^\/iiif\/2\/[0-9a-f-]{36}\/full\/843,\/0\/default\.jpg$/i.test(parsed.pathname)) throw new Error("Unsupported Art Institute IIIF path.");
  try {
    const response = await fetch(parsed.toString(), {
      headers: { "User-Agent": UA, "AIC-User-Agent": UA },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(30_000),
    });
    if (!response.ok || !response.body) throw new Error("Image download failed.");
    const declared = Number(response.headers.get("content-length") ?? 0);
    if (declared > MAX_BYTES) throw new Error("Image exceeds the 12 MB import limit.");
    const chunks: Buffer[] = [];
    const reader = response.body.getReader();
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BYTES) {
        await reader.cancel();
        throw new Error("Image exceeds the 12 MB import limit.");
      }
      chunks.push(Buffer.from(value));
    }
    if (!total) throw new Error("The gallery returned an empty image.");
    return Buffer.concat(chunks);
  } catch (error) {
    if (error instanceof Error && /12 MB|empty|Unsupported/.test(error.message)) throw error;
    throw new Error("The gallery could not deliver this image. Check its source page or download it yourself and use Add reference.");
  }
}

export async function downloadOpenAccessImage(item: ResolvedMuseumItem): Promise<Buffer> {
  return download(item.downloadUrl, item.provider === "openverse" ? "api.openverse.org" : "www.artic.edu");
}
