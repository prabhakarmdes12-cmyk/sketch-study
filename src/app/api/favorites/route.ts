import { toggleFavorite } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { refId?: unknown };
  const refId = Number(body.refId);
  if (!Number.isInteger(refId) || refId <= 0) return Response.json({ error: "Invalid reference" }, { status: 400 });
  try {
    const favorite = await toggleFavorite(refId);
    return Response.json({ favorite });
  } catch {
    return Response.json({ error: "Could not update favorite" }, { status: 500 });
  }
}
