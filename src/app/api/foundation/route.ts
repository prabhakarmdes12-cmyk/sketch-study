import { eq } from "drizzle-orm";
import { db } from "@/db";
import { foundationProgress } from "@/db/schema";
import { visitorKey } from "@/lib/visitor-key";

export const dynamic = "force-dynamic";

const LENGTH = 30;

/** Only whole day numbers from 1 to 30, each once, in order. */
function cleanDone(value: unknown): number[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((d): d is number => Number.isInteger(d) && d >= 1 && d <= LENGTH))].sort((a, b) => a - b);
}

/** Without a database the browser keeps the progress itself, so the client is told to use localStorage only. */
export async function GET() {
  if (!db) return Response.json({ storage: "browser" });
  const owner = await visitorKey(false);
  if (!owner) return Response.json({ done: [] });
  try {
    const [row] = await db.select().from(foundationProgress).where(eq(foundationProgress.owner, owner));
    return Response.json({ done: row ? cleanDone(row.done) : [] });
  } catch (err) {
    console.error("foundation read failed", err);
    return Response.json({ error: "We couldn’t load your 30-day progress. Your checkmarks are still saved in this browser." }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const body = (await req.json().catch(() => null)) as { done?: unknown } | null;
  if (!body) return Response.json({ error: "We couldn’t read this request. Reload the page and try again." }, { status: 400 });
  if (!db) return Response.json({ storage: "browser" });
  const done = cleanDone(body.done);
  const owner = (await visitorKey(true)) as string;
  try {
    await db
      .insert(foundationProgress)
      .values({ owner, done, updatedAt: new Date() })
      .onConflictDoUpdate({ target: foundationProgress.owner, set: { done, updatedAt: new Date() } });
    return Response.json({ done });
  } catch (err) {
    console.error("foundation save failed", err);
    return Response.json({ error: "We couldn’t save your 30-day progress to the database. It is still saved in this browser." }, { status: 500 });
  }
}
