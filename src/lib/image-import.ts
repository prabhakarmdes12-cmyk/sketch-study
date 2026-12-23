import sharp from "sharp";
import { kmeansPalette } from "./colors";

const MAX_BYTES = 12_000_000;

export async function prepareStudyImage(input: Buffer) {
  if (!input.length || input.length > MAX_BYTES) throw new Error("Image must be under 12 MB.");
  const source = sharp(input, { limitInputPixels: 40_000_000 });
  const metadata = await source.metadata();
  if (!metadata.format || !["jpeg", "png", "webp"].includes(metadata.format)) {
    throw new Error("Only JPEG, PNG and WebP images can be imported.");
  }
  if (!metadata.width || !metadata.height || metadata.width < 100 || metadata.height < 100) {
    throw new Error("That image is too small for a study reference.");
  }
  const output = await source
    .rotate()
    .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .flatten({ background: "#f7f2e8" })
    .jpeg({ quality: 85, mozjpeg: true })
    .toBuffer({ resolveWithObject: true });
  const rgba = await sharp(output.data)
    .resize({ width: 90, height: 90, fit: "inside" })
    .ensureAlpha()
    .raw()
    .toBuffer();
  const palette = kmeansPalette(new Uint8ClampedArray(rgba), 7, 2);
  return {
    image: { mime: "image/jpeg", base64: output.data.toString("base64") },
    width: output.info.width,
    height: output.info.height,
    palette: palette.length ? palette : ["#e6dccd", "#a78267", "#342d29"],
  };
}

/** Only user.uploads.dev is fetched — never an arbitrary URL from a prompt result. */
export async function downloadPerchanceUrl(input: string): Promise<Buffer> {
  let url: URL;
  try {
    url = new URL(input);
  } catch {
    throw new Error("Invalid Perchance image URL.");
  }
  if (url.protocol !== "https:" || url.hostname !== "user.uploads.dev" || input.length > 1800) {
    throw new Error("Only Perchance's user.uploads.dev image URLs can be imported. Download the image and use Add reference instead.");
  }
  const response = await fetch(url.toString(), {
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(25_000),
  });
  if (!response.ok || !response.body) throw new Error("We couldn’t download the generated image. Save it to your device, then add it on the Add reference page.");
  const length = Number(response.headers.get("content-length") ?? 0);
  if (length > MAX_BYTES) throw new Error("Generated image is larger than 12 MB.");
  const reader = response.body.getReader();
  const chunks: Buffer[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BYTES) {
      await reader.cancel();
      throw new Error("Generated image exceeded 12 MB.");
    }
    chunks.push(Buffer.from(value));
  }
  if (!total) throw new Error("The image download was empty.");
  return Buffer.concat(chunks);
}
