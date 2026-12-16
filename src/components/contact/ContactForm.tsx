"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useActionState, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { submitInquiry, type InquiryState } from "@/app/[lang]/contact-us/actions";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerInView, StaggerItem } from "@/components/motion/Stagger";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/getDictionary";
import { CONTACT_EMAIL, emailUrl } from "@/lib/contact";
import {
  emptyInquiry,
  INQUIRY_FIELDS,
  MAX_LENGTH,
  PRODUCT_INTEREST,
  validateField,
  validateInquiry,
  type InquiryErrors,
  type InquiryField,
  type InquiryValues,
} from "@/lib/inquiry";
import { MOTION_EASE } from "@/lib/motion";

type Dict = Dictionary["contactPage"]["form"];

const initialState: InquiryState = { status: "idle" };

const control =
  "w-full rounded-[10px] border bg-white px-2.5 text-lg shadow-[0_1px_1px_rgba(0,0,0,0.05)] placeholder:text-[#737373] transition-[border-color,box-shadow] duration-200 focus:border-brand-600 focus:shadow-[0_0_0_4px_rgba(7,67,157,0.12)] focus:outline-none focus-visible:outline-none";

const autoComplete: Record<InquiryField, string> = {
  name: "name",
  company: "organization",
  email: "email",
  phone: "tel",
  product: "off",
  message: "off",
};

const textInputs = [
  { name: "name", type: "text" },
  { name: "company", type: "text" },
  { name: "email", type: "email" },
  { name: "phone", type: "tel" },
] as const;

const alert = "rounded-md border border-red-600/30 bg-red-50 px-4 py-3 text-base text-red-700";

/** Height-and-fade in/out, used for error messages so the layout eases instead of jumping. */
function Collapse({ show, children }: { show: boolean; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence initial={false}>
      {show && (
        <motion.div
          initial={reduce ? false : { height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: MOTION_EASE }}
          className="overflow-hidden"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * "Tell us what you're working on" section with the enquiry form:
 * Name, Company, Email, Phone / WhatsApp, Product interest and Message.
 * Fields are checked as visitors leave them and again on submit; the server checks once more.
 */
export function ContactForm({ dict }: { dict: Dict }) {
  const reduce = useReducedMotion();
  const [values, setValues] = useState<InquiryValues>(emptyInquiry);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [showSummary, setShowSummary] = useState(false);
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const focusFirstError = (found: InquiryErrors) => {
    const first = INQUIRY_FIELDS.find((f) => found[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  // Calls the server action, then applies its answer to the form.
  const [state, formAction, pending] = useActionState(async (prev: InquiryState, formData: FormData) => {
    const result = await submitInquiry(prev, formData);
    if (result.status === "invalid") {
      setValues(result.values);
      setErrors(result.errors);
      setShowSummary(true);
      requestAnimationFrame(() => focusFirstError(result.errors));
    } else if (result.status === "error") {
      setValues(result.values);
    } else if (result.status === "success") {
      setValues(emptyInquiry);
      setErrors({});
      setShowSummary(false);
      setSent(true);
    }
    return result;
  }, initialState);

  // Product pages link here with ?product=<key>; pre-select it in the form.
  useEffect(() => {
    const product = new URLSearchParams(window.location.search).get("product");
    if (!product || !(PRODUCT_INTEREST as readonly string[]).includes(product)) return;
    const frame = requestAnimationFrame(() => setValues((v) => (v.product ? v : { ...v, product })));
    return () => cancelAnimationFrame(frame);
  }, []);

  // Move focus to the confirmation so screen readers announce it.
  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  const update = (name: InquiryField, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    // Once a field shows an error, re-check it as the visitor types so it clears right away.
    if (errors[name]) setErrors((e) => ({ ...e, [name]: validateField(name, value.trim()) }));
  };

  const check = (name: InquiryField) => {
    const value = values[name].trim();
    // Don't flag an empty field the visitor only tabbed through; submit will catch it.
    if (!value && !errors[name]) return;
    setErrors((e) => ({ ...e, [name]: validateField(name, value) }));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const found = validateInquiry(
      Object.fromEntries(INQUIRY_FIELDS.map((f) => [f, values[f].trim()])) as InquiryValues,
    );
    setErrors(found);
    const invalid = Object.keys(found).length > 0;
    setShowSummary(invalid);
    if (invalid) {
      e.preventDefault();
      focusFirstError(found);
    }
  };

  const fieldProps = (name: InquiryField) => {
    const error = errors[name];
    return {
      id: `inquiry-${name}`,
      name,
      value: values[name],
      maxLength: MAX_LENGTH[name],
      required: true,
      autoComplete: autoComplete[name],
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `inquiry-${name}-error` : undefined,
      onBlur: () => check(name),
    };
  };

  const border = (name: InquiryField) =>
    errors[name] ? "border-red-600 focus:border-red-600 focus:shadow-[0_0_0_4px_rgba(220,38,38,0.12)]" : "border-[#e5e5e5] hover:border-[#c7d3e0]";

  /** Label + control + animated error. The label turns brand blue while its field has focus. */
  const field = (name: InquiryField, control: ReactNode, className = "") => {
    const code = errors[name];
    return (
      <StaggerItem key={name} className={`group/field flex flex-col ${className}`}>
        <label
          htmlFor={`inquiry-${name}`}
          className="mb-2 text-lg font-bold leading-[30px] text-[#09090b] transition-colors group-focus-within/field:text-brand-600"
        >
          {dict.fields[name].label}
          <span aria-hidden className="ml-2.5 font-normal text-base text-[#e7000b]">
            *
          </span>
        </label>
        {control}
        <Collapse show={Boolean(code)}>
          <p id={`inquiry-${name}-error`} className="flex items-start gap-1.5 pt-2 text-sm text-red-600">
            <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0">
              <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M8 4.75v3.75M8 11h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            {code && dict.errors[code]}
          </p>
        </Collapse>
      </StaggerItem>
    );
  };

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-title"
      className="mx-auto scroll-mt-20 max-w-[1092px] px-5 py-16 md:px-8 md:py-[100px]"
    >
      <Reveal>
        <SectionHeading id="enquiry-title" title={dict.title} subtitle={dict.subtitle} />
      </Reveal>

      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div
            key="success"
            ref={successRef}
            tabIndex={-1}
            role="status"
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.5, ease: MOTION_EASE }}
            className="mt-10 flex flex-col items-start gap-6 rounded-md bg-surface p-7 outline-none sm:p-10 md:mt-[52px]"
          >
            <span aria-hidden className="flex size-14 items-center justify-center rounded-full bg-(image:--gradient-cta)">
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                {/* The check draws itself in. */}
                <motion.path
                  d="M5 13.5 10.5 19 21 7"
                  stroke="white"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={reduce ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: 0.25, ease: MOTION_EASE }}
                />
              </svg>
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl leading-[1.35] text-brand-600 md:text-3xl md:leading-[42px]">{dict.successTitle}</h3>
              <p className="max-w-[560px] text-lg leading-[1.55] text-slate">{dict.successBody}</p>
            </div>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="inline-flex min-h-[50px] items-center rounded-sm border border-brand-600 px-[22px] font-bold text-lg text-brand-600 transition-colors hover:bg-brand-600 hover:text-white"
            >
              {dict.sendAnother}
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            action={formAction}
            onSubmit={onSubmit}
            noValidate
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: MOTION_EASE }}
            className="relative mt-10 md:mt-[52px]"
          >
            <p className="sr-only">{dict.requiredNote}</p>
            <div aria-live="polite">
              <Collapse show={showSummary && hasErrors}>
                <p className={`${alert} mb-6`}>{dict.errors.summary}</p>
              </Collapse>
              <Collapse show={state.status === "error" && !pending}>
                <p className={`${alert} mb-6`}>
                  {dict.failed}{" "}
                  <a href={emailUrl} className="font-bold underline underline-offset-2">
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              </Collapse>
            </div>

            <StaggerInView className="grid grid-cols-1 gap-7 sm:grid-cols-2">
              {textInputs.map(({ name, type }) =>
                field(
                  name,
                  <input
                    {...fieldProps(name)}
                    type={type}
                    placeholder={dict.fields[name].placeholder}
                    onChange={(e) => update(name, e.target.value)}
                    className={`${control} ${border(name)} h-12 text-[#09090b]`}
                  />,
                ),
              )}

              {field(
                "product",
                <div className="relative">
                  <select
                    {...fieldProps("product")}
                    onChange={(e) => {
                      const value = e.target.value;
                      setValues((v) => ({ ...v, product: value }));
                      setErrors((er) => ({ ...er, product: validateField("product", value) }));
                    }}
                    className={`${control} ${border("product")} h-12 cursor-pointer appearance-none pr-12 ${
                      values.product ? "text-[#09090b]" : "text-[#737373]"
                    }`}
                  >
                    <option value="" disabled>
                      {dict.fields.product.placeholder}
                    </option>
                    {PRODUCT_INTEREST.map((key) => (
                      <option key={key} value={key} className="text-[#09090b]">
                        {dict.products[key]}
                      </option>
                    ))}
                  </select>
                  <svg
                    aria-hidden
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-brand-600 transition-transform group-focus-within/field:rotate-180"
                  >
                    <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>,
                "sm:col-span-2",
              )}

              {field(
                "message",
                // One line tall like the design, growing with the text (field-sizing) up to 15rem.
                <textarea
                  {...fieldProps("message")}
                  rows={1}
                  placeholder={dict.fields.message.placeholder}
                  onChange={(e) => update("message", e.target.value)}
                  className={`${control} ${border("message")} text-[#09090b] field-sizing-content min-h-12 max-h-60 resize-none py-[11px] leading-6`}
                />,
                "sm:col-span-2",
              )}

              <StaggerItem className="pt-5 sm:col-span-2">
                <button
                  type="submit"
                  disabled={pending}
                  className="group inline-flex min-h-[50px] w-full items-center justify-center gap-1 rounded-sm bg-brand-600 px-[22px] font-bold text-xl text-white transition-[translate,box-shadow,background-color,opacity] hover:-translate-y-0.5 hover:bg-[#05347c] hover:shadow-[0_10px_24px_-8px_rgba(8,42,89,0.45)] disabled:translate-y-0 disabled:cursor-wait disabled:opacity-80 disabled:shadow-none sm:w-auto"
                >
                  {pending ? (
                    <>
                      <span aria-hidden className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      {dict.sending}
                    </>
                  ) : (
                    <>
                      {dict.submit}
                      <Image
                        src="/icons/arrow-up-right-white-24.svg"
                        alt=""
                        width={24}
                        height={24}
                        unoptimized
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </>
                  )}
                </button>
              </StaggerItem>
            </StaggerInView>

            {/* Spam trap: hidden from people and screen readers; bots fill it in. */}
            <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
              <label htmlFor="inquiry-website">Website</label>
              <input id="inquiry-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </section>
  );
}
