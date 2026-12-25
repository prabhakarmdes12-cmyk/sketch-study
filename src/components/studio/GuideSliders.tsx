"use client";

import type { HeadPose } from "@/lib/planar-head";
import { MOST_NOD, MOST_TURN } from "./guide-drag";

/** Sliders that turn the head guide. In a mirrored picture they follow what is seen, not the original. */
export function GuideSliders({
  rot,
  pose,
  limit,
  turns,
  light,
  mirrored,
  onRot,
  onPose,
}: {
  rot: number;
  pose: HeadPose;
  /** Furthest tilt, in degrees. */
  limit: number;
  /** Whether this guide can turn and nod. Flat guides only tilt. */
  turns: boolean;
  /** Whether the light on the planes can be moved. */
  light: boolean;
  mirrored: boolean;
  onRot: (rot: number) => void;
  onPose: (pose: HeadPose) => void;
}) {
  // Adding zero turns -0 into 0.
  const seen = (v: number) => (mirrored ? -v : v) + 0;
  const from = seen(pose.lightAngle);
  const slider = (label: string, value: number, most: number, step: number, change: (v: number) => void) => (
    <label className="block min-w-0">
      {label}
      <input type="range" min={-most} max={most} step={step} value={value} onChange={(e) => change(Number(e.target.value))} className="w-full" />
    </label>
  );
  return (
    <>
      {turns && slider(`Turn · ${seen(pose.yaw)}°`, seen(pose.yaw), MOST_TURN, 1, (v) => onPose({ ...pose, yaw: seen(v) }))}
      {turns && slider(`Look up / down · ${pose.pitch}°`, pose.pitch, MOST_NOD, 1, (v) => onPose({ ...pose, pitch: v }))}
      {slider(`Tilt · ${seen(rot)}°`, seen(rot), limit, 1, (v) => onRot(seen(v)))}
      {light && slider(`Light from ${from === 0 ? "the front" : `${Math.abs(from)}° ${from < 0 ? "left" : "right"}`}`, from, 150, 5, (v) => onPose({ ...pose, lightAngle: seen(v) }))}
    </>
  );
}
