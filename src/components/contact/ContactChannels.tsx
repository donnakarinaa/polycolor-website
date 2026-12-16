import Image from "next/image";
import { WeChatPopover } from "@/components/layout/WeChatPopover";
import type { Dictionary } from "@/i18n/getDictionary";
import { CONTACT_EMAIL, emailUrl, MAPS_URL, PHONE_NUMBERS, telUrl, whatsappUrl } from "@/lib/contact";

const channelClass =
  "group flex w-full items-center gap-4 rounded-md border border-[#c9d6e3] bg-white px-4 py-3 text-left transition-[border-color,translate,box-shadow] hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-card-hover";

function ChannelText({ title, detail }: { title: string; detail: string }) {
  return (
    <span className="flex min-w-0 flex-1 flex-col">
      <span className="font-black text-lg text-ink">{title}</span>
      <span className="truncate font-inter text-sm text-slate">{detail}</span>
    </span>
  );
}

/** WhatsApp, Email and WeChat buttons, then the factory address and phone numbers. */
export function ContactChannels({ dict, chat }: { dict: Dictionary["contactPage"]; chat: Dictionary["chat"] }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-5 rounded-lg bg-surface p-6 md:p-8">
        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-2xl text-brand-600">{dict.channelsTitle}</h3>
          <p className="font-helixa-book text-base text-slate">{dict.channelsIntro}</p>
        </div>
        <ul className="flex flex-col gap-3">
          <li>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={chat.whatsapp} className={channelClass}>
              <Image src="/icons/whatsapp.svg" alt="" width={42} height={42} unoptimized className="rounded-md bg-footer" />
              <ChannelText title={dict.whatsapp} detail={chat.whatsapp} />
            </a>
          </li>
          <li>
            <a href={emailUrl} className={channelClass}>
              <span className="flex size-[42px] items-center justify-center rounded-md bg-footer">
                <Image src="/icons/email.svg" alt="" width={26} height={20} unoptimized />
              </span>
              <ChannelText title={dict.email} detail={CONTACT_EMAIL} />
            </a>
          </li>
          <li>
            <WeChatPopover dict={chat} placement="top" triggerClassName={channelClass}>
              <Image src="/icons/wechat.svg" alt="" width={42} height={42} unoptimized className="rounded-md bg-footer" />
              <ChannelText title={dict.wechat} detail={chat.wechatIdLabel} />
            </WeChatPopover>
          </li>
        </ul>
      </div>

      <div className="flex flex-col gap-4 rounded-lg border border-gray-5 p-6 md:p-8">
        <h3 className="font-bold text-2xl text-brand-600">{dict.addressTitle}</h3>
        <address className="font-helixa-book text-base not-italic leading-[1.65] text-slate">
          <strong className="font-bold text-ink">PT Polycolor Prima Perkasa</strong>
          <br />
          Jl. Jababeka XVII A Blok V No. 83 B
          <br />
          Cikarang Industrial Estate, Bekasi 17832
        </address>
        <p className="font-helixa-book text-base text-slate">
          {dict.phoneLabel}{" "}
          {PHONE_NUMBERS.map((phone, i) => (
            <span key={phone}>
              {i > 0 && " / "}
              <a href={telUrl(phone)} className="whitespace-nowrap font-bold text-brand-600 hover:underline">
                {i === 0 ? phone : phone.slice(-4)}
              </a>
            </span>
          ))}
        </p>
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={dict.directionsLabel}
          className="group flex items-center gap-1 self-start font-bold text-lg text-brand-600"
        >
          <span className="link-underline">{dict.directions}</span>
          <Image
            src="/icons/chevron-diagonal-32.svg"
            alt=""
            width={32}
            height={32}
            unoptimized
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </div>
    </div>
  );
}
