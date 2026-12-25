import { CHARCOAL_STEPS, type CharcoalStyle } from "./charcoal";
import { OIL_PASTEL_STEPS, type OilPastelStyle } from "./oilpastel";
import type { PaintStage } from "./paint-kit";
import { DEFAULT_TUNE, type PaintTune } from "./paint-tune";
import { WASH_STEPS, type WashStyle } from "./watercolor";

/** A reference shown as a drawing or a painting: which medium, how it is handled, how far it has got, and what was changed by hand. */
export type MediaView = { stage: PaintStage; tune: PaintTune } & (
  | { medium: "watercolor"; style: WashStyle }
  | { medium: "charcoal"; style: CharcoalStyle }
  | { medium: "oilpastel"; style: OilPastelStyle }
);

export const MEDIA_STEPS = { watercolor: WASH_STEPS, charcoal: CHARCOAL_STEPS, oilpastel: OIL_PASTEL_STEPS };

export function mediaView(medium: "none" | "charcoal" | "watercolor" | "oilpastel", wash: WashStyle, coal: CharcoalStyle, pastel: OilPastelStyle, stage: PaintStage, tune: PaintTune = DEFAULT_TUNE): MediaView | undefined {
  if (medium === "watercolor") return { medium, style: wash, stage, tune };
  if (medium === "charcoal") return { medium, style: coal, stage, tune };
  if (medium === "oilpastel") return { medium, style: pastel, stage, tune };
  return undefined;
}
