import { userMessage } from "@/lib/user-error";
import { db } from "@/db";
import { saveInBrowser, saveUpload } from "@/lib/browser-response";
import { deleteUploadRef, parseDataUrl } from "@/lib/data";
import { visitorKey } from "@/lib/visitor-key";
import { prepareStudyImage } from "@/lib/image-import";
import { isShared } from "@/lib/store";
import {
  AGE_GROUPS,
  ANGLES,
  CATEGORIES,
  DIFFICULTIES,
  GENDERS,
  LIGHTINGS,
  MEDIUMS,
  PRIVATE_SOURCE,
  SHOTS,
  SOURCE_TYPES,
  defaultNotes,
  isOption,
} from "@/lib/taxonomy";

export const dynamic = "force-dynamic";

function strList(v: unknown, max: number, maxLen: number): string[] {
  if (!Array.isArray(v)) return [];
  return v
    .filter((x): x is string => typeof x === "string")
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => x.slice(0, maxLen))
    .slice(0, max);
}

function safeSourceUrl(input: unknown): string | null {
  if (typeof input !== "string" || !input.trim()) return null;
  const value = input.trim();
  if (value.length > 1000) throw new Error("Source URL is too long.");
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error("Use a complete https:// source page URL.");
  }
  if (url.protocol !== "https:" || url.username || url.password) throw new Error("Only secure https:// source links are allowed.");
  return url.toString();
}

function sourceCredit(sourceType: string, creator: string, licenseLabel: string): string {
  switch (sourceType) {
    case "perchance": return `Perchance AI · created by ${creator || "the uploader"}`;
    case "pollinations": return `Pollinations AI · created by ${creator || "the uploader"}`;
    case "midjourney": return `Midjourney · created by ${creator || "the uploader"}`;
    case "leonardo": return `Leonardo AI · created by ${creator || "the uploader"}`;
    case "open-license": return `${creator} · ${licenseLabel}`;
    case PRIVATE_SOURCE.value: return `${creator} · private study copy`;
    case "permission": return `${creator || "Rights holder"} · used with permission`;
    default: return creator ? `Photo by ${creator}` : "Your photograph";
  }
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "We couldn’t read this request. Reload the page and try again." }, { status: 400 });
  if (body.rightsConfirmed !== true) {
    return Response.json({ error: "Confirm that you created this image or have permission to use it." }, { status: 400 });
  }
  const title = typeof body.title === "string" ? body.title.trim().slice(0, 120) : "";
  if (!title) return Response.json({ error: "This reference has no title yet. Add one and try again." }, { status: 400 });
  const image = parseDataUrl(body.image);
  if (!image) return Response.json({ error: "We couldn’t use this image. It must be a JPEG, PNG or WebP under 9 MB. Choose a smaller file and try again." }, { status: 400 });

  const pick = (opts: typeof CATEGORIES, v: unknown, fallback: string) => isOption(opts, v) ? v : fallback;
  const category = pick(CATEGORIES, body.category, "face");
  const lighting = pick(LIGHTINGS, body.lighting, "soft-studio");
  const isPrivate = body.sourceType === PRIVATE_SOURCE.value;
  if (isPrivate && isShared()) {
    return Response.json({ error: "Everyone can see uploads on this site, so it can’t keep a private copy of someone else’s picture." }, { status: 400 });
  }
  const sourceType = isPrivate ? PRIVATE_SOURCE.value : pick(SOURCE_TYPES, body.sourceType, "own-photo");
  const creator = typeof body.creator === "string" ? body.creator.trim().slice(0, 100) : "";
  const licenseLabel = typeof body.licenseLabel === "string" ? body.licenseLabel.trim().slice(0, 80) : "";
  const defaults = defaultNotes(lighting, category);
  const rawNotes = body.notes && typeof body.notes === "object" && !Array.isArray(body.notes) ? body.notes as Record<string, unknown> : {};
  const focus = typeof rawNotes.focus === "string" && rawNotes.focus.trim() ? rawNotes.focus.trim().slice(0, 400) : defaults.focus;
  const pencil = strList(rawNotes.pencil, 8, 200);
  const watercolor = strList(rawNotes.watercolor, 8, 200);
  const landmarks = strList(rawNotes.landmarks, 8, 200);
  const mediums = strList(body.mediums, 2, 20).filter((m) => isOption(MEDIUMS, m));
  const tags = strList(body.tags, 10, 30).map((t) => t.toLowerCase().replace(/\s+/g, "-"));

  try {
    const creditUrl = sourceType === "own-photo" ? null : safeSourceUrl(body.sourceUrl);
    if (sourceType === "open-license" && (!creator || !licenseLabel || !creditUrl)) {
      return Response.json({ error: "Open-licensed images need the creator, license name and source page URL." }, { status: 400 });
    }
    if (isPrivate && !creator) {
      return Response.json({ error: "Name the photographer or artist, so you can find the original again." }, { status: 400 });
    }
    if (sourceType === "permission" && !creator) {
      return Response.json({ error: "Name the photographer or rights holder who gave permission." }, { status: 400 });
    }
    const prepared = await prepareStudyImage(Buffer.from(image.base64, "base64"));
    return await saveUpload({
      title,
      description: typeof body.description === "string" ? body.description.trim().slice(0, 600) : "",
      category,
      shot: pick(SHOTS, body.shot, "head-shoulders"),
      angle: pick(ANGLES, body.angle, "front"),
      lighting,
      gender: category === "setting" ? "none" : pick(GENDERS, body.gender, "woman"),
      ageGroup: category === "setting" ? "none" : pick(AGE_GROUPS, body.ageGroup, "adult"),
      difficulty: pick(DIFFICULTIES, body.difficulty, "intermediate"),
      mediums: mediums.length ? mediums : ["pencil", "watercolor"],
      tags: [sourceType, ...(["perchance", "pollinations", "midjourney", "leonardo"].includes(sourceType) ? ["generated-ai"] : []), ...tags],
      palette: prepared.palette,
      notes: {
        focus,
        landmarks: landmarks.length ? landmarks : defaults.landmarks,
        pencil: pencil.length ? pencil : defaults.pencil,
        watercolor: watercolor.length ? watercolor : defaults.watercolor,
      },
      width: prepared.width,
      height: prepared.height,
      image: prepared.image,
      credit: sourceCredit(sourceType, creator, licenseLabel),
      creditUrl,
    });
  } catch (err) {
    console.error("upload failed", err);
    // Only our own validation messages are shown; database and image library errors stay in the server log.
    const message = userMessage(err, "");
    if (message) return Response.json({ error: message }, { status: 400 });
    return err instanceof Error && /^(Input |Vips|pngload|jpegload|webpload)/.test(err.message)
      ? Response.json({ error: "We couldn’t read this image file. Save it again as a JPEG, PNG or WebP and try again." }, { status: 400 })
      : Response.json({ error: "We couldn’t add this image because the studio did not respond. Wait a moment and try again." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const id = Number(new URL(req.url).searchParams.get("id"));
  if (!Number.isInteger(id) || id <= 0) return Response.json({ error: "We couldn’t read this request. Reload the page and try again." }, { status: 400 });
  if (!db) return saveInBrowser({ type: "delete-ref", id });
  const ok = await deleteUploadRef(id, await visitorKey(false));
  return ok ? Response.json({ ok: true }) : Response.json({ error: "Only your own uploads can be deleted." }, { status: 404 });
}
