import "server-only";
import { connection } from "next/server";
import { db, type Row } from "./db";

/** Read query. connection() makes it run per request instead of once at build time. */
export async function all<T = Row>(sql: string, ...params: (string | number | null)[]) {
  await connection();
  return db.prepare(sql).all(...params) as T[];
}
export async function one<T = Row>(sql: string, ...params: (string | number | null)[]) {
  return (await all<T>(sql, ...params))[0];
}

export type Item = {
  id: number; section: Section; title: string; subtitle: string | null; tag: string | null;
  date: string | null; body: string | null; link: string | null; link2: string | null;
  image: string | null; registration_open: number;
};

// What each `items` column means per section. A field missing here is hidden in the admin form.
export const SECTIONS = {
  webinar: {
    label: "Webinars", one: "Webinar", path: "/webinars",
    fields: { title: "Webinar title", subtitle: "Speaker(s) and affiliation", tag: "Research area / theme", date: "Date & time (UTC)", body: "Description", link: "Joining / more-info link", link2: "Recording link (after the event)", image: "Poster or photo" },
  },
  conference: {
    label: "Conferences", one: "Conference", path: "/conferences",
    fields: { title: "Conference title", subtitle: "Keynote speakers / partner institutions", tag: "Venue or mode (e.g. Online, Lahore)", date: "Start date & time (UTC)", body: "Description, themes and call for papers", link: "Website / more-info link", link2: "Recording or proceedings link", image: "Poster or photo" },
  },
  publication: {
    label: "Research & Publications", one: "Publication", path: "/research",
    fields: { title: "Title", subtitle: "Authors", tag: "Type", date: "Publication date", body: "Abstract / summary", link: "External link or DOI", image: "File (PDF or cover image)" },
  },
  committee: {
    label: "Academic Committee", one: "Committee member", path: "/committee",
    fields: { title: "Full name (with title, e.g. Prof. Dr.)", subtitle: "Position and institution", tag: "Country", body: "Short biography", link: "Profile link", image: "Photo" },
  },
  partner: {
    label: "Collaborations", one: "Partner", path: "/collaborations",
    fields: { title: "Institution name", subtitle: "Type of collaboration", tag: "Country", body: "Description", link: "Website", image: "Logo" },
  },
} as const;
export type Section = keyof typeof SECTIONS;
export const isSection = (s: unknown): s is Section => typeof s === "string" && s in SECTIONS;

export const PUBLICATION_TYPES = ["Publication", "Research Report", "Conference Proceedings", "Academic Announcement"];

const nowUtc = () => new Date().toISOString().slice(0, 16); // matches datetime-local "YYYY-MM-DDTHH:mm"

export const listItems = (section: Section) =>
  all<Item>(
    `SELECT * FROM items WHERE section = ? ORDER BY ${section === "committee" || section === "partner" ? "id ASC" : "date DESC, id DESC"}`,
    section,
  );

export async function eventsSplit(section: "webinar" | "conference") {
  const items = await listItems(section);
  const now = nowUtc();
  return {
    upcoming: items.filter((i) => (i.date ?? "") >= now).reverse(), // soonest first
    past: items.filter((i) => (i.date ?? "") < now),
  };
}

export const upcomingEvents = async (limit = 3) => {
  await connection(); // before reading the clock, so "now" is request time, not build time
  return all<Item>(`SELECT * FROM items WHERE section IN ('webinar','conference') AND date >= ? ORDER BY date ASC LIMIT ?`, nowUtc(), limit);
};

export const getItem = (id: number) => one<Item>(`SELECT * FROM items WHERE id = ?`, id);

export function formatDate(d: string | null, withTime = true) {
  if (!d) return "";
  const date = new Date(d.length > 10 ? d + "Z" : d);
  if (isNaN(+date)) return d;
  return date.toLocaleString("en-GB", {
    timeZone: "UTC", day: "numeric", month: "long", year: "numeric",
    ...(withTime && d.length > 10 ? { hour: "2-digit", minute: "2-digit", timeZoneName: "short" } : {}),
  });
}
