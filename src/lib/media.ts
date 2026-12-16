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
};

export const heroVideos = {
  home: { src: "/videos/hero.mp4", poster: "/images/hero-poster.jpg" },
  about: { src: undefined, poster: undefined },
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
 * "Inside Polycolor" gallery on About Us. These are stills from the company
 * videos; swap in real photos of the facility, lab, floor and team when ready.
 * `caption` keys are in the aboutPage.gallery dictionary.
 */
export const galleryImages = [
  { src: "/images/gallery/facility.jpg", caption: "facility" },
  { src: "/images/gallery/laboratory.jpg", caption: "laboratory" },
  { src: "/images/gallery/production-line.jpg", caption: "production" },
  { src: "/images/gallery/control-room.jpg", caption: "controlRoom" },
  { src: "/images/gallery/pellets.jpg", caption: "pellets" },
  { src: "/images/gallery/team-entrance.jpg", caption: "team" },
] as const;
