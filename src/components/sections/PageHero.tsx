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
 * Full-width hero for inner pages (Figma "Contact Us" hero, 826px tall at 1440).
 * The video settles in from a slight zoom while the text fades up line by line.
 */
export function PageHero({ id, eyebrow, title, subtitle, video, children }: PageHeroProps) {
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby={id} className="relative isolate min-h-[620px] overflow-hidden bg-black md:h-[826px]">
      <motion.div
        className="absolute inset-0 -z-10"
        initial={reduce ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <HeroVideo {...video} />
        <div className="absolute inset-0 bg-(image:--gradient-hero-overlay)" />
      </motion.div>

      <div className="mx-auto h-full max-w-frame px-5 pb-36 pt-[178px] md:px-8 md:pb-0 md:pt-[250px]">
        <StaggerOnLoad className="flex max-w-[646px] flex-col">
          <StaggerItem>
            <p className="text-xl leading-[1.58] text-hero-subtitle md:text-2xl">{eyebrow}</p>
          </StaggerItem>
          <StaggerItem className="mt-6 md:mt-8">
            <h1 id={id} className="max-w-[600px] text-[clamp(38px,5vw,60px)] font-bold leading-[1.43] tracking-[-0.025em] text-hero-text">
              {title}
            </h1>
          </StaggerItem>
          {subtitle && (
            <StaggerItem className="mt-3">
              <p className="max-w-[548px] text-xl leading-[1.58] text-hero-subtitle md:text-2xl">{subtitle}</p>
            </StaggerItem>
          )}
          {children && <StaggerItem className="mt-8">{children}</StaggerItem>}
        </StaggerOnLoad>
      </div>
    </section>
  );
}
