/**
 * Where form submissions go. Nothing is sent anywhere yet: each function only
 * logs on the server. Connect them to your email service, CRM or HR system
 * (and keep any API keys in environment variables, never in this file).
 */

export type Inquiry = {
  name: string;
  company: string;
  email: string;
  phone: string;
  product: string;
  message: string;
  locale: string;
};

export type JobApplication = {
  jobSlug: string;
  jobTitle: string;
  name: string;
  gender: string;
  /** YYYY-MM-DD */
  birthdate: string;
  phone: string;
  email: string;
  address: string;
  degree: string;
  study: string;
  employmentStatus: string;
  experience: string;
  skills: string;
  resume: File;
  photo: File;
  portfolio?: File;
  certificate?: File;
  /** Whether the job asks for normal colour vision (no colour blindness). */
  requiresNormalColorVision: boolean;
  /** Whether the candidate ticked the colour vision confirmation (always false when not asked). */
  normalColorVisionConfirmed: boolean;
  locale: string;
};

export async function deliverInquiry(inquiry: Inquiry) {
  // TODO: send to the sales inbox / CRM.
  console.info("[inquiry]", { ...inquiry, message: `${inquiry.message.length} chars` });
}

export async function deliverApplication(application: JobApplication) {
  // TODO: send to the HR inbox / applicant tracking system, with the files attached.
  // Logs no personal details, only what arrived.
  const { resume, photo, portfolio, certificate, jobSlug, locale, requiresNormalColorVision, normalColorVisionConfirmed } = application;
  const describe = (file?: File) => (file ? `${file.name} (${file.size} bytes)` : "none");
  console.info("[application]", {
    jobSlug,
    locale,
    requiresNormalColorVision,
    normalColorVisionConfirmed,
    resume: describe(resume),
    photo: describe(photo),
    portfolio: describe(portfolio),
    certificate: describe(certificate),
  });
}
