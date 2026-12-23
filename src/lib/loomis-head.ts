import { rotateHead, type HeadPose, type V3 } from "./planar-head";

/**
 * The Loomis construction as 3D curves, so it can be turned to match any head: a ball with its
 * sides sliced off, the lines that wrap round it, and the jaw hung underneath.
 *
 * Units are head-heights, as in planar-head.ts. The hairline, brow and nose base sit a third of
 * the face apart, so the ball is centred on the brow and the sliced side runs from hairline to nose.
 */
const BROW = 3 / 7;
const BALL = 3 / 7;
const SIDE = 2 / 7;
/** How far out the sides are sliced off. */
const FLAT = Math.sqrt(BALL ** 2 - SIDE ** 2);
const RAD = Math.PI / 180;

/** Cross-sections of the face from brow to chin: half-width, depth at the edge, depth at the front. */
const SECTIONS: { y: number; w: number; back: number; front: number }[] = [
  { y: 5 / 7, w: FLAT, back: 0, front: 0.425 },
  { y: 0.81, w: 0.285, back: 0.03, front: 0.42 },
  { y: 0.92, w: 0.185, back: 0.19, front: 0.405 },
  { y: 1, w: 0.075, back: 0.33, front: 0.385 },
];

type Point = { p: V3; n: V3 };
/** A point on the ball or face front. `u` runs from -1, one edge, to 1, the other. */
function faceAt(y: number, u: number): Point {
  const brow = Math.asin(FLAT / BALL) * u;
  const onBall: V3 = [BALL * Math.sin(brow), BROW, BALL * Math.cos(brow)];
  const section = (s: (typeof SECTIONS)[number]): V3 => [s.w * Math.sin((u * Math.PI) / 2), s.y, s.back + (s.front - s.back) * Math.cos((u * Math.PI) / 2)];
  const mix = (a: V3, b: V3): V3 => {
    const t = Math.min(1, Math.max(0, (y - a[1]) / (b[1] - a[1])));
    return [a[0] + (b[0] - a[0]) * t, y, a[2] + (b[2] - a[2]) * t];
  };
  const next = SECTIONS.findIndex((s) => y <= s.y + 1e-9);
  const p = next <= 0 ? mix(onBall, section(SECTIONS[0])) : mix(section(SECTIONS[next - 1]), section(SECTIONS[next]));
  return { p, n: [Math.sin((u * Math.PI) / 2), 0, Math.cos((u * Math.PI) / 2)] };
}

const range = (from: number, to: number, steps: number) => Array.from({ length: steps + 1 }, (_, i) => from + ((to - from) * i) / steps);

/** A smooth curve through the given points. */
function smooth(points: V3[], steps = 8): V3[] {
  const at = (i: number) => points[Math.min(points.length - 1, Math.max(0, i))];
  return points.slice(1).flatMap((_, i) => {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    return range(0, 1, steps)
      .slice(i ? 1 : 0)
      .map((t) => [0, 1, 2].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3)) as unknown as V3);
  });
}

/** Takes the corners off a line and leaves its ends where they are. */
function soften<T extends readonly number[]>(line: T[], passes = 4): T[] {
  let out = line;
  for (let i = 0; i < passes; i++) out = out.map((p, k) => (k && k < out.length - 1 ? (p.map((v, a) => (out[k - 1][a] + 2 * v + out[k + 1][a]) / 4) as unknown as T) : p));
  return out;
}

const ballRow = (y: number, reach: number): Point[] => {
  const r = Math.sqrt(BALL ** 2 - (y - BROW) ** 2);
  return range(-reach, reach, 36).map((a) => {
    const p: V3 = [r * Math.sin(a), y, r * Math.cos(a)];
    return { p, n: [p[0] / BALL, (p[1] - BROW) / BALL, p[2] / BALL] };
  });
};

const HAIRLINE = ballRow(1 / 7, Math.PI / 2);
const BROW_LINE = ballRow(BROW, Math.asin(FLAT / BALL));
const NOSE_LINE = range(-1, 1, 36).map((u) => faceAt(5 / 7, u));
const MOUTH_LINE = range(-0.32, 0.32, 10).map((u) => faceAt(0.81, u));
const CENTRE_LINE: Point[] = [
  ...range(-90, 0, 24).map((a): Point => {
    const n: V3 = [0, Math.sin(a * RAD), Math.cos(a * RAD)];
    return { p: [0, BROW + BALL * n[1], BALL * n[2]], n };
  }),
  ...range(BROW, 1, 20).slice(1).map((y) => faceAt(y, 0)),
];

/** One side of the head. `s` is 1 for the side that starts on the viewer's right. */
const sideCurves = (s: 1 | -1) => ({
  oval: range(0, 360, 48).map((a): V3 => [s * FLAT, BROW + SIDE * Math.sin(a * RAD), SIDE * Math.cos(a * RAD)]),
  upright: [[s * FLAT, BROW - SIDE, 0], [s * FLAT, BROW + SIDE, 0]] as V3[],
  level: [[s * FLAT, BROW, SIDE], [s * FLAT, BROW, -SIDE]] as V3[],
  jaw: soften([...range(5 / 7, 1, 18).map((y) => faceAt(y, s).p), ...range(s, 0, 8).slice(1).map((u) => faceAt(1, u).p)], 3),
  cheek: smooth([[s * FLAT, BROW, 0.02], [s * FLAT, 0.485, 0.13], [s * 0.285, 0.59, 0.245], [s * 0.215, 0.73, 0.3], [s * 0.15, 0.87, 0.315], [s * 0.09, 0.985, 0.335]]),
});
const SIDES = [sideCurves(1), sideCurves(-1)];

/** The outer edge of a set of points. */
function outline(points: [number, number][]): [number, number][] {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list: [number, number][]) => {
    const out: [number, number][] = [];
    for (const p of list) {
      while (out.length > 1) {
        const [a, b] = out.slice(-2);
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        out.pop();
      }
      out.push(p);
    }
    return out;
  };
  const [low, high] = [half(sorted), half(sorted.reverse())];
  return [...low.slice(0, -1), ...high];
}

export type LoomisLine = {
  id: "ball" | "oval" | "cross" | "centre" | "brow" | "hairline" | "nose" | "mouth" | "jaw" | "cheek";
  /** x in head-heights from the middle of the box, y 0 to 1 from crown to chin. */
  points: [number, number][];
  /** Drawn thinner: the lines that divide the main shapes. */
  light?: boolean;
};

/** Lines left out of the simple version. */
export const LOOMIS_DETAIL: LoomisLine["id"][] = ["hairline", "nose", "mouth", "cheek", "cross"];
export const LOOMIS_NAMES: Partial<Record<LoomisLine["id"], string>> = { hairline: "Hairline", brow: "Brow", nose: "Nose base", mouth: "Mouth", centre: "Centre line", oval: "Side plane" };

export function projectLoomis(pose: Pick<HeadPose, "yaw" | "pitch">): LoomisLine[] {
  const turn = rotateHead(pose);
  const flat = (p: V3): [number, number] => {
    const q = turn([p[0], p[1] - 0.5, p[2]]);
    return [q[0], q[1] + 0.5];
  };
  /** The longest run of points on the near side of the form. */
  const seen = (line: Point[]) => {
    let best: Point[] = [];
    let run: Point[] = [];
    for (const point of line) {
      run = turn(point.n)[2] > -0.03 ? [...run, point] : [];
      if (run.length > best.length) best = run;
    }
    return best.map((x) => flat(x.p));
  };

  const centre = flat([0, BROW, 0]);
  // How far along the head's own left-right axis a point on the ball's edge sits. Past the flat it has been sliced off.
  const [ax, ay] = turn([1, 0, 0]);
  const rim = range(0, 360, 90)
    .map((a): [number, number] => [BALL * Math.cos(a * RAD), BALL * Math.sin(a * RAD)])
    .filter(([x, y]) => Math.abs(x * ax + y * ay) <= FLAT)
    .map(([x, y]): [number, number] => [centre[0] + x, centre[1] + y]);
  const lines: LoomisLine[] = [
    { id: "ball", points: outline([...rim, ...SIDES.flatMap((side) => side.oval.map(flat))]) },
    { id: "hairline", points: seen(HAIRLINE), light: true },
    { id: "brow", points: seen(BROW_LINE) },
    { id: "nose", points: seen(NOSE_LINE), light: true },
    { id: "mouth", points: seen(MOUTH_LINE), light: true },
    { id: "centre", points: seen(CENTRE_LINE) },
  ];
  SIDES.forEach((side, i) => {
    const s = i ? -1 : 1;
    const facing = turn([s, 0, 0])[2];
    if (facing > -0.02) {
      lines.push({ id: "oval", points: side.oval.map(flat) }, { id: "cross", points: side.upright.map(flat), light: true }, { id: "cross", points: side.level.map(flat), light: true });
      lines.push({ id: "jaw", points: side.jaw.map(flat) }, { id: "cheek", points: side.cheek.map(flat), light: true });
    } else {
      // The far side is hidden, so its edge is wherever the face front reaches furthest out.
      const reach = (y: number) =>
        range(-1, 1, 40)
          .map((u) => ({ u, at: flat(faceAt(y, u).p) }))
          .reduce((far, q) => (q.at[0] * s > far.at[0] * s ? q : far));
      const under = range(reach(1).u, 0, 8).slice(1).map((u) => flat(faceAt(1, u).p));
      lines.push({ id: "jaw", points: soften([...range(BROW, 1, 24).map((y) => reach(y).at), ...under], 6) });
    }
  });
  return lines.filter((l) => l.points.length > 1);
}
