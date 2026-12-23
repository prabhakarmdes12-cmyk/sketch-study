import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { prepareStudyImage } from "../src/lib/image-import";

const root = join(import.meta.dirname, "..");
const dimsPath = join(root, "src/lib/ref-dims.json");
const palettesPath = join(root, "src/lib/palettes.json");
export const refFolder = join(root, "public/refs");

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
