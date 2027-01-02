import { test } from "node:test";
import assert from "node:assert/strict";
import { FOUNDATION_TRACK, TRACK_LENGTH, trackCards, trackLink, modeName } from "../src/lib/foundation-track";
import { currentDay, parseDone } from "../src/lib/foundation-progress";
import { getDrill } from "../src/lib/drills";

const refs = [
  { slug: "ref-a", category: "face", angle: "front", lighting: "dramatic", tags: [], src: "/refs/ref-a.jpg" },
  { slug: "ref-b", category: "face", angle: "three-quarter", lighting: "rembrandt", tags: [], src: "/refs/ref-b.jpg" },
];

test("the track has 30 consecutive days, each with a known drill and a known mode", () => {
  assert.equal(FOUNDATION_TRACK.length, TRACK_LENGTH);
  FOUNDATION_TRACK.forEach((d, i) => {
    assert.equal(d.day, i + 1);
    assert.ok(getDrill(d.drillId), d.drillId);
    assert.ok(["construction", "values", "color", "critique"].includes(d.mode), d.mode);
  });
});

test("the phases follow the brief: values 1-5, Loomis 6-12, profile 13-20, planes 21-25, full value and colour 26-30", () => {
  const phaseOf = (n: number) => FOUNDATION_TRACK[n - 1].phase;
  assert.equal(phaseOf(1), "Values first");
  assert.equal(phaseOf(5), "Values first");
  assert.equal(phaseOf(6), "Loomis front & tilt");
  assert.equal(phaseOf(12), "Loomis front & tilt");
  assert.equal(phaseOf(13), "Three-quarter & profile");
  assert.equal(phaseOf(20), "Three-quarter & profile");
  assert.equal(phaseOf(21), "Planes & lighting");
  assert.equal(phaseOf(25), "Planes & lighting");
  assert.equal(phaseOf(26), "Full value & colour");
  assert.equal(phaseOf(30), "Full value & colour");
});

test("a timed drill links to practice; a reference drill links to a matching picture with the mode", () => {
  const timed = trackLink(FOUNDATION_TRACK[12], refs); // day 13, profile-turn (timed)
  assert.equal(timed?.timed, true);
  assert.equal(timed?.href, "/practice?drill=profile-turn");
  const ref = trackLink(FOUNDATION_TRACK[0], refs); // day 1, notan-2value
  assert.equal(ref?.timed, false);
  assert.match(ref!.href, /^\/library\/ref-[ab]\?drill=notan-2value&mode=values&timer=\d+$/);
});

test("days spread over the matching pictures rather than repeating one", () => {
  const a = trackLink(FOUNDATION_TRACK[0], refs)!.href;
  const b = trackLink(FOUNDATION_TRACK[1], refs)!.href;
  assert.notEqual(a, b);
});

test("trackCards gives English mode names and the drill's minutes", () => {
  const cards = trackCards(refs);
  assert.equal(cards.length, TRACK_LENGTH);
  assert.equal(cards[0].mode, "Values & Notan");
  assert.equal(cards[0].minutes, getDrill("notan-2value")!.minutes);
  assert.equal(modeName("construction"), "Construction");
});

test("saved progress is cleaned: bad, duplicate and out-of-range days are dropped", () => {
  assert.deepEqual(parseDone(null), []);
  assert.deepEqual(parseDone("not json"), []);
  assert.deepEqual(parseDone(JSON.stringify({ done: [3, 1, 3, 0, 31, "2", 2.5, 30] })), [1, 3, 30]);
});

test("the first undone day is today; all done stays on day 30", () => {
  assert.equal(currentDay([]), 1);
  assert.equal(currentDay([1, 2, 4]), 3);
  assert.equal(currentDay(Array.from({ length: 30 }, (_, i) => i + 1)), 30);
});
