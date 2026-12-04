import Image from "next/image";
import type { ReactNode } from "react";
import { links } from "@/lib/site";

function Tooltip({ children }: { children: string }) {
  return (
    <span
      role="tooltip"
      className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-xs bg-charcoal px-2 py-1 font-normal text-sm leading-[1.2] text-white opacity-0 transition-[opacity,translate] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
    >
      {children}
    </span>
  );
}

function FloatLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="group relative block rounded-full transition-transform hover:-translate-y-0.5 hover:scale-105"
    >
      {children}
      <Tooltip>{label}</Tooltip>
    </a>
  );
}

/** WeChat and WhatsApp buttons pinned to the bottom-right corner. */
export function FloatingChat() {
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2 md:bottom-8 md:right-9">
      <div className="flex items-center px-1">
        <FloatLink href={links.wechat} label="Chat with us on WeChat">
          <span className="relative block size-[54px] overflow-hidden rounded-full shadow-float">
            <Image src="/icons/wechat-float-bg.svg" alt="" width={54} height={54} unoptimized className="absolute inset-0" />
            <span className="absolute left-[11.11%] right-[12.96%] top-[7px] aspect-square">
              <Image src="/images/wechat-float.png" alt="" fill sizes="41px" className="object-cover" />
            </span>
          </span>
        </FloatLink>
      </div>
      <FloatLink href={links.whatsapp} label="Chat with us on Whatsapp">
        <span className="relative block size-[59px]">
          <Image src="/images/whatsapp-float.png" alt="" fill sizes="59px" className="object-cover" />
        </span>
      </FloatLink>
    </div>
  );
}
