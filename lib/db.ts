/**
 * Postgres (Neon) access for small site features. Returns null when no
 * database is configured, so callers can skip saving instead of failing.
 */
type Row = Record<string, unknown>;
export type Query = (text: string, params?: unknown[]) => Promise<Row[]>;

let runner: Query | null = null;

export async function getDb(): Promise<Query | null> {
  if (runner) return runner;
  const url = process.env.DATABASE_URL ?? process.env.POSTGRES_URL;
  if (!url) return null;
  const { neon } = await import("@neondatabase/serverless");
  const sql = neon(url);
  runner = async (text, params = []) =>
    (await sql.query(text, params)) as Row[];
  return runner;
}
