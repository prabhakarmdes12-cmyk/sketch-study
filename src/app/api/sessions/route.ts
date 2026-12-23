import { db } from "@/db";
import { saveInBrowser } from "@/lib/browser-response";
import { createSession, rateSession } from "@/lib/data";
import { getDrill } from "@/lib/drills";
import { cleanRubric } from "@/lib/rubric";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "We couldn’t read this request. Reload the page and try again." }, { status: 400 });
  const mode = body.mode === "class" ? "class" : "fixed";
  const label = typeof body.label === "string" ? body.label.slice(0, 120) : "Practice session";
  const poses = Math.max(0, Math.min(1000, Math.round(Number(body.poses) || 0)));
  const totalSec = Math.max(0, Math.min(60 * 60 * 12, Math.round(Number(body.totalSec) || 0)));
  const refIds = Array.isArray(body.refIds)
    ? body.refIds.map(Number).filter((n) => Number.isInteger(n) && n > 0).slice(0, 500)
    : [];
  const drillId = typeof body.drillId === "string" ? (getDrill(body.drillId)?.id ?? null) : null;
  if (poses === 0) return Response.json({ error: "This session has no drawn poses to save. Draw at least one pose and try again." }, { status: 400 });
  const session = { mode, label, poses, totalSec, refIds, drillId };
  if (!db) return saveInBrowser({ type: "add-session", session });
  try {
    const id = await createSession(session);
    return Response.json({ id });
  } catch (err) {
    console.error("session save failed", err);
    return Response.json({ error: "We couldn’t save this session because the database did not respond. Wait a moment and try again." }, { status: 500 });
  }
}

/** Adds or replaces the self-critique of a finished session. */
export async function PATCH(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const id = Number(body?.id);
  if (!body || !Number.isInteger(id) || id < 1 || id > 2 ** 31 - 1) return Response.json({ error: "We couldn’t read this request. Reload the page and try again." }, { status: 400 });
  const rubric = cleanRubric(body.rubric);
  if (!db) return saveInBrowser({ type: "rate-session", id, rubric });
  try {
    return (await rateSession(id, rubric)) ? Response.json({ ok: true }) : Response.json({ error: "We couldn’t find this session. Reload the page and try again." }, { status: 404 });
  } catch (err) {
    console.error("session rating failed", err);
    return Response.json({ error: "We couldn’t save your ratings because the database did not respond. Wait a moment and try again." }, { status: 500 });
  }
}
