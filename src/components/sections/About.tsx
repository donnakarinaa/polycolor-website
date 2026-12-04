import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { VideoFrame } from "./VideoFrame";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="px-5 py-20 md:px-8 lg:py-[120px]">
      <div className="mx-auto flex max-w-about flex-col items-center gap-10 lg:gap-[60px]">
        <Reveal className="w-full">
          <VideoFrame />
        </Reveal>

        <Reveal className="flex w-full flex-col gap-10 lg:flex-row lg:items-center lg:gap-4">
          <div className="flex w-full flex-col gap-8 lg:w-[332.5px] lg:shrink-0 lg:gap-[119px]">
            <div className="flex items-start gap-20">
              <div className="flex w-[228px] flex-col gap-1.5 text-brand-650">
                <p className="font-helixa-book text-2xl">Established in</p>
                <p className="font-bold text-4xl">May 20, 2006</p>
              </div>
              <Image src="/icons/chevron-blue.svg" alt="" width={24} height={24} unoptimized className="hidden lg:block" />
            </div>

            <div className="flex items-center gap-5">
              <div className="relative h-[131px] w-[134px] overflow-hidden">
                <div className="absolute left-[-23.3%] top-0 h-full w-[146.61%]">
                  <Image src="/images/cert-iso.png" alt="ISO 9001:2015 certified" fill sizes="197px" />
                </div>
              </div>
              <div className="relative h-[131px] w-[73px]">
                <Image src="/images/cert-halal.png" alt="Halal certified" fill sizes="73px" className="object-cover" />
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col gap-7 lg:w-[680px] lg:shrink-0">
            <div className="flex flex-col gap-3">
              <h2 id="about-title" className="font-bold text-4xl text-brand-700 md:text-5xl">
                PT Polycolor Prima Perkasa <span className="text-[0.75em]">Ⓒ</span>
              </h2>
              <p className="text-2xl text-brand-500 md:text-3xl">
                Is a leading Indonesian provider of vibrant, high quality plastic colorant solutions
              </p>
            </div>
            <p className="text-lg leading-[30px] text-body md:text-xl md:leading-8">
              We specialize in high-quality plastic colorants that enhance products across diverse Indonesian
              industries. Our commitment to quality is reflected in our <br className="hidden lg:block" />
              ISO 9001:2015 and halal certification, a globally recognized standard for quality management,
              ensuring that we meet and exceed customer expectations with every product.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
