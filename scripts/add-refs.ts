/**
 * Adds images to public/refs and records their size and palette for the seed files.
 * Usage: npx tsx scripts/add-refs.ts <folder of images named after their seed file>
 */
import { readFileSync, readdirSync } from "node:fs";
import { join, parse } from "node:path";
import { openRefStore } from "./ref-store";

const from = process.argv[2];
if (!from) throw new Error("Give the folder that holds the new images.");

async function main() {
  const store = openRefStore();
  for (const name of readdirSync(from).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort()) {
    const file = `${parse(name).name}.jpg`;
    console.log(file, await store.add(file, readFileSync(join(from, name))));
  }
  store.save();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
