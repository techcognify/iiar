import { db } from "@/lib/db";
import { UPLOAD_EXT_TYPES } from "@/lib/forms";

export async function GET(_req: Request, ctx: RouteContext<"/uploads/[name]">) {
  const { name } = await ctx.params;
  // only names we generated: hex + known extension (blocks ../ path tricks)
  const m = /^[a-f0-9]{24}(\.(jpg|png|webp|pdf))$/.exec(name);
  if (!m) return new Response("Not found", { status: 404 });
  const file = await db.collection<{ _id: string; data: { buffer: Uint8Array } }>("uploads").findOne({ _id: name });
  if (!file) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(file.data.buffer), {
    headers: { "Content-Type": UPLOAD_EXT_TYPES[m[1]], "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
