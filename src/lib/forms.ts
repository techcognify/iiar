import "server-only";
import { randomBytes } from "node:crypto";
import { Binary } from "mongodb";
import { db } from "./db";

export type FormState = { ok?: boolean; error?: string } | null;

class FormError extends Error {}
export const fail = (msg: string): never => { throw new FormError(msg); };

/** Trimmed text field; null when empty. Rejects missing required fields and over-long input. */
export function text(fd: FormData, name: string, label: string, { required = false, max = 300 } = {}) {
  const v = String(fd.get(name) ?? "").trim();
  if (required && !v) fail(`Please fill in “${label}”.`);
  if (v.length > max) fail(`“${label}” is too long (maximum ${max} characters).`);
  return v || null;
}

export function email(fd: FormData, name = "email") {
  const v = text(fd, name, "Email", { required: true, max: 200 })!.toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) fail("Please enter a valid email address.");
  return v;
}

export function oneOf<T extends string>(fd: FormData, name: string, label: string, allowed: readonly T[]) {
  const v = String(fd.get(name) ?? "") as T;
  if (!allowed.includes(v)) fail(`Please choose a valid “${label}”.`);
  return v;
}

/** Runs a form handler: FormError → message shown to the user; anything else is a real bug and is rethrown. */
export async function handle(fd: FormData, fn: () => unknown | Promise<unknown>): Promise<FormState> {
  if (fd.get("website")) return { ok: true }; // honeypot filled → bot; pretend success
  try {
    await fn();
    return { ok: true };
  } catch (e) {
    if (e instanceof FormError) return { error: e.message };
    throw e;
  }
}

const UPLOAD_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "application/pdf": ".pdf",
};
export const UPLOAD_EXT_TYPES = Object.fromEntries(Object.entries(UPLOAD_TYPES).map(([t, e]) => [e, t]));

/** Saves an admin upload in the `uploads` collection and returns its public URL, or null if no file was chosen. */
export async function saveUpload(file: FormDataEntryValue | null) {
  if (!(file instanceof File) || file.size === 0) return null;
  const ext = UPLOAD_TYPES[file.type];
  if (!ext) fail("Only JPG, PNG, WebP images or PDF files can be uploaded.");
  if (file.size > 9 * 1024 * 1024) fail("File is too large (maximum 9 MB).");
  const name = randomBytes(12).toString("hex") + ext;
  // shortcut: files live in MongoDB (16 MB per-document cap, counts toward Atlas storage); move to S3/R2 if uploads grow large.
  await db.collection("uploads").insertOne({ _id: name as never, data: new Binary(Buffer.from(await file.arrayBuffer())) });
  return `/uploads/${name}`;
}
