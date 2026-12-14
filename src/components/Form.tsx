"use client";
import { startTransition, useActionState, type ReactNode } from "react";
import type { FormState } from "@/lib/forms";

/** Client wrapper for public forms: shows errors inline, keeps typed values on error, swaps to a thank-you on success. */
export function Form({
  action, children, submit = "Submit", success,
}: {
  action: (s: FormState, fd: FormData) => Promise<FormState>;
  children: ReactNode;
  submit?: string;
  success: ReactNode;
}) {
  const [state, run, pending] = useActionState(action, null);
  if (state?.ok)
    return (
      <div role="status" className="rounded-xl border border-green-200 bg-green-50 p-6 text-green-900">
        {success}
      </div>
    );
  return (
    <form
      // preventDefault so React doesn't reset the fields when the server returns an error
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => run(fd));
      }}
      className="grid gap-5 sm:grid-cols-2"
    >
      {children}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {state?.error && (
        <p role="alert" className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-800 sm:col-span-2">
          {state.error}
        </p>
      )}
      <div className="sm:col-span-2">
        <button className="btn-primary w-full sm:w-auto" disabled={pending}>
          {pending ? "Submitting…" : submit}
        </button>
      </div>
    </form>
  );
}
