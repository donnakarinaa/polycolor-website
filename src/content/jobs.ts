import type { Locale } from "@/i18n/config";

/**
 * Open positions shown on /careers. SAMPLE DATA: replace with real openings
 * (or load them from a CMS / HR system with the same shape).
 *
 * department, level and employmentType are keys of dict.careersPage.options,
 * so filters and labels translate with the rest of the site.
 */
export type Job = {
  slug: string;
  title: string;
  department: "production" | "quality" | "rnd" | "sales" | "warehouse";
  level: "entry" | "staff" | "supervisor" | "manager";
  employmentType: "fullTime" | "contract" | "internship";
  location: string;
  /** One or two sentences for the job card and search. */
  summary: string;
  overview: string[];
  responsibilities: string[];
  requirements: string[];
};

const en: Job[] = [
  {
    slug: "color-matching-technician",
    title: "Color Matching Technician",
    department: "rnd",
    level: "staff",
    employmentType: "fullTime",
    location: "Cikarang, Bekasi",
    summary: "Match customer target colors for masterbatch and powder formulations using spectrophotometric analysis.",
    overview: [
      "Join our R&D laboratory and turn customer color requests into precise, repeatable formulations. You will work closely with sales and production to take each new color from first request to approved sample.",
    ],
    responsibilities: [
      "Formulate and adjust colors for masterbatch (Polymaster) and powder (Polydry) products.",
      "Measure and verify matches with a spectrophotometer and visual assessment under standard light.",
      "Prepare physical samples for customer approval and record every formulation.",
      "Support production with color corrections during the first production run.",
    ],
    requirements: [
      "Diploma or bachelor’s degree in Chemistry, Chemical Engineering, Polymer or a related field.",
      "Experience in color matching for plastics or coatings is a strong plus.",
      "Good color vision (normal color perception test required).",
      "Careful, detail oriented and comfortable working in a laboratory.",
    ],
  },
  {
    slug: "quality-control-analyst",
    title: "Quality Control Analyst",
    department: "quality",
    level: "staff",
    employmentType: "fullTime",
    location: "Cikarang, Bekasi",
    summary: "Test incoming materials and finished products to keep every batch within ISO 9001:2015 standards.",
    overview: [
      "As part of the Quality Control team, you make sure every Polycolor batch meets specification before it reaches our customers.",
    ],
    responsibilities: [
      "Inspect and test raw materials, in-process samples and finished goods.",
      "Run dispersion, color and physical property tests and record the results.",
      "Report non-conformities and follow up corrective actions with production.",
      "Maintain QC documentation in line with ISO 9001:2015 and Halal requirements.",
    ],
    requirements: [
      "Diploma or bachelor’s degree in Chemistry, Chemical Engineering or a related field.",
      "Fresh graduates are welcome; QC experience in a manufacturing plant is a plus.",
      "Familiar with ISO 9001 quality systems.",
      "Willing to work in shifts.",
    ],
  },
  {
    slug: "production-supervisor",
    title: "Production Supervisor",
    department: "production",
    level: "supervisor",
    employmentType: "fullTime",
    location: "Cikarang, Bekasi",
    summary: "Lead a production shift on our extrusion lines, balancing output, quality and safety.",
    overview: [
      "Lead a shift team on our extrusion and mixing lines. You plan the shift, keep the lines running smoothly and make sure every order is produced safely, on time and to specification.",
    ],
    responsibilities: [
      "Plan and supervise daily production according to the production schedule.",
      "Monitor extruder settings, output and quality with the QC team.",
      "Coach operators and enforce safety and 5S standards on the floor.",
      "Report production results, downtime and improvement actions.",
    ],
    requirements: [
      "Bachelor’s degree in Engineering or a related field.",
      "At least 3 years of experience in plastic extrusion or compounding, including 1 year as a team leader.",
      "Strong leadership and problem solving skills.",
      "Willing to work in shifts.",
    ],
  },
  {
    slug: "sales-executive",
    title: "Sales Executive",
    department: "sales",
    level: "staff",
    employmentType: "fullTime",
    location: "Jakarta / Cikarang",
    summary: "Grow relationships with plastic manufacturers and help them find the right color and additive solutions.",
    overview: [
      "Represent Polycolor to plastic manufacturers across Indonesia. You will understand each customer’s process and connect them with the right Polymaster, Polydry or Polyadd solution.",
    ],
    responsibilities: [
      "Develop new customers and grow existing accounts in your territory.",
      "Collect color and technical requirements and coordinate with R&D for samples.",
      "Prepare quotations, follow up orders and maintain customer records.",
      "Share market feedback with the sales and product teams.",
    ],
    requirements: [
      "Diploma or bachelor’s degree in any field; Chemistry or Engineering is a plus.",
      "At least 2 years of B2B sales experience, ideally in plastics or chemicals.",
      "Confident communicator with a valid driving license (SIM A).",
      "Willing to travel within Indonesia.",
    ],
  },
  {
    slug: "warehouse-admin-intern",
    title: "Warehouse Admin Intern",
    department: "warehouse",
    level: "entry",
    employmentType: "internship",
    location: "Cikarang, Bekasi",
    summary: "Support stock administration and shipment preparation in a six month internship.",
    overview: [
      "A six month internship in our warehouse and logistics team. Learn how materials and finished goods move through a manufacturing plant.",
    ],
    responsibilities: [
      "Record incoming and outgoing stock in the inventory system.",
      "Prepare delivery documents and support shipment scheduling.",
      "Help with periodic stock counts and warehouse organization.",
    ],
    requirements: [
      "Final year student or fresh graduate in Logistics, Industrial Engineering or Administration.",
      "Comfortable with spreadsheets.",
      "Organized, thorough and eager to learn.",
    ],
  },
];

/** Translations per locale. A locale without its own list falls back to English. */
const jobsByLocale: Partial<Record<Locale, Job[]>> = { en };

export const getJobs = (lang: Locale): Job[] => jobsByLocale[lang] ?? en;

export const getJob = (lang: Locale, slug: string) => getJobs(lang).find((job) => job.slug === slug);

/** Every slug in every locale, for generateStaticParams. */
export const allJobSlugs = () => en.map((job) => job.slug);
