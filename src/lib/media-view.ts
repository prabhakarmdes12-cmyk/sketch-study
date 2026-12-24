import { CHARCOAL_STEPS, type CharcoalStyle } from "./charcoal";
import type { PaintStage } from "./paint-kit";
import { DEFAULT_TUNE, type PaintTune } from "./paint-tune";
import { WASH_STEPS, type WashStyle } from "./watercolor";

/** A reference shown as a drawing or a painting: which medium, how it is handled, how far it has got, and what was changed by hand. */
export type MediaView = { stage: PaintStage; tune: PaintTune } & ({ medium: "watercolor"; style: WashStyle } | { medium: "charcoal"; style: CharcoalStyle });

export const MEDIA_STEPS = { watercolor: WASH_STEPS, charcoal: CHARCOAL_STEPS };

export function mediaView(medium: "none" | "charcoal" | "watercolor", wash: WashStyle, coal: CharcoalStyle, stage: PaintStage, tune: PaintTune = DEFAULT_TUNE): MediaView | undefined {
  if (medium === "watercolor") return { medium, style: wash, stage, tune };
  if (medium === "charcoal") return { medium, style: coal, stage, tune };
  return undefined;
}
