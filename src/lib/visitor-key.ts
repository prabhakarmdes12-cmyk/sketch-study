import { createHash } from "node:crypto";
import { cookies } from "next/headers";

/** Holds this browser's private key. It is httpOnly, so page scripts can't read it. */
export const VISITOR_KEY_COOKIE = "gw-visitor";

const SHAPE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const TWO_YEARS = 60 * 60 * 24 * 365 * 2;

/** The database stores only this hash, so a leaked row can't be used to delete anything. */
const ownerOf = (key: string) => createHash("sha256").update(key).digest("hex");

/**
 * The owner mark for what this browser makes or changes. Pass `create` on a save; without it, the key is only
 * read, so a delete from a browser that never saved anything can't make a new one. Null when there is no key.
 * Only the server routes call this, because cookies can only be set there.
 */
export async function visitorKey(create: boolean): Promise<string | null> {
  const jar = await cookies();
  const existing = jar.get(VISITOR_KEY_COOKIE)?.value;
  if (existing && SHAPE.test(existing)) return ownerOf(existing);
  if (!create) return null;
  const key = crypto.randomUUID();
  jar.set(VISITOR_KEY_COOKIE, key, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: TWO_YEARS,
  });
  return ownerOf(key);
}
