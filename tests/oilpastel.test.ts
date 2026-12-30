import { test } from "node:test";
import assert from "node:assert/strict";
import { OIL_PASTEL_STEPS, OIL_PASTEL_STYLES, drawOilPastel, type OilPastelStyle } from "../src/lib/oilpastel";
import { mediaView } from "../src/lib/media-view";
import { DEFAULT_TUNE } from "../src/lib/paint-tune";
import { CHARCOAL_STYLES } from "../src/lib/charcoal";
import { WASH_STYLES } from "../src/lib/watercolor";

/** A small picture with a dark side, a light side and an edge between them. */
function sample(w = 96, h = 128) {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const light = x < w / 2 ? 230 : 40;
      data[i] = light;
      data[i + 1] = Math.round(light * 0.8 + y * 0.2);
      data[i + 2] = Math.round(light * 0.6);
      data[i + 3] = 255;
    }
  }
  return { data, w, h };
}

test("every oil-pastel style and step is named once", () => {
  const values = OIL_PASTEL_STYLES.map((s) => s.value);
  assert.equal(new Set(values).size, values.length);
  assert.deepEqual(Object.keys(OIL_PASTEL_STEPS).sort(), ["1", "2", "3", "4"]);
  for (const s of OIL_PASTEL_STYLES) assert.ok(s.label && s.hint, `${s.value} needs a label and hint`);
});

test("drawOilPastel returns an opaque RGBA picture of the same size", () => {
  const { data, w, h } = sample();
  const out = drawOilPastel(data, w, h, "bold", 4, DEFAULT_TUNE);
  assert.equal(out.length, w * h * 4);
  for (let i = 3; i < out.length; i += 4) assert.equal(out[i], 255);
});

test("drawOilPastel is deterministic for the same input", () => {
  const { data, w, h } = sample();
  const a = drawOilPastel(data, w, h, "rough", 3, DEFAULT_TUNE);
  const b = drawOilPastel(data, w, h, "rough", 3, DEFAULT_TUNE);
  assert.deepEqual(Array.from(a), Array.from(b));
});

test("each style paints differently, and the build-up adds colour", () => {
  const { data, w, h } = sample();
  const outs = OIL_PASTEL_STYLES.map((s) => Array.from(drawOilPastel(data, w, h, s.value as OilPastelStyle, 4, DEFAULT_TUNE)));
  for (let a = 0; a < outs.length; a++) for (let b = a + 1; b < outs.length; b++) assert.notDeepEqual(outs[a], outs[b]);
  const first = drawOilPastel(data, w, h, "bold", 1, DEFAULT_TUNE);
  const last = drawOilPastel(data, w, h, "bold", 4, DEFAULT_TUNE);
  assert.notDeepEqual(Array.from(first), Array.from(last));
});

test("the picture keeps the light and dark sides of the photo", () => {
  const { data, w, h } = sample();
  const out = drawOilPastel(data, w, h, "bold", 4, DEFAULT_TUNE);
  const mean = (x0: number, x1: number) => {
    let sum = 0;
    let count = 0;
    for (let y = 0; y < h; y++) for (let x = x0; x < x1; x++) {
      sum += out[(y * w + x) * 4];
      count++;
    }
    return sum / count;
  };
  // The sample is light on the left and dark on the right, so the painted picture must keep that order.
  assert.ok(mean(0, w / 2) > mean(w / 2, w), "the light half should stay lighter than the dark half");
});

test("mediaView passes the chosen oil-pastel style through", () => {
  for (const s of OIL_PASTEL_STYLES) {
    const view = mediaView("oilpastel", "balanced", "soft", s.value as OilPastelStyle, 2, DEFAULT_TUNE);
    assert.equal(view?.medium, "oilpastel");
    assert.equal(view?.style, s.value);
  }
  assert.equal(mediaView("none", "balanced", "soft", "bold", 4), undefined);
});

test("the other media keep their own style lists", () => {
  assert.ok(CHARCOAL_STYLES.length > 0);
  assert.ok(WASH_STYLES.length > 0);
  const wash = mediaView("watercolor", "loose", "soft", "bold", 4);
  assert.equal(wash?.style, "loose");
  const coal = mediaView("charcoal", "balanced", "dramatic", "bold", 4);
  assert.equal(coal?.style, "dramatic");
});
