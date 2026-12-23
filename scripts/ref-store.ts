import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { prepareStudyImage } from "../src/lib/image-import";

const root = join(import.meta.dirname, "..");
const dimsPath = join(root, "src/lib/ref-dims.json");
const palettesPath = join(root, "src/lib/palettes.json");
export const refFolder = join(root, "public/refs");

/** True when both files show the same picture with the same framing, at any size. */
export async function sameFraming(a: Buffer, b: Buffer) {
  const [one, two] = await Promise.all(
    [a, b].map(async (input) => {
      const upright = await sharp(input).rotate().flatten({ background: "#f7f2e8" }).toBuffer({ resolveWithObject: true });
      const grey = await sharp(upright.data).resize(24, 24, { fit: "fill" }).greyscale().raw().toBuffer();
      return { ratio: upright.info.width / upright.info.height, grey };
    }),
  );
  const difference = one.grey.reduce((sum, value, i) => sum + Math.abs(value - two.grey[i]), 0) / one.grey.length;
  return Math.abs(one.ratio / two.ratio - 1) < 0.02 && difference < 7;
}

/** Writes images to public/refs, and their size and palette to the files the seeds read. */
export function openRefStore() {
  const dims = JSON.parse(readFileSync(dimsPath, "utf8")) as Record<string, number[]>;
  const palettes = JSON.parse(readFileSync(palettesPath, "utf8")) as Record<string, string[]>;
  mkdirSync(refFolder, { recursive: true });
  return {
    dims,
    async add(file: string, input: Buffer) {
      const { image, width, height, palette } = await prepareStudyImage(input);
      writeFileSync(join(refFolder, file), Buffer.from(image.base64, "base64"));
      dims[file] = [width, height];
      palettes[file] = palette;
      return `${width}x${height}`;
    },
    save() {
      writeFileSync(dimsPath, `${JSON.stringify(dims, null, 1)}\n`);
      writeFileSync(palettesPath, `${JSON.stringify(palettes, null, 1)}\n`);
    },
  };
}
