"use client";

import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/getDictionary";
import { MOTION_EASE } from "@/lib/motion";

/**
 * "A journey to become your trusted color partner": milestones on a line that
 * draws itself in when scrolled into view, each dot popping in after it.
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
          className="relative grid gap-8 pl-8 sm:grid-cols-3 sm:gap-4 sm:pl-0"
        >
          {/* The line: vertical on phones, horizontal through the dots from sm */}
          <motion.span
            aria-hidden
            variants={{ hidden: { scaleX: 0, scaleY: 0 }, show: { scaleX: 1, scaleY: 1 } }}
            transition={reduce ? { duration: 0 } : { duration: 1.1, ...ease }}
            className="absolute bottom-2 left-[9px] top-2 w-px origin-top bg-[#d5e1ec] sm:bottom-auto sm:left-0 sm:right-0 sm:top-[9px] sm:h-px sm:w-auto sm:origin-left"
          />
          {dict.items.map((item, i) => (
            <li key={item.year} className="relative flex flex-col gap-2">
              <motion.span
                aria-hidden
                variants={{ hidden: { scale: 0, opacity: 0 }, show: { scale: 1, opacity: 1 } }}
                transition={reduce ? { duration: 0 } : { duration: 0.45, delay: 0.25 + i * 0.3, ...ease }}
                className="absolute -left-8 top-0 size-[19px] rounded-full bg-[#1e88f2] shadow-[0_0_0_4px_rgb(30_136_242/0.15)] sm:static"
              />
              <motion.div
                variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.35 + i * 0.3, ...ease }}
                className="flex flex-col gap-1 sm:pt-2"
              >
                <p className="font-bold text-xl text-brand-600">{item.year}</p>
                <p className="pr-2 font-helixa-book text-base leading-[1.5] text-slate md:text-xl">{item.label}</p>
              </motion.div>
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
