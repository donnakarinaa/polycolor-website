import Image from "next/image";
import { AppLink as Link } from "@/components/ui/AppLink";
import { Reveal } from "@/components/motion/Reveal";
import { localeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { routes } from "@/lib/site";

/**
 * Temporary body for pages whose design isn't ready yet (About Us, Careers).
 * Keeps the nav links working and points visitors to the Contact Us page.
 */
export function ComingSoon({ lang, title, dict }: { lang: Locale; title: string; dict: Dictionary["comingSoon"] }) {
  return (
    <section aria-labelledby="coming-soon-title" className="bg-surface">
      <Reveal className="mx-auto flex min-h-[70vh] max-w-[1092px] flex-col items-start justify-center gap-6 px-5 pb-20 pt-[162px] md:px-8 md:pb-[100px] md:pt-[182px]">
        <p className="text-base uppercase text-brand-600">{dict.eyebrow}</p>
        <h1 id="coming-soon-title" className="font-bold text-[36px] leading-[1.25] text-brand-600 md:text-5xl md:leading-[58px]">
          {title}
        </h1>
        <p className="max-w-[620px] text-xl leading-[1.58] text-slate md:text-2xl md:leading-[38px]">{dict.body}</p>
        <Link
          href={localeHref(lang, routes.contact)}
          className="group mt-2 inline-flex min-h-[50px] items-center gap-1 rounded-sm bg-brand-600 px-[22px] font-bold text-xl text-white transition-[translate,box-shadow,background-color] hover:-translate-y-0.5 hover:bg-[#05347c] hover:shadow-[0_10px_24px_-8px_rgba(8,42,89,0.45)]"
        >
          {dict.cta}
          <Image
            src="/icons/arrow-up-right-white-24.svg"
            alt=""
            width={24}
            height={24}
            unoptimized
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </Reveal>
    </section>
  );
}
