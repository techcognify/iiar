import Link from "next/link";
import { deleteRow } from "@/app/admin/actions";
import { ConfirmButton } from "./ConfirmButton";

export function Tabs({ base, current, options, extra = "" }: { base: string; current: string; options: readonly string[]; extra?: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {["all", ...options].map((o) => (
        <Link key={o} href={`${base}?status=${o}${extra}`}
          className={`rounded-full px-3 py-1 text-sm capitalize ${current === o ? "bg-navy-800 text-white" : "bg-white text-navy-800 ring-1 ring-slate-200"}`}>
          {o}
        </Link>
      ))}
    </div>
  );
}

export function DeleteRow({ table, id }: { table: string; id: number }) {
  return (
    <form action={deleteRow}>
      <input type="hidden" name="table" value={table} />
      <input type="hidden" name="id" value={id} />
      <ConfirmButton className="btn btn-sm text-red-700 ring-1 ring-red-200 hover:bg-red-50">Delete</ConfirmButton>
    </form>
  );
}

/** External links typed by the public are only rendered when they are plain http(s). */
export const safeUrl = (u: string | number | null) => (typeof u === "string" && /^https?:\/\//i.test(u) ? u : undefined);

export const Field = ({ k, v }: { k: string; v: string | number | null }) =>
  v ? <div><dt className="text-xs font-semibold uppercase text-slate-500">{k}</dt><dd className="whitespace-pre-line">{v}</dd></div> : null;
