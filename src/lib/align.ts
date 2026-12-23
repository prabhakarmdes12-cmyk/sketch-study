export type Pt = { x: number; y: number };

/** CSS matrix(a, b, c, d, e, f) entries. */
export type Matrix = [number, number, number, number, number, number];

/**
 * The scale + rotation + move that lands two points of the drawing exactly on two points
 * of the reference. Proportions are never stretched, so any remaining mismatch is a real
 * drawing error. Returns null when either pair of pins sits on one spot.
 */
export function alignPins(drawing: [Pt, Pt], reference: [Pt, Pt]): { matrix: Matrix; scale: number; degrees: number } | null {
  const dx = drawing[1].x - drawing[0].x;
  const dy = drawing[1].y - drawing[0].y;
  const rx = reference[1].x - reference[0].x;
  const ry = reference[1].y - reference[0].y;
  const len2 = dx * dx + dy * dy;
  if (len2 < 1e-6 || rx * rx + ry * ry < 1e-6) return null;
  const a = (rx * dx + ry * dy) / len2;
  const b = (ry * dx - rx * dy) / len2;
  return {
    matrix: [a, b, -b, a, reference[0].x - (a * drawing[0].x - b * drawing[0].y), reference[0].y - (b * drawing[0].x + a * drawing[0].y)],
    scale: Math.hypot(a, b),
    degrees: (Math.atan2(b, a) * 180) / Math.PI,
  };
}

/** Tilt of the line a→b: 0° is level, 90° is plumb. Points must be in square pixels. */
export function sightAngle(a: Pt, b: Pt): { fromLevel: number; fromPlumb: number; direction: string } {
  const [l, r] = a.x <= b.x ? [a, b] : [b, a];
  const fromLevel = (Math.atan2(Math.abs(r.y - l.y), r.x - l.x) * 180) / Math.PI;
  const rounded = Math.round(fromLevel * 10) / 10;
  const direction = rounded === 0 ? "level" : rounded === 90 ? "plumb" : r.y > l.y ? "falls to the right" : "rises to the right";
  return { fromLevel, fromPlumb: 90 - fromLevel, direction };
}
