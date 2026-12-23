import path from "node:path";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { pool } from "./index";

/** Arbitrary but stable key so only one server process migrates at a time. */
const MIGRATION_LOCK = 7_240_071;

/**
 * Applies every pending SQL file in /drizzle, or does nothing without a database. Safe to call from several processes at once.
 * The lock belongs to a transaction, not the session: hosted poolers (Neon, Supabase) can move a
 * session between connections, which would leave a session lock held for good.
 */
export async function runMigrations(): Promise<void> {
  if (!pool) return;
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock($1)", [MIGRATION_LOCK]);
    // migrate() joins this transaction, and its own COMMIT ends it and frees the lock.
    await migrate(drizzle(client), { migrationsFolder: path.join(process.cwd(), "drizzle") });
  } catch (err) {
    await client.query("ROLLBACK").catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}
