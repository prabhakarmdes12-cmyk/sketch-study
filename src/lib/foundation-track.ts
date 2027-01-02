import { getDrill, matchesDrill, drillHref, type Drill } from "./drills";
import { hasImageFile } from "./ref-files";
import type { StudyMode } from "./study-modes";

/**
 * The 30-day Portrait Foundation track. Each day names a drill and the mode the workspace opens in.
 * Timed drills run as a practice session instead, which sets its own timer and steps.
 */
export type TrackDay = { day: number; phase: string; drillId: string; mode: StudyMode; title: string; goal: string };

export const TRACK_LENGTH = 30;

export const FOUNDATION_TRACK: TrackDay[] = [
  { day: 1, phase: "Values first", drillId: "notan-2value", mode: "values", title: "Two values: find the light shape", goal: "Find the one light shape before any edge." },
  { day: 2, phase: "Values first", drillId: "notan-2value", mode: "values", title: "Two values: find the shadow shape", goal: "Block the one shadow shape and leave the rest light." },
  { day: 3, phase: "Values first", drillId: "notan-2value", mode: "values", title: "Squint until the face is two shapes", goal: "Use the squint blur slider to check the big shapes." },
  { day: 4, phase: "Values first", drillId: "notan-2value", mode: "values", title: "Two values on a figure", goal: "Carry the two-value plan from the head down to the body." },
  { day: 5, phase: "Values first", drillId: "notan-2value", mode: "values", title: "Two values from memory, then check", goal: "Draw the two shapes, then compare with the posterized view." },
  { day: 6, phase: "Loomis front & tilt", drillId: "loomis-10", mode: "construction", title: "Loomis front: the sphere and centre line", goal: "Draw the sphere and centre line before any features." },
  { day: 7, phase: "Loomis front & tilt", drillId: "loomis-10", mode: "construction", title: "Loomis front: the brow and eye line", goal: "Place the brow line halfway down the head." },
  { day: 8, phase: "Loomis front & tilt", drillId: "loomis-10", mode: "construction", title: "Loomis front: the jaw hung from the brow", goal: "Hang the jaw from the brow line and check the width." },
  { day: 9, phase: "Loomis front & tilt", drillId: "loomis-10", mode: "construction", title: "Loomis front: three heads, same tilt", goal: "Keep the same tilt across three heads." },
  { day: 10, phase: "Loomis front & tilt", drillId: "head-ladder", mode: "construction", title: "Head ladder: tilt and axis", goal: "Ten quick heads: ball, centre line, brow line, jaw." },
  { day: 11, phase: "Loomis front & tilt", drillId: "head-ladder", mode: "construction", title: "Head ladder: hold the tilt across the sheet", goal: "Keep the tilt steady across the whole sheet." },
  { day: 12, phase: "Loomis front & tilt", drillId: "loomis-10", mode: "construction", title: "Loomis front: a longer head, then compare", goal: "Take one head to the end, then compare it with your first." },
  { day: 13, phase: "Three-quarter & profile", drillId: "profile-turn", mode: "construction", title: "Profile turn: the sphere turns away", goal: "Turn the sphere before adding the features." },
  { day: 14, phase: "Three-quarter & profile", drillId: "profile-turn", mode: "construction", title: "Profile turn: the far eye and cheek", goal: "Place the far eye and cheek behind the centre line." },
  { day: 15, phase: "Three-quarter & profile", drillId: "profile-turn", mode: "construction", title: "Profile turn: the nose and lip edge", goal: "Find the nose and lip edge on the turning plane." },
  { day: 16, phase: "Three-quarter & profile", drillId: "profile-turn", mode: "construction", title: "Profile turn: a full profile", goal: "Take one full profile through to the end." },
  { day: 17, phase: "Three-quarter & profile", drillId: "plumb-sighting", mode: "construction", title: "Plumb line: check the vertical", goal: "Sight the vertical with the plumb line before you draw." },
  { day: 18, phase: "Three-quarter & profile", drillId: "plumb-sighting", mode: "construction", title: "Angle sighting: the tilt of the shoulders", goal: "Measure the shoulder angle against the head tilt." },
  { day: 19, phase: "Three-quarter & profile", drillId: "head-ladder", mode: "construction", title: "Three-quarter head ladder", goal: "Ten three-quarter heads on the same construction." },
  { day: 20, phase: "Three-quarter & profile", drillId: "head-ladder", mode: "construction", title: "Three-quarter head, full study", goal: "One longer three-quarter head with the features added last." },
  { day: 21, phase: "Planes & lighting", drillId: "rim-lit-planes", mode: "values", title: "Planes: the big light side", goal: "Find the large plane that catches the light." },
  { day: 22, phase: "Planes & lighting", drillId: "rim-lit-planes", mode: "values", title: "Planes: the core shadow", goal: "Block the core shadow as one shape." },
  { day: 23, phase: "Planes & lighting", drillId: "rim-lit-planes", mode: "values", title: "Planes: the rim light", goal: "Leave the thin rim light on the far edge." },
  { day: 24, phase: "Planes & lighting", drillId: "edge-hunt", mode: "values", title: "Edge hunt: hard and soft edges", goal: "Mark which edges are hard and which are soft." },
  { day: 25, phase: "Planes & lighting", drillId: "hand-blocks", mode: "construction", title: "Hand blocks: the mitten shape", goal: "Block the hand as a mitten before the fingers." },
  { day: 26, phase: "Full value & colour", drillId: "master-copy", mode: "values", title: "Master copy: value first", goal: "Set the five values before any line." },
  { day: 27, phase: "Full value & colour", drillId: "edge-hunt", mode: "values", title: "Edges on a full study", goal: "Soften the edges that turn away from the light." },
  { day: 28, phase: "Full value & colour", drillId: "master-copy", mode: "color", title: "Colour study: the first wash", goal: "Lay the lightest wash first and keep the highlights clean." },
  { day: 29, phase: "Full value & colour", drillId: "edge-hunt", mode: "values", title: "Full value check", goal: "Squint, then fix the one value that is off." },
  { day: 30, phase: "Full value & colour", drillId: "master-copy", mode: "color", title: "Final study: value, then colour", goal: "Do the whole study: values, then colour, then a critique." },
];

export type TrackLink = { href: string; timed: boolean; drill: Drill; reference?: string };

/** Where a day opens. Timed drills go to a practice session; the rest open a matching reference with the mode set. */
export function trackLink(day: TrackDay, refs: { slug: string; category: string; angle: string; lighting: string; tags?: string[]; src: string }[]): TrackLink | undefined {
  const drill = getDrill(day.drillId);
  if (!drill) return undefined;
  if (drill.segments) return { href: drillHref(drill, ""), timed: true, drill };
  const matches = refs.filter((r) => hasImageFile(r) && matchesDrill(drill, r));
  // Spread the days over the matches, so one drill does not always open the same picture.
  const ref = matches.length ? matches[(day.day - 1) % matches.length] : undefined;
  if (!ref) return { href: `/learn/drills/${drill.id}`, timed: false, drill };
  return { href: `/library/${ref.slug}?drill=${drill.id}&mode=${day.mode}&timer=${drill.minutes * 60}`, timed: false, drill, reference: ref.slug };
}

import { STUDIO_WORDS } from "./studio-words";
import { STUDY_MODES } from "./study-modes";

/** The English mode name, for the track cards. */
export function modeName(mode: StudyMode): string {
  const entry = STUDY_MODES.find((m) => m.value === mode);
  return entry ? STUDIO_WORDS[entry.label].en : mode;
}

/** A day as the cards show it: the link, the mode in English, and the drill's minutes. */
export type TrackCard = { day: number; phase: string; title: string; goal: string; mode: string; minutes: number; timed: boolean; href: string };

export function trackCards(refs: Parameters<typeof trackLink>[1]): TrackCard[] {
  return FOUNDATION_TRACK.flatMap((d) => {
    const link = trackLink(d, refs);
    if (!link) return [];
    return [{ day: d.day, phase: d.phase, title: d.title, goal: d.goal, mode: modeName(d.mode), minutes: link.drill.minutes, timed: link.timed, href: link.href }];
  });
}
