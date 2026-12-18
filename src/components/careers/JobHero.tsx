import Image from "next/image";
import { StaggerItem, StaggerOnLoad } from "@/components/motion/Stagger";
import { AppLink as Link } from "@/components/ui/AppLink";
import { ColorVisionBadge } from "./ColorVisionBadge";

type JobHeroProps = {
  title: string;
  summary: string;
  /** Breadcrumb: "Careers / {department}". */
  careersLabel: string;
  careersHref: string;
  department: string;
  /** Uppercase chips above the title (employment type, location). */
  tags: string[];
  tagsLabel: string;
  /** Set on colour-critical jobs: the "Normal Color Vision Required" label under the title. */
  colorVisionBadge?: string;
  image: string;
  links: { label: string; href: string }[];
};

function Arrow() {
  return (
    <Image
      src="/icons/arrow-up-right-white-24.svg"
      alt=""
      width={24}
      height={24}
      unoptimized
      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    />
  );
}

/**
 * Figma job detail hero: a static team photo (no video on this page) under the
 * site's dark overlay, with the breadcrumb, tags, title, summary and two
 * in-page links.
 */
export function JobHero({ title, summary, careersLabel, careersHref, department, tags, tagsLabel, colorVisionBadge, image, links }: JobHeroProps) {
  return (
    <section aria-labelledby="job-title" className="relative isolate overflow-hidden bg-ink">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image src={image} alt="" fill preload sizes="100vw" className="object-cover object-[50%_30%]" />
        <div className="absolute inset-0 bg-(image:--gradient-hero-overlay)" />
      </div>

      <div className="mx-auto flex min-h-[620px] w-full max-w-frame flex-col px-5 pb-20 pt-[150px] sm:px-8 md:min-h-[670px] md:pt-[174px] lg:min-h-[826px] lg:pt-[250px]">
        <StaggerOnLoad className="flex w-full max-w-[1280px] flex-col items-start gap-6 md:gap-8">
          <StaggerItem>
            <nav aria-label="Breadcrumb" className="font-helixa-book text-lg leading-[1.6] text-hero-subtitle md:text-2xl md:leading-[38px]">
              <ol className="flex flex-wrap items-center gap-x-2">
                <li>
                  <Link href={careersHref} className="group inline-flex min-h-11 items-center hover:text-white">
                    <span className="link-underline">{careersLabel}</span>
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page">{department}</li>
              </ol>
            </nav>
          </StaggerItem>

          <div className="flex flex-col gap-3">
            <StaggerItem>
              <ul aria-label={tagsLabel} className="flex flex-wrap gap-2.5 md:gap-[19px]">
                {tags.map((tag) => (
                  <li key={tag} className="rounded-md bg-hero-gradient-from p-2.5 font-bold text-base uppercase text-brand-700">
                    {tag}
                  </li>
                ))}
              </ul>
            </StaggerItem>
            <StaggerItem>
              <h1 id="job-title" className="font-bold text-[40px] leading-[1.16] text-hero-text sm:text-[52px] lg:text-[60px] lg:leading-[86px]">
                {title}
              </h1>
            </StaggerItem>
            {colorVisionBadge && (
              <StaggerItem>
                <ColorVisionBadge label={colorVisionBadge} />
              </StaggerItem>
            )}
            <StaggerItem>
              <p className="max-w-[1280px] font-helixa-book text-lg leading-[1.6] text-hero-subtitle md:text-2xl md:leading-[38px]">{summary}</p>
            </StaggerItem>
          </div>

          <StaggerItem>
            <div className="flex flex-wrap gap-x-8 gap-y-1">
              {links.map((link) => (
                <a key={link.href} href={link.href} className="group inline-flex min-h-11 items-center gap-2 text-xl text-hero-text">
                  <span className="link-underline">{link.label}</span>
                  <Arrow />
                </a>
              ))}
            </div>
          </StaggerItem>
        </StaggerOnLoad>
      </div>
    </section>
  );
}
