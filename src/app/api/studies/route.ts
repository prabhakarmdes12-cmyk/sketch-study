import { createStudy, deleteStudy, parseDataUrl } from "@/lib/data";
import { getDrill } from "@/lib/drills";
import { cleanRubric, rubricAverage } from "@/lib/rubric";
import { STUDY_MEDIUMS, STUDY_TYPES, isOption } from "@/lib/taxonomy";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "We couldn’t read this request. Reload the page and try again." }, { status: 400 });

  const refIdNum = Number(body.refId);
  const refId = Number.isInteger(refIdNum) && refIdNum > 0 ? refIdNum : null;
  const medium = isOption(STUDY_MEDIUMS, body.medium) ? body.medium : "pencil";
  const studyType = isOption(STUDY_TYPES, body.studyType) ? body.studyType : "finished";
  const durationSec = Math.max(0, Math.min(60 * 60 * 24, Math.round(Number(body.durationSec) || 0)));
  const rubric = cleanRubric(body.rubric);
  // The overall score comes from the rubric; a bare rating is still accepted.
  const plain = Math.round(Number(body.rating));
  const overall = rubricAverage(rubric) ?? (plain >= 1 && plain <= 5 ? plain : null);
  const rating = overall === null ? null : Math.round(overall);
  const drillId = typeof body.drillId === "string" ? (getDrill(body.drillId)?.id ?? null) : null;
  const notes = typeof body.notes === "string" ? body.notes.trim().slice(0, 2000) : "";

  let image: { mime: string; base64: string; width: number; height: number } | null = null;
  if (body.image) {
    const parsed = parseDataUrl(body.image);
    if (!parsed) return Response.json({ error: "We couldn’t save the attached photo because its format isn’t supported. Use a JPEG, PNG or WebP." }, { status: 400 });
    image = { ...parsed, width: Number(body.imageWidth) || 0, height: Number(body.imageHeight) || 0 };
  }

  try {
    const id = await createStudy({ refId, medium, studyType, durationSec, rating, rubric, drillId, notes, image });
    return Response.json({ id });
  } catch (err) {
    console.error("study save failed", err);
    return Response.json({ error: "We couldn’t save this study because the database did not respond. Wait a moment and try again. Your notes are still here." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const id = Number(new URL(req.url).searchParams.get("id"));
  if (!Number.isInteger(id) || id <= 0) return Response.json({ error: "We couldn’t read this request. Reload the page and try again." }, { status: 400 });
  const ok = await deleteStudy(id);
  return ok ? Response.json({ ok: true }) : Response.json({ error: "This study was already deleted. Reload the page to update your journal." }, { status: 404 });
}
