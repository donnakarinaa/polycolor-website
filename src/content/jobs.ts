import type { Locale } from "@/i18n/config";

/**
 * Open positions shown on /careers. SAMPLE DATA: the first posting comes from
 * the Figma design; the rest are realistic placeholders. Replace them with
 * real openings (or load them from a CMS / HR system with the same shape).
 *
 * department, level and employmentType are keys of dict.careersPage.options,
 * so filters and labels translate with the rest of the site.
 */
export type Job = {
  slug: string;
  title: string;
  department: "finance" | "production" | "quality" | "rnd" | "sales" | "warehouse" | "hr";
  level: "entry" | "staff" | "supervisor" | "manager";
  employmentType: "fullTime" | "contract" | "internship";
  location: string;
  /** ISO date (YYYY-MM-DD) the posting went live. */
  postedAt: string;
  /**
   * Colour-critical role: candidates need normal colour vision (no colour blindness).
   * Shows a badge on the job card and job page, adds a line to the requirements and a
   * required confirmation to the application form. Defaults to false (later a CMS toggle).
   */
  requiresNormalColorVision: boolean;
  /** One or two sentences for the job card and search. */
  summary: string;
  overview: string[];
  responsibilities: string[];
  requirements: string[];
};

const en: Job[] = [
  {
    slug: "finance-tax-consultant",
    title: "Finance & Tax Consultant",
    department: "finance",
    level: "staff",
    employmentType: "fullTime",
    location: "Cikarang, Indonesia",
    postedAt: "2026-10-26",
    requiresNormalColorVision: false,
    summary:
      "Join us to for Finance & Tax Consultant staff. Requirements min. 3 years of experience working with tax, finance and accounting. Need to be able to speak fluent English & Bahasa.",
    overview: [
      "Join our finance team in Cikarang and keep Polycolor’s tax and financial reporting accurate, compliant and on time.",
    ],
    responsibilities: [
      "Manage withholding tax calculations and e-Faktur processing in line with regulations.",
      "Coordinate tax audits and respond to inquiries from the Directorate General of Taxes.",
      "Support month-end closing and prepare financial statements for management review.",
      "Monitor changes in tax regulations and recommend improvements to company processes.",
      "Prepare and review monthly, quarterly, and annual tax filings, including PPh and PPN.",
    ],
    requirements: [
      "Minimum 3 years of experience in tax, finance, or accounting.",
      "Bachelor’s degree in Accounting, Finance, or a related field.",
      "Solid understanding of Indonesian tax laws and regulations.",
      "Proficient in Microsoft Excel and accounting software such as SAP or Accurate.",
      "Fluent in English and Bahasa Indonesia, both spoken and written.",
      "Detail-oriented, organized, and able to meet tight deadlines.",
    ],
  },
  {
    slug: "production-supervisor",
    title: "Production Supervisor",
    department: "production",
    level: "supervisor",
    employmentType: "fullTime",
    location: "Cikarang, Indonesia",
    postedAt: "2026-10-22",
    requiresNormalColorVision: true,
    summary: "Lead a production shift on our extrusion lines, balancing output, quality and safety for every masterbatch order.",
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
    slug: "color-matching-technician",
    title: "Color Matching Technician",
    department: "rnd",
    level: "staff",
    employmentType: "fullTime",
    location: "Cikarang, Indonesia",
    postedAt: "2026-10-20",
    requiresNormalColorVision: true,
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
    employmentType: "contract",
    location: "Cikarang, Indonesia",
    postedAt: "2026-10-18",
    requiresNormalColorVision: true,
    summary: "Test colorant samples, document results and help keep every batch within ISO 9001:2015 standards.",
    overview: [
      "As part of the Quality Control team, you make sure every Polycolor batch meets specification before it reaches our customers. This is a 12 month contract with the option to extend.",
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
    slug: "sales-executive",
    title: "Sales Executive",
    department: "sales",
    level: "staff",
    employmentType: "fullTime",
    location: "Jakarta, Indonesia",
    postedAt: "2026-10-15",
    requiresNormalColorVision: false,
    summary: "Build customer relationships and recommend the right color and additive solutions to plastic manufacturers.",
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
    slug: "product-development-manager",
    title: "Product Development Manager",
    department: "rnd",
    level: "manager",
    employmentType: "fullTime",
    location: "Cikarang, Indonesia",
    postedAt: "2026-10-12",
    requiresNormalColorVision: true,
    summary: "Lead colorant and additive development projects from initial lab testing through to full scale production.",
    overview: [
      "Lead the team that creates Polycolor’s next generation of masterbatch, dry colorant and additive products, from customer brief to production ready formulation.",
    ],
    responsibilities: [
      "Own the product development roadmap together with sales and production.",
      "Lead lab trials, scale-up runs and technical validation for new formulations.",
      "Manage a team of chemists and technicians and set clear project priorities.",
      "Present technical solutions to key customers and support complex inquiries.",
    ],
    requirements: [
      "Bachelor’s or master’s degree in Chemistry, Polymer Science or Chemical Engineering.",
      "At least 7 years of experience in plastics, masterbatch or pigment development.",
      "Proven experience leading a technical team.",
      "Fluent in English and Bahasa Indonesia.",
    ],
  },
  {
    slug: "accounting-officer",
    title: "Accounting Officer",
    department: "finance",
    level: "staff",
    employmentType: "fullTime",
    location: "Cikarang, Indonesia",
    postedAt: "2026-10-09",
    requiresNormalColorVision: false,
    summary: "Support financial reporting, balance sheet reconciliations and month-end closing for our Cikarang operation.",
    overview: ["Keep Polycolor’s books accurate and up to date as part of a small, hands-on finance team."],
    responsibilities: [
      "Record daily transactions and maintain the general ledger.",
      "Prepare bank and balance sheet reconciliations.",
      "Support month-end and year-end closing.",
      "Assist external auditors with schedules and supporting documents.",
    ],
    requirements: [
      "Bachelor’s degree in Accounting or Finance.",
      "At least 2 years of accounting experience, ideally in manufacturing.",
      "Comfortable with Microsoft Excel and accounting software.",
      "Thorough, organized and able to meet deadlines.",
    ],
  },
  {
    slug: "production-operator",
    title: "Production Operator",
    department: "production",
    level: "entry",
    employmentType: "contract",
    location: "Cikarang, Indonesia",
    postedAt: "2026-10-06",
    requiresNormalColorVision: false,
    summary: "Operate mixing and extrusion equipment and keep our manufacturing process running safely and smoothly.",
    overview: [
      "Work on our production floor operating mixers, extruders and pelletizers. Full training is provided. This is a 12 month contract with the option to extend.",
    ],
    responsibilities: [
      "Operate production equipment according to work instructions.",
      "Weigh and prepare raw materials for each production order.",
      "Perform routine checks and keep the work area clean and safe.",
      "Record production output and report any machine issues.",
    ],
    requirements: [
      "High school or vocational school graduate (SMA/SMK).",
      "Physically fit and willing to work in shifts.",
      "Previous experience in a factory is a plus.",
      "Disciplined and safety minded.",
    ],
  },
  {
    slug: "hr-generalist",
    title: "HR Generalist",
    department: "hr",
    level: "staff",
    employmentType: "fullTime",
    location: "Cikarang, Indonesia",
    postedAt: "2026-10-02",
    requiresNormalColorVision: false,
    summary: "Handle recruitment, onboarding, payroll inputs and employee relations for a growing manufacturing team.",
    overview: ["Be the go-to person for our people, supporting the whole employee journey from first interview to daily HR needs."],
    responsibilities: [
      "Manage end to end recruitment for production and office roles.",
      "Run onboarding and maintain employee records.",
      "Prepare attendance and payroll inputs and handle BPJS administration.",
      "Support employee relations and company policy updates.",
    ],
    requirements: [
      "Bachelor’s degree in Psychology, Management, Law or a related field.",
      "At least 2 years of HR experience, ideally in a manufacturing company.",
      "Good knowledge of Indonesian labor regulations.",
      "Friendly, discreet and well organized.",
    ],
  },
  {
    slug: "logistics-supervisor",
    title: "Logistics Supervisor",
    department: "warehouse",
    level: "supervisor",
    employmentType: "fullTime",
    location: "Cikarang, Indonesia",
    postedAt: "2026-09-28",
    requiresNormalColorVision: false,
    summary: "Coordinate warehouse operations and deliveries so customers across Indonesia receive their orders on time.",
    overview: ["Lead our warehouse and delivery team and keep materials and finished goods moving efficiently."],
    responsibilities: [
      "Plan daily deliveries and coordinate with transport partners.",
      "Supervise stock receiving, storage and dispatch.",
      "Keep inventory accurate through cycle counts and system checks.",
      "Improve warehouse layout, safety and efficiency.",
    ],
    requirements: [
      "Bachelor’s degree in Logistics, Industrial Engineering or a related field.",
      "At least 3 years of warehouse or logistics experience, including team supervision.",
      "Experience with inventory or ERP systems.",
      "Strong planning and communication skills.",
    ],
  },
  {
    slug: "key-account-manager",
    title: "Key Account Manager",
    department: "sales",
    level: "manager",
    employmentType: "fullTime",
    location: "Jakarta, Indonesia",
    postedAt: "2026-09-24",
    requiresNormalColorVision: false,
    summary: "Grow long term partnerships with our largest packaging and consumer goods customers.",
    overview: ["Own Polycolor’s most important customer relationships and turn them into long term partnerships."],
    responsibilities: [
      "Manage and grow a portfolio of key accounts.",
      "Build account plans and forecast demand with production.",
      "Lead price negotiations and annual agreements.",
      "Coordinate technical support with R&D and quality teams.",
    ],
    requirements: [
      "Bachelor’s degree in any field; Engineering or Chemistry is a plus.",
      "At least 5 years of B2B sales experience in plastics, chemicals or packaging.",
      "Strong negotiation and presentation skills.",
      "Fluent in English and Bahasa Indonesia.",
    ],
  },
  {
    slug: "finance-intern",
    title: "Finance Intern",
    department: "finance",
    level: "entry",
    employmentType: "internship",
    location: "Cikarang, Indonesia",
    postedAt: "2026-09-20",
    requiresNormalColorVision: false,
    summary: "Learn how our finance team handles reporting, documentation and day to day transactions in a six month internship.",
    overview: ["A six month internship in our finance team, with hands-on work across accounting, tax and reporting."],
    responsibilities: [
      "Help record invoices and payments.",
      "Organize financial documents and filing.",
      "Support the team with reconciliations and reports.",
    ],
    requirements: [
      "Final year student or fresh graduate in Accounting or Finance.",
      "Comfortable with spreadsheets.",
      "Careful, curious and eager to learn.",
    ],
  },
  {
    slug: "warehouse-admin-intern",
    title: "Warehouse Admin Intern",
    department: "warehouse",
    level: "entry",
    employmentType: "internship",
    location: "Cikarang, Indonesia",
    postedAt: "2026-09-16",
    requiresNormalColorVision: false,
    summary: "Support stock administration and shipment preparation in a six month internship with our logistics team.",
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

/** "2026-10-26" → "26/10/2026", the format the Figma job card uses. */
export const formatPostedDate = (iso: string) => iso.split("-").reverse().join("/");
