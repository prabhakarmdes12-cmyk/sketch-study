import { blockedWord, withSafety } from "@/lib/image-prompt";
import { userMessage } from "@/lib/user-error";
import sharp from "sharp";

export const dynamic = "force-dynamic";

const MAX_BYTES = 12_000_000;
const FREE_INTERVAL_MS = 45_000;
/** With a key, each picture costs the owner a little, so visitors still take turns. */
const KEY_INTERVAL_MS = 10_000;
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

/** `link` is a public address for the same picture. A keyed picture has none. */
type CachedImage = { buffer: Buffer; contentType: string; link?: string; expires: number };
const cache = new Map<string, CachedImage>();
let lastAttempt = 0;
let active = false;

type GenerationError = Error & { retryAfter?: number };

function error(message: string, retryAfter?: number): GenerationError {
  const err = new Error(message) as GenerationError;
  err.retryAfter = retryAfter;
  return err;
}

function resolution(value: unknown): { width: number; height: number; label: string } {
  if (value === "768x768") return { width: 768, height: 768, label: "768x768" };
  if (value === "768x512") return { width: 768, height: 512, label: "768x512" };
  return { width: 512, height: 768, label: "512x768" };
}

async function fetchImage(url: string, key?: string): Promise<{ buffer: Buffer; contentType: string }> {
  const response = await fetch(url, {
    cache: "no-store",
    redirect: "error",
    headers: key ? { Authorization: `Bearer ${key}` } : undefined,
    signal: AbortSignal.timeout(90_000),
  });
  if (!response.ok || !response.body) {
    let retryAfter: number | undefined;
    const header = response.headers.get("retry-after");
    if (header) retryAfter = Math.max(1, Math.ceil(Number(header)));
    throw error(
      response.status === 429 || response.status === 402
        ? "Pollinations has reached its free limit for now. Try again in a minute, or switch to Perchance."
        : "Pollinations couldn’t make this picture. Wait a moment and try again, or switch to Perchance.",
      Number.isFinite(retryAfter) ? retryAfter : undefined,
    );
  }
  const contentType = response.headers.get("content-type")?.split(";")[0] ?? "";
  if (!["image/jpeg", "image/png", "image/webp"].includes(contentType)) {
    throw error("Pollinations did not return a JPEG, PNG or WebP image.");
  }
  const declared = Number(response.headers.get("content-length") ?? 0);
  if (declared > MAX_BYTES) throw error("Generated image exceeds the 12 MB limit.");
  const chunks: Buffer[] = [];
  const reader = response.body.getReader();
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BYTES) {
      await reader.cancel();
      throw error("Generated image exceeds the 12 MB limit.");
    }
    chunks.push(Buffer.from(value));
  }
  if (!total) throw error("Pollinations returned an empty image.");
  const buffer = Buffer.concat(chunks);
  await sharp(buffer, { limitInputPixels: 40_000_000 }).metadata();
  return { buffer, contentType };
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || typeof body.prompt !== "string" || body.prompt.trim().length < 8) {
    return Response.json({ error: "Describe the picture you want first." }, { status: 400 });
  }
  const word = blockedWord(body.prompt);
  if (word) return Response.json({ error: `Pictures made here show clothed adults only. Take out “${word}”, then try again.` }, { status: 400 });
  const prompt = withSafety(body.prompt, String(body.category));
  const size = resolution(body.resolution);
  const seed = typeof body.seed === "number" && Number.isInteger(body.seed) && body.seed >= 0 ? body.seed : Math.floor(Math.random() * 2_147_483_647);
  // The older address needs no key, but Pollinations plans to retire it. A key from
  // enter.pollinations.ai in POLLINATIONS_API_KEY switches to the current one, without the logo.
  const apiKey = process.env.POLLINATIONS_API_KEY;
  const url = new URL(`https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`);
  url.searchParams.set("width", String(size.width));
  url.searchParams.set("height", String(size.height));
  url.searchParams.set("seed", String(seed));
  url.searchParams.set("safe", "true");
  const key = `${prompt}|${size.label}|${seed}`;
  const cached = cache.get(key);
  if (cached && cached.expires > Date.now()) {
    return Response.json({ dataUrl: `data:${cached.contentType};base64,${cached.buffer.toString("base64")}`, imageUrl: cached.link, seed, cached: true });
  }
  if (active) return Response.json({ error: "Someone else’s picture is being made. Try again in a moment.", retryAfter: 5 }, { status: 429 });
  const remaining = lastAttempt + (apiKey ? KEY_INTERVAL_MS : FREE_INTERVAL_MS) - Date.now();
  if (remaining > 0) {
    return Response.json({ error: `Visitors share one Pollinations picture at a time. Try again in ${Math.ceil(remaining / 1000)} seconds, or switch to Perchance.`, retryAfter: Math.ceil(remaining / 1000) }, { status: 429 });
  }

  active = true;
  lastAttempt = Date.now();
  try {
    const keyed = apiKey ? await fetchImage(`https://gen.pollinations.ai/image/${encodeURIComponent(prompt)}${url.search}`, apiKey).catch(() => null) : null;
    const { buffer, contentType } = keyed ?? (await fetchImage(url.toString()));
    const link = keyed ? undefined : url.toString();
    cache.set(key, { buffer, contentType, link, expires: Date.now() + CACHE_TTL_MS });
    if (cache.size > 20) cache.delete(cache.keys().next().value ?? "");
    return Response.json({ dataUrl: `data:${contentType};base64,${buffer.toString("base64")}`, imageUrl: link, seed, cached: false });
  } catch (caught) {
    const err = caught as GenerationError;
    return Response.json(
      { error: userMessage(caught, "We couldn’t reach Pollinations. Wait a moment and try again, or switch to Perchance."), retryAfter: err.retryAfter },
      { status: err.retryAfter ? 429 : 503 },
    );
  } finally {
    active = false;
  }
}
