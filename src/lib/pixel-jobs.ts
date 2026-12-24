import { kmeansPalette } from "./colors";
import { paintWatercolor, type WashStyle } from "./watercolor";
import { findShadowEdges, type ShadowEdgeResult } from "./shadow-edges";

/** Heavy per-pixel work, written so it runs the same in a worker or on the main thread. */
export type PixelJob =
  | { kind: "palette"; data: Uint8ClampedArray; colors: number }
  | { kind: "edges"; data: Uint8ClampedArray; width: number; height: number; split: number }
  | { kind: "watercolor"; data: Uint8ClampedArray; width: number; height: number; style: WashStyle };

export type PixelResult<J extends PixelJob> = J extends { kind: "palette" } ? string[] : J extends { kind: "watercolor" } ? Uint8ClampedArray<ArrayBuffer> : ShadowEdgeResult;

export function runPixelJob<J extends PixelJob>(job: J): PixelResult<J> {
  const result =
    job.kind === "palette"
      ? kmeansPalette(job.data, job.colors, 2)
      : job.kind === "watercolor"
        ? paintWatercolor(job.data, job.width, job.height, job.style)
        : findShadowEdges(job.data, job.width, job.height, job.split);
  return result as PixelResult<J>;
}
