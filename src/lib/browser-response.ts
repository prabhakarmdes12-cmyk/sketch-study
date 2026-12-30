import { db } from "@/db";
import { BROWSER_SLUG, type BrowserChange } from "./browser-data";
import { createUploadRef, uploadFields, type NewUpload } from "./data";
import { visitorKey } from "./visitor-key";

/** Without a database, a route checks the input and returns the change for the browser to store (lib/browser-store). */
export function saveInBrowser(change: BrowserChange): Response {
  return Response.json({ savedIn: "browser", change });
}

export const dataUrl = (image: { mime: string; base64: string }) => `data:${image.mime};base64,${image.base64}`;

/** Saves an uploaded or imported reference wherever this studio keeps its data. */
export async function saveUpload(u: NewUpload): Promise<Response> {
  if (db) return Response.json({ slug: await createUploadRef(u, await visitorKey(true)) });
  const fields = uploadFields(u);
  return saveInBrowser({ type: "add-ref", ref: { ...fields, slug: BROWSER_SLUG + fields.slug }, image: dataUrl(u.image) });
}
