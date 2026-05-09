import { createClient, type Client } from "@libsql/client";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

export type ContactSubmission = {
  id: number;
  name: string;
  email: string;
  project_type: string;
  budget: string | null;
  message: string;
  created_at: string;
  read_at: string | null;
};

let cached: Client | null = null;
let initialized = false;

function getClient(): Client {
  if (cached) return cached;

  const url = process.env.TURSO_DATABASE_URL ?? "file:data/contact.db";
  const authToken = process.env.TURSO_AUTH_TOKEN;

  if (url.startsWith("file:")) {
    const localPath = url.slice("file:".length);
    if (localPath) {
      mkdirSync(dirname(resolve(process.cwd(), localPath)), { recursive: true });
    }
  }

  cached = createClient({ url, authToken });
  return cached;
}

async function ensureSchema(client: Client): Promise<void> {
  if (initialized) return;
  await client.batch(
    [
      `CREATE TABLE IF NOT EXISTS contact_submissions (
         id INTEGER PRIMARY KEY AUTOINCREMENT,
         name TEXT NOT NULL,
         email TEXT NOT NULL,
         project_type TEXT NOT NULL,
         budget TEXT,
         message TEXT NOT NULL,
         created_at TEXT NOT NULL DEFAULT (datetime('now')),
         read_at TEXT
       )`,
      `CREATE INDEX IF NOT EXISTS idx_contact_created
         ON contact_submissions(created_at DESC)`,
    ],
    "write",
  );
  initialized = true;
}

async function db(): Promise<Client> {
  const client = getClient();
  await ensureSchema(client);
  return client;
}

export async function insertSubmission(input: {
  name: string;
  email: string;
  projectType: string;
  budget?: string;
  message: string;
}): Promise<number> {
  const client = await db();
  const res = await client.execute({
    sql: `INSERT INTO contact_submissions (name, email, project_type, budget, message)
          VALUES (?, ?, ?, ?, ?)`,
    args: [
      input.name,
      input.email,
      input.projectType,
      input.budget ?? null,
      input.message,
    ],
  });
  return Number(res.lastInsertRowid);
}

export async function listSubmissions(): Promise<ContactSubmission[]> {
  const client = await db();
  const res = await client.execute(
    `SELECT id, name, email, project_type, budget, message, created_at, read_at
     FROM contact_submissions
     ORDER BY created_at DESC, id DESC`,
  );
  return res.rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    email: String(r.email),
    project_type: String(r.project_type),
    budget: r.budget === null ? null : String(r.budget),
    message: String(r.message),
    created_at: String(r.created_at),
    read_at: r.read_at === null ? null : String(r.read_at),
  }));
}

export async function markRead(id: number): Promise<void> {
  const client = await db();
  await client.execute({
    sql: `UPDATE contact_submissions SET read_at = datetime('now') WHERE id = ?`,
    args: [id],
  });
}

export async function markUnread(id: number): Promise<void> {
  const client = await db();
  await client.execute({
    sql: `UPDATE contact_submissions SET read_at = NULL WHERE id = ?`,
    args: [id],
  });
}

export async function deleteSubmission(id: number): Promise<void> {
  const client = await db();
  await client.execute({
    sql: `DELETE FROM contact_submissions WHERE id = ?`,
    args: [id],
  });
}

export async function unreadCount(): Promise<number> {
  const client = await db();
  const res = await client.execute(
    `SELECT COUNT(*) AS n FROM contact_submissions WHERE read_at IS NULL`,
  );
  return Number(res.rows[0]?.n ?? 0);
}
