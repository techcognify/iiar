import type { Metadata } from "next";
import Link from "next/link";
import { logout } from "@/app/admin/actions";
import { SECTIONS } from "@/lib/content";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

const LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/members", label: "Membership applications" },
  { href: "/admin/volunteers", label: "Volunteer applications" },
  { href: "/admin/messages", label: "Messages" },
  ...Object.entries(SECTIONS).map(([k, s]) => ({ href: `/admin/content/${k}`, label: s.label })),
];

// Pages under here each call requireAdmin(); the layout itself only draws the navigation.
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div data-admin className="flex min-h-screen flex-col bg-slate-50 md:flex-row">
      <aside className="bg-navy-950 text-navy-100 md:w-60 md:shrink-0">
        <div className="flex items-center justify-between px-5 py-4 md:block">
          <Link href="/admin" className="font-serif text-xl font-bold text-white">IIARE Admin</Link>
          <Link href="/" className="text-xs text-navy-100/70 hover:text-orange-400 md:mt-1 md:block">View website ↗</Link>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:block md:space-y-1">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="block whitespace-nowrap rounded px-3 py-2 text-sm hover:bg-white/10 hover:text-white">{l.label}</Link>
          ))}
          <form action={logout}><button className="w-full whitespace-nowrap rounded px-3 py-2 text-left text-sm text-orange-400 hover:bg-white/10">Sign out</button></form>
        </nav>
      </aside>
      <div className="min-w-0 flex-1 p-4 sm:p-8">{children}</div>
    </div>
  );
}
