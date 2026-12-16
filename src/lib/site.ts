/**
 * App routes from the sitemap, without the locale prefix.
 * Wrap them with localeHref(lang, path) from "@/i18n/config" when linking.
 */
export const routes = {
  home: "/",
  about: "/about-us",
  products: "/products",
  polymaster: "/products/polymaster",
  polydry: "/products/polydry",
  polyadd: "/products/polyadd",
  careers: "/careers",
  contact: "/contact-us",
} as const;

/** Company Profile PDF (Google Drive direct-download link). Change the file ID here only. */
export const COMPANY_PROFILE_PDF_ID = "1IOmTcIN-Tldb-BZoMfeyhJoH8fPRu7xj";
export const COMPANY_PROFILE_PDF_URL = `https://drive.google.com/uc?export=download&id=${COMPANY_PROFILE_PDF_ID}`;

/** Company Profile video (Google Drive embed preview). */
export const COMPANY_VIDEO_ID = "1boyehEgwmERd_ve5di6uNejT3yE7Hn5m";
export const COMPANY_VIDEO_EMBED_URL = `https://drive.google.com/file/d/${COMPANY_VIDEO_ID}/preview`;

export const productKeys = ["polymaster", "polydry", "polyadd"] as const;
export type ProductKey = (typeof productKeys)[number];
export const isProductKey = (value: string): value is ProductKey => (productKeys as readonly string[]).includes(value);

/**
 * Routes that exist in src/app. Links to any other route skip prefetching,
 * so unbuilt pages don't log 404s in the console. Add a route here once its page is built.
 * An entry ending in "/*" covers every page under it (e.g. each job posting).
 */
export const builtRoutes: readonly string[] = [...Object.values(routes), `${routes.careers}/*`];

/** Contact page link that pre-selects a product in the inquiry form. */
export const enquireHref = (product: ProductKey) => `${routes.contact}?product=${product}#inquiry`;
