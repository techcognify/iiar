import type { Metadata } from "next";
import Image from "next/image";
import { Empty, PageHero } from "@/components/ui";
import { listItems } from "@/lib/content";

export const metadata: Metadata = { title: "Academic Committee", description: "IIARE's academic committee of professors, researchers and scholars." };

export default async function Committee() {
  const people = await listItems("committee");
  return (
    <>
      <PageHero eyebrow="Academic Committee" title="Academic Committee">
        Distinguished scholars who guide IIARE&apos;s academic programmes, events and publications.
      </PageHero>
      <section className="section">
        <div className="container-x">
          {people.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {people.map((p) => (
                <article key={p.id} className="card text-center">
                  <div className="relative mx-auto size-32 overflow-hidden rounded-full bg-navy-50 ring-4 ring-orange-500/30">
                    {p.image ? (
                      <Image src={p.image} alt={p.title} fill sizes="128px" className="object-cover" unoptimized />
                    ) : (
                      <span className="flex h-full items-center justify-center font-serif text-4xl text-navy-800">{p.title.replace(/^(Prof\.|Dr\.|Mr\.|Ms\.|Mrs\.)\s*/gi, "").charAt(0)}</span>
                    )}
                  </div>
                  <h2 className="mt-4 text-xl font-semibold">{p.title}</h2>
                  {p.subtitle && <p className="mt-1 text-sm text-slate-600">{p.subtitle}</p>}
                  {p.tag && <p className="mt-1 text-sm font-medium text-orange-600">{p.tag}</p>}
                  {p.body && <p className="mt-3 text-left text-sm text-slate-700">{p.body}</p>}
                  {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-navy-800 hover:text-orange-600">Profile →</a>}
                </article>
              ))}
            </div>
          ) : (
            <Empty>The Academic Committee will be announced soon.</Empty>
          )}
        </div>
      </section>
    </>
  );
}
