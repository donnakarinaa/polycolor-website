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
    <section aria-labelledby="visit-title" className="mx-auto max-w-[1092px] px-5 py-16 md:px-8 md:py-[100px]">
      <Reveal>
        <SectionHeading id="visit-title" title={dict.title} subtitle={dict.subtitle} />
      </Reveal>

      <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,609fr)_minmax(0,370fr)] lg:gap-[49px]">
        {/* The map wipes in from the left as it scrolls into view. The outer box is what's
            watched: a fully clipped element never counts as visible, so it can't watch itself. */}
        <motion.div initial={reduce ? false : "hidden"} whileInView="shown" viewport={{ once: true, amount: 0.3 }}>
          <motion.div
            className="relative aspect-[609/304] min-h-[240px] w-full overflow-hidden bg-surface"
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

        <Reveal delay={0.25} className="flex flex-col items-start">
          <p className="text-xl leading-8 text-slate">{dict.label}</p>
          <h3 className="mt-2 font-bold text-[26px] leading-[1.35] text-ink md:text-3xl md:leading-[42px]">{dict.name}</h3>
          <address className="mt-6 text-lg not-italic leading-8 text-ink md:text-xl">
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
            className="group mt-8 inline-flex min-h-[50px] items-center gap-5 rounded-sm bg-brand-600 px-[22px] font-bold text-xl text-white transition-[translate,box-shadow,background-color] hover:-translate-y-0.5 hover:bg-[#05347c] hover:shadow-[0_10px_24px_-8px_rgba(8,42,89,0.45)]"
          >
            {dict.button}
            <Image
              src="/icons/arrow-up-right-white-24.svg"
              alt=""
              width={24}
              height={24}
              unoptimized
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
