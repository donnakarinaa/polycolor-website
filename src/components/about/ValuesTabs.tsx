"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import type { Dictionary } from "@/i18n/getDictionary";

type Dict = Dictionary["aboutPage"]["values"];

const tabKeys = ["vision", "mission", "coreValues"] as const;
type TabKey = (typeof tabKeys)[number];

/** Time each tab stays up while the section rotates on its own. */
const ROTATION_DELAY = 15_000;
/** Cross-fade between panels. */
const DISSOLVE = 300;

/** Gradient text for each core value, in order. */
const valueGradients = [
  "from-[#00b5c1] to-[#00d4e2]",
  "from-[#3284c8] to-[#00cdf5]",
  "from-[#9b9b9b] to-[#cdcdcd]",
];

function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`purpose-frame relative flex min-w-0 rounded-sm forced-colors:border-[CanvasText] ${className}`}>{children}</div>;
}

function PanelContent({ tab, dict }: { tab: TabKey; dict: Dict }) {
  if (tab === "vision") {
    return (
      <div className="pt-[clamp(40px,10vw,120px)]">
        <Frame className="min-h-[220px] items-center justify-center px-6 py-8 sm:min-h-[300px] sm:px-8 sm:py-4">
          <p className="w-full max-w-[853px] text-[clamp(24px,4.1vw,42px)] leading-[1.25] text-graphite">{dict.vision}</p>
        </Frame>
      </div>
    );
  }

  if (tab === "mission") {
    return (
      <ul className="grid gap-4 pt-[clamp(32px,6vw,60px)] md:auto-rows-fr md:grid-cols-2">
        {dict.mission.map(({ title, body }, i) => (
          <li key={title} className="flex">
            <Frame className="w-full flex-col items-center justify-center gap-4 p-6 lg:gap-6 lg:px-8 lg:py-10">
              <h3 className="w-full max-w-[408px] text-2xl leading-[1.3] text-graphite">
                {dict.missionPrefix} <strong className="font-bold">{title}</strong>
                <sup aria-hidden className="ml-0.5 text-sm text-slate">
                  ({i + 1})
                </sup>
              </h3>
              <p className="w-full max-w-[408px] font-helixa-book text-lg leading-[1.6] text-graphite md:text-xl md:leading-[1.6]">
                {body}
              </p>
            </Frame>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="flex flex-col gap-8 pt-[clamp(32px,6vw,60px)]">
      <h3 className="font-black text-lg leading-[1.3] tracking-[1.2px] text-[#565656] md:text-2xl">{dict.coreValuesTitle}</h3>
      <ul className="flex flex-col gap-4 md:gap-6">
        {dict.coreValues.map((label, i) => (
          <li key={label}>
            <Frame className="min-h-[116px] items-center justify-center px-4 py-6 sm:min-h-[163px]">
              <span
                className={`bg-linear-to-r bg-clip-text text-center font-black text-[clamp(26px,6vw,48px)] leading-[1.2] tracking-[0.05em] text-transparent forced-colors:text-[CanvasText] ${valueGradients[i % valueGradients.length]}`}
              >
                {label}
              </span>
            </Frame>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Vision / Mission / Core Values tabs (Figma "vision_mission_core_value").
 * Rotates to the next tab every 15 seconds while the section is on screen,
 * holding while the pointer is over it. Once the visitor picks a tab (click,
 * keyboard or focus) rotation stops for good and the chosen tab stays put;
 * the Play button is the only way to restart it. With reduced motion the
 * section starts paused. A WAI-ARIA tablist: arrows, Home and End move.
 */
export function ValuesTabs({ id, dict }: { id: string; dict: Dict }) {
  const [view, setView] = useState({ active: 0, previous: -1 });
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const root = useRef<HTMLDivElement>(null);
  const base = useId();

  // Reduced motion: start (and stay) paused.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (query.matches) setPlaying(false);
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Only count down while the section is on screen, so visitors arrive on Vision.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const running = playing && inView && !hovered;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      setView(({ active }) => ({ active: (active + 1) % tabKeys.length, previous: active }));
    }, ROTATION_DELAY);
    return () => window.clearTimeout(timer);
  }, [running, view.active]);

  // Drop the outgoing panel once the cross-fade is done.
  useEffect(() => {
    if (view.previous < 0) return;
    const timer = window.setTimeout(() => setView((v) => ({ ...v, previous: -1 })), DISSOLVE);
    return () => window.clearTimeout(timer);
  }, [view]);

  /** A manual choice: lock on this tab and stop rotating. */
  function select(index: number) {
    setPlaying(false);
    setView((v) => (v.active === index ? v : { active: index, previous: v.active }));
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = tabKeys.length - 1;
    const next =
      event.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : event.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id={id} data-anchor aria-labelledby={`${id}-title`} className="px-5 py-16 md:px-8 lg:py-[100px]">
      <h2 id={`${id}-title`} className="sr-only">
        {dict.title}
      </h2>
      <Reveal className="mx-auto w-full max-w-about">
        <div ref={root} className="relative">
          <div className="mb-2 flex justify-end">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="flex min-h-11 items-center gap-2 rounded-sm px-3 font-bold text-sm text-brand-600 transition-colors hover:bg-surface"
            >
              <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                {playing ? <path d="M2 1h3v10H2zM7 1h3v10H7z" /> : <path d="M2 1l9 5-9 5z" />}
              </svg>
              {playing ? dict.pause : dict.play}
            </button>
          </div>

          <div
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setHovered(true);
            }}
            onPointerLeave={() => setHovered(false)}
            onFocusCapture={() => setPlaying(false)}
          >
            <div role="tablist" aria-label={dict.tabsLabel} className="grid grid-cols-3 gap-2 sm:gap-[17px]">
              {tabKeys.map((key, index) => {
                const selected = view.active === index;
                return (
                  <button
                    key={key}
                    ref={(el) => {
                      tabs.current[index] = el;
                    }}
                    id={`${base}-tab-${key}`}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls={`${base}-panel-${key}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(index)}
                    onKeyDown={(e) => onKeyDown(e, index)}
                    className="relative min-h-11 px-1 pb-[14px] font-bold text-[clamp(14px,3.5vw,36px)] leading-[1.2] text-[#bfbfbf] transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-(image:--gradient-purpose) after:opacity-0 after:transition-opacity after:duration-300 hover:text-brand-600 aria-selected:text-brand-600 aria-selected:after:opacity-100"
                  >
                    {dict.tabs[key]}
                    {/* Fills over 15 seconds while rotating; restarts whenever rotation resumes. */}
                    {selected && running && (
                      <span
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 z-10 h-0.5 origin-left bg-brand-600/70 motion-reduce:hidden"
                        style={{ animation: `purpose-progress ${ROTATION_DELAY}ms linear both` }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="relative" aria-live={playing ? "off" : "polite"}>
              {tabKeys.map((key, index) => {
                const isActive = index === view.active;
                const isLeaving = index === view.previous;
                return (
                  <div
                    key={key}
                    role="tabpanel"
                    id={`${base}-panel-${key}`}
                    aria-labelledby={`${base}-tab-${key}`}
                    aria-hidden={!isActive || undefined}
                    tabIndex={isActive ? 0 : -1}
                    hidden={!isActive && !isLeaving}
                    className={`rounded-sm focus-visible:outline-offset-4 ${
                      isLeaving
                        ? "pointer-events-none absolute inset-x-0 top-0 motion-safe:animate-[purpose-out_300ms_ease-out_both] motion-reduce:hidden"
                        : isActive && view.previous >= 0
                          ? "motion-safe:animate-[purpose-in_400ms_var(--ease-brand)_both]"
                          : ""
                    }`}
                  >
                    {(isActive || isLeaving) && <PanelContent tab={key} dict={dict} />}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
