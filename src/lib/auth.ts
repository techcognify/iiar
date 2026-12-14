import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";

// shortcut: one admin account from .env. Add per-person accounts in the database when more than a few people manage the site.
const COOKIE = "iiare_admin";
const SESSION_SECONDS = 60 * 60 * 12;

function config() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const pw = process.env.ADMIN_PASSWORD;
  if (!email || !email.includes("@")) throw new Error("Set ADMIN_EMAIL in .env.local");
  if (!pw || pw.length < 12) throw new Error("Set ADMIN_PASSWORD (12+ characters) in .env.local");
  return { email, pw };
}

// Changing the email, password or ADMIN_SECRET signs everyone out.
const sign = (exp: string) => {
  const { email, pw } = config();
  return createHmac("sha256", `${process.env.ADMIN_SECRET ?? ""}|${email}|${pw}`).update(`iiare-admin-v2|${exp}`).digest("hex");
};

// Hash first so the comparison takes the same time whatever the input length.
const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

/* Brute-force protection: 5 failed logins from one IP locks it out for 15 minutes.
   shortcut: in-memory, so it resets on restart and is per-process; move to the database if you run several instances. */
const MAX_FAILS = 5, LOCK_MS = 15 * 60 * 1000;
const fails = new Map<string, { n: number; until: number }>();

async function clientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "unknown";
}

/** Returns an error message, or null when the email and password are correct. */
export async function checkLogin(email: string, pw: string): Promise<string | null> {
  const ip = await clientIp();
  const now = Date.now();
  const f = fails.get(ip);
  if (f && f.n >= MAX_FAILS && f.until > now) return "Too many failed attempts. Try again in 15 minutes.";

  const cfg = config();
  // Check both every time (no short-circuit) so timing doesn't reveal which one was wrong.
  const okEmail = same(email.trim().toLowerCase(), cfg.email);
  const okPw = same(pw, cfg.pw);
  if (okEmail && okPw) {
    fails.delete(ip);
    return null;
  }
  const n = f && f.until > now ? f.n + 1 : 1;
  fails.set(ip, { n, until: now + LOCK_MS });
  if (fails.size > 10_000) fails.clear(); // keep memory bounded under a flood
  return "Incorrect email or password.";
}

export async function startSession() {
  const exp = String(Math.floor(Date.now() / 1000) + SESSION_SECONDS);
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production",
    path: "/", maxAge: SESSION_SECONDS,
  });
}
export async function endSession() {
  (await cookies()).delete(COOKIE);
}
export async function isAdmin() {
  const [exp, sig] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!exp || !sig || !/^\d+$/.test(exp)) return false;
  await connection(); // reading the clock must happen at request time, not during a (prefetch) prerender
  if (Number(exp) * 1000 < Date.now()) return false; // expiry enforced server-side, not just by the browser
  return same(sig, sign(exp));
}
/** Call at the top of every admin page AND every admin server action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
