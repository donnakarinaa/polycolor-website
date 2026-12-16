import Image from "next/image";
import type { ReactNode } from "react";
import { StaggerItem, StaggerOnLoad } from "@/components/motion/Stagger";
import type { HeroVideoSource } from "@/lib/media";
import { HeroVideo } from "./HeroVideo";

type PageHeroProps = {
  id: string;
  eyebrow?: ReactNode;
  title: string;
  subtitle?: ReactNode;
  /** Links under the subtitle, e.g. the "About Us" arrow link on Careers. */
  actions?: ReactNode;
  /** Background: a video slot (see lib/media.ts) or a static photo. */
  media: { video: HeroVideoSource } | { image: string };
  /** Pinned to the bottom of the banner, e.g. the SectionTabs row. */
  bottom?: ReactNode;
  /** "full" matches the 826px Figma product hero; "compact" is for pages without a bottom row. */
  size?: "full" | "compact";
};

/**
 * Figma "Our Products" hero (Frame 223): dark overlay on a full-bleed video,
 * a Book eyebrow, a 60/86 Bold title and a 24/38 Book subtitle in a 700px
 * column, with an optional row pinned to the bottom edge.
 */
export function PageHero({ id, eyebrow, title, subtitle, actions, media, bottom, size = "full" }: PageHeroProps) {
  const height =
    size === "full"
      ? "min-h-[620px] md:min-h-[760px] lg:h-[826px] lg:min-h-0"
      : "min-h-[520px] md:min-h-[600px] lg:h-[640px] lg:min-h-0";

  return (
    <section aria-labelledby={id} className={`relative isolate flex flex-col overflow-hidden bg-black ${height}`}>
      <div className="absolute inset-0 -z-10">
        {"video" in media ? (
          <HeroVideo {...media.video} />
        ) : (
          <Image src={media.image} alt="" fill preload sizes="100vw" className="object-cover" />
        )}
        <div className="absolute inset-0 bg-(image:--gradient-hero-overlay)" />
      </div>

      <div className="mx-auto flex w-full max-w-frame flex-1 flex-col px-5 pb-6 pt-[150px] md:px-8 md:pt-[200px] lg:pt-[250px]">
        <StaggerOnLoad className="flex w-full max-w-[700px] flex-col gap-6 md:gap-8">
          {eyebrow && (
            <StaggerItem>
              <div className="font-helixa-book text-lg leading-[1.6] text-hero-subtitle md:text-2xl">{eyebrow}</div>
            </StaggerItem>
          )}
          <div className="flex flex-col gap-4">
            <StaggerItem>
              <h1
                id={id}
                className="font-bold text-[36px] leading-[1.25] text-hero-text sm:text-[44px] md:text-[52px] lg:text-[60px] lg:leading-[86px]"
              >
                {title}
              </h1>
            </StaggerItem>
            {subtitle && (
              <StaggerItem>
                <div className="max-w-[548px] font-helixa-book text-lg leading-[1.6] text-hero-subtitle md:text-2xl md:leading-[38px]">
                  {subtitle}
                </div>
              </StaggerItem>
            )}
          </div>
          {actions && <StaggerItem>{actions}</StaggerItem>}
        </StaggerOnLoad>

        {bottom && <div className="mt-auto pt-14">{bottom}</div>}
      </div>
    </section>
  );
}
