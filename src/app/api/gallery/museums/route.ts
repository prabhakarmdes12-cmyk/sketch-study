import { userMessage } from "@/lib/user-error";
import { searchOpenAccess, type GalleryProvider } from "@/lib/open-access";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const provider = url.searchParams.get("provider") as GalleryProvider;
  const q = url.searchParams.get("q")?.trim();
  if (!["openverse", "artic"].includes(provider)) return Response.json({ error: "Unknown gallery provider." }, { status: 400 });
  if (!q || q.length < 2) return Response.json({ error: "Enter at least two search characters." }, { status: 400 });
  try {
    return Response.json({ results: await searchOpenAccess(provider, q) });
  } catch (error) {
    const message = userMessage(error, "We couldn’t reach this gallery. Wait a moment and try again, or switch gallery.");
    return Response.json({ error: message }, { status: /429|rate limit/i.test(message) ? 429 : 503 });
  }
}
