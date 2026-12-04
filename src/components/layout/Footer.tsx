import Image from "next/image";
import Link from "next/link";
import { links } from "@/lib/site";

const columns = [
  {
    title: "EXPLORE",
    items: [
      { label: "Homepage", href: links.home },
      { label: "About Us", href: links.about },
      { label: "Careers", href: links.careers },
    ],
  },
  {
    title: "PRODUCTS",
    items: [
      { label: "Polymaster", href: links.polymaster },
      { label: "Polydry", href: links.polydry },
      { label: "Polyadd", href: links.polyadd },
    ],
  },
];

const socials = [
  { label: "WhatsApp", href: links.whatsapp, icon: "/icons/whatsapp.svg", w: 42, h: 42 },
  { label: "WeChat", href: links.wechat, icon: "/icons/wechat.svg", w: 42, h: 42 },
  { label: "Email", href: links.email, icon: "/icons/email.svg", w: 34.1562, h: 26.2812 },
];

export function Footer() {
  return (
    <footer className="bg-footer font-inter">
      <div className="mx-auto flex max-w-frame flex-col gap-11 px-5 pb-7 pt-[54px] md:px-10 lg:px-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:flex lg:items-start lg:justify-between lg:gap-0">
          <div className="flex w-full max-w-[300px] flex-col gap-3.5">
            <Link href={links.home} aria-label="Polycolor home" className="relative block h-[122px] w-[183px] overflow-hidden">
              <span className="absolute left-[-9.89%] top-[0.68%] h-full w-[119.24%]">
                <Image src="/images/logo-full.png" alt="Polycolor" fill sizes="218px" />
              </span>
            </Link>
            <p className="text-base leading-[1.65] text-footer-text">Integrity, Honesty, and Reliability.</p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title.toLowerCase()} className="flex flex-col gap-4 lg:w-[220px]">
              <h2 className="font-semibold text-sm leading-normal text-cyan">{col.title}</h2>
              <ul className="flex flex-col gap-4">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-base leading-normal text-white transition-colors hover:text-cyan"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="flex w-full max-w-[300px] flex-col gap-4">
            <h2 className="font-semibold text-sm leading-normal text-cyan">GET IN TOUCH</h2>
            <ul className="flex items-center gap-4">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    className="flex size-[42px] items-center justify-center rounded-md transition-[opacity,translate] hover:-translate-y-0.5 hover:opacity-80"
                  >
                    <Image src={s.icon} alt="" width={s.w} height={s.h} unoptimized />
                  </a>
                </li>
              ))}
            </ul>
            <address className="text-base not-italic leading-[1.65] text-footer-text">
              Jl. Jababeka XVII A Blok. V No. 83B
              <br />
              Cikarang Industrial State, Karangbaru,
              <br />
              Cikarang Utara, Kab. Bekasi, Jawa Barat
              <br />
              17832
              <br />
              <br />
              Phone +62 21 8984 0297
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/13 pt-[22px] text-xs text-footer-muted sm:flex-row sm:justify-between">
          <p>© POLYCOLOR. All rights reserved.</p>
          <p>Coloring possibilities.</p>
        </div>
      </div>
    </footer>
  );
}
