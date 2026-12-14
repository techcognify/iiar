import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui";
import { ABOUT, FOUNDER, RESEARCH_AREAS } from "@/lib/site";

export const metadata: Metadata = { title: "About Us", description: "Introduction, mission, vision, objectives, core values and research areas of IIARE." };

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Who we are">An international academic platform for the Social Sciences and Humanities.</PageHero>

      <section className="section">
        <div className="container-x grid items-center gap-12 md:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="h2">Introduction</h2>
            <div className="prose-plain mt-5 text-lg text-slate-700">{ABOUT.intro.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
          <Image src="/logo-full.jpg" alt="IIARE logo" width={420} height={322} className="mx-auto" />
        </div>
      </section>

      <section className="section bg-navy-50" id="founder">
        <div className="container-x grid items-start gap-12 md:grid-cols-[1fr_1.6fr]">
          <div className="md:sticky md:top-28">
            <Image src="/founder.jpg" alt={`${FOUNDER.name}, founder of IIARE`} width={360} height={480} className="mx-auto rounded-xl object-cover shadow-lg ring-4 ring-orange-500/30" />
            <dl className="mx-auto mt-6 grid max-w-[360px] grid-cols-3 gap-3 text-center">
              {FOUNDER.highlights.map((h) => (
                <div key={h.label} className="rounded-lg bg-white p-3 shadow-sm">
                  <dt className="sr-only">{h.label}</dt>
                  <dd className="font-serif text-2xl font-semibold text-navy-800">{h.value}</dd>
                  <dd className="mt-1 text-xs leading-snug text-slate-600">{h.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-orange-600">Founder</p>
            <h2 className="h2 mt-2">{FOUNDER.name}</h2>
            <p className="mt-2 font-medium text-navy-800">{FOUNDER.role}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {FOUNDER.interests.map((t) => (
                <li key={t} className="rounded-full border border-navy-800/15 bg-white px-3 py-1 text-sm text-navy-800">{t}</li>
              ))}
            </ul>
            <div className="prose-plain mt-6 text-slate-700">{FOUNDER.bio.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
        </div>
      </section>

      <section className="section bg-navy-900" id="founders-message">
        <div className="container-x max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-orange-400">Founder&apos;s Message</p>
          <figure className="relative mt-6 rounded-2xl border border-white/10 bg-white/5 p-8 md:p-12">
            <span aria-hidden className="absolute -top-6 left-6 font-serif text-8xl leading-none text-orange-500">&ldquo;</span>
            <blockquote className="space-y-4 font-serif text-lg leading-relaxed text-navy-50 md:text-xl">
              {FOUNDER.message.map((p) => <p key={p}>{p}</p>)}
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
              <Image src="/founder.jpg" alt="" width={56} height={56} className="size-14 rounded-full object-cover ring-2 ring-orange-500" />
              <div>
                <p className="font-semibold text-white">{FOUNDER.name}</p>
                <p className="text-sm text-navy-100">Founder, International Institute for Academic Research and Exchange (IIARE)</p>
              </div>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section" id="mission">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="card border-l-4 border-l-orange-500"><h2 className="text-2xl font-semibold">Mission</h2><p className="mt-3 text-slate-700">{ABOUT.mission}</p></div>
          <div className="card border-l-4 border-l-navy-800"><h2 className="text-2xl font-semibold">Vision</h2><p className="mt-3 text-slate-700">{ABOUT.vision}</p></div>
        </div>
      </section>

      <section className="section bg-navy-50" id="objectives">
        <div className="container-x">
          <h2 className="h2">Objectives</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {ABOUT.objectives.map((o, i) => (
              <li key={o} className="flex gap-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-navy-800 font-semibold text-white">{i + 1}</span>
                <span className="pt-1.5 text-slate-700">{o}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-navy-900" id="values">
        <div className="container-x">
          <h2 className="h2 text-white">Core values</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT.values.map((v) => (
              <div key={v.title} className="rounded-xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-lg font-semibold text-orange-400">{v.title}</h3>
                <p className="mt-2 text-sm text-navy-100">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="research-areas">
        <div className="container-x">
          <h2 className="h2">Research areas</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RESEARCH_AREAS.map((a) => (
              <div key={a} className="card border-t-4 border-t-orange-500 py-5 font-semibold text-navy-900">{a}</div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
