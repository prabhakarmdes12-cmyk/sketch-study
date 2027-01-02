import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { makeAiPeopleReferences } from "../src/lib/ai-people-seeds";

const rows = makeAiPeopleReferences();

test("every AI-made person is credited, tagged ai-generated, and has a file in public/refs", () => {
  for (const r of rows) {
    assert.match(r.credit, /AI-generated/, r.slug);
    assert.ok(r.tags.includes("ai-generated"), r.slug);
    assert.ok(existsSync(`public/refs/${r.file}`), r.file);
  }
});

test("the India set has twenty fictional adults in the India collection, and no real-person credit", () => {
  const india = rows.filter((r) => r.tags.includes("india-portrait"));
  assert.equal(india.length, 20);
  for (const r of india) {
    assert.ok(r.tags.includes("india"), r.slug);
    assert.ok(r.tags.includes("fictional"), r.slug);
    assert.equal(r.ageGroup, "adult");
    assert.doesNotMatch(r.credit, /Commons|Pexels|Unsplash/i);
  }
});
