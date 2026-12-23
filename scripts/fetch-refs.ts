/**
 * Downloads curated reference images that aren't in public/refs yet, each from the source
 * page named in its credit. Small preview copies are replaced with the full-size file, unless
 * the preview was cropped: the study notes describe the crop, so that copy stays.
 * Runs before every build ("prebuild"); by hand: npm run images.
 * A build must never fail because a photo site is down, so problems are only reported.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { seedRows } from "../src/lib/seed-data";
import { openRefStore, refFolder, sameFraming } from "./ref-store";

const PREVIEW_SIZE = 1000;
const WORKERS = 6;
/** Cropped by hand from a framed or multi-panel original, so never replaced. */
const HAND_CROPPED = ["cs2-hans-baldung-grien-portrait-of-a-man-google-art-project.jpg", "pdm-serov-yermolova.jpg"];
const HEADERS = { "User-Agent": "GraphiteAndWash/1.0 (+https://github.com/prabhakarmdes12-cmyk/sketch-study)" };
/** The Internet Archive needs the exact file inside each item. */
const ARCHIVE_FILES: Record<string, string> = {
  romainebrooks1923: "SAAM-1966.49.1_2.jpg",
  "436532": "436532.jpg",
};

async function get(url: string) {
  const res = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
}

/** The image address behind a credit link, or null when the site isn't one we can read. */
async function imageUrl(credit: string): Promise<string | null> {
  const url = new URL(credit);
  const last = url.pathname.split("/").filter(Boolean).at(-1) ?? "";
  if (url.hostname === "www.pexels.com") {
    const id = /(\d+)$/.exec(last)?.[1];
    return id ? `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600` : null;
  }
  if (url.hostname === "commons.wikimedia.org" && last.startsWith("File:")) {
    return `https://commons.wikimedia.org/wiki/Special:FilePath/${last.slice(5)}?width=1280`;
  }
  if (url.hostname === "www.metmuseum.org" && /^\d+$/.test(last)) {
    const record = await (await get(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${last}`)).json();
    return record.primaryImage || null;
  }
  const archived = url.hostname === "archive.org" && ARCHIVE_FILES[last];
  return archived ? `https://archive.org/download/${last}/${encodeURIComponent(archived)}` : null;
}

async function main() {
  const store = openRefStore();
  const wanted = new Map<string, string>();
  for (const { src, creditUrl } of seedRows()) {
    const file = src.slice("/refs/".length);
    const isPreview = !file.startsWith("archive-") && !HAND_CROPPED.includes(file) && Math.max(...(store.dims[file] ?? [0])) < PREVIEW_SIZE;
    if (creditUrl?.startsWith("https://") && (isPreview || !existsSync(join(refFolder, file)))) wanted.set(file, creditUrl);
  }
  const queue = [...wanted];
  const failed: string[] = [];
  let saved = 0;
  let kept = 0;
  let offline = 0;

  await Promise.all(
    Array.from({ length: WORKERS }, async () => {
      // Without internet every request fails, so give up after the first few.
      for (let next = queue.shift(); next && !(saved === 0 && offline >= WORKERS); next = queue.shift()) {
        const [file, credit] = next;
        try {
          const url = await imageUrl(credit);
          if (!url) throw new Error("no direct image link for this source");
          const full = Buffer.from(await (await get(url)).arrayBuffer());
          const current = join(refFolder, file);
          if (existsSync(current) && !(await sameFraming(readFileSync(current), full))) {
            kept++;
            continue;
          }
          await store.add(file, full);
          saved++;
        } catch (err) {
          const reason = err instanceof Error ? err.message : String(err);
          if (reason === "fetch failed" || (err as Error).name === "TimeoutError") offline++;
          failed.push(`  ${file}: ${reason} (${credit})`);
        }
      }
    }),
  );
  if (saved) store.save();
  console.log(`Reference images: ${saved} downloaded, ${kept} kept as cropped, ${wanted.size - saved - kept} not fetched.`);
  if (failed.length) console.log("Pictures that were not fetched keep their current copy, if they have one.");
  if (saved === 0 && offline >= WORKERS) console.log("The photo sites can't be reached from here. Run npm run images on a machine with internet access.");
  else if (failed.length) console.log(failed.join("\n"));
}

main().catch((err) => console.error("Reference images were not updated:", err));
