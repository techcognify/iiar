import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { formatDate, type Item } from "@/lib/content";
import { NAV, SITE } from "@/lib/site";

export function PageHero({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div aria-hidden className="absolute -right-24 -top-24 size-80 rounded-full bg-orange-500/15" />
      <div aria-hidden className="absolute -bottom-32 left-1/3 size-72 rounded-full bg-navy-600/40" />
      <div className="container-x relative py-14 sm:py-20">
        {eyebrow && <p className="eyebrow text-orange-400">{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl text-4xl font-semibold text-white sm:text-5xl">{title}</h1>
        {children && <div className="mt-4 max-w-2xl text-lg text-navy-100">{children}</div>}
      </div>
    </section>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">{children}</p>;
}

/** Card for a webinar or conference. */
export function EventCard({ item }: { item: Item }) {
  return (
    <article className="card flex flex-col overflow-hidden p-0">
      {item.image && (
        <div className="relative aspect-[16/9] bg-navy-50">
          <Image src={item.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" unoptimized />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-semibold text-orange-600">{formatDate(item.date)}</p>
        <h3 className="mt-1 text-xl font-semibold">
          <Link href={`/events/${item.id}`} className="hover:text-orange-600">{item.title}</Link>
        </h3>
        {item.subtitle && <p className="mt-2 text-sm text-slate-600">{item.subtitle}</p>}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
          {item.tag && <span className="badge">{item.tag}</span>}
          <Link href={`/events/${item.id}`} className="ml-auto text-sm font-semibold text-navy-800 hover:text-orange-600">
            {item.registration_open ? "Details & registration →" : "View details →"}
          </Link>
        </div>
      </div>
    </article>
  );
}

// shortcut: year is fixed when the page is built, rebuild after Jan 1 to update it
async function Year() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer id="site-footer" className="mt-auto border-t-4 border-orange-500 bg-navy-950 text-navy-100">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.3fr_1.4fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="rounded-md bg-white p-1.5"><Image src="/logo-mark.png" alt="" width={48} height={28} /></span>
            <span className="font-serif text-2xl font-bold text-white">{SITE.short}</span>
          </div>
          <p className="mt-3 text-sm font-medium text-white">{SITE.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed">{SITE.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/membership" className="btn-primary btn-sm">Become a Member</Link>
            <Link href="/volunteer" className="btn btn-sm border border-white/30 text-white hover:bg-white/10">Volunteer</Link>
          </div>
        </div>
        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-white">Explore</h2>
          <span className="mt-2 block h-0.5 w-10 bg-orange-500" />
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {NAV.slice(1).map((n) => (
              <li key={n.href}><Link href={n.href} className="transition hover:text-orange-400">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-white">Contact</h2>
          <span className="mt-2 block h-0.5 w-10 bg-orange-500" />
          <ul className="mt-4 space-y-3 text-sm">
            {Object.entries(SITE.emails).map(([k, e]) => (
              <li key={k}>
                <span className="block text-xs uppercase tracking-wide text-navy-100/60">{k}</span>
                <a href={`mailto:${e}`} className="break-all transition hover:text-orange-400">{e}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-navy-100/70 sm:flex-row">
          <p>© <Year /> {SITE.short}. All rights reserved.</p>
          <p>
            Developed and designed by{" "}
            <a href="https://techcognify.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline-offset-4 hover:text-orange-400 hover:underline">techcognify.com</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
