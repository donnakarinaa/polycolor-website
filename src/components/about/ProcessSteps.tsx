"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { format, type Dictionary } from "@/i18n/getDictionary";

/** Artwork for each step (public/images/process), sized as in Figma, and the angle of its number gradient. */
const artwork = [
  { width: 98, height: 62, angle: 246.27 },
  { width: 83, height: 74, angle: 242.85, crop: { width: "106.57%", height: "112.16%", left: "-6.3%", top: "-12.16%" } },
  { width: 78, height: 74, angle: 242.85, crop: { width: "114.15%", height: "100%", left: "-9%", top: "0" } },
  { width: 69, height: 73, angle: 241.75 },
  { width: 72, height: 73, angle: 242.3 },
  { width: 76, height: 73, angle: 242.3 },
  { width: 74, height: 73, angle: 243.97 },
];

/** Time each step stays open while the steps play on their own. */
const AUTOPLAY_DELAY = 5_000;

function StepArtwork({ index }: { index: number }) {
  const art = artwork[index];
  return (
    <div aria-hidden className="relative shrink-0 overflow-hidden" style={{ width: art.width, height: art.height }}>
      <Image
        src={`/images/process/step-${index + 1}.png`}
        alt=""
        width={art.width * 2}
        height={art.height * 2}
        unoptimized
        className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
        style={art.crop}
      />
    </div>
  );
}

/**
 * 7-step New Color Development Process (Figma "development_process").
 * One step is open at a time; the visitor clicks a numbered rail to reveal
 * that step's details. Desktop (container 850px and up): gradient rails that
 * widen into a white card. Narrower: a stack of gradient bars that open like
 * an accordion. Arrow keys, Home and End move between steps.
 * While the steps are on screen the next one opens every 5 seconds (held while
 * the mouse is over them); once the visitor clicks a step, autoplay stops for good.
 * With reduced motion it does not autoplay.
 */
export function ProcessSteps({ id, dict }: { id: string; dict: Dictionary["aboutPage"]["process"] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const list = useRef<HTMLOListElement>(null);
  const base = useId();
  const count = dict.steps.length;

  // Reduced motion: no autoplay.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (query.matches) setPlaying(false);
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Only count down while the steps are on screen, so visitors arrive on step 01.
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const running = playing && inView && !hovered;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setActive((a) => (a + 1) % count), AUTOPLAY_DELAY);
    return () => window.clearTimeout(timer);
  }, [running, active, count]);

  /** A manual choice: open this step and stop autoplay. */
  function select(index: number) {
    setPlaying(false);
    setActive(index);
  }

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next =
      event.key === "ArrowLeft" || event.key === "ArrowUp" ? (index + count - 1) % count
      : event.key === "ArrowRight" || event.key === "ArrowDown" ? (index + 1) % count
      : event.key === "Home" ? 0
      : event.key === "End" ? count - 1
      : null;
    if (next === null) return;
    event.preventDefault();
    buttons.current[next]?.focus();
  }

  return (
    <section id={id} data-anchor aria-labelledby={`${id}-title`} className="px-5 py-16 md:px-8 lg:py-[100px]">
      <div className="mx-auto flex w-full max-w-frame flex-col gap-9 lg:gap-[60px] lg:px-12">
        <Reveal>
          <SectionHeading id={`${id}-title`} title={dict.title} subtitle={dict.subtitle} />
        </Reveal>

        <Reveal className="@container w-full">
          <ol
            ref={list}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setHovered(true);
            }}
            onPointerLeave={() => setHovered(false)}
            className="flex flex-col gap-2 [--gap:8px] [--inset:20px] [--number-top:12px] @min-[850px]:flex-row @min-[850px]:[--inset:clamp(24px,3.125cqw,40px)] @min-[850px]:[--number-top:40px] @min-[850px]:[--rail:clamp(52px,5.84cqw,74.833px)] @min-[850px]:[--panel:calc(100cqw-6*var(--rail)-6*var(--gap))]"
          >
            {dict.steps.map((step, index) => {
              const open = active === index;
              const number = String(index + 1).padStart(2, "0");
              const buttonId = `${base}-step-${number}`;
              const panelId = `${base}-panel-${number}`;

              return (
                <li
                  key={step.title}
                  data-open={open}
                  style={{ "--number-angle": `${artwork[index].angle}deg` } as CSSProperties}
                  className="group relative isolate grid min-h-12 min-w-0 grid-rows-[0fr] rounded-[10px] transition-[grid-template-rows,flex-basis] duration-500 ease-brand data-[open=true]:grid-rows-[1fr] @min-[850px]:min-h-[350px] @min-[850px]:shrink-0 @min-[850px]:grow-0 @min-[850px]:basis-(--rail) @min-[850px]:grid-rows-[1fr] @min-[850px]:data-[open=true]:basis-(--panel)"
                >
                  {/* Closed: brand gradient rail. Open: white card. They cross-fade. */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(105deg,#0044a2_0%,#008eff_40%,#00d2fc_72%,#00dfbb_100%)] transition-[opacity,filter] duration-300 group-hover:brightness-110 group-data-[open=true]:opacity-0 @min-[850px]:bg-(image:--gradient-process-rail)"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-[inherit] border border-[#bfbfbf] bg-[#fefefe] opacity-0 transition-opacity duration-300 group-data-[open=true]:opacity-100"
                  />

                  <button
                    id={buttonId}
                    ref={(el) => {
                      buttons.current[index] = el;
                    }}
                    type="button"
                    aria-label={format(dict.stepLabel, { number, title: step.title })}
                    aria-controls={panelId}
                    aria-expanded={open}
                    onClick={() => select(index)}
                    onKeyDown={(e) => moveFocus(e, index)}
                    className="absolute inset-x-0 top-0 z-10 h-full cursor-pointer rounded-[inherit] text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white aria-expanded:h-[54px] aria-expanded:cursor-default aria-expanded:focus-visible:outline-brand-700 @min-[850px]:aria-expanded:h-[88px]"
                  >
                    {/* Closed number: light gradient, centered on the rail */}
                    <span
                      aria-hidden
                      className="absolute left-(--inset) top-(--number-top) bg-[linear-gradient(var(--number-angle),#cceaf3_12.75%,#9febfe_52.31%,#c8e6ff_89.652%)] bg-clip-text font-bold text-[22px] leading-[1.2] text-transparent transition-[opacity,translate] duration-300 group-hover:-translate-y-0.5 group-data-[open=true]:opacity-0 @min-[850px]:left-0 @min-[850px]:w-(--rail) @min-[850px]:text-center @min-[850px]:text-[34px]"
                    >
                      {number}
                    </span>
                    {/* Open number: brand gradient on the white card */}
                    <span
                      aria-hidden
                      className="absolute left-(--inset) top-(--number-top) bg-[linear-gradient(var(--number-angle),#52b4ff_12.75%,#9febfe_52.31%,#00dfbb_89.652%)] bg-clip-text font-bold text-[22px] leading-[1.2] text-transparent opacity-0 transition-opacity duration-300 group-data-[open=true]:opacity-100 @min-[850px]:text-[34px]"
                    >
                      {number}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!open}
                    inert={!open}
                    className="relative min-h-0 overflow-hidden opacity-0 transition-opacity duration-300 group-data-[open=true]:opacity-100 group-data-[open=true]:delay-150"
                  >
                    <div className="flex flex-col items-start gap-2.5 px-(--inset) pb-6 pt-[54px] @min-[850px]:w-(--panel) @min-[850px]:pt-[calc(var(--number-top)+56px)]">
                      <div className="transition-transform duration-500 ease-brand group-data-[open=false]:translate-y-2">
                        <StepArtwork index={index} />
                      </div>
                      <h3 className="font-bold text-[22px] leading-[1.4] text-[#2094c1] [overflow-wrap:anywhere] @min-[850px]:text-3xl">
                        {step.title}
                      </h3>
                      <p className="font-helixa-book text-base leading-[1.6] text-slate @min-[850px]:text-xl">{step.body}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
