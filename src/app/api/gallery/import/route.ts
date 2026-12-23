import { userMessage } from "@/lib/user-error";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { refs } from "@/db/schema";
import { resolveCommonsImage, downloadCommonsImage } from "@/lib/commons";
import { createUploadRef, ensureReady } from "@/lib/data";
import { prepareStudyImage } from "@/lib/image-import";
import { AGE_GROUPS, ANGLES, CATEGORIES, GENDERS, LIGHTINGS, SHOTS, defaultNotes, isOption } from "@/lib/taxonomy";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || typeof body.fileTitle !== "string" || body.rightsConfirmed !== true) {
    return Response.json({ error: "Select a Commons file and acknowledge its license first." }, { status: 400 });
  }
  const pick = (options: typeof CATEGORIES, value: unknown, fallback: string) => isOption(options, value) ? value : fallback;
  const category = pick(CATEGORIES, body.category, "face");
  const lighting = pick(LIGHTINGS, body.lighting, "soft-studio");
  try {
    const item = await resolveCommonsImage(body.fileTitle);
    await ensureReady();
    const existing = await db
      .select({ slug: refs.slug })
      .from(refs)
      .where(and(eq(refs.creditUrl, item.pageUrl), eq(refs.source, "upload")))
      .limit(1);
    if (existing[0]) return Response.json({ slug: existing[0].slug, existing: true });

    const bytes = await downloadCommonsImage(item);
    const prepared = await prepareStudyImage(bytes);
    const customTitle = typeof body.title === "string" ? body.title.trim().slice(0, 120) : "";
    const title = customTitle || item.name.slice(0, 120);
    const notes = defaultNotes(lighting, category);
    const slug = await createUploadRef({
      title,
      description: `Wikimedia Commons · ${item.license}. ${item.description || `A freely licensed image by ${item.artist}.`}`.slice(0, 600),
      category,
      shot: pick(SHOTS, body.shot, "head-shoulders"),
      angle: pick(ANGLES, body.angle, "front"),
      lighting,
      gender: category === "setting" ? "none" : pick(GENDERS, body.gender, "woman"),
      ageGroup: category === "setting" ? "none" : pick(AGE_GROUPS, body.ageGroup, "adult"),
      difficulty: "intermediate",
      mediums: ["pencil", "watercolor"],
      tags: ["commons", "free-licensed", item.license.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")],
      palette: prepared.palette,
      notes,
      width: prepared.width,
      height: prepared.height,
      image: prepared.image,
      credit: `${item.artist} · Wikimedia Commons (${item.license})`,
      creditUrl: item.pageUrl,
    });
    return Response.json({ slug });
  } catch (error) {
    const message = userMessage(error, "We couldn’t import this image. Wait a moment and try again.");
    console.error("Commons import failed:", error);
    return Response.json({ error: message }, { status: /too small|not clearly|Use a Commons|Paste|unavailable/.test(message) ? 400 : 503 });
  }
}
