import type { GuideId } from "./viewfinder";

/** A photo from the painter's camera, with what its guide already tells us about it. */
export type CameraPhoto = { url: string; title: string; category: string; shot: string; angle: string };

export function describePhoto(url: string, title: string, scenery: boolean, guide: GuideId): CameraPhoto {
  return {
    url,
    title,
    category: scenery ? "setting" : guide === "half" || guide === "full" ? "figure" : "face",
    shot: scenery ? "scene" : guide === "full" ? "full-body" : guide === "half" ? "half-body" : "head-shoulders",
    angle: guide === "side" ? "profile" : "front",
  };
}

/** Holds one photo while the camera page opens the "Add a reference" form. It never leaves the browser tab. */
let waiting: CameraPhoto | null = null;
export const handOver = (photo: CameraPhoto) => {
  waiting = photo;
};
export function takeOver(): CameraPhoto | null {
  const photo = waiting;
  waiting = null;
  return photo;
}
