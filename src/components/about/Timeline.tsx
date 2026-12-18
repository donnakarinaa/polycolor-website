"use client";

import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/getDictionary";
import { MOTION_EASE } from "@/lib/motion";
import { MilestoneIcon } from "./MilestoneIcon";

/** Badge and icon size per milestone, growing with the company (px). */
const badges = [
  { box: 44, icon: 30 },
  { box: 52, icon: 38 },
  { box: 62, icon: 48 },
];

/**
 * "A journey to become your trusted color partner": milestones on a line that
 * draws itself in when scrolled into view, each building icon popping in after it.
 * The icons and their badges get bigger from one milestone to the next.
 * A row of columns from sm up, a vertical list on phones.
 */
export function Timeline({ dict }: { dict: Dictionary["aboutPage"]["timeline"] }) {
  const reduce = useReducedMotion();
  const ease = { ease: MOTION_EASE };

  return (
    <section aria-labelledby="timeline-title" className="bg-surface px-5 py-16 md:px-8 lg:py-[100px]">
      <div className="mx-auto flex w-full max-w-frame flex-col gap-12 lg:gap-[100px] lg:px-12">
        <Reveal>
          <SectionHeading id="timeline-title" title={dict.title} subtitle={dict.subtitle} />
        </Reveal>

        <motion.ol
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="relative grid gap-8 sm:grid-cols-3 sm:gap-4"
        >
          {/* The line: vertical on phones, horizontal through the icons from sm */}
          <motion.span
            aria-hidden
            variants={{ hidden: { scaleX: 0, scaleY: 0 }, show: { scaleX: 1, scaleY: 1 } }}
            transition={reduce ? { duration: 0 } : { duration: 1.1, ...ease }}
            className="absolute bottom-8 left-8 top-8 w-px origin-top bg-[#d5e1ec] sm:bottom-auto sm:left-0 sm:right-0 sm:h-px sm:w-auto sm:origin-left"
          />
          {dict.items.map((item, i) => {
            const badge = badges[Math.min(i, badges.length - 1)];
            return (
              <li key={item.year} className="relative flex gap-4 sm:flex-col sm:gap-2">
                <div className="flex size-16 shrink-0 items-center justify-center sm:w-auto sm:justify-start">
                  <motion.span
                    aria-hidden
                    variants={{ hidden: { scale: 0, opacity: 0 }, show: { scale: 1, opacity: 1 } }}
                    transition={reduce ? { duration: 0 } : { duration: 0.45, delay: 0.25 + i * 0.3, ...ease }}
                    style={{ width: badge.box, height: badge.box }}
                    className="flex items-center justify-center rounded-full bg-[#1e88f2] text-white shadow-[0_0_0_4px_rgb(30_136_242/0.15)]"
                  >
                    <MilestoneIcon stage={i} size={badge.icon} />
                  </motion.span>
                </div>
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                  transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.35 + i * 0.3, ...ease }}
                  className="flex flex-col gap-1 pt-4 sm:pt-2"
                >
                  <p className="font-bold text-xl text-brand-600">{item.year}</p>
                  <p className="pr-2 font-helixa-book text-base leading-[1.5] text-slate md:text-xl">{item.label}</p>
                </motion.div>
              </li>
            );
          })}
        </motion.ol>
      </div>
    </section>
  );
}
