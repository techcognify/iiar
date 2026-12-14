import { updateVolunteer } from "@/app/admin/actions";
import { DeleteRow, Field, Tabs } from "@/components/admin";
import { requireAdmin } from "@/lib/auth";
import { all } from "@/lib/content";
import type { Row } from "@/lib/db";
import { VOLUNTEER_STATUSES, VOLUNTEER_TEAMS, volunteerTeam } from "@/lib/site";

export default async function Volunteers({ searchParams }: PageProps<"/admin/volunteers">) {
  await requireAdmin();
  const sp = await searchParams;
  const status = String(sp.status ?? "pending");
  const team = String(sp.team ?? "");
  const rows = await all<Row>(
    `SELECT * FROM volunteers WHERE (? = 'all' OR status = ?) AND (? = '' OR department = ?) ORDER BY created_at DESC LIMIT 1000`,
    status, status, team, team,
  );
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Volunteer applications</h1>
        <a href="/admin/export/volunteers" className="btn-outline btn-sm">Export CSV</a>
      </div>
      <div className="mt-4"><Tabs base="/admin/volunteers" current={status} options={VOLUNTEER_STATUSES} extra={team ? `&team=${team}` : ""} /></div>
      <form className="mt-3 flex gap-2">
        <input type="hidden" name="status" value={status} />
        <select name="team" defaultValue={team} className="input max-w-xs">
          <option value="">All teams</option>
          {VOLUNTEER_TEAMS.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
        </select>
        <button className="btn-outline btn-sm">Filter</button>
      </form>
      <p className="mt-4 text-sm text-slate-500">{rows.length} application(s)</p>
      <div className="mt-2 space-y-3">
        {rows.map((v) => (
          <details key={v.id} className="card p-0">
            <summary className="flex cursor-pointer flex-wrap items-center gap-x-4 gap-y-1 p-4">
              <span className="font-semibold text-navy-900">{v.name}</span>
              <span className="badge">{volunteerTeam(String(v.department))}</span>
              <span className="text-sm text-slate-500">{v.country}</span>
              {v.assignment && <span className="text-sm text-slate-700">→ {v.assignment}</span>}
              <span className={`ml-auto text-xs font-semibold uppercase ${v.status === "selected" ? "text-green-700" : v.status === "rejected" ? "text-red-700" : "text-orange-600"}`}>{v.status}</span>
            </summary>
            <div className="grid gap-6 border-t border-slate-100 p-4 lg:grid-cols-2">
              <dl className="grid gap-3 text-sm sm:grid-cols-2">
                <Field k="Email" v={v.email} /><Field k="Phone" v={v.phone} />
                <Field k="Institution" v={v.institution} /><Field k="Availability" v={v.availability} />
                <div className="sm:col-span-2"><Field k="Skills" v={v.skills} /></div>
                <div className="sm:col-span-2"><Field k="Motivation" v={v.motivation} /></div>
                <Field k="Applied" v={v.created_at} />
              </dl>
              <div className="space-y-3">
                <form action={updateVolunteer} className="space-y-3">
                  <input type="hidden" name="id" value={v.id ?? ""} />
                  <select name="status" defaultValue={String(v.status)} className="input">
                    {VOLUNTEER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <input name="assignment" defaultValue={String(v.assignment ?? "")} placeholder="Assignment (team, role or task)" className="input" />
                  <textarea name="admin_notes" defaultValue={String(v.admin_notes ?? "")} placeholder="Internal notes" rows={2} className="input" />
                  <button className="btn-navy btn-sm">Save</button>
                </form>
                <DeleteRow table="volunteers" id={Number(v.id)} />
              </div>
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
