// TEMPORARY diagnostic for the Vercel MongoDB failure — delete after use. Never prints the URI or password.
import { createHash } from "node:crypto";
import { MongoClient } from "mongodb";
import { connection } from "next/server";

export async function GET() {
  await connection();
  const u = process.env.MONGODB_URI ?? "";
  const info: Record<string, unknown> = {
    node: process.version, region: process.env.VERCEL_REGION,
    uriSha: createHash("sha256").update(u).digest("hex").slice(0, 12), uriLen: u.length,
    quoted: /^["']/.test(u), whitespace: /\s/.test(u), host: u.split("@")[1]?.split("/")[0],
  };
  const c = new MongoClient(u, { serverSelectionTimeoutMS: 8000 });
  try {
    info.ping = await c.db().command({ ping: 1 });
  } catch (e) {
    const err = e as { name?: string; message?: string; reason?: { servers?: Map<string, { error?: { message?: string } }> } };
    info.error = `${err.name}: ${err.message}`;
    info.servers = [...(err.reason?.servers ?? [])].map(([h, s]) => `${h}: ${s.error?.message}`);
  } finally {
    await c.close().catch(() => {});
  }
  return Response.json(info);
}
