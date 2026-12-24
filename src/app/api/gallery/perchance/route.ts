import { userMessage } from "@/lib/user-error";
import { saveUpload } from "@/lib/browser-response";
import { parseDataUrl } from "@/lib/data";
import { downloadPerchanceUrl, prepareStudyImage } from "@/lib/image-import";
import { ADULT_AGES, ANGLES, CATEGORIES, GENDERS, LIGHTINGS, SHOTS, defaultNotes, isOption } from "@/lib/taxonomy";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || body.rightsConfirmed !== true) {
    return Response.json({ error: "Check the picture and tick the box first." }, { status: 400 });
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
  if (provider === "pollinations" && hosted.length <= 1800 && hosted.startsWith("https://image.pollinations.ai/prompt/")) originalUrl = hosted;
  const pick = (options: typeof CATEGORIES, value: unknown, fallback: string) => isOption(options, value) ? value : fallback;
  const category = pick(CATEGORIES, body.category, "face");
  const lighting = pick(LIGHTINGS, body.lighting, "window");
  const sitter = category !== "setting";
  try {
    const bytes = parsed ? Buffer.from(parsed.base64, "base64") : await downloadPerchanceUrl(hosted);
    const prepared = await prepareStudyImage(bytes);
    const title = typeof body.title === "string" && body.title.trim() ? body.title.trim().slice(0, 120) : provider === "pollinations" ? "Pollinations portrait study" : "Perchance portrait study";
    const prompt = typeof body.prompt === "string" ? body.prompt.trim().slice(0, 250) : "";
    const service = provider === "pollinations" ? "Pollinations AI" : "Perchance AI";
    const notes = defaultNotes(lighting, category);
    return await saveUpload({
      title,
      description: prompt ? `User-created with ${service}. Prompt: ${prompt}` : `User-created with ${service}. A study reference generated in the browser.`,
      category,
      shot: pick(SHOTS, body.shot, "head-shoulders"),
      angle: pick(ANGLES, body.angle, "three-quarter"),
      lighting,
      gender: sitter ? pick(GENDERS, body.gender, "woman") : "none",
      ageGroup: sitter ? pick(ADULT_AGES, body.ageGroup, "adult") : "none",
      difficulty: "intermediate",
      mediums: ["pencil", "watercolor"],
      tags: [provider, "generated-ai", "user-created"],
      palette: prepared.palette,
      notes,
      width: prepared.width,
      height: prepared.height,
      image: prepared.image,
      credit: provider === "pollinations" ? "Pollinations AI · user-created image" : "Perchance AI · user-created image",
      creditUrl: originalUrl ?? (provider === "pollinations" ? "https://pollinations.ai/" : "https://perchance.org/perchance-ai-api"),
    });
  } catch (error) {
    const message = userMessage(error, "We couldn’t save this image. Wait a moment and try again.");
    console.error("Perchance save failed:", error);
    return Response.json({ error: message }, { status: /Only|Invalid|unsupported|larger|exceeded|too small/.test(message) ? 400 : 503 });
  }
}
