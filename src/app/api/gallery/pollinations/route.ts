import { userMessage } from "@/lib/user-error";
import sharp from "sharp";

export const dynamic = "force-dynamic";

const MAX_BYTES = 12_000_000;
const FREE_INTERVAL_MS = 45_000;
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

type CachedImage = { buffer: Buffer; contentType: string; expires: number };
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

async function fetchImage(url: string): Promise<{ buffer: Buffer; contentType: string }> {
  const response = await fetch(url, {
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(90_000),
  });
  if (!response.ok || !response.body) {
    let retryAfter: number | undefined;
    const header = response.headers.get("retry-after");
    if (header) retryAfter = Math.max(1, Math.ceil(Number(header)));
    let message = `Pollinations returned HTTP ${response.status}.`;
    try {
      const data = (await response.json()) as { error?: { message?: string } };
      if (data.error?.message) message = data.error.message;
    } catch {
      // Keep the HTTP error if the body is not JSON.
    }
    throw error(message, retryAfter);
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
    return Response.json({ error: "Describe the portrait or figure you want to generate." }, { status: 400 });
  }
  const prompt = `${body.prompt.trim().slice(0, 1000)}, adult subject, fully clothed, tasteful non-explicit portrait, natural anatomy, no text`;
  const size = resolution(body.resolution);
  const seed = typeof body.seed === "number" && Number.isInteger(body.seed) && body.seed >= 0 ? body.seed : Math.floor(Math.random() * 2_147_483_647);
  const url = new URL(`https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`);
  url.searchParams.set("width", String(size.width));
  url.searchParams.set("height", String(size.height));
  url.searchParams.set("seed", String(seed));
  url.searchParams.set("safe", "true");
  const key = `${prompt}|${size.label}|${seed}`;
  const cached = cache.get(key);
  if (cached && cached.expires > Date.now()) {
    return Response.json({ dataUrl: `data:${cached.contentType};base64,${cached.buffer.toString("base64")}`, imageUrl: url.toString(), seed, cached: true });
  }
  if (active) return Response.json({ error: "Another generation is already running. Try again in a moment.", retryAfter: 5 }, { status: 429 });
  const remaining = lastAttempt + FREE_INTERVAL_MS - Date.now();
  if (remaining > 0) {
    return Response.json({ error: `Anonymous Pollinations allows one image every 45 seconds per network. Retry in ${Math.ceil(remaining / 1000)} seconds.`, retryAfter: Math.ceil(remaining / 1000) }, { status: 402 });
  }

  active = true;
  lastAttempt = Date.now();
  try {
    const { buffer, contentType } = await fetchImage(url.toString());
    cache.set(key, { buffer, contentType, expires: Date.now() + CACHE_TTL_MS });
    if (cache.size > 20) cache.delete(cache.keys().next().value ?? "");
    return Response.json({ dataUrl: `data:${contentType};base64,${buffer.toString("base64")}`, imageUrl: url.toString(), seed, cached: false });
  } catch (caught) {
    const err = caught as GenerationError;
    return Response.json(
      { error: userMessage(caught, "We couldn’t reach Pollinations. Wait a moment and try again, or use Add reference to upload an image."), retryAfter: err.retryAfter },
      { status: err.retryAfter ? 402 : 503 },
    );
  } finally {
    active = false;
  }
}
