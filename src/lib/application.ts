import { checkText, compact, text, type FieldError } from "@/lib/forms";

/**
 * Job application fields (Figma "Apply Now" form). Shared by the form, which
 * checks them in the browser before sending, and the Server Action, which
 * checks them again because it is a public endpoint.
 */
export const textFields = [
  "name",
  "gender",
  "birthdate",
  "phone",
  "email",
  "address",
  "degree",
  "study",
  "employmentStatus",
  "experience",
  "skills",
] as const;
export const fileFields = ["resume", "photo", "portfolio", "certificate"] as const;

export type ApplicationTextField = (typeof textFields)[number];
export type ApplicationFileField = (typeof fileFields)[number];
/** "colorVision" is the normal colour vision confirmation, only on jobs that require it. */
export type ApplicationField = ApplicationTextField | ApplicationFileField | "colorVision" | "consent";

/** Field order on the page, used to focus the first invalid field. */
export const fieldOrder: ApplicationField[] = [...textFields, ...fileFields, "colorVision", "consent"];

export const genders = ["male", "female"] as const;
export const degrees = ["highSchool", "diploma", "bachelor", "master", "doctorate", "other"] as const;
export const experienceRanges = ["lessThan1", "1to2", "3to5", "6to10", "moreThan10"] as const;

export const FILE_MAX_BYTES = 5 * 1024 * 1024;

/** What each upload slot accepts and whether it is required. */
export const fileRules: Record<ApplicationFileField, { kind: "pdf" | "image"; required: boolean }> = {
  resume: { kind: "pdf", required: true },
  photo: { kind: "image", required: true },
  portfolio: { kind: "pdf", required: false },
  certificate: { kind: "pdf", required: false },
};

export const fileAccept = {
  pdf: ".pdf,application/pdf",
  image: ".png,.jpg,.jpeg,image/png,image/jpeg",
} as const;

const fileTypes = {
  pdf: { ext: /\.pdf$/i, mime: ["application/pdf"] },
  image: { ext: /\.(png|jpe?g)$/i, mime: ["image/png", "image/jpeg"] },
};

export function checkFile(value: FormDataEntryValue | null, kind: "pdf" | "image", required: boolean): FieldError | undefined {
  if (!(value instanceof File) || value.size === 0) return required ? "fileRequired" : undefined;
  const rule = fileTypes[kind];
  // Some systems send no MIME type, so the extension decides then.
  if (!rule.ext.test(value.name) || (value.type && !rule.mime.includes(value.type))) return kind === "pdf" ? "filePdf" : "fileImage";
  if (value.size > FILE_MAX_BYTES) return "fileSize";
  return undefined;
}

const oneOf = (value: string, list: readonly string[], required: boolean): FieldError | undefined =>
  !value ? (required ? "required" : undefined) : list.includes(value) ? undefined : "choice";

function checkBirthdate(value: string): FieldError | undefined {
  if (!value) return "required";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return "date";
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.getUTCFullYear() < 1900 || date.getTime() > Date.now()) return "date";
  return undefined;
}

/**
 * `requiresNormalColorVision` comes from the job (see src/content/jobs.ts), never from
 * the submitted form: when set, the colour vision confirmation must be ticked.
 */
export function validateApplication(data: FormData, { requiresNormalColorVision }: { requiresNormalColorVision: boolean }) {
  const values = Object.fromEntries(textFields.map((key) => [key, text(data, key)])) as Record<ApplicationTextField, string>;

  const errors = compact<ApplicationField>({
    name: checkText(values.name, { required: true, max: 120 }),
    gender: oneOf(values.gender, genders, true),
    birthdate: checkBirthdate(values.birthdate),
    phone: checkText(values.phone, { required: true, max: 30, kind: "phone" }),
    email: checkText(values.email, { required: true, max: 200, kind: "email" }),
    address: checkText(values.address, { required: true, max: 300 }),
    degree: oneOf(values.degree, degrees, true),
    study: checkText(values.study, { required: true, max: 120 }),
    employmentStatus: checkText(values.employmentStatus, { required: true, max: 120 }),
    experience: oneOf(values.experience, experienceRanges, true),
    skills: checkText(values.skills, { required: true, max: 500 }),
    ...Object.fromEntries(fileFields.map((key) => [key, checkFile(data.get(key), fileRules[key].kind, fileRules[key].required)])),
    colorVision: requiresNormalColorVision && !data.get("colorVision") ? "colorVision" : undefined,
    consent: data.get("consent") ? undefined : "consent",
  });

  /** Sent with the application: true when the candidate ticked the confirmation. */
  const normalColorVisionConfirmed = requiresNormalColorVision && Boolean(data.get("colorVision"));

  return { values, errors, normalColorVisionConfirmed };
}
