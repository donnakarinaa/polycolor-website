import Image from "next/image";
import { AppLink as Link } from "@/components/ui/AppLink";
import type { Dictionary } from "@/i18n/getDictionary";
import { localeHref, type Locale } from "@/i18n/config";
import { emailUrl, PHONE_NUMBERS, telUrl, whatsappUrl } from "@/lib/contact";
import { routes } from "@/lib/site";
import { WeChatPopover } from "./WeChatPopover";

const iconLink =
  "flex size-[42px] items-center justify-center rounded-md transition-[opacity,translate] hover:-translate-y-0.5 hover:opacity-80";

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.footer;
  const href = (path: string) => localeHref(lang, path);

  const columns = [
    {
      id: "footer-explore",
      title: t.explore,
      items: [
        { label: t.homepage, href: href(routes.home) },
        { label: t.about, href: href(routes.about) },
        { label: t.careers, href: href(routes.careers) },
      ],
    },
    {
      id: "footer-products",
      title: t.products,
      items: (["polymaster", "polydry", "polyadd"] as const).map((key) => ({
        label: dict.productNames[key].name,
        href: href(routes[key]),
      })),
    },
  ];

  return (
    <footer className="bg-footer font-inter">
      <div className="mx-auto flex max-w-frame flex-col gap-11 px-5 pb-7 pt-[54px] md:px-10 lg:px-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:flex lg:items-start lg:justify-between lg:gap-6">
          <div className="flex w-full max-w-[300px] flex-col gap-3.5">
            <Link href={href(routes.home)} aria-label={dict.common.homeLabel} className="relative block h-[122px] w-[183px] overflow-hidden">
              <span className="absolute left-[-9.89%] top-[0.68%] h-full w-[119.24%]">
                <Image src="/images/logo-full.png" alt={dict.common.logoAlt} fill sizes="218px" />
              </span>
            </Link>
            <p className="text-base leading-[1.65] text-footer-text">{t.tagline}</p>
          </div>

          {columns.map((col) => (
            <nav key={col.id} aria-labelledby={col.id} className="flex flex-col gap-4 lg:w-[220px]">
              <h2 id={col.id} className="font-semibold text-sm leading-normal text-cyan">
                {col.title}
              </h2>
              <ul className="flex flex-col gap-4">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-base leading-normal text-white transition-colors hover:text-cyan">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="flex w-full max-w-[300px] flex-col gap-4">
            <h2 className="font-semibold text-sm leading-normal text-cyan">{t.getInTouch}</h2>
            <ul className="flex items-center gap-4">
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={dict.chat.whatsapp} className={iconLink}>
                  <Image src="/icons/whatsapp.svg" alt="" width={42} height={42} unoptimized />
                </a>
              </li>
              <li>
                <WeChatPopover dict={dict.chat} placement="top" triggerClassName={iconLink}>
                  <Image src="/icons/wechat.svg" alt="" width={42} height={42} unoptimized />
                </WeChatPopover>
              </li>
              <li>
                <a href={emailUrl} aria-label={t.email} className={iconLink}>
                  <Image src="/icons/email.svg" alt="" width={34.1562} height={26.2812} unoptimized />
                </a>
              </li>
            </ul>
            <address className="text-base not-italic leading-[1.65] text-footer-text">
              PT Polycolor Prima Perkasa
              <br />
              Jl. Jababeka XVII A Blok V No. 83 B
              <br />
              Cikarang Industrial Estate, Bekasi 17832
              <br />
              <br />
              {t.phone}{" "}
              {PHONE_NUMBERS.map((phone, i) => (
                <span key={phone.tel}>
                  {i > 0 && " / "}
                  <a href={telUrl(phone.tel)} className="whitespace-nowrap transition-colors hover:text-cyan">
                    {i === 0 ? phone.display : phone.display.slice(-4)}
                  </a>
                </span>
              ))}
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/13 pt-[22px] text-xs text-footer-muted sm:flex-row sm:justify-between">
          <p>{t.copyright}</p>
          <p>{t.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
