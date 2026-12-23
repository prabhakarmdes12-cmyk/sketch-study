import { db } from "@/db";
import { saveInBrowser } from "@/lib/browser-response";
import { toggleFavorite } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { refId?: unknown };
  const refId = Number(body.refId);
  if (!Number.isInteger(refId) || refId <= 0) return Response.json({ error: "We couldn’t find this reference. Reload the page and try again." }, { status: 400 });
  if (!db) return saveInBrowser({ type: "toggle-favorite", refId });
  try {
    const favorite = await toggleFavorite(refId);
    return Response.json({ favorite });
  } catch {
    return Response.json({ error: "We couldn’t update your favorites because the database did not respond. Wait a moment and try again." }, { status: 500 });
  }
}
