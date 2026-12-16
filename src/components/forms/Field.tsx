import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

type FieldShellProps = {
  id: string;
  label: string;
  required?: boolean;
  /** Translated error message, if the field failed validation. */
  error?: string;
  hint?: string;
  children: ReactNode;
};

export const controlClass = (invalid: boolean) =>
  `w-full rounded-sm border bg-white px-4 font-inter text-base text-ink placeholder:text-slate/70 transition-[border-color,box-shadow] focus:outline-none focus-visible:outline-none focus:ring-3 ${
    invalid
      ? "border-[#c62828] focus:border-[#c62828] focus:ring-[#c62828]/15"
      : "border-[#c9d6e3] hover:border-brand-500 focus:border-brand-600 focus:ring-brand-600/15"
  }`;

/** Label, control, hint and error message, wired together for assistive tech. */
export function FieldShell({ id, label, required, error, hint, children }: FieldShellProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-inter font-semibold text-sm text-ink">
        {label}
        {required && (
          <span aria-hidden className="text-[#c62828]">
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="font-inter text-xs text-slate">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="font-inter text-sm text-[#c62828]">
          {error}
        </p>
      )}
    </div>
  );
}

export const describedBy = (id: string, error?: string, hint?: string) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;

type Base = { id: string; label: string; error?: string; hint?: string };

export function TextField({ id, label, error, hint, required, ...props }: Base & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint}>
      <input
        id={id}
        name={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={`h-12 ${controlClass(!!error)}`}
        {...props}
      />
    </FieldShell>
  );
}

export function TextAreaField({ id, label, error, hint, required, ...props }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint}>
      <textarea
        id={id}
        name={id}
        required={required}
        rows={5}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={`min-h-32 resize-y py-3 ${controlClass(!!error)}`}
        {...props}
      />
    </FieldShell>
  );
}

export function SelectField({
  id,
  label,
  error,
  hint,
  required,
  children,
  ...props
}: Base & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint}>
      <div className="relative">
        <select
          id={id}
          name={id}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, error, hint)}
          className={`h-12 appearance-none pr-11 ${controlClass(!!error)}`}
          {...props}
        >
          {children}
        </select>
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-brand-600"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </FieldShell>
  );
}

/** Hidden spam trap: people never see or fill it, simple bots do. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute left-[-9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SubmitButton({ pending, label, pendingLabel }: { pending: boolean; label: string; pendingLabel: string }) {
  return (
    <button
      type="submit"
      disabled={pending}
      aria-disabled={pending}
      className="flex h-[50px] w-full items-center justify-center gap-3 rounded-sm bg-brand-600 px-[22px] font-inter font-semibold text-lg text-white transition-[translate,background-color,opacity] hover:-translate-y-0.5 hover:bg-brand-700 disabled:translate-y-0 disabled:opacity-70 sm:w-auto"
    >
      {pending && (
        <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
      )}
      {pending ? pendingLabel : label}
    </button>
  );
}

/** Green check used on the success states. */
export function SuccessIcon() {
  return (
    <span aria-hidden className="flex size-16 items-center justify-center rounded-full bg-(image:--gradient-header) text-white">
      <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.5 10 17.5 19 7" />
      </svg>
    </span>
  );
}
