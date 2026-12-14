"use server";
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { checkLogin, endSession, requireAdmin, startSession } from "@/lib/auth";
import { isSection, SECTIONS } from "@/lib/content";
import { db, insert } from "@/lib/db";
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
  await db.collection("members").updateOne({ id: Number(fd.get("id")) }, { $set: {
    status: oneOf(fd, "status", "Status", MEMBER_STATUSES),
    admin_notes: text(fd, "admin_notes", "Notes", { max: 2000 }),
    in_directory: fd.get("in_directory") ? 1 : 0,
  } });
  refresh();
}

export async function updateVolunteer(fd: FormData) {
  await requireAdmin();
  await db.collection("volunteers").updateOne({ id: Number(fd.get("id")) }, { $set: {
    status: oneOf(fd, "status", "Status", VOLUNTEER_STATUSES),
    assignment: text(fd, "assignment", "Assignment", { max: 500 }),
    admin_notes: text(fd, "admin_notes", "Notes", { max: 2000 }),
  } });
  refresh();
}

const DELETABLE = ["members", "volunteers", "messages", "registrations"] as const;
export async function deleteRow(fd: FormData) {
  await requireAdmin();
  const table = oneOf(fd, "table", "Table", DELETABLE);
  await db.collection(table).deleteOne({ id: Number(fd.get("id")) });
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
    if (id) await db.collection("items").updateOne({ id, section }, { $set: v });
    else await insert("items", v);
  });
  if (res?.ok) redirect(`/admin/content/${section}?saved=1`);
  return res;
}

export async function deleteItem(fd: FormData) {
  await requireAdmin();
  const id = Number(fd.get("id"));
  const row = await db.collection("items").findOneAndDelete({ id });
  await db.collection("registrations").deleteMany({ item_id: id }); // was ON DELETE CASCADE in SQLite
  const img = String(row?.image ?? "");
  if (img.startsWith("/uploads/")) await db.collection<{ _id: string }>("uploads").deleteOne({ _id: img.slice("/uploads/".length) });
  refresh();
}
