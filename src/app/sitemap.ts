import type { MetadataRoute } from "next";
import { find } from "@/lib/content";
import { NAV, SITE } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const events = await find<{ id: number }>("items", { section: { $in: ["webinar", "conference"] } }, { fields: ["id"] });
  return [
    ...NAV.map((n) => ({ url: SITE.url + n.href })),
    ...events.map((e) => ({ url: `${SITE.url}/events/${e.id}` })),
  ];
}
