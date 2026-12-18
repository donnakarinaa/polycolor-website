import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import { WeChatPopover } from "@/components/layout/WeChatPopover";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerInView, StaggerItem } from "@/components/motion/Stagger";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { format, type Dictionary } from "@/i18n/getDictionary";
import { CONTACT_EMAIL, emailUrl, PHONE_NUMBERS, telUrl, WA_DISPLAY, WECHAT_ID, whatsappUrl } from "@/lib/contact";

type Props = { dict: Dictionary["contactPage"]["channels"]; chat: Dictionary["chat"] };

/** Icons from the Figma export (32px, brand blue). Phone uses the message icon, as in the design. */
const icons = {
  whatsapp: "/icons/channel-message.svg",
  email: "/icons/channel-mail.svg",
  wechat: "/icons/channel-wechat.svg",
  phone: "/icons/channel-message.svg",
} as const;

function Arrow({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/icons/arrow-up-right-24.svg"
      alt=""
      width={24}
      height={24}
      unoptimized
      className={`shrink-0 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 ${className}`}
    />
  );
}

const actionLink =
  "group/link relative z-10 inline-flex min-h-11 items-center gap-2 font-bold text-lg text-brand-600 lg:text-xl";
const actionLabel = "underline-offset-4 group-hover/link:underline";

function Card({
  icon,
  title,
  titleLang,
  value,
  children,
}: {
  icon: keyof typeof icons;
  title: string;
  titleLang?: string;
  value?: string;
  children: ReactNode;
}) {
  return (
    <StaggerItem as="li" className="h-full">
      <div className="group relative flex h-full min-h-[176px] flex-col items-start justify-between gap-5 rounded-sm bg-surface px-4 pb-4 pt-6 transition-[translate,box-shadow,background-color] duration-300 hover:-translate-y-1 hover:bg-[#e4f1fa] hover:shadow-card-hover lg:min-h-[269px] lg:pl-8 lg:pt-8">
        <div className="flex flex-col gap-4">
          <Image
            src={icons[icon]}
            alt=""
            width={32}
            height={32}
            unoptimized
            className="transition-transform duration-500 ease-brand group-hover:-rotate-8 group-hover:scale-110"
          />
          <div className="flex flex-col gap-1">
            <h3 lang={titleLang} className="text-2xl leading-normal text-ink lg:text-[32px]">
              {title}
            </h3>
            {/* The handle itself, readable and selectable; hidden on phones where cards sit two to a row. */}
            {value && <p className="hidden break-all text-base text-slate sm:block">{value}</p>}
          </div>
        </div>
        <div className="flex flex-col">{children}</div>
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
  return (
    <section aria-labelledby="channels-title" className="mx-auto max-w-[1092px] px-5 py-16 md:px-8 md:py-[100px]">
      <Reveal className="flex flex-col gap-3">
        <p className="text-base uppercase text-brand-600">{dict.eyebrow}</p>
        <SectionHeading id="channels-title" title={dict.title} subtitle={dict.subtitle} />
      </Reveal>

      <StaggerInView as="ul" className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Card icon="whatsapp" title={dict.whatsapp} value={WA_DISPLAY}>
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

        <Card icon="email" title={dict.email} value={CONTACT_EMAIL}>
          <a href={emailUrl} aria-label={format(dict.emailLabel, { email: CONTACT_EMAIL })} className={actionLink}>
            <span className={actionLabel}>{dict.email}</span>
            <Arrow />
          </a>
        </Card>

        <Card icon="wechat" title={dict.wechat} titleLang="zh" value={format(dict.wechatId, { id: WECHAT_ID })}>
          {/* WeChat has no web link that opens a chat, so this shows the ID with a copy button. */}
          <WeChatPopover dict={chat} placement="top" triggerClassName={actionLink}>
            <span lang="zh" className={actionLabel}>
              {dict.wechat}
            </span>
            <Arrow />
          </WeChatPopover>
        </Card>

        <Card icon="phone" title={dict.phone}>
          {/* Two separate tel: links with full-size tap targets, so either line can be called. */}
          {PHONE_NUMBERS.map((phone, i) => (
            <Fragment key={phone.tel}>
              {i > 0 && <span className="font-helixa-book text-base text-slate">{dict.or}</span>}
              <a
                href={telUrl(phone.tel)}
                aria-label={format(dict.callLabel, { number: phone.display })}
                className={`${actionLink} whitespace-nowrap max-sm:text-[15px]`}
              >
                <span className={actionLabel}>{phone.display}</span>
                <Arrow className="max-sm:hidden" />
              </a>
            </Fragment>
          ))}
        </Card>
      </StaggerInView>
    </section>
  );
}
