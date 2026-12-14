import { DeleteRow } from "@/components/admin";
import { requireAdmin } from "@/lib/auth";
import { all } from "@/lib/content";
import type { Row } from "@/lib/db";

export default async function Messages() {
  await requireAdmin();
  const rows = await all<Row>(`SELECT * FROM messages ORDER BY created_at DESC LIMIT 500`);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Messages</h1>
        <a href="/admin/export/messages" className="btn-outline btn-sm">Export CSV</a>
      </div>
      <div className="mt-6 space-y-3">
        {!rows.length && <p className="text-slate-500">No messages yet.</p>}
        {rows.map((m) => (
          <article key={m.id} className="card">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-semibold text-navy-900">{m.subject || "(no subject)"}</p>
                <p className="text-sm text-slate-500">{m.name} · <a className="underline" href={`mailto:${m.email}`}>{m.email}</a> · {m.created_at}</p>
              </div>
              <DeleteRow table="messages" id={Number(m.id)} />
            </div>
            <p className="mt-3 whitespace-pre-line text-sm text-slate-700">{m.message}</p>
          </article>
        ))}
      </div>
    </>
  );
}
