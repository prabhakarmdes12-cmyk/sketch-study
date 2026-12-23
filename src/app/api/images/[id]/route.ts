import { getImage } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const n = Number(id);
  if (!Number.isInteger(n) || n <= 0) return new Response("Not found", { status: 404 });
  const img = await getImage(n);
  if (!img) return new Response("Not found", { status: 404 });
  const bytes = new Uint8Array(Buffer.from(img.data, "base64"));
  return new Response(bytes, {
    headers: {
      "Content-Type": img.mime,
      "Content-Length": String(bytes.byteLength),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
