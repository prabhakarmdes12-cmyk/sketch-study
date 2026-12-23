import { userMessage } from "@/lib/user-error";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { refs } from "@/db/schema";
import { downloadOpenAccessImage, resolveOpenAccess, type GalleryProvider } from "@/lib/open-access";
import { createUploadRef, ensureReady } from "@/lib/data";
import { prepareStudyImage } from "@/lib/image-import";
import { AGE_GROUPS, ANGLES, CATEGORIES, GENDERS, LIGHTINGS, SHOTS, defaultNotes, isOption } from "@/lib/taxonomy";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || body.rightsConfirmed !== true || typeof body.id !== "string") {
    return Response.json({ error: "Select an image and acknowledge its license first." }, { status: 400 });
  }
  const provider = body.provider as GalleryProvider;
  if (!["openverse", "artic"].includes(provider)) return Response.json({ error: "Unknown gallery provider." }, { status: 400 });
  const pick = (options: typeof CATEGORIES, value: unknown, fallback: string) => isOption(options, value) ? value : fallback;
  const category = pick(CATEGORIES, body.category, "face");
  const lighting = pick(LIGHTINGS, body.lighting, provider === "artic" ? "soft-studio" : "window");
  try {
    const item = await resolveOpenAccess(provider, body.id);
    await ensureReady();
    const existing = await db.select({ slug: refs.slug }).from(refs)
      .where(and(eq(refs.creditUrl, item.pageUrl), eq(refs.source, "upload"))).limit(1);
    if (existing[0]) return Response.json({ slug: existing[0].slug, existing: true });
    const bytes = await downloadOpenAccessImage(item);
    const prepared = await prepareStudyImage(bytes);
    const customTitle = typeof body.title === "string" ? body.title.trim().slice(0, 120) : "";
    const slug = await createUploadRef({
      title: customTitle || item.name.slice(0, 120),
      description: `${item.description} ${item.provider === "artic" ? "Digitally resized for study; caption retained." : `Adapted from ${item.source}: ${item.description}`}`.slice(0, 600),
      category,
      shot: pick(SHOTS, body.shot, "head-shoulders"),
      angle: pick(ANGLES, body.angle, "front"),
      lighting,
      gender: category === "setting" ? "none" : pick(GENDERS, body.gender, "woman"),
      ageGroup: category === "setting" ? "none" : pick(AGE_GROUPS, body.ageGroup, "adult"),
      difficulty: "intermediate",
      mediums: ["pencil", "watercolor"],
      tags: ["open-access", item.provider, item.license.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")],
      palette: prepared.palette,
      notes: defaultNotes(lighting, category),
      width: prepared.width,
      height: prepared.height,
      image: prepared.image,
      credit: item.provider === "artic"
        ? `${item.artist}. ${item.name}${item.date ? `, ${item.date}` : ""}. The Art Institute of Chicago (CC0).`
        : `${item.artist} · ${item.license} · via Openverse / ${item.source}`,
      creditUrl: item.pageUrl,
    });
    return Response.json({ slug });
  } catch (error) {
    const message = userMessage(error, "We couldn’t import this image. Wait a moment and try again.");
    console.error("Open Access import failed:", error);
    return Response.json({ error: message }, { status: /valid|public domain|too small|only|Unsupported|12 MB|empty/.test(message) ? 400 : 503 });
  }
}
