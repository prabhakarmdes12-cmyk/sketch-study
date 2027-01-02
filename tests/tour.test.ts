import { test } from "node:test";
import assert from "node:assert/strict";
import { TOUR_STEPS } from "../src/lib/tour";
import { STUDIO_WORDS } from "../src/lib/studio-words";
import { STUDY_MODES } from "../src/lib/study-modes";

test("the tour has three steps, each with a mode the selector offers", () => {
  assert.equal(TOUR_STEPS.length, 3);
  for (const s of TOUR_STEPS) {
    assert.ok(STUDY_MODES.some((m) => m.value === s.mode), s.mode);
  }
});

test("every tour step has its title and body in English and Hindi", () => {
  for (const s of TOUR_STEPS) {
    for (const key of [s.title, s.body]) {
      assert.ok(STUDIO_WORDS[key].en, key);
      assert.ok(STUDIO_WORDS[key].hi, key);
    }
  }
});

test("the three steps follow the brief: big shapes, proportions, compare and log", () => {
  assert.deepEqual(
    TOUR_STEPS.map((s) => s.title),
    ["tourStep1Title", "tourStep2Title", "tourStep3Title"],
  );
  assert.equal(STUDIO_WORDS.tourStep1Title.en, "See big shapes first");
  assert.equal(STUDIO_WORDS.tourStep2Title.en, "Check proportions");
  assert.equal(STUDIO_WORDS.tourStep3Title.en, "Compare & log");
});
