import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { all } from "@/lib/content";

export default async function Dashboard() {
  await requireAdmin();
  const [c] = await all<Record<string, number>>(`SELECT
    (SELECT COUNT(*) FROM members WHERE status='pending') AS pending_members,
    (SELECT COUNT(*) FROM members WHERE status='approved') AS approved_members,
    (SELECT COUNT(*) FROM volunteers WHERE status='pending') AS pending_volunteers,
    (SELECT COUNT(*) FROM volunteers WHERE status='selected') AS selected_volunteers,
    (SELECT COUNT(*) FROM messages) AS messages,
    (SELECT COUNT(*) FROM registrations) AS registrations`);
  const cards = [
    { label: "Pending membership applications", n: c.pending_members, href: "/admin/members?status=pending" },
    { label: "Approved members", n: c.approved_members, href: "/admin/members?status=approved" },
    { label: "Pending volunteer applications", n: c.pending_volunteers, href: "/admin/volunteers?status=pending" },
    { label: "Selected volunteers", n: c.selected_volunteers, href: "/admin/volunteers?status=selected" },
    { label: "Event registrations", n: c.registrations, href: "/admin/content/webinar" },
    { label: "Messages", n: c.messages, href: "/admin/messages" },
  ];
  return (
    <>
      <h1 className="text-3xl font-semibold">Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((k) => (
          <Link key={k.label} href={k.href} className="card hover:border-orange-500">
            <p className="text-4xl font-bold text-navy-900">{k.n}</p>
            <p className="mt-1 text-sm text-slate-600">{k.label}</p>
          </Link>
        ))}
      </div>
      <div className="card mt-8 text-sm text-slate-700">
        <h2 className="text-lg font-semibold">Quick guide</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Approve members to show them in the public Researcher Directory (if they opted in).</li>
          <li>Set volunteers to <em>selected</em> and write their team/task in “Assignment”.</li>
          <li>Add webinars, conferences, publications, committee members and partners from the menu — they appear on the website immediately.</li>
          <li>Download any list as a spreadsheet (CSV) with the “Export” links.</li>
        </ul>
      </div>
    </>
  );
}
