"use server";

import { readInquiry, validateInquiry, type InquiryErrors, type InquiryValues } from "@/lib/inquiry";

export type InquiryState =
  | { status: "idle" }
  | { status: "invalid"; errors: InquiryErrors; values: InquiryValues }
  | { status: "error"; values: InquiryValues }
  | { status: "success" };

/**
 * Receives the Contact Us form. Inquiries go to CONTACT_WEBHOOK_URL as JSON (a
 * Zapier, Make, Formspree or Slack/email webhook, or your own endpoint), set in
 * the hosting environment. Without it, development logs the inquiry and production
 * shows the error state so no lead is silently lost.
 */
export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  // Hidden "website" field: people never see it, spam bots fill it in. Pretend it worked.
  if (String(formData.get("website") ?? "") !== "") return { status: "success" };

  const values = readInquiry(formData);
  const errors = validateInquiry(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors, values };

  const inquiry = { ...values, submittedAt: new Date().toISOString(), source: "polycolor.co.id/contact-us" };
  const webhook = process.env.CONTACT_WEBHOOK_URL;

  if (!webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact-us] CONTACT_WEBHOOK_URL is not set. Inquiry received:", inquiry);
      return { status: "success" };
    }
    console.error("[contact-us] CONTACT_WEBHOOK_URL is not set; inquiry was not delivered.");
    return { status: "error", values };
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(inquiry),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return { status: "success" };
  } catch (error) {
    console.error("[contact-us] Could not deliver inquiry:", error);
    return { status: "error", values };
  }
}
