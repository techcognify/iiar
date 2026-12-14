import { readFile } from "node:fs/promises";
import path from "node:path";
import { DATA_DIR } from "@/lib/db";
import { UPLOAD_EXT_TYPES } from "@/lib/forms";

export async function GET(_req: Request, ctx: RouteContext<"/uploads/[name]">) {
  const { name } = await ctx.params;
  // only names we generated: hex + known extension (blocks ../ path tricks)
  const m = /^[a-f0-9]{24}(\.(jpg|png|webp|pdf))$/.exec(name);
  if (!m) return new Response("Not found", { status: 404 });
  try {
    const data = await readFile(path.join(DATA_DIR, "uploads", name));
    return new Response(data, {
      headers: { "Content-Type": UPLOAD_EXT_TYPES[m[1]], "Cache-Control": "public, max-age=31536000, immutable" },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
