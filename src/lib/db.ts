import "server-only";
import { MongoClient, type Document } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("Set MONGODB_URI in .env.local");

// One client per process (dev hot-reload would otherwise open a new pool on every edit).
const g = globalThis as unknown as { __mongo?: MongoClient; __indexes?: Promise<unknown> };
const client = g.__mongo ?? (g.__mongo = newClient(uri));
function newClient(uri: string) {
  const c = new MongoClient(uri, { serverSelectionTimeoutMS: 10_000 });
/* A failed connect (e.g. Atlas unreachable) leaves the driver holding a closed topology, so every later
   query in this warm serverless instance fails with "Topology is closed". Dropping it makes the next query reconnect.
   shortcut: touches a driver internal (client.topology); recheck on mongodb major upgrades. */
  c.on("topologyClosed", () => {
    (c as unknown as { topology?: unknown }).topology = undefined;
  });
  return c;
}
export const db = client.db(); // database name comes from the URI path (…mongodb.net/iiare)

/* Collections: members, volunteers, items, registrations, messages, uploads, counters.
   Each record keeps a numeric `id` so event URLs (/events/12) and member numbers (IIARE-M-0012) stay short.
   items: see SECTIONS in content.ts for what each field means per section. */
g.__indexes ??= Promise.all([
  ...["members", "volunteers", "items", "registrations", "messages"].map((c) => db.collection(c).createIndex({ id: 1 }, { unique: true })),
  db.collection("registrations").createIndex({ item_id: 1, email: 1 }, { unique: true }),
  db.collection("members").createIndex({ email: 1 }),
  db.collection("volunteers").createIndex({ email: 1 }),
  db.collection("items").createIndex({ section: 1, date: -1 }),
]).catch((e) => {
  // Vercel's log collapses the per-server details, so print each server's real error (auth, TLS, DNS…).
  const servers = [...(e?.reason?.servers?.entries?.() ?? [])].map(([h, s]) => `${h}: ${s.error?.message ?? s.type}`);
  console.error("MongoDB index setup failed:", e?.message, servers);
});

export type Row = Record<string, string | number | null>;

const now = () => new Date().toISOString().slice(0, 19).replace("T", " "); // "YYYY-MM-DD HH:MM:SS" UTC

/** Inserts a record with the next numeric id and created_at. Returns the id. */
export async function insert(name: string, doc: Document) {
  const c = await db.collection<{ _id: string; n: number }>("counters").findOneAndUpdate(
    { _id: name }, { $inc: { n: 1 } }, { upsert: true, returnDocument: "after" },
  );
  const id = c!.n;
  await db.collection(name).insertOne({ id, ...doc, created_at: now() });
  return id;
}
