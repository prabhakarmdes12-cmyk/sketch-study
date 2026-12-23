/**
 * A simplified planar (Asaro-style) head as a small 3D mesh, so the same guide can be
 * turned to match front, three-quarter and profile references and re-lit from any side.
 *
 * Units are head-heights: y runs 0 (crown) → 1 (chin), x is right, z is toward the viewer.
 * Vertical landmarks match the Loomis guide: hairline 1/7, brow 3/7, eyes 1/2, nose 5/7.
 */
export type V3 = readonly [number, number, number];

/** Points on the center line. */
const CENTER: Record<string, V3> = {
  crown: [0, 0, -0.05],
  hair: [0, 0.14, 0.3],
  forehead: [0, 0.29, 0.4],
  glabella: [0, 0.42, 0.42],
  nasion: [0, 0.485, 0.385],
  bridge: [0, 0.59, 0.455],
  noseTip: [0, 0.67, 0.53],
  noseBase: [0, 0.715, 0.425],
  lipTop: [0, 0.775, 0.44],
  mouth: [0, 0.81, 0.42],
  lipBottom: [0, 0.855, 0.42],
  chinCrease: [0, 0.885, 0.39],
  chin: [0, 0.945, 0.405],
  chinUnder: [0, 1, 0.35],
  throat: [0, 0.95, 0.1],
  crownBack: [0, 0.055, -0.3],
  back: [0, 0.3, -0.47],
  occiput: [0, 0.66, -0.36],
};

/** Points on the right half; the left half is mirrored. */
const SIDE: Record<string, V3> = {
  topSide: [0.2, 0.035, -0.05],
  hairSide: [0.17, 0.155, 0.265],
  frontal: [0.205, 0.29, 0.325],
  browIn: [0.055, 0.43, 0.41],
  browOut: [0.235, 0.43, 0.3],
  templeTop: [0.3, 0.15, 0],
  temple: [0.305, 0.32, 0.12],
  noseRoot: [0.03, 0.495, 0.375],
  eyeIn: [0.065, 0.505, 0.345],
  eyeOut: [0.2, 0.505, 0.285],
  lidTop: [0.132, 0.475, 0.355],
  lidLow: [0.132, 0.528, 0.35],
  bridgeSide: [0.035, 0.59, 0.435],
  tipSide: [0.045, 0.67, 0.5],
  wing: [0.085, 0.695, 0.4],
  noseCheek: [0.072, 0.6, 0.36],
  cheekFront: [0.205, 0.6, 0.315],
  cheekSide: [0.295, 0.565, 0.17],
  cheekBack: [0.325, 0.55, 0],
  lipPeak: [0.03, 0.772, 0.435],
  mouthCorner: [0.1, 0.81, 0.365],
  lipLowSide: [0.055, 0.853, 0.4],
  cheekLow: [0.165, 0.76, 0.315],
  chinSide: [0.075, 0.945, 0.375],
  chinUnderSide: [0.065, 0.995, 0.33],
  jawFront: [0.17, 0.895, 0.255],
  jawAngle: [0.28, 0.775, 0.02],
  skullTopBack: [0.19, 0.09, -0.3],
  skullSide: [0.335, 0.25, -0.16],
  skullBack: [0.26, 0.42, -0.36],
  neckBack: [0.22, 0.7, -0.24],
  earTop: [0.375, 0.44, -0.1],
  earBack: [0.37, 0.58, -0.12],
  earLobe: [0.325, 0.7, -0.03],
};

/** Planes of the right half, listed around their perimeter. */
const FACES: string[][] = [
  ["crown", "topSide", "hairSide", "hair"],
  ["hair", "hairSide", "frontal", "forehead"],
  ["forehead", "frontal", "browOut", "browIn", "glabella"],
  ["topSide", "templeTop", "hairSide"],
  ["hairSide", "templeTop", "temple", "frontal"],
  ["frontal", "temple", "browOut"],
  ["browOut", "temple", "cheekSide", "eyeOut"],
  ["glabella", "browIn", "noseRoot", "nasion"],
  ["browIn", "eyeIn", "noseRoot"],
  ["browIn", "browOut", "eyeOut", "lidTop", "eyeIn"],
  ["eyeIn", "lidTop", "eyeOut", "lidLow"],
  ["eyeIn", "lidLow", "eyeOut", "cheekFront", "noseCheek"],
  ["nasion", "noseRoot", "bridgeSide", "bridge"],
  ["bridge", "bridgeSide", "tipSide", "noseTip"],
  ["noseRoot", "eyeIn", "noseCheek", "bridgeSide"],
  ["bridgeSide", "noseCheek", "wing", "tipSide"],
  ["noseTip", "tipSide", "wing", "noseBase"],
  ["noseCheek", "cheekFront", "cheekLow", "wing"],
  ["noseBase", "wing", "mouthCorner", "lipPeak", "lipTop"],
  ["wing", "cheekLow", "mouthCorner"],
  ["lipTop", "lipPeak", "mouthCorner", "mouth"],
  ["mouth", "mouthCorner", "lipLowSide", "lipBottom"],
  ["lipBottom", "lipLowSide", "chinCrease"],
  ["chinCrease", "lipLowSide", "chinSide", "chin"],
  ["chin", "chinSide", "chinUnderSide", "chinUnder"],
  ["mouthCorner", "cheekLow", "jawFront", "chinSide", "lipLowSide"],
  ["eyeOut", "cheekSide", "cheekFront"],
  ["cheekFront", "cheekSide", "jawFront", "cheekLow"],
  ["cheekSide", "cheekBack", "jawAngle", "jawFront"],
  ["chinSide", "jawFront", "chinUnderSide"],
  ["chinUnderSide", "jawFront", "jawAngle", "throat", "chinUnder"],
  ["temple", "cheekBack", "cheekSide"],
  ["templeTop", "skullSide", "cheekBack", "temple"],
  ["topSide", "skullTopBack", "skullSide", "templeTop"],
  ["crown", "crownBack", "skullTopBack", "topSide"],
  ["crownBack", "back", "skullTopBack"],
  ["back", "skullBack", "skullSide", "skullTopBack"],
  ["back", "occiput", "neckBack", "skullBack"],
  ["cheekBack", "skullSide", "skullBack", "neckBack", "jawAngle"],
  ["cheekBack", "earTop", "earBack", "earLobe"],
];

const HEAD_CENTER: V3 = [0, 0.5, 0];

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a: V3): V3 => {
  const n = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / n, a[1] / n, a[2] / n];
};

/** Newell normal, which stays stable for the slightly non-flat planes above. */
function normalOf(points: V3[]): V3 {
  let x = 0;
  let y = 0;
  let z = 0;
  points.forEach((p, i) => {
    const q = points[(i + 1) % points.length];
    x += (p[1] - q[1]) * (p[2] + q[2]);
    y += (p[2] - q[2]) * (p[0] + q[0]);
    z += (p[0] - q[0]) * (p[1] + q[1]);
  });
  return unit([x, y, z]);
}

const centroid = (points: V3[]): V3 => {
  const s = points.reduce<[number, number, number]>((a, p) => [a[0] + p[0], a[1] + p[1], a[2] + p[2]], [0, 0, 0]);
  return [s[0] / points.length, s[1] / points.length, s[2] / points.length];
};

const MESH: { points: V3[]; normal: V3 }[] = FACES.flatMap((names) => {
  const right = names.map((n) => CENTER[n] ?? SIDE[n]);
  const left = right.map((p): V3 => [-p[0], p[1], p[2]]);
  return [right, left].map((points) => {
    const n = normalOf(points);
    const outward = dot(n, sub(centroid(points), HEAD_CENTER)) >= 0;
    return { points, normal: outward ? n : ([-n[0], -n[1], -n[2]] as V3) };
  });
});

export type HeadPlane = {
  /** Polygon corners; x in head-heights from the box center, y 0–1 from crown to chin. */
  points: [number, number][];
  /** 0 = facing fully away from the light, 1 = facing it. */
  light: number;
  /** True when the plane belongs to the shadow family. */
  shadow: boolean;
};

export type HeadPose = {
  /** Degrees. Positive turns the face toward the viewer's right. */
  yaw: number;
  /** Degrees. Positive looks down. */
  pitch: number;
  /** Degrees around the head: -90 left, 0 in front, 90 right. */
  lightAngle: number;
};

export const DEFAULT_HEAD_POSE: HeadPose = { yaw: 0, pitch: 0, lightAngle: -45 };

/** Turns a point about the middle of the head: first the turn, then the nod. */
export function rotateHead({ yaw, pitch }: Pick<HeadPose, "yaw" | "pitch">): (p: V3) => V3 {
  const rad = Math.PI / 180;
  const [cy, sy] = [Math.cos(yaw * rad), Math.sin(yaw * rad)];
  const [cp, sp] = [Math.cos(pitch * rad), Math.sin(pitch * rad)];
  return (p) => {
    const x = p[0] * cy + p[2] * sy;
    const z = -p[0] * sy + p[2] * cy;
    return [x, p[1] * cp + z * sp, -p[1] * sp + z * cp];
  };
}

export function projectHead({ yaw, pitch, lightAngle }: HeadPose): HeadPlane[] {
  const rad = Math.PI / 180;
  const rotate = rotateHead({ yaw, pitch });
  // The key light sits above the head, as in most studio set-ups (y points down).
  const lightDir = unit([Math.sin(lightAngle * rad), -0.6, Math.cos(lightAngle * rad)]);

  return MESH.map(({ points, normal }) => {
    const n = rotate(normal);
    const world = points.map((p) => rotate(sub(p, HEAD_CENTER)));
    return { n, world, depth: centroid(world)[2] };
  })
    .filter((f) => f.n[2] > 0.02)
    .sort((a, b) => a.depth - b.depth)
    .map((f) => {
      const light = dot(f.n, lightDir);
      return {
        points: f.world.map((p): [number, number] => [p[0], p[1] + 0.5]),
        light: Math.max(0, light),
        shadow: light < 0.22,
      };
    });
}
