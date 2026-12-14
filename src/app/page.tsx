import Image from "next/image";
import Link from "next/link";
import { EventCard } from "@/components/ui";
import { upcomingEvents } from "@/lib/content";
import { ABOUT, MEMBER_CATEGORIES, RESEARCH_AREAS, SITE } from "@/lib/site";

const PILLARS = [
  { title: "International Network", text: "A growing community of researchers, students and academics from many countries.", href: "/directory" },
  { title: "Free Academic Webinars", text: "Talks by professors, researchers and scholars, open to everyone.", href: "/webinars" },
  { title: "International Conferences", text: "Conferences organised with universities and academic institutions.", href: "/conferences" },
  { title: "Research & Publications", text: "Reports, proceedings and academic announcements from our community.", href: "/research" },
];

export default async function Home() {
  const events = await upcomingEvents(3);
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div aria-hidden className="absolute -right-40 -top-40 size-[34rem] rounded-full bg-orange-500/10" />
        <div aria-hidden className="absolute -bottom-48 -left-24 size-[28rem] rounded-full bg-navy-600/40" />
        <div className="container-x relative grid items-center gap-12 py-20 md:grid-cols-[1.3fr_1fr] md:py-28">
          <div>
            <p className="eyebrow text-orange-400">Social Sciences & Humanities</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              International Institute for Academic Research and Exchange
            </h1>
            <p className="mt-6 max-w-xl text-lg text-navy-100">{SITE.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/membership#apply" className="btn-primary">Become a Member — Free</Link>
              <Link href="/volunteer" className="btn border border-white/40 text-white hover:bg-white/10">Volunteer With Us</Link>
            </div>
          </div>
          <div className="hidden justify-center md:flex">
            <div className="rounded-3xl bg-white p-8 shadow-2xl ring-8 ring-white/10">
              <Image src="/logo-full.jpg" alt="IIARE logo" width={340} height={260} priority />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <Link key={p.title} href={p.href} className="card group border-t-4 border-t-orange-500 transition hover:-translate-y-1 hover:shadow-md">
              <h2 className="text-lg font-semibold group-hover:text-orange-600">{p.title}</h2>
              <p className="mt-2 text-sm text-slate-600">{p.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section bg-navy-50">
        <div className="container-x grid gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">About IIARE</p>
            <h2 className="h2 mt-2">Knowledge that crosses borders</h2>
            <div className="prose-plain mt-5 text-slate-700">{ABOUT.intro.map((p) => <p key={p}>{p}</p>)}</div>
            <Link href="/about" className="btn-outline mt-6">Read more about us</Link>
          </div>
          <div className="grid gap-4">
            <div className="card"><h3 className="text-lg font-semibold">Our Mission</h3><p className="mt-2 text-sm text-slate-600">{ABOUT.mission}</p></div>
            <div className="card"><h3 className="text-lg font-semibold">Our Vision</h3><p className="mt-2 text-sm text-slate-600">{ABOUT.vision}</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="eyebrow">Events</p><h2 className="h2 mt-2">Upcoming webinars & conferences</h2></div>
            <div className="flex gap-4 text-sm font-semibold text-navy-800">
              <Link href="/webinars" className="hover:text-orange-600">All webinars →</Link>
              <Link href="/conferences" className="hover:text-orange-600">All conferences →</Link>
            </div>
          </div>
          {events.length ? (
            <div className="mt-8 grid gap-6 md:grid-cols-3">{events.map((e) => <EventCard key={e.id} item={e} />)}</div>
          ) : (
            <p className="mt-8 text-slate-600">New events will be announced soon. Join IIARE to stay informed.</p>
          )}
        </div>
      </section>

      <section className="section bg-navy-900 text-white">
        <div className="container-x">
          <p className="eyebrow text-orange-400">Research areas</p>
          <h2 className="h2 mt-2 text-white">Our academic scope</h2>
          <ul className="mt-8 flex flex-wrap gap-3">
            {RESEARCH_AREAS.map((a) => (
              <li key={a} className="rounded-full border border-white/20 bg-white/5 px-5 py-2 text-sm">{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <p className="eyebrow">Membership</p>
          <h2 className="h2 mt-2">Join our international network — membership is free</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MEMBER_CATEGORIES.map((c) => (
              <div key={c.id} className="card"><h3 className="text-lg font-semibold">{c.title}</h3><p className="mt-2 text-sm text-slate-600">{c.text}</p></div>
            ))}
          </div>
          <div className="mt-10 grid gap-6 rounded-2xl bg-orange-500 p-8 text-white md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="text-2xl font-semibold text-white">Want to help build IIARE?</h2>
              <p className="mt-2 text-orange-50">Join one of our seven international volunteer teams — events, media, research, design, tech and more.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/membership#apply" className="btn bg-white text-navy-900 hover:bg-navy-50">Apply for membership</Link>
              <Link href="/volunteer#apply" className="btn bg-navy-900 text-white hover:bg-navy-950">Volunteer with us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
