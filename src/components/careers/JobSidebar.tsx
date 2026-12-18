"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import { hrEmailUrl, HR_EMAIL, whatsappUrl } from "@/lib/contact";
import { MOTION_EASE } from "@/lib/motion";
import { useScrollSpy } from "@/lib/useScrollSpy";

export const jobSections = ["overview", "responsibilities", "requirements", "apply"] as const;
type Section = (typeof jobSections)[number];
const isSection = (id: string): id is Section => (jobSections as readonly string[]).includes(id);

type Dict = Dictionary["jobPage"];

/**
 * Smooth-scrolls to a section and moves focus there (for keyboard and screen
 * reader users) without a second jump. Calls `done` once scrolling settles.
 */
function scrollToSection(id: Section, reduce: boolean, done: () => void) {
  const target = document.getElementById(id);
  if (!target) return done();
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
  target.focus({ preventScroll: true });

  let timer = 0;
  const finish = () => {
    window.removeEventListener("scrollend", finish);
    window.clearTimeout(timer);
    done();
  };
  window.addEventListener("scrollend", finish, { once: true });
  // Browsers without `scrollend`, or a target that is already in place.
  timer = window.setTimeout(finish, reduce ? 50 : 1200);
}

/**
 * Left column of a job posting: the "ON THIS PAGE" links and the HR card.
 * Sticky beside the content from tablet up. On phones the links are hidden and
 * the HR card moves below the content, under the application form.
 */
export function JobSidebar({ dict }: { dict: Dict }) {
  const reduce = !!useReducedMotion();
  const spied = useScrollSpy(jobSections);
  // While a click-triggered scroll runs, the clicked item stays highlighted
  // instead of the indicator flicking through every section on the way.
  const [pinned, setPinned] = useState<Section | null>(null);
  const reduceRef = useRef(reduce);
  useEffect(() => {
    reduceRef.current = reduce;
  }, [reduce]);

  const active: Section = pinned ?? (spied && isSection(spied) ? spied : "overview");

  // Handles these links and the hero's "Apply Now" / "View Details" links alike.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.("a[href^='#']");
      const id = link?.getAttribute("href")?.slice(1) ?? "";
      if (!isSection(id)) return;
      event.preventDefault();
      setPinned(id);
      scrollToSection(id, reduceRef.current, () => setPinned(null));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <aside className="order-last flex flex-col gap-7 md:sticky md:top-[106px] md:order-none">
      <nav aria-labelledby="on-this-page" className="hidden flex-col gap-4 md:flex">
        <h2 id="on-this-page" className="font-black text-xl text-brand-700">
          {dict.onThisPage}
        </h2>
        <ul className="flex flex-col">
          {jobSections.map((id) => {
            const current = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={current ? "location" : undefined}
                  className={`relative isolate flex min-h-[52px] items-center rounded-xs p-2.5 text-base leading-8 transition-colors duration-300 sm:text-xl ${
                    current ? "font-bold text-brand-700" : "text-[#71849b] hover:bg-[#c8e6ff50] hover:text-brand-600"
                  }`}
                >
                  {current && (
                    <motion.span
                      layoutId="job-section-indicator"
                      aria-hidden
                      transition={{ duration: reduce ? 0 : 0.4, ease: MOTION_EASE }}
                      className="absolute inset-0 -z-10 rounded-xs bg-[#c8e6ff80]"
                    >
                      <span className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-brand-700" />
                    </motion.span>
                  )}
                  {dict.sections[id]}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <HrCard dict={dict} />
    </aside>
  );
}

/** Figma "Questions?" card: brand blue to teal gradient, 20/32 white copy. */
function HrCard({ dict }: { dict: Dict }) {
  const link = "underline decoration-white/50 underline-offset-4 transition-[text-decoration-color] hover:decoration-white";
  return (
    <section
      aria-labelledby="hr-card-title"
      className="flex flex-col gap-2.5 rounded-md bg-[linear-gradient(90deg,#0044a2_0%,#008377_108%)] px-5 py-3.5 text-lg leading-8 text-hero-text transition-[translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-card-hover sm:text-xl"
    >
      <h2 id="hr-card-title" className="font-black">
        {dict.hrTitle}
      </h2>
      <p>
        {dict.hrBodyStart}{" "}
        <a href={hrEmailUrl} className={`break-words ${link}`}>
          {HR_EMAIL}
        </a>{" "}
        {dict.hrBodyMiddle}{" "}
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={link}>
          {dict.hrWhatsapp}
        </a>
        .
      </p>
    </section>
  );
}
