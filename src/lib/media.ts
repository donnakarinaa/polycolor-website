/**
 * Every hero video and photo on the site, in one place.
 *
 * To attach a video: drop the file in public/videos and set `src` (and a
 * `poster` still from public/images) for that page. A page with no `src`
 * shows its poster, or the brand gradient placeholder when it has neither.
 */
export type HeroVideoSource = {
  /** Path under /public, e.g. "/videos/about.mp4". Leave undefined until the file exists. */
  src?: string;
  /** Still frame shown while the video loads, and in its place with reduced motion. */
  poster?: string;
  /** MIME type of `src`. Defaults to video/mp4. */
  type?: string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  playsInline?: boolean;
  /**
   * Second to start playback from, and to return to on every loop. Falls back
   * to 0 when the file is shorter than this. Defaults to 0.
   */
  startAt?: number;
};

export const heroVideos = {
  home: { src: "/videos/hero.mp4", poster: "/images/hero-poster.jpg" },
  // Plays from 0:03 to the end, then loops back to 0:03 (see HeroVideo's startAt).
  about: { src: "/videos/about-hero.mp4", poster: "/images/about-hero-poster.jpg", startAt: 3 },
  products: { src: "/videos/products-hero.mp4", poster: "/images/products/products-hero-poster.jpg" },
  careers: { src: "/videos/careers-hero.mp4", poster: "/images/careers-hero-poster.jpg" },
  contact: { src: "/videos/contact-hero.mp4", poster: "/images/contact-hero-poster.jpg" },
} satisfies Record<string, HeroVideoSource>;

/** Static banner photo for /careers/[job-slug] (the one page without a hero video): the Figma team photo. */
export const jobHeroImage = "/images/careers/job-hero.jpg";

/** Product page photos (1027 x 638 in Figma). No third-party logos or client brands. */
export const productImages = {
  polymaster: "/images/products/polymaster.jpg",
  polydry: "/images/products/polydry.jpg",
  polyadd: "/images/products/polyadd.jpg",
} as const;

/**
 * "Inside Polycolor" gallery on About Us (Figma "A glimpse into our world").
 * `caption` keys are in the aboutPage.gallery dictionary.
 */
export const galleryImages = [
  { src: "/images/about/gallery-lab-mill.jpg", caption: "labMill" },
  { src: "/images/about/gallery-lab-extruder.jpg", caption: "labExtruder" },
  { src: "/images/about/gallery-team.jpg", caption: "team" },
] as const;

/**
 * ISO and Halal certificates, opened from the "ISO Certification" and
 * "Halal Certificate" buttons on Home and About Us.
 *
 * Each is one PDF in public/certificates, shown in the browser's PDF viewer
 * inside the modal (the Halal PDF holds the certificate and its product
 * attachment). To replace one, swap the file or change `file`. Without a
 * `file`, the viewer shows the certification mark and a "coming soon" note.
 */
export type CertificateKey = "iso" | "halal";
export const certificateFiles: Record<CertificateKey, { file?: string; mark: string }> = {
  iso: { file: "/certificates/iso-9001-2015.pdf", mark: "/images/cert-iso.png" },
  halal: { file: "/certificates/halal-certificate.pdf", mark: "/images/cert-halal.png" },
};
