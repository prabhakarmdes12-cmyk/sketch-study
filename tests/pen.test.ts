import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_INK, PEN_INKS, PEN_STEPS, PEN_STYLES, drawPen, inkRgb, type PenStyle } from "../src/lib/pen";
import { mediaView } from "../src/lib/media-view";
import { DEFAULT_TUNE } from "../src/lib/paint-tune";
import { CHARCOAL_STYLES } from "../src/lib/charcoal";
import { WASH_STYLES } from "../src/lib/watercolor";
import { OIL_PASTEL_STYLES } from "../src/lib/oilpastel";

/** A figure: a bright disc on a dark ground, with a shadowed band across it. */
function sample(w = 120, h = 160) {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const d = Math.hypot(x - w / 2, y - h / 2);
      const v = d < 40 ? (y > h * 0.6 ? 90 : 225) : 35;
      data[i] = v;
      data[i + 1] = Math.round(v * 0.85);
      data[i + 2] = Math.round(v * 0.7);
      data[i + 3] = 255;
    }
  }
  return { data, w, h };
}

const meanRed = (px: Uint8ClampedArray) => {
  let s = 0;
  for (let i = 0; i < px.length; i += 4) s += px[i];
  return s / (px.length / 4);
};

test("every pen style and stage is named once, with a label and hint", () => {
  const values = PEN_STYLES.map((s) => s.value);
  assert.equal(new Set(values).size, values.length);
  assert.deepEqual(values, ["contour", "hatch", "heavy", "fineliner"]);
  assert.deepEqual(Object.keys(PEN_STEPS).sort(), ["1", "2", "3", "4"]);
  for (const s of PEN_STYLES) assert.ok(s.label && s.hint, `${s.value} needs a label and hint`);
});

test("black is the default ink, and the palette has four named inks", () => {
  assert.equal(DEFAULT_INK, "#141414");
  assert.equal(PEN_INKS[0].value, DEFAULT_INK);
  assert.equal(PEN_INKS.length, 4);
  assert.deepEqual(inkRgb("#7a2e22"), [0x7a, 0x2e, 0x22]);
  assert.deepEqual(inkRgb("not a colour"), inkRgb(DEFAULT_INK));
});

test("drawPen returns an opaque RGBA picture of the same size", () => {
  const { data, w, h } = sample();
  for (const s of PEN_STYLES) {
    const out = drawPen(data, w, h, s.value, 4, DEFAULT_TUNE);
    assert.equal(out.length, w * h * 4);
    for (let i = 3; i < out.length; i += 4) assert.equal(out[i], 255);
  }
});

test("drawPen is deterministic for the same input", () => {
  const { data, w, h } = sample();
  const a = drawPen(data, w, h, "hatch", 3, DEFAULT_TUNE);
  const b = drawPen(data, w, h, "hatch", 3, DEFAULT_TUNE);
  assert.deepEqual(Array.from(a), Array.from(b));
});

test("each stage is at least as dark as the one before", () => {
  const { data, w, h } = sample();
  for (const s of PEN_STYLES) {
    const means = ([1, 2, 3, 4] as const).map((st) => meanRed(drawPen(data, w, h, s.value, st, DEFAULT_TUNE)));
    for (let k = 1; k < means.length; k++) assert.ok(means[k] <= means[k - 1] + 0.5, `${s.value} stage ${k + 1} is lighter than stage ${k}`);
  }
});

test("the chosen ink shows in the inked places", () => {
  const { data, w, h } = sample();
  const indigo = drawPen(data, w, h, "heavy", 4, DEFAULT_TUNE, "#1f2f5c");
  const black = drawPen(data, w, h, "heavy", 4, DEFAULT_TUNE);
  // Over the places that carry ink, indigo is bluer than black ink, which is neutral.
  let blue = 0;
  let neutral = 0;
  let count = 0;
  for (let i = 0; i < black.length; i += 4) {
    if (black[i] > 160) continue;
    count++;
    blue += indigo[i + 2] - indigo[i];
    neutral += black[i + 2] - black[i];
  }
  assert.ok(count > 100, "the sample should have inked places");
  assert.ok(blue / count > neutral / count + 20, `indigo ${(blue / count).toFixed(1)} vs black ${(neutral / count).toFixed(1)}`);
});

test("the styles draw differently from one another", () => {
  const { data, w, h } = sample();
  const outs = PEN_STYLES.map((s) => Array.from(drawPen(data, w, h, s.value as PenStyle, 4, DEFAULT_TUNE)));
  for (let a = 0; a < outs.length; a++) for (let b = a + 1; b < outs.length; b++) assert.notDeepEqual(outs[a], outs[b]);
});

test("a large flat dark backdrop stays mostly paper, so the figure reads", () => {
  const { data, w, h } = sample(200, 200);
  for (const s of PEN_STYLES) {
    const out = drawPen(data, w, h, s.value, 4, DEFAULT_TUNE);
    let sum = 0;
    let count = 0;
    for (let y = 0; y < 20; y++) for (let x = 0; x < 20; x++) { sum += out[(y * w + x) * 4]; count++; }
    const corner = sum / count;
    if (s.value === "contour") assert.ok(corner > 240, "contour backdrop should be paper");
    else assert.ok(corner > 150, `${s.value} backdrop too dark: ${corner.toFixed(0)}`);
  }
});

test("a 1000 px picture is drawn in a few seconds", () => {
  const w = 1000;
  const data = new Uint8ClampedArray(w * w * 4).fill(120);
  for (let i = 3; i < data.length; i += 4) data[i] = 255;
  const t0 = Date.now();
  drawPen(data, w, w, "heavy", 4, DEFAULT_TUNE);
  assert.ok(Date.now() - t0 < 5000, `took ${Date.now() - t0} ms`);
});

test("mediaView builds a pen view with its style and ink", () => {
  const view = mediaView("pen", "balanced", "soft", "bold", 3, DEFAULT_TUNE, "fineliner", "#4a3523");
  assert.deepEqual(view && { medium: view.medium, style: view.style, ink: view.medium === "pen" ? view.ink : "" }, { medium: "pen", style: "fineliner", ink: "#4a3523" });
  assert.equal(mediaView("pen", "balanced", "soft", "bold", 3)?.medium, "pen");
  assert.equal(mediaView("none", "balanced", "soft", "bold", 3), undefined);
});

test("pen sits beside the other media in the shared style lists", () => {
  assert.ok(CHARCOAL_STYLES.length && WASH_STYLES.length && OIL_PASTEL_STYLES.length);
});
