import Image from "next/image";
import type { ReactNode } from "react";
import { WeChatPopover } from "@/components/layout/WeChatPopover";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerInView, StaggerItem } from "@/components/motion/Stagger";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { format, type Dictionary } from "@/i18n/getDictionary";
import { CONTACT_EMAIL, emailUrl, PHONE_NUMBERS, telUrl, WA_DISPLAY, WECHAT_ID, whatsappUrl } from "@/lib/contact";
import { CopyButton } from "./CopyButton";

type Props = { dict: Dictionary["contactPage"]["channels"]; chat: Dictionary["chat"] };

const icon = {
  whatsapp: (
    <path d="M12 3.75a8.25 8.25 0 0 0-7.2 12.3L3.75 20.25l4.3-1.05A8.25 8.25 0 1 0 12 3.75Z" />
  ),
  email: (
    <>
      <rect x="3.25" y="5.25" width="17.5" height="13.5" rx="1.75" />
      <path d="m3.75 6.5 8.25 6.5 8.25-6.5" />
    </>
  ),
  wechat: (
    <>
      <path d="M3.25 4.25h11.5v8.5H8.5l-3.25 2.75v-2.75h-2Z" />
      <path d="M17.75 8.75h3v8.5h-2V20l-3.25-2.75h-5.25v-2" />
    </>
  ),
  phone: (
    <path d="M20.25 16.4v2.6a1.75 1.75 0 0 1-1.9 1.75 17.3 17.3 0 0 1-7.55-2.7 17 17 0 0 1-5.25-5.25A17.3 17.3 0 0 1 2.85 5.15 1.75 1.75 0 0 1 4.6 3.25h2.6a1.75 1.75 0 0 1 1.75 1.5c.1.85.33 1.67.63 2.45a1.75 1.75 0 0 1-.4 1.85L8.1 10.15a14 14 0 0 0 5.25 5.25l1.1-1.1a1.75 1.75 0 0 1 1.85-.4c.78.3 1.6.52 2.45.63a1.75 1.75 0 0 1 1.5 1.77Z" />
  ),
};

function CardIcon({ name }: { name: keyof typeof icon }) {
  return (
    <svg
      aria-hidden
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-brand-500 transition-transform duration-500 ease-brand group-hover:-rotate-8 group-hover:scale-115"
    >
      {icon[name]}
    </svg>
  );
}

function Arrow() {
  return (
    <Image
      src="/icons/arrow-up-right-18.svg"
      alt=""
      width={18}
      height={18}
      unoptimized
      className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
    />
  );
}

const actionLink = "group/link inline-flex min-h-11 items-center gap-2 text-lg text-brand-600 transition-colors hover:text-brand-700";
const actionLabel = "underline-offset-4 group-hover/link:underline";

function Card({
  iconName,
  title,
  value,
  children,
}: {
  iconName: keyof typeof icon;
  title: string;
  value?: ReactNode;
  children: ReactNode;
}) {
  return (
    <StaggerItem as="li" className="h-full">
      <div className="group relative flex h-full min-h-[220px] flex-col rounded-sm bg-surface p-7 transition-[translate,box-shadow,background-color] duration-300 hover:-translate-y-1 hover:bg-[#e9f2fa] hover:shadow-card-hover sm:p-8 lg:min-h-[267px]">
        <CardIcon name={iconName} />
        <h3 className="mt-5 text-3xl text-ink">{title}</h3>
        {value && <p className="mt-1.5 break-words text-base text-slate">{value}</p>}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 pt-6">{children}</div>
        {/* Brand gradient bar that grows along the bottom edge on hover. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 rounded-b-sm bg-(image:--gradient-header) transition-transform duration-500 ease-brand group-hover:scale-x-100"
        />
      </div>
    </StaggerItem>
  );
}

/** "Prefer a conversation?" section: four channel cards (WhatsApp, Email, WeChat, Phone). */
export function ChannelCards({ dict, chat }: Props) {
  const copy = (value: string) => ({
    value,
    label: dict.copy,
    copiedLabel: dict.copied,
    ariaLabel: format(dict.copyLabel, { value }),
  });

  return (
    <section aria-labelledby="channels-title" className="mx-auto max-w-about px-5 py-20 md:px-10 lg:box-content lg:py-[100px]">
      <Reveal className="flex flex-col gap-3">
        <p className="text-sm uppercase text-brand-600">{dict.eyebrow}</p>
        <SectionHeading id="channels-title" title={dict.title} subtitle={dict.subtitle} />
      </Reveal>

      <StaggerInView as="ul" className="mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        <Card iconName="whatsapp" title={dict.whatsapp} value={WA_DISPLAY}>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={format(dict.whatsappLabel, { number: WA_DISPLAY })}
            className={actionLink}
          >
            <span className={actionLabel}>{dict.whatsapp}</span>
            <Arrow />
          </a>
        </Card>

        <Card iconName="email" title={dict.email} value={CONTACT_EMAIL}>
          <a href={emailUrl} aria-label={format(dict.emailLabel, { email: CONTACT_EMAIL })} className={actionLink}>
            <span className={actionLabel}>{dict.email}</span>
            <Arrow />
          </a>
          <CopyButton {...copy(CONTACT_EMAIL)} className="-mr-2.5" />
        </Card>

        <Card iconName="wechat" title={dict.wechat} value={format(dict.wechatId, { id: WECHAT_ID })}>
          <WeChatPopover dict={chat} placement="top" triggerClassName={actionLink}>
            <span lang="zh" className={actionLabel}>
              {dict.wechat}
            </span>
            <Arrow />
          </WeChatPopover>
          <CopyButton {...copy(WECHAT_ID)} className="-mr-2.5" />
        </Card>

        <Card iconName="phone" title={dict.phone}>
          {/* Two separate tel: links with full-size tap targets, so either line can be called or copied. */}
          <ul className="flex flex-col">
            {PHONE_NUMBERS.map((phone) => (
              <li key={phone.tel}>
                <a href={telUrl(phone.tel)} aria-label={format(dict.callLabel, { number: phone.display })} className={`${actionLink} whitespace-nowrap`}>
                  <span className={actionLabel}>{phone.display}</span>
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </Card>
      </StaggerInView>
    </section>
  );
}
