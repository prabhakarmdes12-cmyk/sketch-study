import { existsSync, readdirSync } from "node:fs";
import type { NextConfig } from "next";

const refFolder = "public/refs";

const nextConfig: NextConfig = {
  // Lets the app skip curated references whose image file is missing (src/lib/ref-files.ts).
  env: { REF_FILES: existsSync(refFolder) ? readdirSync(refFolder).join("\n") : "" },
  // Serve pictures as they are. Vercel's free plan resizes 5,000 a month, then every new one fails with a 402.
  images: { unoptimized: true },
  // Migrations and the museum index are read from disk at runtime, so ship them with traced server bundles.
  outputFileTracingIncludes: { "/*": ["./drizzle/**/*", "./data/archive.json.gz"] },
  // Without a database, the browser sends its saved work (no pictures) to have a page rendered.
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
};

export default nextConfig;
