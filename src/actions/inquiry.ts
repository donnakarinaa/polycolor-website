"use server";

import { hasLocale } from "@/i18n/config";
import { deliverInquiry } from "@/lib/delivery";
import { checkText, compact, text, type FormState } from "@/lib/forms";
import { isProductKey } from "@/lib/site";

export type InquiryField = "name" | "company" | "email" | "phone" | "product" | "message";
export type InquiryState = FormState<InquiryField>;

/** Contact Us inquiry form. Public endpoint: validates every field again on the server. */
export async function submitInquiry(prev: InquiryState, data: FormData): Promise<InquiryState> {
  const attempt = (prev.attempt ?? 0) + 1;

  // Honeypot: real visitors never see or fill this field.
  if (text(data, "website")) return { status: "success", attempt };

  const values = {
    name: text(data, "name"),
    company: text(data, "company"),
    email: text(data, "email"),
    phone: text(data, "phone"),
    product: text(data, "product"),
    message: text(data, "message"),
  };

  const errors = compact<InquiryField>({
    name: checkText(values.name, { required: true, max: 120 }),
    company: checkText(values.company, { max: 160 }),
    email: checkText(values.email, { required: true, max: 200, kind: "email" }),
    phone: checkText(values.phone, { max: 30, kind: "phone" }),
    product: values.product && values.product !== "general" && !isProductKey(values.product) ? "required" : undefined,
    message: checkText(values.message, { required: true, max: 5000 }),
  });

  if (Object.keys(errors).length > 0) return { status: "error", errors, values, attempt };

  const locale = text(data, "locale");
  try {
    await deliverInquiry({ ...values, product: values.product || "general", locale: hasLocale(locale) ? locale : "en" });
  } catch (error) {
    console.error("[inquiry] delivery failed", error);
    return { status: "error", values, attempt };
  }
  return { status: "success", attempt };
}
