import { updateMember } from "@/app/admin/actions";
import { DeleteRow, Field, safeUrl, Tabs } from "@/components/admin";
import { requireAdmin } from "@/lib/auth";
import { all } from "@/lib/content";
import type { Row } from "@/lib/db";
import { MEMBER_STATUSES, memberCategory } from "@/lib/site";

export default async function Members({ searchParams }: PageProps<"/admin/members">) {
  await requireAdmin();
  const status = String((await searchParams).status ?? "pending");
  const rows = await all<Row>(
    `SELECT * FROM members WHERE (? = 'all' OR status = ?) ORDER BY created_at DESC LIMIT 1000`, status, status,
  );
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Membership applications</h1>
        <a href="/admin/export/members" className="btn-outline btn-sm">Export CSV</a>
      </div>
      <div className="mt-4"><Tabs base="/admin/members" current={status} options={MEMBER_STATUSES} /></div>
      <p className="mt-4 text-sm text-slate-500">{rows.length} application(s)</p>
      <div className="mt-2 space-y-3">
        {rows.map((m) => (
          <details key={m.id} className="card p-0">
            <summary className="flex cursor-pointer flex-wrap items-center gap-x-4 gap-y-1 p-4">
              <span className="font-mono text-xs text-slate-400">IIARE-M-{String(m.id).padStart(4, "0")}</span>
              <span className="font-semibold text-navy-900">{m.name}</span>
              <span className="badge">{memberCategory(String(m.category))}</span>
              <span className="text-sm text-slate-500">{m.institution}, {m.country}</span>
              <span className={`ml-auto text-xs font-semibold uppercase ${m.status === "approved" ? "text-green-700" : m.status === "rejected" ? "text-red-700" : "text-orange-600"}`}>{m.status}</span>
            </summary>
            <div className="grid gap-6 border-t border-slate-100 p-4 lg:grid-cols-2">
              <dl className="grid gap-3 text-sm sm:grid-cols-2">
                <Field k="Email" v={m.email} /><Field k="Phone" v={m.phone} />
                <Field k="Designation" v={m.designation} /><Field k="Qualification" v={m.qualification} />
                <Field k="Research interests" v={m.research_areas} /><Field k="Applied" v={m.created_at} />
                {safeUrl(m.profile_url) && <div><dt className="text-xs font-semibold uppercase text-slate-500">Profile</dt><dd><a className="text-navy-800 underline" href={safeUrl(m.profile_url)} target="_blank" rel="noopener noreferrer nofollow">{m.profile_url}</a></dd></div>}
                <div className="sm:col-span-2"><Field k="Bio" v={m.bio} /></div>
              </dl>
              <div className="space-y-3">
                <form action={updateMember} className="space-y-3">
                  <input type="hidden" name="id" value={m.id ?? ""} />
                  <select name="status" defaultValue={String(m.status)} className="input">
                    {MEMBER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="in_directory" defaultChecked={!!m.in_directory} className="accent-navy-800" /> Show in public directory</label>
                  <textarea name="admin_notes" defaultValue={String(m.admin_notes ?? "")} placeholder="Internal notes" rows={2} className="input" />
                  <button className="btn-navy btn-sm">Save</button>
                </form>
                <DeleteRow table="members" id={Number(m.id)} />
              </div>
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
