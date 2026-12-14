"use server";
import { unlink } from "node:fs/promises";
import path from "node:path";
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { checkLogin, endSession, requireAdmin, startSession } from "@/lib/auth";
import { isSection, SECTIONS } from "@/lib/content";
import { DATA_DIR, db } from "@/lib/db";
import { handle, oneOf, saveUpload, text, type FormState } from "@/lib/forms";
import { MEMBER_STATUSES, VOLUNTEER_STATUSES } from "@/lib/site";


export async function login(_: FormState, fd: FormData): Promise<FormState> {
  await new Promise((r) => setTimeout(r, 600)); // slow down password guessing
  const error = await checkLogin(String(fd.get("email") ?? ""), String(fd.get("password") ?? ""));
  if (error) return { error };
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

export async function updateMember(fd: FormData) {
  await requireAdmin();
  db.prepare(`UPDATE members SET status=?, admin_notes=?, in_directory=? WHERE id=?`).run(
    oneOf(fd, "status", "Status", MEMBER_STATUSES),
    text(fd, "admin_notes", "Notes", { max: 2000 }),
    fd.get("in_directory") ? 1 : 0,
    Number(fd.get("id")),
  );
  refresh();
}

export async function updateVolunteer(fd: FormData) {
  await requireAdmin();
  db.prepare(`UPDATE volunteers SET status=?, assignment=?, admin_notes=? WHERE id=?`).run(
    oneOf(fd, "status", "Status", VOLUNTEER_STATUSES),
    text(fd, "assignment", "Assignment", { max: 500 }),
    text(fd, "admin_notes", "Notes", { max: 2000 }),
    Number(fd.get("id")),
  );
  refresh();
}

const DELETABLE = ["members", "volunteers", "messages", "registrations"] as const;
export async function deleteRow(fd: FormData) {
  await requireAdmin();
  const table = oneOf(fd, "table", "Table", DELETABLE);
  db.prepare(`DELETE FROM ${table} WHERE id=?`).run(Number(fd.get("id")));
  refresh();
}

export async function saveItem(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const section = String(fd.get("section"));
  if (!isSection(section)) return { error: "Unknown section." };
  const id = Number(fd.get("id")) || null;
  const res = await handle(fd, async () => {
    const fields = SECTIONS[section].fields as Record<string, string>;
    const v = {
      section,
      title: text(fd, "title", fields.title, { required: true, max: 300 }),
      subtitle: text(fd, "subtitle", "Subtitle", { max: 1000 }),
      tag: text(fd, "tag", "Tag", { max: 200 }),
      date: text(fd, "date", "Date", { max: 20, required: section === "webinar" || section === "conference" }),
      body: text(fd, "body", "Description", { max: 20000 }),
      link: text(fd, "link", "Link", { max: 500 }),
      link2: text(fd, "link2", "Link", { max: 500 }),
      image: (await saveUpload(fd.get("image_file"))) ?? (fd.get("remove_image") ? null : text(fd, "image", "Image", { max: 500 })),
      registration_open: fd.get("registration_open") ? 1 : 0,
    };
    if (id) db.prepare(`UPDATE items SET title=:title,subtitle=:subtitle,tag=:tag,date=:date,body=:body,link=:link,link2=:link2,image=:image,registration_open=:registration_open WHERE id=:id AND section=:section`).run({ ...v, id });
    else db.prepare(`INSERT INTO items (section,title,subtitle,tag,date,body,link,link2,image,registration_open) VALUES (:section,:title,:subtitle,:tag,:date,:body,:link,:link2,:image,:registration_open)`).run(v);
  });
  if (res?.ok) redirect(`/admin/content/${section}?saved=1`);
  return res;
}

export async function deleteItem(fd: FormData) {
  await requireAdmin();
  const id = Number(fd.get("id"));
  const row = db.prepare(`SELECT image FROM items WHERE id=?`).get(id);
  db.prepare(`DELETE FROM items WHERE id=?`).run(id);
  const img = String(row?.image ?? "");
  if (img.startsWith("/uploads/")) await unlink(path.join(DATA_DIR, "uploads", path.basename(img))).catch(() => {});
  refresh();
}
