import { test } from "node:test";
import assert from "node:assert/strict";
import { STUDIO_WORDS, studioWord, type StudioWordKey } from "../src/lib/studio-words";

test("every studio word has an English and a Hindi form", () => {
  for (const [key, pair] of Object.entries(STUDIO_WORDS)) {
    assert.ok(pair.en.trim(), `${key} needs English`);
    assert.ok(pair.hi.trim(), `${key} needs Hindi`);
    assert.match(pair.hi, /[\u0900-\u097F]/, `${key} Hindi should use Devanagari`);
  }
});

test("studioWord returns the chosen language, and English by default", () => {
  const key: StudioWordKey = "grid";
  assert.equal(studioWord(key), "Grid");
  assert.equal(studioWord(key, "en"), "Grid");
  assert.equal(studioWord(key, "hi"), "ग्रिड");
});
