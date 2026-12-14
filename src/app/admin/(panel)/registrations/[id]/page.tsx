import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteRow } from "@/components/admin";
import { requireAdmin } from "@/lib/auth";
import { all, formatDate, getItem } from "@/lib/content";
import type { Row } from "@/lib/db";

export default async function Registrations({ params }: PageProps<"/admin/registrations/[id]">) {
  await requireAdmin();
  const id = Number((await params).id);
  const event = await getItem(id);
  if (!event) notFound();
  const rows = await all<Row>(`SELECT * FROM registrations WHERE item_id = ? ORDER BY created_at`, id);
  return (
    <>
      <Link href={`/admin/content/${event.section}`} className="text-sm text-navy-800 underline">← Back</Link>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">{event.title}</h1>
          <p className="text-slate-500">{formatDate(event.date)} · {rows.length} registered</p>
        </div>
        <a href={`/admin/export/registrations?event=${id}`} className="btn-outline btn-sm">Export CSV</a>
      </div>
      {rows.length > 0 && (
        <>
          <label className="label mt-6" htmlFor="emails">All emails (copy into the BCC field to send joining details)</label>
          <textarea id="emails" readOnly rows={3} className="input font-mono text-xs" value={rows.map((r) => r.email).join(", ")} />
          <div className="card mt-6 overflow-x-auto p-0">
            <table className="table">
              <thead><tr><th>Name</th><th>Email</th><th>Country</th><th>Institution</th><th>Registered</th><th /></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td>{r.name}</td><td>{r.email}</td><td>{r.country}</td><td>{r.institution}</td><td>{r.created_at}</td>
                    <td><DeleteRow table="registrations" id={Number(r.id)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}
