import { fitHead, type HeadFit } from "./head-fit";

/**
 * Finds the head in a picture and fits the guide to it. Everything runs in the browser: the
 * picture is never sent anywhere. The finder is the Human library (MIT) with two small models,
 * about 4 MB, fetched from this site the first time someone asks for a fit.
 */
type Face = { box: [number, number, number, number]; mesh: number[][]; score: number; boxScore: number };
type Finder = { load(): Promise<void>; detect(input: HTMLCanvasElement): Promise<{ face: Face[]; error?: string | null }> };

const FOLDER = "/vendor/face/";
const off = { enabled: false };
let finder: Promise<Finder> | undefined;

function loadFinder(): Promise<Finder> {
  finder ??= (async () => {
    const { Human } = (await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ `${window.location.origin}${FOLDER}human-3.3.6.js`)) as { Human: new (config: object) => Finder };
    const human = new Human({
      // Without graphics support it still works, only slower.
      backend: document.createElement("canvas").getContext("webgl2") ? "webgl" : "cpu",
      modelBasePath: FOLDER,
      cacheSensitivity: 0,
      debug: false,
      filter: off,
      face: {
        enabled: true,
        detector: { rotation: true, maxDetected: 4, minConfidence: 0.15, return: false },
        mesh: { enabled: true },
        iris: off,
        emotion: off,
        description: off,
        antispoof: off,
        liveness: off,
      },
      body: off,
      hand: off,
      object: off,
      gesture: off,
      segmentation: off,
    });
    await human.load();
    return human;
  })();
  // A failed download shouldn't block the next try.
  finder.catch(() => (finder = undefined));
  return finder;
}

type Area = { x: number; y: number; w: number; h: number };

/** The whole picture, then closer crops for a small head in a full figure. */
function areas(w: number, h: number): Area[] {
  const side = Math.min(w, h * 0.55);
  const small = Math.min(w, h) * 0.45;
  const middle = (w - side) / 2;
  return [
    { x: 0, y: 0, w, h },
    // A margin helps when the face fills the frame or is cut by it.
    { x: -w * 0.25, y: -h * 0.25, w: w * 1.5, h: h * 1.5 },
    { x: middle, y: 0, w: side, h: side },
    ...(w > side * 1.2 ? [{ x: 0, y: 0, w: side, h: side }, { x: w - side, y: 0, w: side, h: side }] : []),
    { x: (w - small) / 2, y: 0, w: small, h: small },
    { x: (w - small) / 2, y: h * 0.12, w: small, h: small },
  ];
}

const AREA_PIXELS = 900;
/**
 * How sure the finder must be that it sees a face. In the library's hard pictures an ear scored
 * 0.19 to 0.53 and a real head 0.65 or more.
 */
const LEAST_SURE = 0.6;

/** Throws when the finder can't be loaded or the picture can't be read; returns nothing when no head is found. */
export async function findHead(image: HTMLImageElement, angle?: string): Promise<HeadFit | undefined> {
  const human = await loadFinder();
  const [w, h] = [image.naturalWidth, image.naturalHeight];
  const canvas = document.createElement("canvas");
  const pen = canvas.getContext("2d", { willReadFrequently: true });
  if (!pen) throw new Error("no canvas");
  for (const area of areas(w, h)) {
    const scale = Math.min(2, AREA_PIXELS / Math.max(area.w, area.h));
    canvas.width = Math.round(area.w * scale);
    canvas.height = Math.round(area.h * scale);
    pen.fillStyle = "#808080";
    pen.fillRect(0, 0, canvas.width, canvas.height);
    pen.drawImage(image, -area.x * scale, -area.y * scale, w * scale, h * scale);
    const found = await human.detect(canvas);
    if (found.error) throw new Error(found.error);
    // The largest head is the sitter.
    const faces = found.face.filter((f) => f.mesh?.length >= 455 && f.boxScore >= LEAST_SURE).sort((a, b) => b.box[3] - a.box[3]);
    for (const face of faces) {
      const mesh = face.mesh.map(([x, y, z]) => [x / scale + area.x, y / scale + area.y, z / scale]);
      const fit = fitHead(mesh, w, h, angle);
      // In a side view, a "face" that looks straight at us is usually an ear.
      if (fit && !(/profile/.test(angle ?? "") && Math.abs(fit.yaw) < 20)) return fit;
    }
  }
}

/** Loads a picture and fits the guide to the head in it. */
export async function fitHeadIn(src: string, angle?: string): Promise<HeadFit | undefined> {
  const image = new Image();
  image.src = src;
  await image.decode();
  return findHead(image, angle);
}
