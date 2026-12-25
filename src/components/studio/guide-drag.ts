import type { Pt } from "@/lib/align";
import { startingHead } from "@/lib/head-fit";
import type { HeadPose } from "@/lib/planar-head";
import type { GuideBox } from "./HeadGuide";
import { frameToImage, imageToFrame, type StageGeometry, type StageView } from "./useStageGestures";

/** Where a guide sits on the unmirrored picture, and how the head inside it is turned. */
export type GuidePlace = { box: GuideBox; rot: number; pose: HeadPose };
export const MOST_TURN = 110;
export const MOST_NOD = 35;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Guides tilt up to 60 degrees, or all the way round for a sitter who is lying down or upside down. */
export const tiltLimit = (ref: Parameters<typeof startingHead>[0]) => (Math.abs(startingHead(ref).rot) > 60 ? 180 : 60);

/** The guide box in frame pixels, mirrored with the photo. */
export function boxInFrame(b: GuideBox, view: StageView, geometry: StageGeometry, flip: boolean): GuideBox {
  const p = imageToFrame({ x: b.x / 100, y: b.y / 100 }, view, geometry, flip);
  const q = imageToFrame({ x: (b.x + b.w) / 100, y: (b.y + b.h) / 100 }, view, geometry, flip);
  return { x: Math.min(p.x, q.x), y: p.y, w: Math.abs(q.x - p.x), h: q.y - p.y };
}

/** Resizes a rotated box from its bottom-right corner. dx/dy and the box are in the same pixels. */
function resizeRotated(box: GuideBox, degrees: number, dx: number, dy: number, min: number): GuideBox {
  const r = (degrees * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  const w = Math.max(min, box.w + dx * c + dy * s);
  const h = Math.max(min, box.h - dx * s + dy * c);
  const hw = (w - box.w) / 2;
  const hh = (h - box.h) / 2;
  const cx = box.x + box.w / 2 + hw * c - hh * s;
  const cy = box.y + box.h / 2 + hw * s + hh * c;
  return { x: cx - w / 2, y: cy - h / 2, w, h };
}

/** Where the guide goes when one of its handles is dragged from one frame position to another. */
export function dragGuide(part: string, s: GuidePlace, from: Pt, to: Pt, { view, geometry, flip, limit }: { view: StageView; geometry: StageGeometry; flip: boolean; limit: number }): GuidePlace {
  const toImage = (p: Pt) => frameToImage(p, view, geometry, flip);
  const shown = boxInFrame(s.box, view, geometry, flip);
  if (part === "move") {
    const [a, b] = [toImage(from), toImage(to)];
    return { ...s, box: { ...s.box, x: s.box.x + (b.x - a.x) * 100, y: s.box.y + (b.y - a.y) * 100 } };
  }
  if (part === "resize") {
    const r = resizeRotated(shown, flip ? -s.rot : s.rot, to.x - from.x, to.y - from.y, 24);
    const [p, q] = [toImage({ x: r.x, y: r.y }), toImage({ x: r.x + r.w, y: r.y + r.h })];
    return { ...s, box: { x: Math.min(p.x, q.x) * 100, y: p.y * 100, w: Math.abs(q.x - p.x) * 100, h: (q.y - p.y) * 100 } };
  }
  if (part === "turn") {
    // Half a turn takes about the width of the head, so a small drag gives a small change.
    const degrees = 120 / Math.max(120, shown.w);
    const yaw = s.pose.yaw + (to.x - from.x) * degrees * (flip ? -1 : 1);
    return { ...s, pose: { ...s.pose, yaw: Math.round(clamp(yaw, -MOST_TURN, MOST_TURN)), pitch: Math.round(clamp(s.pose.pitch + (to.y - from.y) * degrees, -MOST_NOD, MOST_NOD)) } };
  }
  const tilt = (Math.atan2(to.x - (shown.x + shown.w / 2), shown.y + shown.h / 2 - to.y) * 180) / Math.PI;
  return { ...s, rot: Math.round(clamp(flip ? -tilt : tilt, -limit, limit)) };
}
