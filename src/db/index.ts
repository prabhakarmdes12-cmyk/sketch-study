import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

/** Some Vercel database integrations only set POSTGRES_URL. */
const databaseUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL;

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

/** Null without a database URL. The studio then keeps saved work in the visitor's browser (lib/store). */
export const pool: Pool | null = databaseUrl
  ? (globalForDb.__arenaNextJsPostgresqlPool ??
    new Pool({
      connectionString: databaseUrl,
    }))
  : null;

if (pool && process.env.NODE_ENV !== "production") {
  globalForDb.__arenaNextJsPostgresqlPool = pool;
}

export const db = pool && drizzle(pool);
