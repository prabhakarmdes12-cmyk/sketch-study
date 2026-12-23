import { userMessage } from "@/lib/user-error";
import { createUploadRef, parseDataUrl } from "@/lib/data";
import { downloadPerchanceUrl, prepareStudyImage } from "@/lib/image-import";
import { ANGLES, CATEGORIES, LIGHTINGS, SHOTS, defaultNotes, isOption } from "@/lib/taxonomy";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || body.rightsConfirmed !== true) {
    return Response.json({ error: "Review the result and confirm it is suitable to share first." }, { status: 400 });
  }
  const provider = body.provider === "pollinations" ? "pollinations" : "perchance";
  const parsed = parseDataUrl(body.dataUrl);
  const hosted = typeof body.imageUrl === "string" ? body.imageUrl : "";
  if (provider === "pollinations" && !parsed) {
    return Response.json({ error: "Generate again in the browser so the image data is available for review and saving." }, { status: 400 });
  }
  if (provider === "perchance" && !parsed && !hosted) {
    return Response.json({ error: "No generated image supplied. Try generating again or download it and use Add reference." }, { status: 400 });
  }
  let originalUrl: string | null = null;
  if (provider === "pollinations" && hosted) {
    try {
      const url = new URL(hosted);
      if (url.protocol !== "https:" || url.hostname !== "image.pollinations.ai" || !url.pathname.startsWith("/prompt/") || hosted.length > 1800) throw new Error("Unsupported Pollinations URL.");
      originalUrl = url.toString();
    } catch {
      return Response.json({ error: "Only image.pollinations.ai/prompt/... source URLs are allowed." }, { status: 400 });
    }
  }
  const pick = (options: typeof CATEGORIES, value: unknown, fallback: string) => isOption(options, value) ? value : fallback;
  const category = pick(CATEGORIES, body.category, "face");
  const lighting = pick(LIGHTINGS, body.lighting, "window");
  try {
    const bytes = parsed ? Buffer.from(parsed.base64, "base64") : await downloadPerchanceUrl(hosted);
    const prepared = await prepareStudyImage(bytes);
    const title = typeof body.title === "string" && body.title.trim() ? body.title.trim().slice(0, 120) : provider === "pollinations" ? "Pollinations portrait study" : "Perchance portrait study";
    const prompt = typeof body.prompt === "string" ? body.prompt.trim().slice(0, 250) : "";
    const service = provider === "pollinations" ? "Pollinations AI (classic free API)" : "Perchance AI";
    const notes = defaultNotes(lighting, category);
    const slug = await createUploadRef({
      title,
      description: prompt ? `User-created with ${service}. Prompt: ${prompt}` : `User-created with ${service}. A study reference generated in the browser.`,
      category,
      shot: pick(SHOTS, body.shot, "head-shoulders"),
      angle: pick(ANGLES, body.angle, "three-quarter"),
      lighting,
      gender: category === "setting" ? "none" : "woman",
      ageGroup: category === "setting" ? "none" : "adult",
      difficulty: "intermediate",
      mediums: ["pencil", "watercolor"],
      tags: [provider, "generated-ai", "user-created"],
      palette: prepared.palette,
      notes,
      width: prepared.width,
      height: prepared.height,
      image: prepared.image,
      credit: provider === "pollinations" ? "Pollinations AI · user-created image (classic free API; provider logo retained)" : "Perchance AI · user-created image",
      creditUrl: originalUrl ?? (provider === "pollinations" ? "https://pollinations.ai/" : "https://perchance.org/perchance-ai-api"),
    });
    return Response.json({ slug });
  } catch (error) {
    const message = userMessage(error, "We couldn’t save this image. Wait a moment and try again.");
    console.error("Perchance save failed:", error);
    return Response.json({ error: message }, { status: /Only|Invalid|unsupported|larger|exceeded|too small/.test(message) ? 400 : 503 });
  }
}
