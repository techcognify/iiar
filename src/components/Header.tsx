"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV, SITE } from "@/lib/site";

// Top bar shows the main pages; the rest live in "More" on desktop and in the full mobile menu.
const PRIMARY = ["/about", "/membership", "/volunteer", "/webinars", "/conferences", "/research"];

/** Reads the URL, so the layout wraps it in Suspense with <HeaderView path="" /> as the instant fallback. */
export function Header() {
  return <HeaderView path={usePathname()} />;
}

export function HeaderView({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/" ? path === "/" : !!path && path.startsWith(href));
  const more = NAV.filter((n) => n.href !== "/" && !PRIMARY.includes(n.href));

  return (
    <header id="site-header" className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/logo-mark.png" alt="" width={52} height={30} priority />
          <span className="leading-tight">
            <span className="block font-serif text-xl font-bold tracking-wide text-navy-900">{SITE.short}</span>
            <span className="hidden text-[10px] text-slate-500 sm:block">Academic Research and Exchange</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {NAV.filter((n) => PRIMARY.includes(n.href)).map((n) => (
            <Link key={n.href} href={n.href}
              className={`whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium hover:text-orange-600 ${active(n.href) ? "text-orange-600" : "text-navy-900"}`}>
              {n.label}
            </Link>
          ))}
          <details className="group relative">
            <summary className="cursor-pointer list-none whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium text-navy-900 hover:text-orange-600">
              More ▾
            </summary>
            <div className="absolute right-0 mt-2 w-56 rounded-lg border border-slate-200 bg-white p-2 shadow-lg">
              {more.map((n) => (
                <Link key={n.href} href={n.href}
                  onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")}
                  className="block rounded px-3 py-2 text-sm text-navy-900 hover:bg-navy-50">
                  {n.label}
                </Link>
              ))}
            </div>
          </details>
          <Link href="/membership#apply" className="btn-primary btn-sm ml-2 whitespace-nowrap">Join IIARE</Link>
        </nav>

        <button className="rounded-md p-2 text-navy-900 xl:hidden" aria-expanded={open} aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}>
          <span className="sr-only">Menu</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-slate-200 bg-white xl:hidden">
          <div className="container-x grid gap-1 py-3">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
                className={`rounded px-3 py-2 text-sm font-medium ${active(n.href) ? "bg-navy-50 text-orange-600" : "text-navy-900"}`}>
                {n.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
