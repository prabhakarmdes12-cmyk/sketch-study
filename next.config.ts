import { existsSync, readdirSync } from "node:fs";
import type { NextConfig } from "next";

const refFolder = "public/refs";

const nextConfig: NextConfig = {
  // Lets the app skip curated references whose image file is missing (src/lib/ref-files.ts).
  env: { REF_FILES: existsSync(refFolder) ? readdirSync(refFolder).join("\n") : "" },
  // Migrations are read from disk at runtime, so ship them with traced server bundles.
  outputFileTracingIncludes: { "/*": ["./drizzle/**/*"] },
};

export default nextConfig;
