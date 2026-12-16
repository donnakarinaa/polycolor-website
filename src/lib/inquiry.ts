/**
 * Contact Us inquiry form: field names, limits and validation.
 * Shared by the form (instant feedback) and the server action (final check),
 * so both always agree. Errors are codes; the page translates them per language.
 */

export const PRODUCT_INTEREST = ["polymaster", "polydry", "polyadd", "other"] as const;
export type ProductInterest = (typeof PRODUCT_INTEREST)[number];

export const INQUIRY_FIELDS = ["name", "company", "email", "phone", "product", "message"] as const;
export type InquiryField = (typeof INQUIRY_FIELDS)[number];
export type InquiryValues = Record<InquiryField, string>;

export type InquiryErrorCode = "required" | "email" | "phone" | "tooLong" | "tooShort";
export type InquiryErrors = Partial<Record<InquiryField, InquiryErrorCode>>;

export const MAX_LENGTH: Record<InquiryField, number> = {
  name: 100,
  company: 120,
  email: 160,
  phone: 30,
  product: 20,
  message: 2000,
};
export const MESSAGE_MIN_LENGTH = 10;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Digits with optional +, spaces, dashes, dots and brackets; 7 to 15 digits in total. */
const PHONE_PATTERN = /^\+?[\d\s\-().]+$/;

export const emptyInquiry: InquiryValues = { name: "", company: "", email: "", phone: "", product: "", message: "" };

export function readInquiry(formData: FormData): InquiryValues {
  return Object.fromEntries(
    INQUIRY_FIELDS.map((field) => [field, String(formData.get(field) ?? "").trim()]),
  ) as InquiryValues;
}

export function validateField(field: InquiryField, value: string): InquiryErrorCode | undefined {
  if (value.length > MAX_LENGTH[field]) return "tooLong";

  switch (field) {
    case "name":
    case "company":
      return value ? undefined : "required";
    case "email":
      if (!value) return "required";
      return EMAIL_PATTERN.test(value) ? undefined : "email";
    case "phone": {
      if (!value) return "required";
      const digits = value.replace(/\D/g, "").length;
      return PHONE_PATTERN.test(value) && digits >= 7 && digits <= 15 ? undefined : "phone";
    }
    case "product":
      return (PRODUCT_INTEREST as readonly string[]).includes(value) ? undefined : "required";
    case "message":
      if (!value) return "required";
      return value.length < MESSAGE_MIN_LENGTH ? "tooShort" : undefined;
  }
}

export function validateInquiry(values: InquiryValues): InquiryErrors {
  const errors: InquiryErrors = {};
  for (const field of INQUIRY_FIELDS) {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  }
  return errors;
}
