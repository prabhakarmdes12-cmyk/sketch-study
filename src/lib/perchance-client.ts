// Browser-only integration with Perchance's documented Image API v1:
// https://perchance.org/perchance-ai-api
// There is no server-side call to Perchance and no attempt to bypass its browser check. When
// embedding is blocked, the studio offers the prompt to copy and takes the downloaded picture.

import { AVOID } from "./image-prompt";

/** The documented address first, then Perchance's own host for embedded pages. */
const HOSTS = ["https://perchance.org/perchance-ai-api", "https://null.perchance.org/perchance-ai-api"];
/** A picture usually takes 10 to 40 seconds. After this, the second address is tried as well. */
const SECOND_TRY_MS = 60_000;
/** The limit in Perchance's own sample. */
const LIMIT_MS = 180_000;
const HIDDEN = "position:fixed;width:1px;height:1px;top:0;left:0;border:0;opacity:0;pointer-events:none";

export type GeneratedImage = { url?: string; dataUrl?: string; seed?: number };
export type Resolution = "512x768" | "768x768" | "768x512";
export type PerchanceOptions = { resolution: Resolution; guidance: number; seed: number; avoid?: string };

function hiddenFrame(title: string, src: string) {
  const frame = document.createElement("iframe");
  frame.title = title;
  frame.tabIndex = -1;
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText = HIDDEN;
  frame.src = src;
  document.body.appendChild(frame);
  return frame;
}

let warmed: Promise<void> | null = null;
/** Visits perchance.org once, so its browser check has passed before the first picture. */
function warmup(): Promise<void> {
  warmed ??= new Promise<void>((resolve) => {
    const frame = hiddenFrame("Perchance browser check", "https://perchance.org/");
    const finish = (loaded: boolean) => {
      clearTimeout(timer);
      frame.remove();
      if (!loaded) warmed = null; // Visit again before the next picture.
      resolve();
    };
    const timer = window.setTimeout(() => finish(false), 15_000);
    frame.onload = () => {
      frame.onload = null;
      window.setTimeout(() => finish(true), 500);
    };
  });
  return warmed;
}

const fromPerchance = (origin: string) => /^https:\/\/([a-z0-9-]+\.)*perchance\.org$/i.test(origin);

function hostedImage(value: unknown): string | undefined {
  if (typeof value !== "string" || value.length > 1800) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "user.uploads.dev" ? value : undefined;
  } catch {
    return undefined;
  }
}

type Reply = { id?: unknown; ok?: unknown; url?: unknown; dataUrl?: unknown; seed?: unknown; error?: unknown };

/** One picture. Rejects with a message for the person, or an AbortError when they cancel. */
export async function generatePerchanceImage(prompt: string, options: PerchanceOptions, signal: AbortSignal): Promise<GeneratedImage> {
  await warmup();
  signal.throwIfAborted();
  // The page can answer from a frame inside its own, so replies are matched by origin and an ID
  // nobody else can guess, one for each address tried.
  const id = crypto.randomUUID();
  const query = new URLSearchParams({
    prompt,
    negativePrompt: [AVOID, options.avoid?.trim().slice(0, 200)].filter(Boolean).join(", "),
    resolution: options.resolution,
    guidanceScale: String(options.guidance),
    seed: String(options.seed),
    format: "json",
  });

  return new Promise<GeneratedImage>((resolve, reject) => {
    const frames: HTMLIFrameElement[] = [];
    const tryNext = () => {
      const host = HOSTS[frames.length];
      if (host) frames.push(hiddenFrame("Perchance image generation", `${host}?${query}&id=${id}-${frames.length}`));
      return Boolean(host);
    };
    const stop = () => {
      window.clearTimeout(second);
      window.clearTimeout(limit);
      window.removeEventListener("message", onMessage);
      signal.removeEventListener("abort", onAbort);
      for (const frame of frames) frame.remove();
    };
    const fail = (message: string) => {
      stop();
      reject(new Error(message));
    };
    const onAbort = () => {
      stop();
      reject(signal.reason);
    };
    const failed = new Set<string>();
    const onMessage = (event: MessageEvent) => {
      if (!fromPerchance(event.origin)) return;
      const data = event.data as { api?: unknown; result?: Reply } | null;
      const reply = data?.api === "perchance-image-api" ? data.result : undefined;
      if (typeof reply?.id !== "string" || !reply.id.startsWith(id) || failed.has(reply.id)) return;
      if (!reply.ok) {
        failed.add(reply.id);
        window.clearTimeout(second);
        if (tryNext() || failed.size < frames.length) return;
        const reason = typeof reply.error === "string" ? ` It said: “${reply.error.slice(0, 140)}”.` : "";
        fail(`Perchance couldn’t make this picture.${reason} Try again, or change the description.`);
        return;
      }
      const dataUrl = typeof reply.dataUrl === "string" && /^data:image\/(?:jpeg|png|webp);base64,/i.test(reply.dataUrl) && reply.dataUrl.length < 12_000_000 ? reply.dataUrl : undefined;
      const url = hostedImage(reply.url);
      if (!dataUrl && !url) {
        fail("Perchance answered with a file we can’t use. Make the picture on Perchance, then add it below.");
        return;
      }
      stop();
      resolve({ dataUrl, url, seed: Number.isInteger(reply.seed) ? (reply.seed as number) : options.seed });
    };
    const second = window.setTimeout(tryNext, SECOND_TRY_MS);
    const limit = window.setTimeout(() => fail("Perchance didn’t answer within three minutes. It may be busy, or your browser may be blocking it."), LIMIT_MS);
    window.addEventListener("message", onMessage);
    signal.addEventListener("abort", onAbort, { once: true });
    tryNext();
  });
}
