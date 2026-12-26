import { test } from "node:test";
import assert from "node:assert/strict";
import { AGE_GROUPS, ANGLES, CATEGORIES, CLASS_PHASES, DIFFICULTIES, GENDERS, GRID_KINDS, LIGHTINGS, SHOTS, STUDY_MEDIUMS, STUDY_TYPES } from "../src/lib/taxonomy";
import { TAXONOMY_HI, intervalText, optionText } from "../src/lib/taxonomy-hi";

const groups: [keyof typeof TAXONOMY_HI, { value: string; label: string }[]][] = [
  ["category", CATEGORIES],
  ["angle", ANGLES],
  ["lighting", LIGHTINGS],
  ["gender", GENDERS],
  ["phase", CLASS_PHASES],
  ["medium", STUDY_MEDIUMS],
  ["studyType", STUDY_TYPES],
  ["shot", SHOTS],
  ["difficulty", DIFFICULTIES],
  ["ageGroup", AGE_GROUPS],
];

test("every shared option has a Hindi label", () => {
  for (const [group, options] of groups) {
    for (const o of options) {
      const hi = (TAXONOMY_HI[group] as Record<string, string>)[o.value];
      assert.ok(hi, `${group}.${o.value} has no Hindi label`);
      assert.match(hi, /[\u0900-\u097F]/, `${group}.${o.value} should use Devanagari`);
    }
  }
  for (const g of GRID_KINDS) assert.ok((TAXONOMY_HI.grid as Record<string, string>)[g.id], `grid ${g.id} has no Hindi label`);
});

test("optionText uses English unless Hindi is asked for, and falls back when a value is unknown", () => {
  assert.equal(optionText("angle", "profile", "Profile"), "Profile");
  assert.equal(optionText("angle", "profile", "Profile", "hi"), "पार्श्व (प्रोफ़ाइल)");
  assert.equal(optionText("angle", "not-a-value", "Odd", "hi"), "Odd");
});

test("intervalText gives Hindi units", () => {
  assert.equal(intervalText(30, "en"), "30 sec");
  assert.equal(intervalText(30, "hi"), "30 सेकंड");
  assert.equal(intervalText(120, "hi"), "2 मिनट");
});
