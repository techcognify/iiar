import { isAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

const TABLES = ["members", "volunteers", "messages", "registrations"];

// "=+-@" at the start of a cell would run as a formula in Excel; prefix with ' to keep it text
const cell = (v: unknown) => {
  const s = String(v ?? "").replace(/^([=+\-@])/, "'$1");
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export async function GET(req: Request, ctx: RouteContext<"/admin/export/[table]">) {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 });
  const { table } = await ctx.params;
  if (!TABLES.includes(table)) return new Response("Not found", { status: 404 });
  const event = new URL(req.url).searchParams.get("event");
  const rows = (table === "registrations" && event
    ? db.prepare(`SELECT * FROM registrations WHERE item_id = ? ORDER BY created_at`).all(Number(event))
    : db.prepare(`SELECT * FROM ${table} ORDER BY created_at`).all()) as Record<string, unknown>[];
  const cols = rows[0] ? Object.keys(rows[0]) : [];
  const csv = [cols.join(","), ...rows.map((r) => cols.map((c) => cell(r[c])).join(","))].join("\r\n");
  return new Response("﻿" + csv, { // BOM so Excel reads Urdu/Arabic names correctly
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="iiare-${table}-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
