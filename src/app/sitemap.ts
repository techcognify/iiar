import type { MetadataRoute } from "next";
import { all } from "@/lib/content";
import { NAV, SITE } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const events = await all<{ id: number }>(`SELECT id FROM items WHERE section IN ('webinar','conference')`);
  return [
    ...NAV.map((n) => ({ url: SITE.url + n.href })),
    ...events.map((e) => ({ url: `${SITE.url}/events/${e.id}` })),
  ];
}
