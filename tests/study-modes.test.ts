import { test } from "node:test";
import assert from "node:assert/strict";
import { defaultMode, sectionVisible, STUDY_MODES } from "../src/lib/study-modes";
import { STUDIO_WORDS } from "../src/lib/studio-words";

test("every mode's label and hint exist in both languages", () => {
  for (const m of STUDY_MODES) {
    assert.ok(STUDIO_WORDS[m.label].en && STUDIO_WORDS[m.label].hi, m.label);
    if (m.hint) assert.ok(STUDIO_WORDS[m.hint].en && STUDIO_WORDS[m.hint].hi, m.hint);
  }
});

test("each focused mode shows its own sections only", () => {
  assert.equal(sectionVisible("construction", "guide"), true);
  assert.equal(sectionVisible("construction", "values"), false);
  assert.equal(sectionVisible("values", "values"), true);
  assert.equal(sectionVisible("color", "paint"), true);
  assert.equal(sectionVisible("critique", "compare"), true);
  assert.equal(sectionVisible("critique", "paint"), false);
});

test("All tools shows every section, including the paper crop", () => {
  for (const s of ["measure", "guide", "grid", "values", "paint", "compare", "paper"] as const) {
    assert.equal(sectionVisible("all", s), true, s);
  }
});

test("a drill opens in the mode it trains; no drill opens in construction", () => {
  assert.equal(defaultMode(undefined, undefined), "construction");
  assert.equal(defaultMode({ levels: 2 }, "pencil"), "values");
  assert.equal(defaultMode({ blur: 8 }, "pencil"), "values");
  assert.equal(defaultMode({ guide: "loomis" }, "pencil"), "construction");
  assert.equal(defaultMode({ guide: "loomis" }, "watercolor"), "color");
});
