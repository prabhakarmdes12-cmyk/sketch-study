import { CHARCOAL_STEPS, type CharcoalStyle } from "./charcoal";
import type { PaintStage } from "./paint-kit";
import { WASH_STEPS, type WashStyle } from "./watercolor";

/** A reference shown as a drawing or a painting: which medium, how it is handled, and how far it has got. */
export type MediaView = { medium: "watercolor"; style: WashStyle; stage: PaintStage } | { medium: "charcoal"; style: CharcoalStyle; stage: PaintStage };

export const MEDIA_STEPS = { watercolor: WASH_STEPS, charcoal: CHARCOAL_STEPS };

export function mediaView(medium: "none" | "charcoal" | "watercolor", wash: WashStyle, coal: CharcoalStyle, stage: PaintStage): MediaView | undefined {
  if (medium === "watercolor") return { medium, style: wash, stage };
  if (medium === "charcoal") return { medium, style: coal, stage };
  return undefined;
}
