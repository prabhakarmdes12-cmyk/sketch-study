// Browser-only integration with Perchance's documented Image API v1.
// There is no server-side call to Perchance and no attempt to bypass verification.
// If embedding is blocked, the UI directs the user to generate on perchance.org
// and upload the downloaded image.

const API = "https://null.perchance.org/perchance-ai-api";
const WARMUP = "https://perchance.org/";
const NEGATIVE = "nudity, explicit content, minors, child, violence, gore, distorted anatomy, extra fingers, text, logo, watermark, low quality";
const HIDDEN = "position:fixed;width:1px;height:1px;top:-9999px;left:-9999px;border:0;opacity:0;pointer-events:none";

export type PerchanceResult = { url?: string; dataUrl?: string; seed?: number };

let warmed: Promise<void> | null = null;
function warmup(): Promise<void> {
  if (warmed) return warmed;
  warmed = new Promise<void>((resolve) => {
    const frame = document.createElement("iframe");
    frame.title = "Perchance browser check";
    frame.setAttribute("aria-hidden", "true");
    frame.style.cssText = HIDDEN;
    let completed = false;
    const finish = () => {
      if (completed) return;
      completed = true;
      clearTimeout(timer);
      frame.remove();
      resolve();
    };
    const timer = window.setTimeout(finish, 4_000);
    frame.onload = () => window.setTimeout(finish, 300);
    frame.onerror = finish;
    frame.src = WARMUP;
    document.body.appendChild(frame);
  });
  return warmed;
}

function validPerchanceOrigin(origin: string): boolean {
  try {
    const url = new URL(origin);
    return url.protocol === "https:" && (url.hostname === "perchance.org" || url.hostname.endsWith(".perchance.org"));
  } catch {
    return false;
  }
}

function validHostedImage(value: unknown): value is string {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "user.uploads.dev" && value.length < 1800;
  } catch {
    return false;
  }
}

export async function generatePerchancePortrait(
  prompt: string,
  resolution: "512x768" | "768x768" | "768x512",
  signal?: AbortSignal,
): Promise<PerchanceResult> {
  if (typeof window === "undefined") throw new Error("Perchance needs a browser.");
  await warmup();
  if (signal?.aborted) throw new Error("Generation cancelled.");
  const id = crypto.randomUUID();
  const url = new URL(API);
  url.searchParams.set("prompt", `${prompt.trim().slice(0, 1200)}, adult subject, fully clothed, tasteful non-explicit portrait, natural anatomy, no text`);
  url.searchParams.set("negativePrompt", NEGATIVE);
  url.searchParams.set("resolution", resolution);
  url.searchParams.set("guidanceScale", "7");
  url.searchParams.set("format", "json");
  url.searchParams.set("id", id);

  return new Promise<PerchanceResult>((resolve, reject) => {
    const frame = document.createElement("iframe");
    frame.title = "Perchance image generation";
    frame.setAttribute("aria-hidden", "true");
    frame.style.cssText = HIDDEN;
    let settled = false;
    const finish = (error?: Error, result?: PerchanceResult) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      window.removeEventListener("message", onMessage);
      signal?.removeEventListener("abort", onAbort);
      frame.remove();
      if (error) reject(error);
      else if (result) resolve(result);
      else reject(new Error("Perchance did not return an image."));
    };
    const onAbort = () => finish(new Error("Generation cancelled."));
    const onMessage = (event: MessageEvent) => {
      if (!validPerchanceOrigin(event.origin) || event.source !== frame.contentWindow) return;
      const data = event.data as {
        api?: unknown;
        result?: { id?: unknown; ok?: unknown; url?: unknown; dataUrl?: unknown; seed?: unknown; error?: unknown };
      } | null;
      if (!data || data.api !== "perchance-image-api" || data.result?.id !== id) return;
      const received = data.result;
      if (!received.ok) {
        finish(new Error(typeof received.error === "string" ? received.error.slice(0, 180) : "Perchance could not generate this image."));
        return;
      }
      const dataUrl = typeof received.dataUrl === "string" && /^data:image\/(?:jpeg|png|webp);base64,/i.test(received.dataUrl) && received.dataUrl.length < 12_000_000
        ? received.dataUrl
        : undefined;
      const hostedUrl = validHostedImage(received.url) ? received.url : undefined;
      if (!dataUrl && !hostedUrl) {
        finish(new Error("Perchance returned an unsupported image. Download it from Perchance and use Add reference."));
        return;
      }
      finish(undefined, { dataUrl, url: hostedUrl, seed: typeof received.seed === "number" ? received.seed : undefined });
    };
    const timer = window.setTimeout(
      () => finish(new Error("The Perchance embed did not respond. Open Perchance in another tab, complete any browser check, download your image there, then use Add reference.")),
      75_000,
    );
    window.addEventListener("message", onMessage);
    signal?.addEventListener("abort", onAbort, { once: true });
    frame.src = url.toString();
    document.body.appendChild(frame);
  });
}
