import Database from "better-sqlite3";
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

let cached: Database.Database | null = null;

function getDb(): Database.Database {
  if (cached) return cached;
  const file = resolve(process.cwd(), process.env.DATABASE_PATH ?? "data/contact.db");
  mkdirSync(dirname(file), { recursive: true });
  const db = new Database(file);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.exec(`
    CREATE TABLE IF NOT EXISTS contact_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      project_type TEXT NOT NULL,
      budget TEXT,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      read_at TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_contact_created ON contact_submissions(created_at DESC);
  `);
  cached = db;
  return db;
}

export function insertSubmission(input: {
  name: string;
  email: string;
  projectType: string;
  budget?: string;
  message: string;
}): number {
  const stmt = getDb().prepare(
    `INSERT INTO contact_submissions (name, email, project_type, budget, message)
     VALUES (@name, @email, @projectType, @budget, @message)`,
  );
  const info = stmt.run({
    name: input.name,
    email: input.email,
    projectType: input.projectType,
    budget: input.budget ?? null,
    message: input.message,
  });
  return Number(info.lastInsertRowid);
}

export function listSubmissions(): ContactSubmission[] {
  return getDb()
    .prepare(`SELECT * FROM contact_submissions ORDER BY created_at DESC, id DESC`)
    .all() as ContactSubmission[];
}

export function markRead(id: number): void {
  getDb()
    .prepare(`UPDATE contact_submissions SET read_at = datetime('now') WHERE id = ?`)
    .run(id);
}

export function markUnread(id: number): void {
  getDb()
    .prepare(`UPDATE contact_submissions SET read_at = NULL WHERE id = ?`)
    .run(id);
}

export function deleteSubmission(id: number): void {
  getDb().prepare(`DELETE FROM contact_submissions WHERE id = ?`).run(id);
}

export function unreadCount(): number {
  const row = getDb()
    .prepare(`SELECT COUNT(*) as n FROM contact_submissions WHERE read_at IS NULL`)
    .get() as { n: number };
  return row.n;
}
