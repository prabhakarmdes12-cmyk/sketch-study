import { createSession } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "Invalid JSON" }, { status: 400 });
  const mode = body.mode === "class" ? "class" : "fixed";
  const label = typeof body.label === "string" ? body.label.slice(0, 120) : "Practice session";
  const poses = Math.max(0, Math.min(1000, Math.round(Number(body.poses) || 0)));
  const totalSec = Math.max(0, Math.min(60 * 60 * 12, Math.round(Number(body.totalSec) || 0)));
  const refIds = Array.isArray(body.refIds)
    ? body.refIds.map(Number).filter((n) => Number.isInteger(n) && n > 0).slice(0, 500)
    : [];
  if (poses === 0) return Response.json({ error: "Nothing to save" }, { status: 400 });
  try {
    const id = await createSession({ mode, label, poses, totalSec, refIds });
    return Response.json({ id });
  } catch (err) {
    console.error("session save failed", err);
    return Response.json({ error: "Could not save session" }, { status: 500 });
  }
}
