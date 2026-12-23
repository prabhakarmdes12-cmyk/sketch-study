import { isArchiveImage } from "@/lib/archive";
import { galleryImage } from "@/lib/archive-types";

/**
 * Passes a museum picture through this site, so the value, colour and edge tools may read its
 * pixels. Only pictures in the archive index can be asked for. The long cache life means the
 * gallery is asked once per picture, not once per visitor.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ uuid: string }> }) {
  const { uuid } = await params;
  if (!isArchiveImage(uuid)) return Response.json({ error: "That picture isn’t in the museum archive." }, { status: 404 });
  const address = galleryImage(uuid, "1600,1600");
  const image = await fetch(address, { cache: "no-store", signal: AbortSignal.timeout(20_000) }).catch(() => null);
  if (!image?.ok || !image.body || !image.headers.get("content-type")?.startsWith("image/")) {
    // The visitor's browser may still reach the gallery. The picture then shows, without the pixel tools.
    return new Response(null, { status: 302, headers: { Location: address, "Cache-Control": "no-store" } });
  }
  return new Response(image.body, {
    headers: {
      "Content-Type": image.headers.get("content-type")!,
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
