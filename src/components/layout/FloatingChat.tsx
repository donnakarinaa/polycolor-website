"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import { whatsappUrl } from "@/lib/contact";
import { WeChatPopover } from "./WeChatPopover";

function Tooltip({ children }: { children: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-xs bg-charcoal px-2 py-1 font-normal text-sm leading-[1.2] text-white opacity-0 transition-[opacity,translate] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
    >
      {children}
    </span>
  );
}

/**
 * Figma "contact us" widget pinned to the bottom-right corner: a dark chat
 * bubble that reveals the WeChat and WhatsApp buttons above it on hover
 * (or on tap / keyboard, since touch screens have no hover).
 */
export function FloatingChat({ dict }: { dict: Dictionary["chat"] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Hidden buttons fade and slide down into the bubble; 300ms ease-in, as in the Figma prototype.
  const reveal = `transition-[opacity,translate,visibility] duration-300 ease-in ${
    open ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"
  }`;

  return (
    <div
      ref={ref}
      className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3 md:bottom-8 md:right-9"
      // Hover opens it for mouse and pen; touch uses the tap toggle on the bubble instead.
      onPointerEnter={(e) => e.pointerType !== "touch" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType !== "touch" && setOpen(false)}
    >
      <div id="chat-channels" className={`flex flex-col items-center gap-3 ${reveal}`}>
        <WeChatPopover
          dict={dict}
          triggerClassName="group relative block rounded-full transition-transform hover:-translate-y-0.5 hover:scale-105"
        >
          <span className="relative block size-[54px] overflow-hidden rounded-full shadow-float">
            <Image src="/icons/wechat-float-bg.svg" alt="" width={54} height={54} unoptimized className="absolute inset-0" />
            <span className="absolute left-[11.11%] right-[12.96%] top-[7px] aspect-square">
              <Image src="/images/wechat-float.png" alt="" fill sizes="41px" className="object-cover" />
            </span>
          </span>
          <Tooltip>{dict.wechat}</Tooltip>
        </WeChatPopover>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={dict.whatsapp}
          className="group relative block rounded-full transition-transform hover:-translate-y-0.5 hover:scale-105"
        >
          <span className="relative block h-[60.125px] w-[60px]">
            <Image src="/images/whatsapp-float.png" alt="" fill sizes="60px" className="object-cover" />
          </span>
          <Tooltip>{dict.whatsapp}</Tooltip>
        </a>
      </div>

      <button
        type="button"
        aria-label={dict.contactUs}
        aria-expanded={open}
        aria-controls="chat-channels"
        onClick={() => setOpen((v) => !v)}
        className="relative block size-[60px] rounded-full transition-transform hover:scale-105"
      >
        {/* The SVG includes its drop shadow, so it overhangs the 60px button as in Figma. */}
        <span className="absolute inset-[-11.67%_-18.33%_-25%_-18.33%]">
          <Image src="/icons/contact-bubble.svg" alt="" width={82} height={82} unoptimized className="block size-full max-w-none" />
        </span>
      </button>
    </div>
  );
}
