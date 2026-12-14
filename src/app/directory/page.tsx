import type { Metadata } from "next";
import Link from "next/link";
import { Empty, PageHero } from "@/components/ui";
import { find } from "@/lib/content";
import { MEMBER_CATEGORIES, memberCategory } from "@/lib/site";

export const metadata: Metadata = { title: "Researcher Directory", description: "Directory of IIARE members: researchers, students and academics from around the world." };

type M = { id: number; name: string; category: string; institution: string; country: string; designation: string | null; research_areas: string | null; profile_url: string | null };

export default async function Directory({ searchParams }: PageProps<"/directory">) {
  const sp = await searchParams;
  const q = String(sp.q ?? "").trim().slice(0, 100);
  const cat = String(sp.category ?? "");
  const like = { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" }; // escaped: user text is matched literally
  // only approved members who opted in; never show email or phone publicly
  const members = await find<M>("members", {
    status: "approved", in_directory: 1,
    ...(q && { $or: ["name", "institution", "country", "research_areas"].map((f) => ({ [f]: like })) }),
    ...(cat && { category: cat }),
  }, { sort: { name: 1 }, limit: 300, fields: ["id", "name", "category", "institution", "country", "designation", "research_areas", "profile_url"] });
  return (
    <>
      <PageHero eyebrow="Researcher Directory" title="Researcher Directory">
        Find IIARE members by name, institution, country or research interest.
      </PageHero>
      <section className="section">
        <div className="container-x">
          <form className="card grid gap-3 sm:grid-cols-[1fr_14rem_auto]" role="search">
            <label className="sr-only" htmlFor="q">Search</label>
            <input id="q" name="q" defaultValue={q} placeholder="Search name, institution, country, research area…" className="input" />
            <label className="sr-only" htmlFor="category">Category</label>
            <select id="category" name="category" defaultValue={cat} className="input">
              <option value="">All categories</option>
              {MEMBER_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
            <button className="btn-navy">Search</button>
          </form>
          <p className="mt-6 text-sm text-slate-500">{members.length} member{members.length === 1 ? "" : "s"} found</p>
          {members.length ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {members.map((m) => (
                <article key={m.id} className="card">
                  <span className="badge">{memberCategory(m.category)}</span>
                  <h2 className="mt-3 text-lg font-semibold">{m.name}</h2>
                  <p className="text-sm text-slate-600">{[m.designation, m.institution].filter(Boolean).join(", ")}</p>
                  <p className="text-sm text-slate-500">{m.country}</p>
                  {m.research_areas && <p className="mt-3 text-sm text-slate-700"><strong className="text-navy-900">Interests:</strong> {m.research_areas}</p>}
                  {m.profile_url?.startsWith("http") && (
                    <a href={m.profile_url} target="_blank" rel="noopener noreferrer nofollow" className="mt-3 inline-block text-sm font-semibold text-navy-800 hover:text-orange-600">Profile →</a>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-4"><Empty>No members found. <Link href="/membership#apply" className="text-navy-800 underline">Join IIARE</Link> to be listed.</Empty></div>
          )}
        </div>
      </section>
    </>
  );
}
