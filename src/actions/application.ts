"use server";

import { getJob } from "@/content/jobs";
import { hasLocale } from "@/i18n/config";
import { fileFields, validateApplication, type ApplicationField } from "@/lib/application";
import { deliverApplication } from "@/lib/delivery";
import { text, type FormState } from "@/lib/forms";

export type ApplicationState = FormState<ApplicationField>;

/** Job application form with file uploads. Public endpoint: validates every field again on the server. */
export async function submitApplication(prev: ApplicationState, data: FormData): Promise<ApplicationState> {
  const attempt = (prev.attempt ?? 0) + 1;
  // Honeypot: people never fill this field, simple bots do.
  if (text(data, "website")) return { status: "success", attempt };

  const locale = text(data, "locale");
  const lang = hasLocale(locale) ? locale : "en";
  const job = getJob(lang, text(data, "job"));
  if (!job) return { status: "error", attempt };

  const { values, errors, normalColorVisionConfirmed } = validateApplication(data, {
    requiresNormalColorVision: job.requiresNormalColorVision,
  });
  if (Object.keys(errors).length > 0) return { status: "error", errors, values, attempt };

  const files = Object.fromEntries(
    fileFields.map((key) => {
      const file = data.get(key);
      return [key, file instanceof File && file.size > 0 ? file : undefined];
    }),
  ) as Record<(typeof fileFields)[number], File | undefined>;

  try {
    await deliverApplication({
      ...values,
      resume: files.resume!,
      photo: files.photo!,
      portfolio: files.portfolio,
      certificate: files.certificate,
      jobSlug: job.slug,
      jobTitle: job.title,
      requiresNormalColorVision: job.requiresNormalColorVision,
      normalColorVisionConfirmed,
      locale: lang,
    });
  } catch (error) {
    console.error("[application] delivery failed", error);
    return { status: "error", values, attempt };
  }
  return { status: "success", attempt };
}
