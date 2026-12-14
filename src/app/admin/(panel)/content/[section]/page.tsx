import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteItem, saveItem } from "@/app/admin/actions";
import { ConfirmButton } from "@/components/ConfirmButton";
import { Checkbox, Input, Select, Textarea } from "@/components/fields";
import { Form } from "@/components/Form";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatDate, getItem, isSection, listItems, PUBLICATION_TYPES, SECTIONS, type Item } from "@/lib/content";

export default async function ContentAdmin({ params, searchParams }: PageProps<"/admin/content/[section]">) {
  await requireAdmin();
  const { section } = await params;
  if (!isSection(section)) notFound();
  const sp = await searchParams;
  const s = SECTIONS[section];
  const f = s.fields as Partial<Record<keyof Item, string>>;
  const editing = sp.edit ? await getItem(Number(sp.edit)) : undefined;
  const items = await listItems(section);
  const isEvent = section === "webinar" || section === "conference";
  const counts = isEvent
    ? Object.fromEntries((await db.collection("registrations").aggregate([{ $group: { _id: "$item_id", n: { $sum: 1 } } }]).toArray()).map((r) => [r._id, r.n]))
    : {};
  const e = editing?.section === section ? editing : undefined;

  return (
    <>
      <h1 className="text-3xl font-semibold">{s.label}</h1>
      {sp.saved && <p role="status" className="mt-3 rounded-md bg-green-50 px-4 py-2 text-sm text-green-800">Saved. <Link href={s.path} className="underline" target="_blank">View on website ↗</Link></p>}

      <div className="mt-6 grid gap-8 xl:grid-cols-[1fr_28rem]">
        <div className="space-y-3">
          {!items.length && <p className="text-slate-500">Nothing here yet — add the first {s.one.toLowerCase()} using the form.</p>}
          {items.map((i) => (
            <div key={i.id} className="card flex flex-wrap items-center gap-3 p-4">
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-navy-900">{i.title}</p>
                <p className="text-sm text-slate-500">{[i.date && formatDate(i.date), i.tag, i.subtitle].filter(Boolean).join(" · ")}</p>
                {isEvent && (
                  <p className="mt-1 text-xs">
                    <span className={i.registration_open ? "text-green-700" : "text-slate-400"}>{i.registration_open ? "Registration open" : "Registration closed"}</span>
                    {" · "}
                    <Link href={`/admin/registrations/${i.id}`} className="text-navy-800 underline">{counts[i.id] ?? 0} registered</Link>
                  </p>
                )}
              </div>
              <Link href={`?edit=${i.id}`} className="btn-outline btn-sm">Edit</Link>
              <form action={deleteItem}>
                <input type="hidden" name="id" value={i.id} />
                <ConfirmButton className="btn btn-sm text-red-700 ring-1 ring-red-200 hover:bg-red-50" message={isEvent ? "Delete this event and all its registrations?" : undefined}>Delete</ConfirmButton>
              </form>
            </div>
          ))}
        </div>

        <div className="card h-fit xl:sticky xl:top-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">{e ? `Edit ${s.one.toLowerCase()}` : `Add ${s.one.toLowerCase()}`}</h2>
            {e && <Link href={`/admin/content/${section}`} className="text-sm text-navy-800 underline">+ New instead</Link>}
          </div>
          {/* key resets the form fields when switching between items */}
          <Form key={e?.id ?? "new"} action={saveItem} submit="Save" success={<p>Saved.</p>}>
            <input type="hidden" name="section" value={section} />
            {e && <input type="hidden" name="id" value={e.id} />}
            <Input label={f.title!} name="title" required wide defaultValue={e?.title} />
            {f.subtitle && <Textarea label={f.subtitle} name="subtitle" rows={2} defaultValue={e?.subtitle ?? ""} />}
            {f.tag && (section === "publication"
              ? <Select label={f.tag} name="tag" wide required placeholder="Choose type…" options={PUBLICATION_TYPES.map((t) => ({ value: t, label: t }))} defaultValue={e?.tag ?? ""} />
              : <Input label={f.tag} name="tag" wide defaultValue={e?.tag ?? ""} />)}
            {f.date && <Input label={f.date} name="date" type={isEvent ? "datetime-local" : "date"} required={isEvent} wide defaultValue={e?.date ?? ""} />}
            {f.body && <Textarea label={f.body} name="body" rows={6} defaultValue={e?.body ?? ""} />}
            {f.link && <Input label={f.link} name="link" type="url" wide placeholder="https://" defaultValue={e?.link ?? ""} />}
            {f.link2 && <Input label={f.link2} name="link2" type="url" wide placeholder="https://" defaultValue={e?.link2 ?? ""} />}
            {f.image && (
              <div className="sm:col-span-2">
                <Input label={`${f.image} — upload`} name="image_file" type="file" accept={section === "publication" ? "image/*,application/pdf" : "image/*"} wide hint="JPG, PNG, WebP or PDF, max 9 MB" />
                <input type="hidden" name="image" value={e?.image ?? ""} />
                {e?.image && (
                  <p className="mt-2 text-xs text-slate-600">
                    Current: <a href={e.image} target="_blank" className="underline">{e.image}</a>
                    <label className="ml-3 inline-flex items-center gap-1"><input type="checkbox" name="remove_image" /> remove</label>
                  </p>
                )}
              </div>
            )}
            {isEvent && <Checkbox name="registration_open" defaultChecked={e ? !!e.registration_open : true} label="Registration open (show the registration form on the event page)" />}
          </Form>
        </div>
      </div>
    </>
  );
}
