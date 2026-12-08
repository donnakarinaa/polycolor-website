import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import type { Dictionary } from "@/i18n/getDictionary";
import { VideoFrame } from "./VideoFrame";

export function About({ dict }: { dict: Dictionary["about"] }) {
  return (
    <section id="about" aria-labelledby="about-title" className="px-5 py-20 md:px-8 lg:py-[120px]">
      <div className="mx-auto flex max-w-about flex-col items-center gap-10 lg:gap-[60px]">
        <Reveal className="w-full">
          <VideoFrame title={dict.videoTitle} playLabel={dict.playVideo} />
        </Reveal>

        <Reveal className="flex w-full flex-col gap-10 lg:flex-row lg:items-center lg:gap-4">
          <div className="flex w-full flex-col gap-8 lg:w-[332.5px] lg:shrink-0 lg:gap-[119px]">
            <div className="flex items-start gap-20">
              <div className="flex w-[228px] flex-col gap-1.5 text-brand-650">
                <p className="font-helixa-book text-2xl">{dict.establishedLabel}</p>
                <p className="font-bold text-4xl">{dict.establishedDate}</p>
                <p className="mt-1.5 font-helixa-book text-base text-brand-500">{dict.experience}</p>
              </div>
              <Image src="/icons/chevron-blue.svg" alt="" width={24} height={24} unoptimized className="hidden lg:block" />
            </div>

            <div className="flex items-center gap-5">
              <div className="relative h-[131px] w-[134px] overflow-hidden">
                <div className="absolute left-[-23.3%] top-0 h-full w-[146.61%]">
                  <Image src="/images/cert-iso.png" alt={dict.isoAlt} fill sizes="197px" />
                </div>
              </div>
              <div className="relative h-[131px] w-[73px]">
                <Image src="/images/cert-halal.png" alt={dict.halalAlt} fill sizes="73px" className="object-cover" />
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col gap-7 lg:max-w-[680px] lg:flex-1">
            <div className="flex flex-col gap-3">
              <h2 id="about-title" className="font-bold text-4xl text-brand-700 md:text-5xl">
                {dict.title} <span className="text-[0.75em]" aria-hidden>Ⓒ</span>
              </h2>
              <p className="text-2xl text-brand-500 md:text-3xl">
                {dict.lead}
              </p>
            </div>
            <p className="text-lg leading-[30px] text-body md:text-xl md:leading-8">
              {dict.body}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
