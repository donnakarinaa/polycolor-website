import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/getDictionary";

/** Six differentiators in a card grid: 1 column on phones, 2 on tablets, 3 on desktop. */
export function WhyPolycolor({ id, dict }: { id: string; dict: Dictionary["aboutPage"]["why"] }) {
  return (
    <section id={id} data-anchor aria-labelledby={`${id}-title`} className="px-5 py-16 md:px-8 lg:py-[100px]">
      <div className="mx-auto flex w-full max-w-frame flex-col gap-10 lg:gap-[60px] lg:px-12">
        <Reveal>
          <SectionHeading id={`${id}-title`} eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle} />
        </Reveal>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {dict.items.map((item, i) => (
            <li key={item.title} className="h-full">
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <div className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-lg bg-surface p-6 transition-[translate,box-shadow] hover:-translate-y-1 hover:shadow-card-hover md:p-8">
                  <span
                    aria-hidden
                    className="flex size-12 items-center justify-center rounded-full bg-(image:--gradient-header) font-black text-lg text-white"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-black text-xl text-ink md:text-2xl">{item.title}</h3>
                  <p className="font-helixa-book text-base leading-[1.65] text-slate">{item.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
