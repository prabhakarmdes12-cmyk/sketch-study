import { db } from "@/db";
import type { PresetSegment } from "@/db/schema";
import { saveInBrowser } from "@/lib/browser-response";
import { createClassPreset, deleteClassPreset, updateClassPreset, type NewClassPreset } from "@/lib/data";
import { visitorKey } from "@/lib/visitor-key";
import { CLASS_PHASES } from "@/lib/taxonomy";

export const dynamic = "force-dynamic";

const MAX_SEGMENTS = 20;
const MAX_TOTAL_SEC = 6 * 3600;

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const whole = (v: unknown, min: number, max: number) => {
  const n = Number(v);
  return Number.isInteger(n) && n >= min && n <= max ? n : null;
};

/** Returns the cleaned preset, or a message the student can act on. */
function parsePreset(body: Record<string, unknown>): NewClassPreset | string {
  const label = text(body.label, 80);
  if (!label) return "Give your class a name.";
  if (!Array.isArray(body.segments) || !body.segments.length) return "Add at least one block.";
  if (body.segments.length > MAX_SEGMENTS) return `Keep a class to ${MAX_SEGMENTS} blocks or fewer.`;

  const segments: PresetSegment[] = [];
  for (const [i, raw] of body.segments.entries()) {
    const s = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
    const seconds = whole(s.seconds, 10, 7200);
    if (seconds === null) return `Block ${i + 1}: time must be between 10 seconds and 2 hours.`;
    const tip = text(s.tip, 200) || undefined;
    if (s.kind === "break") {
      segments.push({ kind: "break", seconds, tip });
      continue;
    }
    const count = whole(s.count ?? 1, 1, 50);
    if (count === null) return `Block ${i + 1}: use 1 to 50 poses.`;
    segments.push({
      phase: CLASS_PHASES.find((p) => p.value === s.phase)?.value ?? "main",
      count,
      seconds,
      tip,
      view: s.view === "values3" || s.view === "gray" ? s.view : undefined,
    });
  }
  if (!segments.some((s) => s.kind !== "break")) return "Add at least one drawing block.";
  if (segments.reduce((sum, s) => sum + s.seconds * (s.count ?? 1), 0) > MAX_TOTAL_SEC) return "Keep a class under 6 hours.";
  return { label, description: text(body.description, 200), segments };
}

async function save(req: Request, update: boolean) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || typeof body !== "object") return Response.json({ error: "We couldn’t read this request. Reload the page and try again." }, { status: 400 });
  const id = update ? whole(body.id, 1, 2 ** 31 - 1) : null;
  if (update && id === null) return Response.json({ error: "We couldn’t read this request. Reload the page and try again." }, { status: 400 });
  const preset = parsePreset(body);
  if (typeof preset === "string") return Response.json({ error: preset }, { status: 400 });
  if (!db) return saveInBrowser({ type: "save-preset", id, preset });
  try {
    const row = id === null
      ? await createClassPreset(preset, await visitorKey(true))
      : await updateClassPreset(id, preset, await visitorKey(false));
    return row ? Response.json({ preset: row }) : Response.json({ error: "This class can’t be changed from this browser. Only the browser that made it can change it, or it may no longer exist." }, { status: 404 });
  } catch (err) {
    console.error("class preset save failed", err);
    return Response.json({ error: "We couldn’t save this class because the database did not respond. Wait a moment and try again." }, { status: 500 });
  }
}

export const POST = (req: Request) => save(req, false);
export const PUT = (req: Request) => save(req, true);

export async function DELETE(req: Request) {
  const id = whole(new URL(req.url).searchParams.get("id"), 1, 2 ** 31 - 1);
  if (id === null) return Response.json({ error: "We couldn’t read this request. Reload the page and try again." }, { status: 400 });
  if (!db) return saveInBrowser({ type: "delete-preset", id });
  return (await deleteClassPreset(id, await visitorKey(false))) ? Response.json({ ok: true }) : Response.json({ error: "This class can’t be deleted from this browser. Only the browser that made it can delete it. It may already be gone, so reload the page to update the list." }, { status: 404 });
}
