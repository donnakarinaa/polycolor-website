import Image from "next/image";
import { AppLink as Link } from "@/components/ui/AppLink";
import { Reveal } from "@/components/motion/Reveal";
import { localeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { routes } from "@/lib/site";

type CtaProps = {
  lang: Locale;
  dict: Dictionary["cta"];
  /** Where the button goes. Defaults to the Contact Us page; the Contact page itself points it at its form. */
  href?: string;
};

export function Cta({ lang, dict, href }: CtaProps) {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-(image:--gradient-cta)">
      <div
        aria-hidden
        className="pointer-events-none absolute -z-10 h-[913px] w-[1030px] left-[calc(50%-186px)] top-[-285px] max-md:left-[10%] max-md:top-[-120px]"
      >
        <Image src="/images/cta-supergraphic.png" alt="" fill sizes="1030px" className="object-cover opacity-50" />
      </div>

      <Reveal className="mx-auto flex max-w-frame flex-col items-start gap-10 px-5 py-20 md:flex-row md:items-center md:justify-between md:px-10 lg:h-[372px] lg:px-20 lg:py-0">
        <div className="flex max-w-[1027px] flex-col gap-4 font-bold">
          <p className="text-base text-cyan">{dict.eyebrow}</p>
          <h2 id="cta-title" className="text-[28px] leading-9 text-white md:text-4xl md:leading-12 lg:text-5xl lg:leading-[58px]">
            {dict.headlineLine1}
            <br />
            {dict.headlineLine2}
          </h2>
        </div>
        <Link
          href={href ?? localeHref(lang, routes.contact)}
          className="group flex h-[50px] shrink-0 items-center gap-3 rounded-sm bg-white px-[22px] font-inter font-semibold text-lg text-brand-600 transition-[translate,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(8,42,89,0.45)]"
        >
          {dict.button}
          <Image
            src="/icons/arrow-up-right-22.svg"
            alt=""
            width={22}
            height={22}
            unoptimized
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </Reveal>
    </section>
  );
}
