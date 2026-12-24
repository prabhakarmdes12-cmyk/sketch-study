/** Sums for the painter's camera: what goes on the paper, the light in it, and how the phone is held. */

export type CameraMode = "portrait" | "scenery";
export type CameraView = "color" | "gray" | "three" | "two" | "squint";
export type Rect = { x: number; y: number; w: number; h: number };
export type Point = { x: number; y: number };

export const CAMERA_VIEWS: { value: CameraView; label: string; hint: string }[] = [
  { value: "color", label: "Color", hint: "The plain picture. Tap any spot to read its value and a mix for it." },
  { value: "gray", label: "Gray", hint: "Color hides how light or dark a thing is. Gray shows it." },
  { value: "three", label: "3 values", hint: "Light, middle and dark. Draw these three shapes first and the picture already works." },
  { value: "two", label: "2 values", hint: "Only light and shadow. A good two-value shape is a good picture, even from across a room." },
  { value: "squint", label: "Squint", hint: "Half-closed eyes: details go, big shapes stay. Paint what is left." },
];

export type GuideId = "head" | "side" | "half" | "full" | "sky" | "land" | "depth" | "lines" | "none";
export const CAMERA_GUIDES: Record<CameraMode, { value: GuideId; label: string; steps: string[] }[]> = {
  portrait: [
    {
      value: "head",
      label: "Head & shoulders",
      steps: [
        "Stand about 2 metres back and zoom in. From closer, the nose looks too big and the ears too small.",
        "Hold the phone at the height of the sitter's eyes.",
        "Fit the head in the oval, with the eyes on the middle line.",
      ],
    },
    {
      value: "side",
      label: "Looking aside",
      steps: ["Leave more room in front of the face than behind it, so the look has somewhere to go.", "Fit the head in the oval. Use Turn around if the sitter faces the other way.", "Keep the ear, jaw and neck in view. They hold a side view together."],
    },
    {
      value: "half",
      label: "Half figure",
      steps: ["Stand about 2.5 metres back, with the phone at chest height.", "Keep both hands in the frame, or leave both out.", "Cut the arm between two joints, never at the elbow or wrist."],
    },
    {
      value: "full",
      label: "Full figure",
      steps: [
        "Stand 3 to 4 metres back and hold the phone at waist height. From eye height, the legs come out too short.",
        "Fit the crown on the top line and the soles on the bottom one.",
        "Leave some floor under the feet, so the figure stands on something.",
      ],
    },
    { value: "none", label: "No guide", steps: ["Look at the whole frame, then at its four corners. Is anything pulling your eye out?"] },
  ],
  scenery: [
    { value: "sky", label: "Big sky", steps: ["Put the horizon on the low line. The sky is now the subject.", "Keep the horizon away from the middle, where it cuts the picture in two.", "Place your main thing on one of the small circles."] },
    { value: "land", label: "Big land", steps: ["Put the horizon on the high line. The ground is now the subject.", "Look for a path, river or row of plants that leads in from the bottom.", "Place your main thing on one of the small circles."] },
    { value: "depth", label: "Near, middle, far", steps: ["Find one thing for each band: near, middle and far.", "Near things are usually darker, sharper and warmer. Far things are paler, softer and bluer.", "Give one band most of the space. Three equal bands look flat."] },
    { value: "lines", label: "Lines that meet", steps: ["Drag the dot to where the edges of the road, walls or roofs would meet.", "The level line through the dot is your eye level.", "Copy the angles of the rays on your paper before you draw a single house."] },
    { value: "none", label: "No guide", steps: ["Look at the whole frame, then at its four corners. Is anything pulling your eye out?"] },
  ],
};

/** The part of the camera picture that fills the paper. `at` slides it when there is room to spare. */
export function frameRect(width: number, height: number, aspect: number, zoom: number, at: Point): Rect {
  const w = Math.min(width, height * aspect) / zoom;
  const h = w / aspect;
  return { x: (width - w) * at.x, y: (height - h) * at.y, w, h };
}

/** The oval for the head in each portrait guide, in parts of the frame's width (`x`) and height. */
export function headOval(guide: GuideId, aspect: number, turned: boolean): Rect | null {
  const size = { head: 0.46, side: 0.46, half: 0.22, full: 0.88 / 7.5 }[guide as string];
  if (!size) return null;
  const y = guide === "head" || guide === "side" ? 0.14 : guide === "half" ? 0.09 : 0.06;
  const w = (size * (guide === "side" ? 0.86 : 0.72)) / aspect;
  const middle = guide === "side" ? (turned ? 0.6 : 0.4) : 0.5;
  return { x: middle - w / 2, y, w, h: size };
}

export type LightReading = { light: number; middle: number; dark: number; white: number; black: number; sides: number | null };
const linear = (v: number) => (v / 255) ** 2.2;

/** Reads the light from a small copy of the frame. `sides` is above 1 when the left of the head is brighter. */
export function readLight(data: Uint8ClampedArray, width: number, height: number, shift: number, oval: Rect | null): LightReading {
  let [light, dark, white, black] = [0, 0, 0, 0];
  const n = width * height;
  let [left, right] = [0, 0];
  for (let y = 0, i = 0; y < height; y++) {
    for (let x = 0; x < width; x++, i += 4) {
      const l = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
      const v = l / 255 + shift;
      if (v >= 2 / 3) light++;
      else if (v < 1 / 3) dark++;
      if (Math.min(data[i], data[i + 1], data[i + 2]) >= 252) white++;
      else if (l <= 5) black++;
      if (oval) {
        const dx = ((x + 0.5) / width - oval.x - oval.w / 2) / (oval.w * 0.42);
        // From the brow to the chin: hair would drown out the light on the skin.
        const dy = ((y + 0.5) / height - oval.y - oval.h * 0.62) / (oval.h * 0.34);
        if (dx * dx + dy * dy <= 1) {
          if (dx < 0) left += linear(l);
          else right += linear(l);
        }
      }
    }
  }
  return { light: light / n, dark: dark / n, middle: 1 - (light + dark) / n, white: white / n, black: black / n, sides: oval && left + right > 0 ? (left + 1e-3) / (right + 1e-3) : null };
}

/** What the light on the head means for a drawing. */
export function faceLight(sides: number): string {
  const from = sides >= 1 ? "left" : "right";
  const ratio = Math.max(sides, 1 / sides);
  if (ratio < 1.25) return "Even light. The face may look flat. Turn the sitter a little, or move closer to one window.";
  if (ratio < 2.2) return `Soft light from the ${from}. Kind to a face, and easy to paint in thin washes.`;
  if (ratio < 5) return `Clear light from the ${from}, with one shadow side. The easiest light to draw.`;
  return `Very strong light from the ${from}. If the shadow side turns solid black, hold white paper on that side to bounce some light back.`;
}

/** What the split of light, middle and dark means for the picture. */
export function pictureLight({ light, middle, dark }: LightReading, mode: CameraMode): string {
  const parts = ([["light", light], ["middle", middle], ["dark", dark]] as [string, number][]).sort((a, b) => b[1] - a[1]);
  const [[first, most], [second, next], [, least]] = parts;
  const change = mode === "scenery" ? "Tilt up for more sky, or down for more ground." : "Move closer, or put something darker or lighter behind the sitter.";
  if (most - least < 0.15) return `Light, middle and dark take about the same space. Let one of them win. ${change}`;
  if (most - next < 0.08) return `${first[0].toUpperCase()}${first.slice(1)} and ${second} take about the same space. Let one of them win. ${change}`;
  if (Math.min(light, dark) < 0.03) return `Mostly ${first}, with almost no ${light < dark ? "light" : "dark"}. Find one ${light < dark ? "bright" : "dark"} spot to wake the picture up.`;
  return `Mostly ${first}. That is a clear plan. Keep it when you paint.`;
}

/** How the phone is held, from its orientation sensor. Null when it lies too flat to have a level. */
export function levelFrom(beta: number, gamma: number, screenAngle: number): { roll: number; pitch: number } | null {
  const [b, g] = [(beta * Math.PI) / 180, (gamma * Math.PI) / 180];
  const up = { x: -Math.cos(b) * Math.sin(g), y: Math.sin(b), z: Math.cos(b) * Math.cos(g) };
  const pitch = (-Math.asin(Math.max(-1, Math.min(1, up.z))) * 180) / Math.PI;
  if (Math.abs(pitch) > 65) return null;
  const roll = (Math.atan2(up.x, up.y) * 180) / Math.PI - screenAngle;
  return { roll: ((roll + 540) % 360) - 180, pitch };
}

/** Light, middle and dark as flat shapes. `cuts` are where one value ends and the next begins. */
export function flattenValues(data: Uint8ClampedArray, view: CameraView, shift: number) {
  const steps = view === "two" ? [26, 245] : [26, 140, 245];
  for (let i = 0; i < data.length; i += 4) {
    const v = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255 + shift;
    const step = steps[Math.max(0, Math.min(steps.length - 1, Math.floor(v * steps.length)))];
    data[i] = data[i + 1] = data[i + 2] = step;
  }
}

/** The size of one grid box on the real paper. */
export function boxSize(paper: { w: number; h: number; unit?: string }, across: number, down: number): string | null {
  if (!paper.unit) return null;
  const f = (v: number) => (paper.unit === "mm" ? v / 10 : v).toFixed(1).replace(/\.0$/, "");
  return `${f(paper.w / across)} × ${f(paper.h / down)} ${paper.unit === "mm" ? "cm" : "inches"}`;
}
