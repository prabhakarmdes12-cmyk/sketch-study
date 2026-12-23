import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

/** Some Vercel database integrations only set POSTGRES_URL. */
const databaseUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL;

if (!databaseUrl) {
  // A build only loads this file and never queries, so it can finish without a database.
  if (process.env.NEXT_PHASE !== "phase-production-build") throw new Error("DATABASE_URL is required");
  console.warn("DATABASE_URL is not set. The build can finish, but pages that read the database will fail until you add it.");
}

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

export const pool =
  globalForDb.__arenaNextJsPostgresqlPool ??
  new Pool({
    connectionString: databaseUrl,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.__arenaNextJsPostgresqlPool = pool;
}

export const db = drizzle(pool);
