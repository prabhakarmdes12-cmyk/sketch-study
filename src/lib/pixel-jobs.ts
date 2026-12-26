import { drawCharcoal, type CharcoalStyle } from "./charcoal";
import { kmeansPalette } from "./colors";
import { drawOilPastel, type OilPastelStyle } from "./oilpastel";
import { drawPen, type PenStyle } from "./pen";
import type { PaintStage } from "./paint-kit";
import type { PaintTune } from "./paint-tune";
import { findShadowEdges, type ShadowEdgeResult } from "./shadow-edges";
import { paintWatercolor, type WashStyle } from "./watercolor";

/** Heavy per-pixel work, written so it runs the same in a worker or on the main thread. */
export type PixelJob =
  | { kind: "palette"; data: Uint8ClampedArray; colors: number }
  | { kind: "edges"; data: Uint8ClampedArray; width: number; height: number; split: number }
  | { kind: "watercolor"; data: Uint8ClampedArray; width: number; height: number; style: WashStyle; stage: PaintStage; tune?: PaintTune }
  | { kind: "charcoal"; data: Uint8ClampedArray; width: number; height: number; style: CharcoalStyle; stage: PaintStage; tune?: PaintTune }
  | { kind: "oilpastel"; data: Uint8ClampedArray; width: number; height: number; style: OilPastelStyle; stage: PaintStage; tune?: PaintTune }
  | { kind: "pen"; data: Uint8ClampedArray; width: number; height: number; style: PenStyle; stage: PaintStage; tune?: PaintTune; ink?: string };

export type PixelResult<J extends PixelJob> = J extends { kind: "palette" } ? string[] : J extends { kind: "watercolor" | "charcoal" | "oilpastel" | "pen" } ? Uint8ClampedArray<ArrayBuffer> : ShadowEdgeResult;

export function runPixelJob<J extends PixelJob>(job: J): PixelResult<J> {
  const result =
    job.kind === "palette"
      ? kmeansPalette(job.data, job.colors, 2)
      : job.kind === "watercolor"
        ? paintWatercolor(job.data, job.width, job.height, job.style, job.stage, job.tune)
        : job.kind === "charcoal"
          ? drawCharcoal(job.data, job.width, job.height, job.style, job.stage, job.tune)
          : job.kind === "oilpastel"
            ? drawOilPastel(job.data, job.width, job.height, job.style, job.stage, job.tune)
            : job.kind === "pen"
              ? drawPen(job.data, job.width, job.height, job.style, job.stage, job.tune, job.ink)
              : findShadowEdges(job.data, job.width, job.height, job.split);
  return result as PixelResult<J>;
}
