/*
 * Regenerate painterly study interpretations from the app's previously AI-generated
 * reference photographs. This is procedural image processing, not a new AI model run.
 * Run: node scripts/render-interpretations.mjs [all|filename...]
 */
import sharp from "sharp";
import { join } from "node:path";

const dir = "public/refs";
const studies = [
  { source: "bridal-kundan.jpg", output: "interpretation-kundan-watercolor.jpg", mode: "watercolor", tone: "warm", w: 900, h: 1200 },
  { source: "temple-jewelry.jpg", output: "interpretation-turquoise-watercolor.jpg", mode: "watercolor", tone: "cool", w: 900, h: 1200 },
  { source: "platinum-closeup.jpg", output: "interpretation-platinum-watercolor.jpg", mode: "watercolor", tone: "cool", w: 900, h: 1200 },
  { source: "dappled-light.jpg", output: "interpretation-window-charcoal.jpg", mode: "graphite", tone: "warm", w: 900, h: 1200 },
  { source: "rembrandt-elder.jpg", output: "interpretation-rembrandt-graphite.jpg", mode: "graphite", tone: "warm", w: 900, h: 1200 },
  { source: "garden-golden-hour.jpg", output: "interpretation-garden-watercolor.jpg", mode: "watercolor", tone: "warm", w: 900, h: 1600 },
  { source: "figure-contrapposto.jpg", output: "interpretation-figure-charcoal.jpg", mode: "graphite", tone: "cool", w: 900, h: 1600 },
  { source: "hands-sheet.jpg", output: "interpretation-hands-graphite.jpg", mode: "graphite", tone: "warm", w: 1000, h: 1000 },
];

const lum = (r, g, b) => r * 0.299 + g * 0.587 + b * 0.114;
const clip = (v) => Math.max(0, Math.min(255, Math.round(v)));

async function render(study) {
  const input = join(dir, study.source);
  const { w, h } = study;
  const resize = { width: w, height: h, fit: "cover", position: sharp.strategy.attention };
  const full = await sharp(input).resize(resize).removeAlpha().raw().toBuffer();
  const soft = await sharp(input).resize(resize).blur(study.mode === "graphite" ? 1.2 : 2.4).removeAlpha().raw().toBuffer();
  const out = Buffer.alloc(full.length);
  let seed = 21843;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 3;
      const next = (y * w + Math.min(w - 1, x + 2)) * 3;
      const below = (Math.min(h - 1, y + 2) * w + x) * 3;
      const l = lum(soft[i], soft[i + 1], soft[i + 2]);
      const diff = Math.abs(l - lum(soft[next], soft[next + 1], soft[next + 2])) + Math.abs(l - lum(soft[below], soft[below + 1], soft[below + 2]));
      const edge = Math.max(0, Math.min(1, (diff - 12) / 105));
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const grain = ((seed / 4294967296) - 0.5) * 7;

      if (study.mode === "graphite") {
        const v = lum(full[i], full[i + 1], full[i + 2]);
        const pencil = 248 - Math.pow(1 - v / 255, 0.91) * 212 - edge * 18 + grain;
        const temp = study.tone === "warm" ? [0, -2, -6] : [-3, -1, 2];
        for (let c = 0; c < 3; c++) out[i + c] = clip(pencil + temp[c]);
      } else {
        for (let c = 0; c < 3; c++) {
          const base = full[i + c] * 0.6 + soft[i + c] * 0.4;
          const painted = base * 0.77 + Math.round(base / 26) * 26 * 0.23;
          const paper = c === 0 ? 249 : c === 1 ? 244 : 233;
          const warmth = study.tone === "warm" ? [3, 1, -3][c] : [-2, 1, 4][c];
          out[i + c] = clip(painted * 0.9 + paper * 0.1 - edge * 10 + grain + warmth);
        }
      }
    }
  }

  const dest = join(dir, study.output);
  await sharp(out, { raw: { width: w, height: h, channels: 3 } })
    .jpeg({ quality: 91, mozjpeg: true })
    .toFile(dest);
  console.log(`${dest}: ${w}×${h} (${study.mode}; base ${study.source})`);
}

const args = process.argv.slice(2);
const targets = !args.length || args[0] === "all" ? studies : studies.filter((s) => args.includes(s.output));
if (!targets.length) throw new Error("No matching render targets");
for (const study of targets) await render(study);
