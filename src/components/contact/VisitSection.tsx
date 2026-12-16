"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/getDictionary";
import { MAPS_EMBED_URL, MAPS_URL } from "@/lib/contact";
import { MOTION_EASE } from "@/lib/motion";

/** "Plan your visit": live Google map on the left, HQ & factory address and a Maps button on the right. */
export function VisitSection({ dict }: { dict: Dictionary["contactPage"]["visit"] }) {
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="visit-title" className="mx-auto max-w-about px-5 py-20 md:px-10 lg:box-content lg:py-[100px]">
      <Reveal>
        <SectionHeading id="visit-title" title={dict.title} subtitle={dict.subtitle} />
      </Reveal>

      <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,608fr)_minmax(0,373fr)] lg:gap-12 lg:mt-14">
        {/* The map wipes in from the left as it scrolls into view. The outer box is what's
            watched: a fully clipped element never counts as visible, so it can't watch itself. */}
        <motion.div initial={reduce ? false : "hidden"} whileInView="shown" viewport={{ once: true, amount: 0.3 }}>
          <motion.div
            className="relative aspect-[608/303] min-h-[240px] w-full overflow-hidden rounded-xs bg-surface"
            variants={{ hidden: { clipPath: "inset(0 100% 0 0)" }, shown: { clipPath: "inset(0 0% 0 0)" } }}
            transition={reduce ? { duration: 0 } : { duration: 1.1, ease: MOTION_EASE }}
          >
            <iframe
              src={MAPS_EMBED_URL}
              title={dict.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0"
              allowFullScreen
            />
          </motion.div>
        </motion.div>

        <Reveal delay={0.25} className="flex flex-col lg:pt-4">
          <p className="text-base text-slate md:text-lg">{dict.label}</p>
          <h3 className="mt-3 text-[26px] leading-[1.3] text-ink md:text-[28px]">{dict.name}</h3>
          <address className="mt-5 text-base not-italic leading-[1.75] text-ink md:mt-6 md:text-lg md:leading-8">
            {dict.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={dict.buttonLabel}
            className="group mt-8 inline-flex h-[50px] items-center gap-3 self-start rounded-sm bg-brand-700 px-[22px] text-lg text-white transition-[translate,box-shadow,background-color] hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-[0_10px_24px_-8px_rgba(8,42,89,0.45)]"
          >
            {dict.button}
            <Image
              src="/icons/arrow-up-right-18.svg"
              alt=""
              width={18}
              height={18}
              unoptimized
              className="brightness-0 invert transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
