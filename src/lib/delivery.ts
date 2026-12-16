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
  email: string;
  phone: string;
  link: string;
  coverLetter: string;
  cv: File;
  locale: string;
};

export async function deliverInquiry(inquiry: Inquiry) {
  // TODO: send to the sales inbox / CRM.
  console.info("[inquiry]", { ...inquiry, message: `${inquiry.message.length} chars` });
}

export async function deliverApplication(application: JobApplication) {
  // TODO: send to the HR inbox / applicant tracking system, with the CV attached.
  const { cv, coverLetter, ...rest } = application;
  console.info("[application]", { ...rest, coverLetter: `${coverLetter.length} chars`, cv: `${cv.name} (${cv.size} bytes)` });
}
