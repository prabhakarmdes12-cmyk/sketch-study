import sharp from "sharp";
import { isArchiveImage } from "@/lib/archive";
import { galleryImage } from "@/lib/archive-types";

/** Larger scans are not worth the wait; the preview is shown instead. */
const MOST_BYTES = 40_000_000;

/**
 * Passes a museum picture through this site, so the value, colour and edge tools may read its
 * pixels. Only pictures in the archive index can be asked for. The long cache life means the
 * gallery is asked once per picture, not once per visitor.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ uuid: string }> }) {
  const { uuid } = await params;
  if (!isArchiveImage(uuid)) return Response.json({ error: "That picture isn’t in the museum archive." }, { status: 404 });
  const address = galleryImage(uuid, "study");
  const image = await fetch(address, { cache: "no-store", signal: AbortSignal.timeout(20_000) }).catch(() => null);
  if (!image?.ok || !image.body || !image.headers.get("content-type")?.startsWith("image/") || Number(image.headers.get("content-length")) > MOST_BYTES) {
    // The visitor's browser may still reach the gallery. The picture then shows, without the pixel tools.
    return new Response(null, { status: 302, headers: { Location: galleryImage(uuid, "preview"), "Cache-Control": "no-store" } });
  }
  // The National Gallery of Art sends the size asked for. The others send the full scan, so it is made smaller here.
  const resize = /^(?:met|cma)\./.test(uuid);
  const body = resize ? await image.arrayBuffer().then((b) => sharp(b).rotate().resize(1600, 1600, { fit: "inside", withoutEnlargement: true }).jpeg({ quality: 84 }).toBuffer()).catch(() => null) : image.body;
  if (!body) return new Response(null, { status: 302, headers: { Location: galleryImage(uuid, "preview"), "Cache-Control": "no-store" } });
  return new Response(body as BodyInit, {
    headers: {
      "Content-Type": resize ? "image/jpeg" : image.headers.get("content-type")!,
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
