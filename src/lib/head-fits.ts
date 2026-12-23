import type { HeadFit } from "./head-fit";
import fits from "./head-fits.json";

/**
 * Measured head positions for the pictures in public/refs, so the guide lands on the head at once.
 * Found with the finder in face-finder.ts, then checked by eye. Each is [yaw, pitch, tilt, x, y, width, height].
 */
export function headFitFor(src: string): HeadFit | undefined {
  const f = src.startsWith("/refs/") ? (fits as unknown as Record<string, number[] | undefined>)[src.slice(6)] : undefined;
  return f && { yaw: f[0], pitch: f[1], rot: f[2], box: { x: f[3], y: f[4], w: f[5], h: f[6] } };
}
