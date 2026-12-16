"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { StaggerItem, StaggerOnLoad } from "@/components/motion/Stagger";
import { HeroVideo, type HeroVideoProps } from "./HeroVideo";

type PageHeroProps = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Video settings. Leave `src` empty to show the placeholder until a video is attached. */
  video: HeroVideoProps;
  /** Extra content under the subtitle, such as anchor links. */
  children?: ReactNode;
};

/**
 * Full-width hero for inner pages (Figma "Contact Us" hero, 825px tall at 1440).
 * The video settles in from a slight zoom while the text fades up line by line.
 */
export function PageHero({ id, eyebrow, title, subtitle, video, children }: PageHeroProps) {
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby={id} className="relative isolate h-[640px] overflow-hidden bg-black md:h-[825px]">
      <motion.div
        className="absolute inset-0 -z-10"
        initial={reduce ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <HeroVideo {...video} />
        <div className="absolute inset-0 bg-(image:--gradient-hero-overlay)" />
      </motion.div>

      <div className="mx-auto h-full max-w-frame px-5 pt-[180px] md:px-8 md:pt-[250px]">
        <StaggerOnLoad className="flex max-w-[614px] flex-col">
          <StaggerItem>
            <p className="text-lg leading-[1.6] text-hero-text md:text-2xl">{eyebrow}</p>
          </StaggerItem>
          <StaggerItem className="mt-6 md:mt-8">
            <h1 id={id} className="max-w-[560px] text-[40px] leading-[1.3] text-hero-text md:text-hero md:leading-[1.43]">
              {title}
            </h1>
          </StaggerItem>
          {subtitle && (
            <StaggerItem className="mt-3 md:mt-2">
              <p className="max-w-[540px] text-xl leading-[1.5] text-hero-text md:text-2xl">{subtitle}</p>
            </StaggerItem>
          )}
          {children && <StaggerItem className="mt-8">{children}</StaggerItem>}
        </StaggerOnLoad>
      </div>
    </section>
  );
}
