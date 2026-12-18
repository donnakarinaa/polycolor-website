"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
  type DragEvent,
  type FormEvent,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { submitApplication, type ApplicationState } from "@/actions/application";
import { Honeypot } from "@/components/forms/Field";
import { AppLink as Link } from "@/components/ui/AppLink";
import { localeHref, type Locale } from "@/i18n/config";
import { format, type Dictionary } from "@/i18n/getDictionary";
import {
  checkFile,
  degrees,
  experienceRanges,
  fieldOrder,
  fileAccept,
  fileRules,
  genders,
  validateApplication,
  type ApplicationField,
  type ApplicationFileField,
} from "@/lib/application";
import type { FieldError } from "@/lib/forms";
import { MOTION_EASE } from "@/lib/motion";
import { routes } from "@/lib/site";

type Dict = Dictionary["jobPage"];
type FormDict = Dictionary["form"];
type Errors = Partial<Record<ApplicationField, FieldError>>;

type ApplicationFormProps = {
  lang: Locale;
  jobSlug: string;
  jobTitle: string;
  /** Adds the required "normal colour vision" confirmation above the consent checkbox. */
  requiresNormalColorVision: boolean;
  dict: Dict;
  formDict: FormDict;
};

const initialState: ApplicationState = { status: "idle" };
const fieldId = (name: string) => `apply-${name}`;

/* ------------------------------------------------------------------ */
/* Building blocks, styled after the Figma form (shadcn-like controls) */
/* ------------------------------------------------------------------ */

const control = (invalid: boolean) =>
  `h-12 w-full min-w-0 rounded-[10px] border bg-white px-2.5 text-lg leading-5 text-[#09090b] placeholder:text-[#737373] shadow-[0_1px_2px_#0000000d] transition-[border-color,box-shadow] duration-200 focus:outline-none focus:ring-3 ${
    invalid
      ? "border-[#c62828] focus:ring-[#c62828]/15"
      : "border-[#e5e5e5] hover:border-[#c9d6e3] focus:border-brand-600 focus:ring-brand-600/15"
  }`;

function Star() {
  return (
    <span aria-hidden className="font-inter text-base font-medium leading-none text-[#e7000b]">
      *
    </span>
  );
}

function LabelText({ children, required }: { children: ReactNode; required?: boolean }) {
  return (
    <span className="flex flex-wrap items-center gap-x-2.5 font-bold text-lg leading-[30px] text-[#09090b]">
      {children}
      {required && <Star />}
    </span>
  );
}

function Hint({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <span id={id} className="block font-inter text-sm text-[#737373]">
      {children}
    </span>
  );
}

/** Error line that slides open under its field. */
function ErrorText({ id, message }: { id: string; message?: string }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          key="error"
          id={id}
          initial={{ opacity: 0, height: 0, y: reduce ? 0 : -4 }}
          animate={{ opacity: 1, height: "auto", y: 0 }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: reduce ? 0 : 0.22, ease: MOTION_EASE }}
          className="overflow-hidden font-inter text-sm text-[#c62828]"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

const describedBy = (id: string, hint?: string, error?: string) => [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  name: ApplicationField;
  label: string;
  hint?: string;
  error?: string;
  wide?: boolean;
};

function TextInput({ name, label, hint, error, wide, required, ...input }: TextInputProps) {
  const id = fieldId(name);
  return (
    <div className={`flex min-w-0 flex-col gap-2 ${wide ? "sm:col-span-2" : ""}`}>
      <label htmlFor={id} className="flex flex-col">
        <LabelText required={required}>{label}</LabelText>
        <Hint id={`${id}-hint`}>{hint}</Hint>
      </label>
      <input
        id={id}
        name={name}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={control(!!error)}
        {...input}
      />
      <ErrorText id={`${id}-error`} message={error} />
    </div>
  );
}

function SelectInput({
  name,
  label,
  hint,
  placeholder,
  options,
  error,
  required,
}: {
  name: ApplicationField;
  label: string;
  hint?: string;
  placeholder: string;
  options: { value: string; label: string }[];
  error?: string;
  required?: boolean;
}) {
  const id = fieldId(name);
  const [empty, setEmpty] = useState(true);
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id} className="flex flex-col">
        <LabelText required={required}>{label}</LabelText>
        <Hint id={`${id}-hint`}>{hint}</Hint>
      </label>
      <div className="relative">
        <select
          id={id}
          name={name}
          defaultValue=""
          aria-required={required || undefined}
          onChange={(e) => setEmpty(e.target.value === "")}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          className={`${control(!!error)} cursor-pointer appearance-none pr-9 leading-[30px] ${empty ? "text-[#737373]" : ""}`}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value} className="text-[#09090b]">
              {option.label}
            </option>
          ))}
        </select>
        <svg aria-hidden viewBox="0 0 16 16" className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2" fill="#737373">
          <path d="M11.53 5.53a.67.67 0 0 1 .94.94l-4 4a.67.67 0 0 1-.94 0l-4-4a.67.67 0 1 1 .94-.94L8 9.06l3.53-3.53Z" />
        </svg>
      </div>
      <ErrorText id={`${id}-error`} message={error} />
    </div>
  );
}

function DateInput({ name, label, error }: { name: ApplicationField; label: string; error?: string }) {
  const id = fieldId(name);
  const ref = useRef<HTMLInputElement>(null);
  // Latest selectable date is today. Set after hydration so the prerendered HTML never carries a stale date.
  useEffect(() => {
    if (ref.current) ref.current.max = new Date().toLocaleDateString("sv-SE");
  }, []);
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id}>
        <LabelText required>{label}</LabelText>
      </label>
      <div className="relative">
        <input
          ref={ref}
          id={id}
          name={name}
          type="date"
          min="1900-01-01"
          autoComplete="bday"
          aria-required
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, undefined, error)}
          onClick={(e) => {
            try {
              e.currentTarget.showPicker?.();
            } catch {
              /* showPicker throws in some embedded contexts; typing still works. */
            }
          }}
          className={`${control(!!error)} cursor-pointer pr-9 leading-[30px] [&::-webkit-calendar-picker-indicator]:opacity-0`}
        />
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          className="pointer-events-none absolute right-[11px] top-1/2 size-4 -translate-y-1/2"
          fill="none"
          stroke="#9CA3AF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M10.67 1.33V4M5.33 1.33V4M2 6.67h12M3.33 2.67h9.34C13.4 2.67 14 3.26 14 4v9.33c0 .74-.6 1.34-1.33 1.34H3.33C2.6 14.67 2 14.07 2 13.33V4c0-.74.6-1.33 1.33-1.33Z" />
        </svg>
      </div>
      <ErrorText id={`${id}-error`} message={error} />
    </div>
  );
}

function GenderField({ dict, error }: { dict: Dict["fields"]["gender"]; error?: string }) {
  const id = fieldId("gender");
  return (
    <fieldset className="min-w-0" aria-describedby={error ? `${id}-error` : undefined} aria-invalid={error ? true : undefined}>
      <legend className="mb-2">
        <LabelText required>{dict.label}</LabelText>
      </legend>
      <div className="grid max-w-[428px] grid-cols-2 gap-2.5">
        {genders.map((value) => (
          <label
            key={value}
            className={`group flex min-h-12 cursor-pointer items-center gap-2 rounded-[10px] border px-2.5 text-lg leading-5 text-[#09090b] transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#c9d6e3] has-checked:border-black/20 has-checked:bg-black/5 has-focus-visible:ring-3 has-focus-visible:ring-brand-600/25 ${
              error ? "border-[#c62828]" : "border-[#e5e5e5]"
            }`}
          >
            <input id={value === genders[0] ? id : undefined} type="radio" name="gender" value={value} className="sr-only" />
            <span
              aria-hidden
              className="grid size-4 shrink-0 place-items-center rounded-full border border-[#d4d4d4] bg-white transition-colors duration-200 group-has-checked:border-black group-has-checked:bg-black"
            >
              <span className="size-2 scale-0 rounded-full bg-[#fafafa] transition-transform duration-200 group-has-checked:scale-100" />
            </span>
            {dict.options[value]}
          </label>
        ))}
      </div>
      <div className="mt-2">
        <ErrorText id={`${id}-error`} message={error} />
      </div>
    </fieldset>
  );
}

const formatSize = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

/**
 * Figma upload box: cloud icon, hint and an "Upload Files" button. Accepts a
 * click or a dropped file. The real <input type="file"> stays in the form, so
 * the file is sent with the rest of the fields.
 */
function UploadField({
  name,
  label,
  hint,
  error,
  upload,
}: {
  name: ApplicationFileField;
  label: string;
  hint: string;
  error?: string;
  upload: Dict["upload"];
}) {
  const id = fieldId(name);
  const reduce = useReducedMotion();
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const { kind, required } = fileRules[name];

  /** Puts a file into the real input and lets the form's change handler validate it. */
  const setInputFile = (next: File | null) => {
    const el = input.current;
    if (!el) return;
    const transfer = new DataTransfer();
    if (next) transfer.items.add(next);
    el.files = transfer.files;
    el.dispatchEvent(new Event("change", { bubbles: true }));
  };

  const onDrop = (event: DragEvent) => {
    event.preventDefault();
    setDragging(false);
    const dropped = event.dataTransfer.files[0];
    if (dropped) setInputFile(dropped);
  };

  return (
    <div role="group" aria-labelledby={`${id}-label`} className="flex min-w-0 flex-col gap-2">
      <span id={`${id}-label`}>
        <LabelText required={required}>{label}</LabelText>
      </span>
      <motion.div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragging(false);
        }}
        onDrop={onDrop}
        animate={{ scale: dragging && !reduce ? 1.015 : 1 }}
        transition={{ duration: 0.2 }}
        className={`flex min-h-[176px] flex-col items-center justify-center gap-4 rounded-[10px] border px-4 py-6 text-center shadow-[0_1px_2px_#0000000d] transition-colors duration-200 ${
          dragging
            ? "border-dashed border-brand-600 bg-surface"
            : error
              ? "border-[#c62828] bg-white"
              : file
                ? "border-brand-600/40 bg-surface/60"
                : "border-[#e5e5e5] bg-white hover:border-[#c9d6e3]"
        }`}
      >
        <span
          className={`grid size-8 place-items-center rounded-[10px] transition-colors duration-200 ${file ? "bg-brand-600 text-white" : "bg-[#f5f5f5] text-[#0a0a0a]"}`}
        >
          {file ? (
            <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="m3.5 8.5 3 3 6-7" />
            </svg>
          ) : (
            <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 9.67a2.33 2.33 0 0 0-2.33-2.34h-1.2a.67.67 0 0 1-.64-.47 4 4 0 1 0-6.95 3.6A.67.67 0 0 1 3.5 11v.67" />
              <path d="M8 14V8.67M5.67 10.33 8 8l2.33 2.33" />
            </svg>
          )}
        </span>

        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={dragging ? "drop" : (file?.name ?? "hint")}
            id={`${id}-hint`}
            initial={{ opacity: 0, y: reduce ? 0 : 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -4 }}
            transition={{ duration: reduce ? 0 : 0.18 }}
            className="max-w-full break-all font-inter text-sm text-[#737373]"
          >
            {dragging ? (
              upload.drop
            ) : file ? (
              <>
                <span className="font-semibold text-ink">{file.name}</span> ({formatSize(file.size)})
              </>
            ) : (
              hint
            )}
          </motion.p>
        </AnimatePresence>

        <input
          ref={input}
          id={`${id}-input`}
          name={name}
          type="file"
          accept={fileAccept[kind]}
          tabIndex={-1}
          aria-hidden
          className="hidden"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <button
            id={id}
            type="button"
            aria-label={format(file ? upload.replaceLabel : upload.chooseLabel, { label })}
            aria-describedby={describedBy(id, hint, error)}
            onClick={() => input.current?.click()}
            className="min-h-8 rounded-lg border border-[#e5e5e5] bg-white px-2.5 font-inter text-xs font-semibold text-[#0a0a0a] shadow-xs transition-[background-color,translate,scale] duration-200 hover:-translate-y-px hover:bg-[#f5f5f5] active:scale-95"
          >
            {file ? upload.replace : upload.choose}
          </button>
          {file && (
            <button
              type="button"
              aria-label={format(upload.removeLabel, { label })}
              onClick={() => {
                setInputFile(null);
                document.getElementById(id)?.focus();
              }}
              className="min-h-8 px-1 font-inter text-xs font-semibold text-brand-600"
            >
              <span className="link-underline">{upload.remove}</span>
            </button>
          )}
        </div>
      </motion.div>
      <ErrorText id={`${id}-error`} message={error} />
    </div>
  );
}

/** A required checkbox: the consent at the end of the form, or the colour vision confirmation. */
function ConsentField({ name = "consent", label, error }: { name?: "consent" | "colorVision"; label: string; error?: string }) {
  const id = fieldId(name);
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="group flex cursor-pointer items-start gap-3">
        <input id={id} type="checkbox" name={name} value="yes" aria-required aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} className="peer sr-only" />
        <span
          aria-hidden
          className={`mt-1.5 grid size-5 shrink-0 place-items-center rounded-[5px] border bg-white text-white shadow-[0_1px_2px_#0000000d] transition-[background-color,border-color,box-shadow] duration-200 group-hover:border-brand-500 peer-checked:border-brand-600 peer-checked:bg-brand-600 peer-focus-visible:ring-3 peer-focus-visible:ring-brand-600/25 [&>svg>path]:[stroke-dashoffset:16] peer-checked:[&>svg>path]:[stroke-dashoffset:0] ${
            error ? "border-[#c62828]" : "border-[#d4d4d4]"
          }`}
        >
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m3.5 8.5 3 3 6-7" strokeDasharray="16" className="transition-[stroke-dashoffset] duration-300 ease-(--ease-brand)" />
          </svg>
        </span>
        <span className="text-lg leading-8 text-[#737373] md:text-xl">
          {label} <Star />
        </span>
      </label>
      <div className="pl-8">
        <ErrorText id={`${id}-error`} message={error} />
      </div>
    </div>
  );
}

function FormGroup({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <div role="group" aria-labelledby={id} className="grid gap-9 p-4 sm:p-6">
      <h3 id={id} className="font-bold text-2xl leading-[normal] text-charcoal">
        {title}
      </h3>
      <div className="grid items-start gap-x-4 gap-y-[26px] sm:grid-cols-2">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Success state                                                      */
/* ------------------------------------------------------------------ */

function Success({ lang, jobTitle, dict }: { lang: Locale; jobTitle: string; dict: Dict }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    document.getElementById("apply")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    ref.current?.focus({ preventScroll: true });
  }, [reduce]);

  const step = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.5, ease: MOTION_EASE, delay: reduce ? 0 : delay },
  });

  return (
    <motion.div
      ref={ref}
      tabIndex={-1}
      role="status"
      initial={{ opacity: 0, scale: reduce ? 1 : 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: reduce ? 0 : 0.4, ease: MOTION_EASE }}
      className="flex flex-col items-start gap-5 rounded-[10px] border border-[#d9d9d9] bg-surface p-6 focus:outline-none sm:p-10"
    >
      <span aria-hidden className="grid size-16 place-items-center rounded-full bg-(image:--gradient-header) text-white">
        <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <motion.path
            d="M5 12.5 10 17.5 19 7"
            initial={{ pathLength: reduce ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reduce ? 0 : 0.5, ease: MOTION_EASE, delay: reduce ? 0 : 0.25 }}
          />
        </svg>
      </span>
      <motion.h3 {...step(0.3)} className="font-bold text-[28px] leading-[1.25] text-brand-700 md:text-4xl">
        {dict.successTitle}
      </motion.h3>
      <motion.p {...step(0.4)} className="max-w-[720px] text-lg leading-8 text-charcoal md:text-xl">
        {format(dict.successBody, { title: jobTitle })}
      </motion.p>
      <motion.div {...step(0.5)}>
        <Link
          href={localeHref(lang, routes.careers)}
          className="group inline-flex min-h-11 items-center gap-2 rounded-md bg-[#004c99] px-4 font-bold text-lg leading-[30px] text-white shadow-xs transition-[background-color,translate] hover:-translate-y-0.5 hover:bg-brand-700"
        >
          {dict.backToPositions}
        </Link>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Form                                                               */
/* ------------------------------------------------------------------ */

/**
 * Figma "Apply Now" form: personal data, education, professional background
 * with uploads, the colour vision confirmation (only on jobs that require it)
 * and the consent checkbox. Checks every field in the browser
 * first (files stay attached), then sends through the Server Action, which
 * checks again. Swaps to an animated "Application sent" state on success.
 */
export function ApplicationForm({ lang, jobSlug, jobTitle, requiresNormalColorVision, dict, formDict }: ApplicationFormProps) {
  const reduce = useReducedMotion();
  const [state, dispatch, pending] = useActionState(submitApplication, initialState);
  const [formKey, setFormKey] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [tried, setTried] = useState(false);
  const [focusTarget, setFocusTarget] = useState<{ field: ApplicationField; n: number } | null>(null);

  // Take over the server's answer once per attempt (adjusting state during render, not in an effect).
  const [seenAttempt, setSeenAttempt] = useState(state.attempt);
  if (state.attempt !== seenAttempt) {
    setSeenAttempt(state.attempt);
    setErrors(state.errors ?? {});
    const first = fieldOrder.find((key) => state.errors?.[key]);
    if (first) setFocusTarget({ field: first, n: state.attempt ?? 0 });
  }

  useEffect(() => {
    if (!focusTarget) return;
    const el = document.getElementById(fieldId(focusTarget.field));
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  }, [focusTarget, reduce]);

  const f = dict.fields;
  const message = (key: ApplicationField) => {
    const error = errors[key];
    return error ? formDict.errors[error] : undefined;
  };
  const errorCount = Object.keys(errors).length;
  const serverFailed = state.status === "error" && !state.errors && errorCount === 0;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const result = validateApplication(data, { requiresNormalColorVision });
    setTried(true);
    const first = fieldOrder.find((key) => result.errors[key]);
    if (first) {
      setErrors(result.errors);
      setFocusTarget({ field: first, n: Date.now() });
      return;
    }
    setErrors({});
    startTransition(() => dispatch(data));
  };

  // Clears a field's error as soon as it is edited; files are checked the moment they are picked.
  const onChange = (event: FormEvent<HTMLFormElement>) => {
    const target = event.target as HTMLInputElement;
    const name = target.name as ApplicationField;
    if (!fieldOrder.includes(name)) return;
    if (target.type === "file") {
      const key = name as ApplicationFileField;
      const error = checkFile(target.files?.[0] ?? null, fileRules[key].kind, false);
      setErrors((prev) => {
        const next = { ...prev };
        if (error) next[key] = error;
        else delete next[key];
        return next;
      });
      return;
    }
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const onReset = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});
    setTried(false);
    setFormKey((k) => k + 1); // remounts every field, uploads included
  };

  const options = <K extends string>(keys: readonly K[], labels: Record<K, string>) => keys.map((value) => ({ value, label: labels[value] }));

  return (
    <AnimatePresence mode="wait" initial={false}>
      {state.status === "success" ? (
        <Success key="success" lang={lang} jobTitle={jobTitle} dict={dict} />
      ) : (
        <motion.form
          key={`form-${formKey}`}
          noValidate
          onSubmit={onSubmit}
          onChange={onChange}
          onReset={onReset}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: reduce ? 0 : -8 }}
          transition={{ duration: reduce ? 0 : 0.25 }}
          aria-busy={pending || undefined}
          className="relative grid gap-6 rounded-[10px] border border-[#d9d9d9] bg-white text-[#09090b]"
        >
          <input type="hidden" name="locale" value={lang} />
          <input type="hidden" name="job" value={jobSlug} />
          <Honeypot />

          <FormGroup id="apply-personal" title={dict.groups.personal}>
            <TextInput name="name" label={f.name.label} placeholder={f.name.placeholder} autoComplete="name" required error={message("name")} />
            <GenderField dict={f.gender} error={message("gender")} />
            <DateInput name="birthdate" label={f.birthdate.label} error={message("birthdate")} />
            <TextInput
              name="phone"
              type="tel"
              label={f.phone.label}
              placeholder={f.phone.placeholder}
              autoComplete="tel"
              inputMode="tel"
              required
              error={message("phone")}
            />
            <TextInput
              name="email"
              type="email"
              label={f.email.label}
              placeholder={f.email.placeholder}
              autoComplete="email"
              required
              wide
              error={message("email")}
            />
            <TextInput
              name="address"
              label={f.address.label}
              placeholder={f.address.placeholder}
              autoComplete="street-address"
              required
              wide
              error={message("address")}
            />
          </FormGroup>

          <FormGroup id="apply-education" title={dict.groups.education}>
            <SelectInput
              name="degree"
              label={f.degree.label}
              placeholder={f.degree.placeholder}
              options={options(degrees, f.degree.options)}
              required
              error={message("degree")}
            />
            <TextInput name="study" label={f.study.label} placeholder={f.study.placeholder} required error={message("study")} />
          </FormGroup>

          <FormGroup id="apply-professional" title={dict.groups.professional}>
            <TextInput
              name="employmentStatus"
              label={f.employmentStatus.label}
              hint={f.employmentStatus.hint}
              placeholder={f.employmentStatus.placeholder}
              required
              error={message("employmentStatus")}
            />
            <SelectInput
              name="experience"
              label={f.experience.label}
              hint={f.experience.hint}
              placeholder={f.experience.placeholder}
              options={options(experienceRanges, f.experience.options)}
              required
              error={message("experience")}
            />
            <TextInput
              name="skills"
              label={f.skills.label}
              hint={f.skills.hint}
              placeholder={f.skills.placeholder}
              wide
              required
              error={message("skills")}
            />
            {(["resume", "photo", "portfolio", "certificate"] as const).map((key) => (
              <UploadField key={key} name={key} label={f[key].label} hint={f[key].hint} error={message(key)} upload={dict.upload} />
            ))}
          </FormGroup>

          <div className="grid justify-items-start gap-6 p-4 pt-0 sm:p-6 sm:pt-0">
            {requiresNormalColorVision && (
              <ConsentField name="colorVision" label={f.colorVision} error={message("colorVision")} />
            )}
            <ConsentField label={f.consent} error={message("consent")} />

            <AnimatePresence initial={false}>
              {((tried && errorCount > 0) || serverFailed) && (
                <motion.p
                  key="summary"
                  role="alert"
                  initial={{ opacity: 0, y: reduce ? 0 : -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.2 }}
                  className="w-full rounded-md border border-[#c62828]/30 bg-[#c62828]/5 px-4 py-3 font-inter text-sm text-[#a51f1f]"
                >
                  {serverFailed ? formDict.errorGeneric : formDict.errorSummary}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="reset"
                disabled={pending}
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#e4e4e7] bg-white px-4 font-bold text-lg leading-[30px] text-[#09090b] shadow-xs transition-[background-color,translate,scale] hover:-translate-y-0.5 hover:bg-[#f5f5f5] active:scale-[0.97] disabled:opacity-60"
              >
                {dict.reset}
              </button>
              <button
                type="submit"
                disabled={pending}
                className="relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-md bg-[#004c99] px-4 font-bold text-lg leading-[30px] text-white shadow-xs transition-[background-color,translate,scale] hover:-translate-y-0.5 hover:bg-brand-700 active:scale-[0.97] disabled:translate-y-0 disabled:opacity-80"
              >
                {pending && <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
                {pending ? dict.submitting : dict.submit}
              </button>
            </div>
            <p className="font-inter text-xs text-[#737373]">{dict.requiredNote}</p>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
