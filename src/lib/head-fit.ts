import type { V3 } from "./planar-head";

/** Where a head sits in a picture, in the terms the guides use: percent of the picture and degrees. */
export type HeadFit = { box: { x: number; y: number; w: number; h: number }; rot: number; yaw: number; pitch: number };

/** Points of the face mesh and where each one is on the guide head. Paired points are mirrored. */
const MIDDLE: [index: number, y: number, z: number, weight: number][] = [
  [10, 0.19, 0.35, 0.5],
  [168, 0.485, 0.385, 1],
  [1, 0.67, 0.52, 0.6],
  [2, 0.715, 0.43, 1],
  [13, 0.81, 0.42, 0.7],
  [152, 1, 0.36, 1],
];
const PAIRS: [left: number, right: number, x: number, y: number, z: number, weight: number][] = [
  [33, 263, 0.2, 0.505, 0.285, 1],
  [133, 362, 0.07, 0.505, 0.335, 1],
  [105, 334, 0.135, 0.425, 0.37, 0.7],
  [61, 291, 0.1, 0.81, 0.365, 0.6],
  [234, 454, 0.315, 0.54, 0.05, 1],
  [172, 397, 0.25, 0.83, 0.1, 0.7],
];
const POINTS: { i: number; at: V3; weight: number }[] = [
  ...MIDDLE.map(([i, y, z, weight]) => ({ i, at: [0, y - 0.5, z] as V3, weight })),
  ...PAIRS.flatMap(([l, r, x, y, z, weight]) => [
    { i: l, at: [-x, y - 0.5, z] as V3, weight },
    { i: r, at: [x, y - 0.5, z] as V3, weight },
  ]),
];

/** The mesh reads a true side view as a turn of about 30 to 60 degrees. */
const SIDE_FROM = 40;

/** The turn that best lines up two sets of points (Horn's method). */
function bestTurn(from: V3[], to: V3[], weight: number[]): number[][] {
  const s = [0, 1, 2].map((a) => [0, 1, 2].map((b) => from.reduce((sum, p, i) => sum + weight[i] * p[a] * to[i][b], 0)));
  const [[xx, xy, xz], [yx, yy, yz], [zx, zy, zz]] = s;
  const n = [
    [xx + yy + zz, yz - zy, zx - xz, xy - yx],
    [yz - zy, xx - yy - zz, xy + yx, zx + xz],
    [zx - xz, xy + yx, yy - xx - zz, yz + zy],
    [xy - yx, zx + xz, yz + zy, zz - xx - yy],
  ];
  // Adding this makes every eigenvalue positive, so repeated multiplying settles on the largest.
  const lift = Math.max(...n.map((row) => row.reduce((sum, v) => sum + Math.abs(v), 0)));
  let q = [1, 0.01, 0.01, 0.01];
  for (let k = 0; k < 300; k++) {
    const next = n.map((row, i) => row.reduce((sum, v, j) => sum + v * q[j], lift * q[i]));
    const size = Math.hypot(...next) || 1;
    q = next.map((v) => v / size);
  }
  const [w, x, y, z] = q;
  return [
    [1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)],
    [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)],
    [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)],
  ];
}

/** A head seen from the side: the mesh under-turns it, but its forehead, nose and chin still follow the outline. */
function fitSide(mesh: ArrayLike<number>[], yaw: number): { x: number; y: number; size: number; tilt: number } {
  const points = MIDDLE.map(([i, y, z, weight]) => ({ at: [z * Math.sin(yaw), y - 0.5], to: [mesh[i][0], mesh[i][1]], weight }));
  const total = points.reduce((sum, p) => sum + p.weight, 0);
  const middle = (pick: "at" | "to") => [0, 1].map((k) => points.reduce((sum, p) => sum + p.weight * p[pick][k], 0) / total);
  const [a, b] = [middle("at"), middle("to")];
  let [along, turn, spread] = [0, 0, 0];
  for (const { at, to, weight } of points) {
    const [px, py, qx, qy] = [at[0] - a[0], at[1] - a[1], to[0] - b[0], to[1] - b[1]];
    along += weight * (px * qx + py * qy);
    turn += weight * (px * qy - py * qx);
    spread += weight * (px * px + py * py);
  }
  const [c, s] = [along / spread, turn / spread];
  return { x: b[0] - (c * a[0] - s * a[1]), y: b[1] - (s * a[0] + c * a[1]), size: Math.hypot(c, s), tilt: Math.atan2(s, c) };
}

/**
 * Fits the guide head to a face mesh. Mesh points are in picture pixels, with depth growing away
 * from the viewer. Returns nothing when the points don't form a believable head. A picture already filed
 * as a profile is fitted as a side view.
 */
export function fitHead(mesh: ArrayLike<number>[], width: number, height: number, angle?: string): HeadFit | undefined {
  if (mesh.length < 455) return;
  const seen = POINTS.map(({ i }): V3 => [mesh[i][0], mesh[i][1], -mesh[i][2]]);
  const weight = POINTS.map((p) => p.weight);
  const total = weight.reduce((a, b) => a + b, 0);
  const middle = (points: V3[]) => [0, 1, 2].map((k) => points.reduce((sum, p, i) => sum + weight[i] * p[k], 0) / total) as unknown as V3;
  const [a, b] = [middle(POINTS.map((p) => p.at)), middle(seen)];
  const less = (p: V3, m: V3): V3 => [p[0] - m[0], p[1] - m[1], p[2] - m[2]];
  const model = POINTS.map((p) => less(p.at, a));
  const target = seen.map((p) => less(p, b));
  const r = bestTurn(model, target, weight);
  const turned = model.map((p) => r.map((row) => row[0] * p[0] + row[1] * p[1] + row[2] * p[2]));
  // Size comes from what is seen across the picture; the depth of a mesh is only an estimate.
  const across = (f: (i: number, k: number) => number) => turned.reduce((sum, _, i) => sum + weight[i] * (f(i, 0) + f(i, 1)), 0);
  const size = across((i, k) => turned[i][k] * target[i][k]) / across((i, k) => turned[i][k] ** 2);
  if (!(size > 0)) return;
  const miss = Math.sqrt(across((i, k) => (turned[i][k] * size - target[i][k]) ** 2) / total) / size;
  if (miss > 0.09) return;

  const deg = 180 / Math.PI;
  const round = (v: number, places = 0) => Math.round(v * 10 ** places) / 10 ** places;
  const place = (x: number, y: number, tall: number) => {
    const w = ((tall * 0.75) / width) * 100;
    const h = (tall / height) * 100;
    return { x: round((x / width) * 100 - w / 2, 2), y: round((y / height) * 100 - h / 2, 2), w: round(w, 2), h: round(h, 2) };
  };
  const yaw = round(Math.atan2(-r[2][0], r[2][2]) * deg);
  if (angle === "profile" && Math.abs(yaw) >= SIDE_FROM) {
    const turn = Math.sign(yaw) * Math.min(88, 66 + (Math.abs(yaw) - SIDE_FROM) * 2.75);
    const side = fitSide(mesh, turn / deg);
    return { box: place(side.x, side.y, side.size), rot: round(side.tilt * deg), yaw: round(turn), pitch: 0 };
  }
  const centre = [0, 1].map((k) => b[k] - size * (r[k][0] * a[0] + r[k][1] * a[1] + r[k][2] * a[2]));
  return {
    box: place(centre[0], centre[1], size),
    rot: round(Math.atan2(-r[0][1], r[1][1]) * deg),
    yaw,
    pitch: round(-Math.asin(Math.max(-1, Math.min(1, r[2][1]))) * deg),
  };
}

/** Where the head guide starts: on the sitter's head when it is known, or turned to the stated angle. */
export function startingHead(ref: { width: number; height: number; angle?: string; fit?: HeadFit }): HeadFit {
  if (ref.fit) return ref.fit;
  const h = 40;
  const w = (((h / 100) * ref.height * 0.75) / ref.width) * 100;
  const yaw = { "three-quarter": 42, profile: 90, "lost-profile": 110 }[ref.angle ?? ""] ?? 0;
  return { box: { x: 50 - w / 2, y: 12, w, h }, rot: 0, yaw, pitch: 0 };
}
