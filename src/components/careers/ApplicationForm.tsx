"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import { submitApplication, type ApplicationField, type ApplicationState } from "@/actions/application";
import { describedBy, FieldShell, Honeypot, SubmitButton, SuccessIcon, TextAreaField, TextField, controlClass } from "@/components/forms/Field";
import { AppLink as Link } from "@/components/ui/AppLink";
import { localeHref, type Locale } from "@/i18n/config";
import { format, type Dictionary } from "@/i18n/getDictionary";
import { CV_ACCEPT } from "@/lib/forms";
import { routes } from "@/lib/site";

type ApplicationFormProps = {
  lang: Locale;
  jobSlug: string;
  jobTitle: string;
  dict: Dictionary["jobPage"];
  formDict: Dictionary["form"];
};

const initialState: ApplicationState = { status: "idle" };

/** Styled file picker. Lives inside the form so it resets when the form remounts after an attempt. */
function CvInput({ dict, error }: { dict: Dictionary["jobPage"]["fields"]; error?: string }) {
  const [fileName, setFileName] = useState("");
  return (
    <FieldShell id="cv" label={dict.cv} required error={error} hint={dict.cvHint}>
      <div className={`relative flex min-h-14 items-center gap-4 px-2 py-2 ${controlClass(!!error)} focus-within:border-brand-600 focus-within:ring-3 focus-within:ring-brand-600/15`}>
        <span aria-hidden className="shrink-0 rounded-xs bg-surface px-3 py-2 font-inter font-semibold text-sm text-brand-600">
          {dict.cvChoose}
        </span>
        <span aria-hidden className="truncate font-inter text-sm text-slate">
          {fileName || dict.cvNone}
        </span>
        <input
          id="cv"
          name="cv"
          type="file"
          accept={CV_ACCEPT}
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy("cv", error, dict.cvHint)}
          onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
          className="absolute inset-0 cursor-pointer opacity-0"
        />
      </div>
    </FieldShell>
  );
}

/** Inline "Apply Now" form with CV upload. Swaps to a "Sent" confirmation once submitted. */
export function ApplicationForm({ lang, jobSlug, jobTitle, dict, formDict }: ApplicationFormProps) {
  const [state, action, pending] = useActionState(submitApplication, initialState);
  const statusRef = useRef<HTMLDivElement>(null);
  const consentId = useId();
  const f = dict.fields;

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  const error = (field: ApplicationField) => {
    const key = state.errors?.[field];
    return key ? formDict.errors[key] : undefined;
  };
  const value = (field: ApplicationField) => state.values?.[field];

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="flex flex-col items-start gap-5 rounded-lg bg-surface p-8 md:p-10">
        <SuccessIcon />
        <h3 className="font-bold text-2xl text-brand-600 md:text-3xl">{dict.successTitle}</h3>
        <p className="font-helixa-book text-lg leading-[1.6] text-slate">{format(dict.successBody, { title: jobTitle })}</p>
        <Link
          href={localeHref(lang, routes.careers)}
          className="flex h-[50px] items-center rounded-sm bg-brand-600 px-[22px] font-inter font-semibold text-lg text-white transition-[translate,background-color] hover:-translate-y-0.5 hover:bg-brand-700"
        >
          {dict.backToPositions}
        </Link>
      </div>
    );
  }

  return (
    <form key={state.attempt ?? 0} action={action} noValidate className="relative flex flex-col gap-5">
      <input type="hidden" name="locale" value={lang} />
      <input type="hidden" name="job" value={jobSlug} />
      <Honeypot />

      {state.status === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-sm border border-[#c62828]/30 bg-[#c62828]/5 px-4 py-3 font-inter text-sm text-[#a51f1f]">
          {state.errors ? formDict.errorSummary : formDict.errorGeneric}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <TextField id="name" label={f.name} required autoComplete="name" defaultValue={value("name")} error={error("name")} />
        <TextField id="email" label={f.email} required type="email" autoComplete="email" defaultValue={value("email")} error={error("email")} />
        <TextField id="phone" label={f.phone} required type="tel" autoComplete="tel" defaultValue={value("phone")} error={error("phone")} />
        <TextField id="link" label={f.link} type="url" inputMode="url" placeholder="https://" defaultValue={value("link")} error={error("link")} />
      </div>

      <TextAreaField
        id="coverLetter"
        label={f.coverLetter}
        placeholder={f.coverLetterPlaceholder}
        defaultValue={value("coverLetter")}
        error={error("coverLetter")}
      />

      <CvInput dict={f} error={error("cv")} />

      <div className="flex flex-col gap-2">
        <label htmlFor={consentId} className="flex items-start gap-3 font-inter text-sm leading-[1.5] text-ink">
          <input
            id={consentId}
            type="checkbox"
            name="consent"
            aria-invalid={error("consent") ? true : undefined}
            aria-describedby={error("consent") ? `${consentId}-error` : undefined}
            className="mt-0.5 size-5 shrink-0 accent-brand-600"
          />
          {f.consent}
        </label>
        {error("consent") && (
          <p id={`${consentId}-error`} className="font-inter text-sm text-[#c62828]">
            {error("consent")}
          </p>
        )}
      </div>

      <p className="font-inter text-xs text-slate">* {formDict.required}</p>
      <div>
        <SubmitButton pending={pending} label={dict.submit} pendingLabel={formDict.sending} />
      </div>
    </form>
  );
}
