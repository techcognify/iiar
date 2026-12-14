import "server-only";
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import path from "node:path";

// shortcut: single SQLite file on local disk. Needs a host with a persistent disk (VPS, Railway, Render disk).
// Move to Postgres if you deploy to serverless (Vercel) or run more than one server.
export const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "data");
mkdirSync(path.join(DATA_DIR, "uploads"), { recursive: true });

const g = globalThis as unknown as { __db?: DatabaseSync };
export const db = g.__db ?? (g.__db = new DatabaseSync(path.join(DATA_DIR, "iiare.db")));

db.exec(`
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS members (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category TEXT NOT NULL,
  name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT, country TEXT NOT NULL,
  institution TEXT NOT NULL, designation TEXT, qualification TEXT,
  research_areas TEXT, profile_url TEXT, bio TEXT,
  in_directory INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending', admin_notes TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS volunteers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT, country TEXT NOT NULL,
  institution TEXT, department TEXT NOT NULL, skills TEXT NOT NULL,
  availability TEXT, motivation TEXT,
  status TEXT NOT NULL DEFAULT 'pending', assignment TEXT, admin_notes TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
-- one table for all admin-managed content; see SECTIONS in content.ts for what each column means per section
CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  section TEXT NOT NULL,
  title TEXT NOT NULL, subtitle TEXT, tag TEXT, date TEXT,
  body TEXT, link TEXT, link2 TEXT, image TEXT,
  registration_open INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS registrations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  name TEXT NOT NULL, email TEXT NOT NULL, country TEXT, institution TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(item_id, email)
);
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL, email TEXT NOT NULL, subject TEXT, message TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
`);

export type Row = Record<string, string | number | null>;
