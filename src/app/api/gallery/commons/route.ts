import { userMessage } from "@/lib/user-error";
import { resolveCommonsImage, searchCommonsImages } from "@/lib/commons";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const title = url.searchParams.get("title")?.trim();
  const q = url.searchParams.get("q")?.trim();
  if (!title && (!q || q.length < 2)) {
    return Response.json({ error: "Enter a search term or a Commons file page URL." }, { status: 400 });
  }
  try {
    if (title) {
      const { downloadUrl: _downloadUrl, originalUrl: _originalUrl, ...item } = await resolveCommonsImage(title);
      return Response.json({ results: [item] });
    }
    return Response.json({ results: await searchCommonsImages(q ?? "") });
  } catch (error) {
    const message = userMessage(error, "We couldn’t reach Wikimedia Commons. Wait a moment and try again.");
    return Response.json({ error: message }, { status: /Paste|Use a Commons/.test(message) ? 400 : 503 });
  }
}
