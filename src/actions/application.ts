"use server";

import { hasLocale } from "@/i18n/config";
import { getJob } from "@/content/jobs";
import { deliverApplication } from "@/lib/delivery";
import { checkCv, checkText, compact, text, type FormState } from "@/lib/forms";

export type ApplicationField = "name" | "email" | "phone" | "link" | "coverLetter" | "cv" | "consent";
export type ApplicationState = FormState<ApplicationField>;

/** Job application form with CV upload. Public endpoint: validates every field again on the server. */
export async function submitApplication(prev: ApplicationState, data: FormData): Promise<ApplicationState> {
  const attempt = (prev.attempt ?? 0) + 1;
  if (text(data, "website")) return { status: "success", attempt };

  const locale = text(data, "locale");
  const lang = hasLocale(locale) ? locale : "en";
  const job = getJob(lang, text(data, "job"));
  if (!job) return { status: "error", attempt };

  const values = {
    name: text(data, "name"),
    email: text(data, "email"),
    phone: text(data, "phone"),
    link: text(data, "link"),
    coverLetter: text(data, "coverLetter"),
  };
  const cv = data.get("cv");

  const errors = compact<ApplicationField>({
    name: checkText(values.name, { required: true, max: 120 }),
    email: checkText(values.email, { required: true, max: 200, kind: "email" }),
    phone: checkText(values.phone, { required: true, max: 30, kind: "phone" }),
    link: checkText(values.link, { max: 300, kind: "url" }),
    coverLetter: checkText(values.coverLetter, { max: 5000 }),
    cv: checkCv(cv),
    consent: data.get("consent") ? undefined : "consent",
  });

  if (Object.keys(errors).length > 0) return { status: "error", errors, values, attempt };

  try {
    await deliverApplication({ ...values, cv: cv as File, jobSlug: job.slug, jobTitle: job.title, locale: lang });
  } catch (error) {
    console.error("[application] delivery failed", error);
    return { status: "error", values, attempt };
  }
  return { status: "success", attempt };
}
