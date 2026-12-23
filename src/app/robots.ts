import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/** The journal and upload pages stay readable, because a crawler must open them to see "noindex". */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
