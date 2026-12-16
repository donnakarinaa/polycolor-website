import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/getDictionary";

/**
 * 7-step New Color Development workflow. A vertical timeline on phones and
 * tablets; on desktop a single row of numbered nodes joined by a gradient line.
 */
export function ProcessSteps({ id, dict }: { id: string; dict: Dictionary["aboutPage"]["process"] }) {
  return (
    <section
      id={id}
      data-anchor
      aria-labelledby={`${id}-title`}
      className="relative isolate overflow-hidden bg-footer px-5 py-16 md:px-8 lg:py-[100px]"
    >
      <div className="mx-auto flex w-full max-w-frame flex-col gap-12 lg:gap-[72px] lg:px-12">
        <Reveal>
          <SectionHeading id={`${id}-title`} tone="light" eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle} />
        </Reveal>

        <ol className="relative grid grid-cols-1 gap-8 lg:grid-cols-7 lg:gap-5">
          {/* Connector: vertical below lg, horizontal through the node centers on lg */}
          <span
            aria-hidden
            className="absolute bottom-6 left-6 top-6 w-0.5 -translate-x-1/2 bg-(image:--gradient-header) opacity-70 lg:bottom-auto lg:left-[7%] lg:right-[7%] lg:top-6 lg:h-0.5 lg:w-auto lg:translate-x-0"
          />
          {dict.steps.map((step, i) => (
            <li key={step.title} className="relative">
              <Reveal delay={i * 0.08} className="flex gap-5 lg:flex-col lg:items-center lg:gap-5 lg:text-center">
                <span
                  aria-hidden
                  className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-cyan bg-footer font-black text-lg text-white"
                >
                  {i + 1}
                </span>
                <div className="flex flex-col gap-2 pt-2 lg:pt-0">
                  <h3 className="font-black text-lg leading-[1.3] text-white">
                    <span className="sr-only">{i + 1}. </span>
                    {step.title}
                  </h3>
                  <p className="font-helixa-book text-base leading-[1.6] text-footer-text lg:text-sm">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
