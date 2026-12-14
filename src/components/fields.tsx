import type { ComponentProps, ReactNode } from "react";

type Base = { label: string; name: string; required?: boolean; wide?: boolean; hint?: ReactNode };

const Wrap = ({ label, name, required, wide, hint, children }: Base & { children: ReactNode }) => (
  <div className={wide ? "sm:col-span-2" : undefined}>
    <label htmlFor={name} className="label">
      {label} {required && <span className="text-orange-600" aria-hidden>*</span>}
    </label>
    {children}
    {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
  </div>
);

export const Input = ({ label, name, required, wide, hint, ...rest }: Base & ComponentProps<"input">) => (
  <Wrap {...{ label, name, required, wide, hint }}>
    <input id={name} name={name} required={required} className="input" {...rest} />
  </Wrap>
);

export const Textarea = ({ label, name, required, wide = true, hint, ...rest }: Base & ComponentProps<"textarea">) => (
  <Wrap {...{ label, name, required, wide, hint }}>
    <textarea id={name} name={name} required={required} rows={4} className="input" {...rest} />
  </Wrap>
);

export const Select = ({
  label, name, required, wide, hint, options, placeholder = "Select…", ...rest
}: Base & ComponentProps<"select"> & { options: readonly { value: string; label: string }[]; placeholder?: string }) => (
  <Wrap {...{ label, name, required, wide, hint }}>
    <select id={name} name={name} required={required} className="input" {...rest}>
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  </Wrap>
);

export const Checkbox = ({ label, name, required, defaultChecked }: { label: ReactNode; name: string; required?: boolean; defaultChecked?: boolean }) => (
  <label className="flex items-start gap-3 text-sm sm:col-span-2">
    <input type="checkbox" name={name} required={required} defaultChecked={defaultChecked} className="mt-1 size-4 accent-navy-800" />
    <span>{label}</span>
  </label>
);
