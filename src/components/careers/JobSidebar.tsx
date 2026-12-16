"use client";

import { useId } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import { hrEmailUrl, HR_EMAIL } from "@/lib/contact";
import { useScrollSpy } from "@/lib/useScrollSpy";

export const jobSections = ["overview", "responsibilities", "requirements", "apply"] as const;

/**
 * "ON THIS SECTION" navigation for a job posting, plus the HR contact box.
 * Sticky beside the content on desktop; on smaller screens the links become a
 * scrollable row and the HR box sits under the form (see the page layout).
 */
export function JobSectionNav({ dict }: { dict: Dictionary["jobPage"] }) {
  const active = useScrollSpy(jobSections) ?? "overview";

  return (
    <nav aria-labelledby="on-this-section" className="flex flex-col gap-4">
      <p id="on-this-section" className="font-inter font-semibold text-sm tracking-wide text-cyan">
        {dict.onThisSection}
      </p>
      <ol className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:-mx-8 md:px-8 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:border-l-2 lg:border-gray-5 lg:px-0">
        {jobSections.map((key, i) => {
          const current = active === key;
          return (
            <li key={key} className="shrink-0">
              <a
                href={`#${key}`}
                aria-current={current ? "location" : undefined}
                className={`flex items-center gap-3 whitespace-nowrap rounded-sm px-4 py-2.5 font-bold text-base transition-colors lg:-ml-0.5 lg:rounded-none lg:border-l-2 lg:py-2 ${
                  current
                    ? "bg-brand-600 text-white lg:border-brand-600 lg:bg-transparent lg:text-brand-600"
                    : "bg-surface text-slate hover:text-brand-600 lg:border-transparent lg:bg-transparent"
                }`}
              >
                <span aria-hidden className="font-inter text-xs opacity-70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {dict.sections[key]}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function HrContactBox({ dict }: { dict: Dictionary["jobPage"] }) {
  const titleId = useId();
  return (
    <aside aria-labelledby={titleId} className="flex flex-col gap-3 rounded-lg bg-(image:--gradient-cta) p-6 text-white">
      <h2 id={titleId} className="font-bold text-xl">
        {dict.hrTitle}
      </h2>
      <p className="font-helixa-book text-base leading-[1.6] text-hero-subtitle">{dict.hrBody}</p>
      <a
        href={hrEmailUrl}
        className="mt-1 flex h-11 items-center justify-center gap-2 self-start rounded-sm bg-white px-4 font-inter font-semibold text-base text-brand-600 transition-[translate] hover:-translate-y-0.5"
      >
        {dict.hrButton}
      </a>
      <p className="break-all font-inter text-sm text-hero-subtitle">{HR_EMAIL}</p>
    </aside>
  );
}
