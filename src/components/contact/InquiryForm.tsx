"use client";

import { useActionState, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { submitInquiry, type InquiryField, type InquiryState } from "@/actions/inquiry";
import { Honeypot, SelectField, SubmitButton, SuccessIcon, TextAreaField, TextField } from "@/components/forms/Field";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { isProductKey, productKeys } from "@/lib/site";

type InquiryFormProps = {
  lang: Locale;
  dict: Dictionary["contactPage"];
  formDict: Dictionary["form"];
  productNames: Dictionary["productNames"];
};

const initialState: InquiryState = { status: "idle" };

const noSubscribe = () => () => {};

/** "Enquire about POLYDRY" links arrive with ?product=polydry: that product is pre-selected. */
function useProductFromUrl() {
  const search = useSyncExternalStore(noSubscribe, () => window.location.search, () => "");
  const product = new URLSearchParams(search).get("product") ?? "";
  return isProductKey(product) ? product : "";
}

/** Lead form: Name, Company, Email, Phone, Product Interest, Message. */
export function InquiryForm({ lang, dict, formDict, productNames }: InquiryFormProps) {
  const [state, action, pending] = useActionState(submitInquiry, initialState);
  const preset = useProductFromUrl();
  // "Send another inquiry" hides the confirmation for the attempt that succeeded.
  const [dismissed, setDismissed] = useState<number>();
  const sent = state.status === "success" && state.attempt !== dismissed;
  const statusRef = useRef<HTMLDivElement>(null);
  const f = dict.fields;

  // Move focus to the confirmation or the error summary after each submission.
  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  const error = (field: InquiryField) => {
    const key = state.errors?.[field];
    return key ? formDict.errors[key] : undefined;
  };
  const value = (field: InquiryField) => state.values?.[field];

  if (sent) {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-start gap-5 rounded-lg bg-surface p-8 md:p-10"
      >
        <SuccessIcon />
        <h3 className="font-bold text-2xl text-brand-600 md:text-3xl">{dict.successTitle}</h3>
        <p className="font-helixa-book text-lg leading-[1.6] text-slate">{dict.successBody}</p>
        <button
          type="button"
          onClick={() => setDismissed(state.attempt)}
          className="font-bold text-lg text-brand-600 underline-offset-4 hover:underline"
        >
          {dict.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form key={state.attempt ?? 0} action={action} noValidate className="relative flex flex-col gap-5">
      <input type="hidden" name="locale" value={lang} />
      <Honeypot />

      {state.status === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-sm border border-[#c62828]/30 bg-[#c62828]/5 px-4 py-3 font-inter text-sm text-[#a51f1f]">
          {state.errors ? formDict.errorSummary : formDict.errorGeneric}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <TextField id="name" label={f.name} required autoComplete="name" defaultValue={value("name")} error={error("name")} />
        <TextField id="company" label={f.company} autoComplete="organization" defaultValue={value("company")} error={error("company")} />
        <TextField id="email" label={f.email} required type="email" autoComplete="email" defaultValue={value("email")} error={error("email")} />
        <TextField id="phone" label={f.phone} type="tel" autoComplete="tel" defaultValue={value("phone")} error={error("phone")} />
      </div>

      <SelectField
        key={preset}
        id="product"
        label={f.product}
        defaultValue={value("product") ?? preset}
        error={error("product")}
      >
        <option value="">{f.productPlaceholder}</option>
        {productKeys.map((key) => (
          <option key={key} value={key}>
            {productNames[key].name} ({productNames[key].category})
          </option>
        ))}
        <option value="general">{f.productGeneral}</option>
      </SelectField>

      <TextAreaField
        id="message"
        label={f.message}
        required
        placeholder={f.messagePlaceholder}
        defaultValue={value("message")}
        error={error("message")}
      />

      <p className="font-inter text-xs text-slate">* {formDict.required}</p>
      <div>
        <SubmitButton pending={pending} label={dict.submit} pendingLabel={formDict.sending} />
      </div>
    </form>
  );
}
