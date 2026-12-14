"use server";
import { db } from "@/lib/db";
import { email, fail, handle, oneOf, text, type FormState } from "@/lib/forms";
import { MEMBER_CATEGORIES, VOLUNTEER_TEAMS } from "@/lib/site";

const MEMBER_IDS = MEMBER_CATEGORIES.map((c) => c.id);
const TEAM_IDS = VOLUNTEER_TEAMS.map((t) => t.id);

export async function applyMembership(_: FormState, fd: FormData) {
  return handle(fd, () => {
    const v = {
      category: oneOf(fd, "category", "Membership category", MEMBER_IDS),
      name: text(fd, "name", "Full name", { required: true, max: 120 }),
      email: email(fd),
      phone: text(fd, "phone", "Phone / WhatsApp", { max: 40 }),
      country: text(fd, "country", "Country", { required: true, max: 80 }),
      institution: text(fd, "institution", "Institution / University", { required: true, max: 200 }),
      designation: text(fd, "designation", "Designation", { max: 120 }),
      qualification: text(fd, "qualification", "Highest qualification", { max: 120 }),
      research_areas: text(fd, "research_areas", "Research interests", { required: true, max: 400 }),
      profile_url: text(fd, "profile_url", "Profile link", { max: 300 }),
      bio: text(fd, "bio", "Short bio", { max: 1500 }),
      in_directory: fd.get("in_directory") ? 1 : 0,
    };
    if (!fd.get("consent")) fail("Please confirm that the information is accurate.");
    if (db.prepare(`SELECT 1 FROM members WHERE email = ? AND status != 'rejected'`).get(v.email))
      fail("An application with this email already exists. Please contact us if you need to update it.");
    db.prepare(
      `INSERT INTO members (category,name,email,phone,country,institution,designation,qualification,research_areas,profile_url,bio,in_directory)
       VALUES (:category,:name,:email,:phone,:country,:institution,:designation,:qualification,:research_areas,:profile_url,:bio,:in_directory)`,
    ).run(v);
  });
}

export async function applyVolunteer(_: FormState, fd: FormData) {
  return handle(fd, () => {
    const v = {
      name: text(fd, "name", "Full name", { required: true, max: 120 }),
      email: email(fd),
      phone: text(fd, "phone", "Phone / WhatsApp", { max: 40 }),
      country: text(fd, "country", "Country", { required: true, max: 80 }),
      institution: text(fd, "institution", "Institution / Organisation", { max: 200 }),
      department: oneOf(fd, "department", "Preferred team", TEAM_IDS),
      skills: text(fd, "skills", "Skills", { required: true, max: 1000 }),
      availability: text(fd, "availability", "Availability", { max: 120 }),
      motivation: text(fd, "motivation", "Motivation", { max: 1500 }),
    };
    if (db.prepare(`SELECT 1 FROM volunteers WHERE email = ? AND status = 'pending'`).get(v.email))
      fail("You already have a pending volunteer application. We will contact you soon.");
    db.prepare(
      `INSERT INTO volunteers (name,email,phone,country,institution,department,skills,availability,motivation)
       VALUES (:name,:email,:phone,:country,:institution,:department,:skills,:availability,:motivation)`,
    ).run(v);
  });
}

export async function registerForEvent(_: FormState, fd: FormData) {
  return handle(fd, () => {
    const itemId = Number(fd.get("item_id"));
    const item = db.prepare(`SELECT registration_open, date FROM items WHERE id = ? AND section IN ('webinar','conference')`).get(itemId);
    if (!item?.registration_open || String(item.date ?? "") < new Date().toISOString().slice(0, 16))
      fail("Registration for this event is closed.");
    const v = {
      item_id: itemId,
      name: text(fd, "name", "Full name", { required: true, max: 120 }),
      email: email(fd),
      country: text(fd, "country", "Country", { required: true, max: 80 }),
      institution: text(fd, "institution", "Institution", { max: 200 }),
    };
    const r = db.prepare(
      `INSERT OR IGNORE INTO registrations (item_id,name,email,country,institution) VALUES (:item_id,:name,:email,:country,:institution)`,
    ).run(v);
    if (!r.changes) fail("This email is already registered for this event.");
  });
}

export async function sendMessage(_: FormState, fd: FormData) {
  return handle(fd, () => {
    const v = {
      name: text(fd, "name", "Name", { required: true, max: 120 }),
      email: email(fd),
      subject: text(fd, "subject", "Subject", { max: 200 }),
      message: text(fd, "message", "Message", { required: true, max: 4000 }),
    };
    db.prepare(`INSERT INTO messages (name,email,subject,message) VALUES (:name,:email,:subject,:message)`).run(v);
  });
}
