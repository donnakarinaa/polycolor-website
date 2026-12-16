"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/getDictionary";

const tabKeys = ["vision", "mission", "coreValues"] as const;
type TabKey = (typeof tabKeys)[number];

function Card({ index, title, body }: { index: number; title: string; body: string }) {
  return (
    <li className="flex flex-col gap-3 rounded-lg border border-gray-5 bg-white p-6 md:p-7">
      <span aria-hidden className="font-black text-sm text-cyan">
        {String(index).padStart(2, "0")}
      </span>
      <h3 className="font-black text-xl text-ink md:text-2xl">{title}</h3>
      <p className="font-helixa-book text-base leading-[1.65] text-slate">{body}</p>
    </li>
  );
}

/**
 * Vision / Mission / Core Values switcher. A WAI-ARIA tablist: arrow keys,
 * Home and End move between tabs, and only the active panel is shown.
 */
export function ValuesTabs({ id, dict }: { id: string; dict: Dictionary["aboutPage"]["values"] }) {
  const [active, setActive] = useState<TabKey>("vision");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = tabKeys.length - 1;
    const next =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(tabKeys[next]);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id={id} data-anchor aria-labelledby={`${id}-title`} className="bg-surface px-5 py-16 md:px-8 lg:py-[100px]">
      <div className="mx-auto flex w-full max-w-content flex-col gap-10 lg:gap-[60px]">
        <Reveal>
          <SectionHeading id={`${id}-title`} eyebrow={dict.eyebrow} title={dict.title} />
        </Reveal>

        <Reveal className="flex flex-col gap-8 md:gap-10">
          <div
            role="tablist"
            aria-label={dict.tabsLabel}
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0"
          >
            {tabKeys.map((key, i) => {
              const selected = active === key;
              return (
                <button
                  key={key}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${base}-tab-${key}`}
                  aria-selected={selected}
                  aria-controls={`${base}-panel-${key}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(key)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`h-12 shrink-0 whitespace-nowrap rounded-sm px-5 font-black text-base transition-colors md:h-[52px] md:px-7 md:text-lg ${
                    selected ? "bg-brand-600 text-white" : "bg-white text-brand-600 hover:bg-white/60"
                  }`}
                >
                  {dict.tabs[key]}
                </button>
              );
            })}
          </div>

          {tabKeys.map((key) => (
            <div
              key={key}
              role="tabpanel"
              id={`${base}-panel-${key}`}
              aria-labelledby={`${base}-tab-${key}`}
              hidden={active !== key}
              tabIndex={0}
              className="rounded-lg"
            >
              {key === "vision" && (
                <blockquote className="relative overflow-hidden rounded-lg bg-(image:--gradient-cta) px-6 py-10 md:px-12 md:py-16">
                  <p className="max-w-[820px] font-bold text-2xl leading-[1.4] text-white md:text-4xl md:leading-[1.35]">
                    {dict.vision}
                  </p>
                </blockquote>
              )}
              {key === "mission" && (
                <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
                  {dict.mission.map((item, i) => (
                    <Card key={item.title} index={i + 1} title={item.title} body={item.body} />
                  ))}
                </ul>
              )}
              {key === "coreValues" && (
                <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
                  {dict.coreValues.map((item, i) => (
                    <Card key={item.title} index={i + 1} title={item.title} body={item.body} />
                  ))}
                </ul>
              )}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
