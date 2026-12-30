import { CHARCOAL_STEPS, type CharcoalStyle } from "./charcoal";
import { OIL_PASTEL_STEPS, type OilPastelStyle } from "./oilpastel";
import { DEFAULT_INK, PEN_STEPS, type PenStyle } from "./pen";
import type { PaintStage } from "./paint-kit";
import { DEFAULT_TUNE, type PaintTune } from "./paint-tune";
import { WASH_STEPS, type WashStyle } from "./watercolor";

/** A reference shown as a drawing or a painting: which medium, how it is handled, how far it has got, and what was changed by hand. */
export type MediaView = { stage: PaintStage; tune: PaintTune } & (
  | { medium: "watercolor"; style: WashStyle }
  | { medium: "charcoal"; style: CharcoalStyle }
  | { medium: "oilpastel"; style: OilPastelStyle }
  | { medium: "pen"; style: PenStyle; ink: string }
);

export const MEDIA_STEPS = { watercolor: WASH_STEPS, charcoal: CHARCOAL_STEPS, oilpastel: OIL_PASTEL_STEPS, pen: PEN_STEPS };

export function mediaView(medium: "none" | "charcoal" | "watercolor" | "oilpastel" | "pen", wash: WashStyle, coal: CharcoalStyle, pastel: OilPastelStyle, stage: PaintStage, tune: PaintTune = DEFAULT_TUNE, pen: PenStyle = "contour", ink: string = DEFAULT_INK): MediaView | undefined {
  if (medium === "watercolor") return { medium, style: wash, stage, tune };
  if (medium === "charcoal") return { medium, style: coal, stage, tune };
  if (medium === "oilpastel") return { medium, style: pastel, stage, tune };
  if (medium === "pen") return { medium, style: pen, ink, stage, tune };
  return undefined;
}
