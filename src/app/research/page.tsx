import type { Metadata } from "next";
import { Empty, PageHero } from "@/components/ui";
import { formatDate, listItems, PUBLICATION_TYPES } from "@/lib/content";
import { RESEARCH_AREAS } from "@/lib/site";

export const metadata: Metadata = { title: "Research & Publications", description: "Research activities, publications, reports, conference proceedings and academic announcements from IIARE." };

export default async function Research() {
  const items = await listItems("publication");
  return (
    <>
      <PageHero eyebrow="Research & Publications" title="Research & Publications">
        Research activities, publications, research reports, conference proceedings and academic announcements.
      </PageHero>
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_16rem]">
          <div className="space-y-14">
            {!items.length && <Empty>Publications will appear here soon.</Empty>}
            {PUBLICATION_TYPES.map((type) => {
              const list = items.filter((i) => (i.tag ?? "Publication") === type);
              if (!list.length) return null;
              return (
                <div key={type} id={type.toLowerCase().replace(/\s+/g, "-")}>
                  <h2 className="h2">{type === "Publication" ? "Publications" : type === "Research Report" ? "Research Reports" : type === "Academic Announcement" ? "Academic Announcements" : type}</h2>
                  <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
                    {list.map((p) => (
                      <li key={p.id} className="py-6">
                        <p className="text-sm text-orange-600">{formatDate(p.date, false)}</p>
                        <h3 className="mt-1 text-xl font-semibold">{p.title}</h3>
                        {p.subtitle && <p className="mt-1 text-sm italic text-slate-600">{p.subtitle}</p>}
                        {p.body && <p className="mt-3 whitespace-pre-line text-slate-700">{p.body}</p>}
                        <div className="mt-3 flex gap-4 text-sm font-semibold">
                          {p.image && <a href={p.image} target="_blank" rel="noopener" className="text-navy-800 hover:text-orange-600">{p.image.endsWith(".pdf") ? "Download PDF" : "View file"}</a>}
                          {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-navy-800 hover:text-orange-600">Read online →</a>}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <aside className="card h-fit bg-navy-50">
            <h2 className="text-lg font-semibold">Research areas</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-700">{RESEARCH_AREAS.map((a) => <li key={a}>• {a}</li>)}</ul>
          </aside>
        </div>
      </section>
    </>
  );
}
