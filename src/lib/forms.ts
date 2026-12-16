/** Shared by the inquiry and job application forms and their Server Actions. */

/** Keys of dict.form.errors. */
export type FieldError =
  | "required"
  | "email"
  | "phone"
  | "url"
  | "tooLong"
  | "fileRequired"
  | "fileType"
  | "fileSize"
  | "consent";

export type FormState<F extends string> = {
  status: "idle" | "success" | "error";
  /** Per-field error keys, looked up in dict.form.errors. */
  errors?: Partial<Record<F, FieldError>>;
  /** Submitted text values, to refill the form after a failed attempt. */
  values?: Partial<Record<F, string>>;
  /** Changes on every submission so the form can remount with `values`. */
  attempt?: number;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s().-]{7,20}$/;

export const text = (data: FormData, key: string) => String(data.get(key) ?? "").trim();

export function checkText(value: string, { required = false, max = 200, kind }: { required?: boolean; max?: number; kind?: "email" | "phone" | "url" } = {}): FieldError | undefined {
  if (!value) return required ? "required" : undefined;
  if (value.length > max) return "tooLong";
  if (kind === "email" && !EMAIL.test(value)) return "email";
  if (kind === "phone" && !PHONE.test(value)) return "phone";
  if (kind === "url") {
    try {
      const url = new URL(value);
      if (url.protocol !== "https:" && url.protocol !== "http:") return "url";
    } catch {
      return "url";
    }
  }
  return undefined;
}

export const CV_MAX_BYTES = 5 * 1024 * 1024;
export const CV_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
export const CV_ACCEPT = ".pdf,.doc,.docx";

export function checkCv(file: FormDataEntryValue | null): FieldError | undefined {
  if (!(file instanceof File) || file.size === 0) return "fileRequired";
  const extOk = /\.(pdf|docx?)$/i.test(file.name);
  if (!extOk || (file.type && !CV_TYPES.includes(file.type))) return "fileType";
  if (file.size > CV_MAX_BYTES) return "fileSize";
  return undefined;
}

/** Drops undefined entries so `errors` is empty when everything passed. */
export function compact<F extends string>(errors: Partial<Record<F, FieldError | undefined>>) {
  return Object.fromEntries(Object.entries(errors).filter(([, v]) => v)) as Partial<Record<F, FieldError>>;
}
