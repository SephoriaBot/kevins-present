import { createClient, type Client } from "@libsql/client";

let client: Client | null = null;
let schemaReady: Promise<unknown> | null = null;

export function getDb(): Client {
  if (!client) {
    const url = process.env.TURSO_DATABASE_URL;
    if (!url) throw new Error("TURSO_DATABASE_URL is not set");
    client = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });
  }
  return client;
}

// Creates the table on first use, so there is no separate setup step.
export async function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = getDb().execute(
      `CREATE TABLE IF NOT EXISTS replies (
         day INTEGER PRIMARY KEY,
         body TEXT NOT NULL,
         updated_at TEXT NOT NULL
       )`
    );
  }
  try {
    await schemaReady;
  } catch (err) {
    schemaReady = null;
    throw err;
  }
}
