"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import { WECHAT_ID } from "@/lib/contact";

type WeChatPopoverProps = {
  dict: Dictionary["chat"];
  /** The icon shown inside the trigger button. */
  children: ReactNode;
  triggerClassName?: string;
  /** Where the card opens relative to the trigger. */
  placement?: "left" | "top";
};

/**
 * WeChat has no web link that opens a chat, so the button shows the
 * WeChat ID with a copy button instead.
 */
export function WeChatPopover({ dict, children, triggerClassName = "", placement = "left" }: WeChatPopoverProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const titleId = useId();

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

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(WECHAT_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the ID stays visible and selectable.
    }
  };

  const position =
    placement === "left" ? "right-full top-1/2 mr-3 -translate-y-1/2" : "bottom-full left-0 mb-3";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={dict.wechat}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={triggerClassName}
      >
        {children}
      </button>

      <div
        id={panelId}
        role="dialog"
        aria-labelledby={titleId}
        hidden={!open}
        className={`absolute z-50 w-[248px] rounded-md bg-white p-4 text-left font-inter shadow-menu ${position}`}
      >
        <p id={titleId} className="font-semibold text-sm text-ink">
          {dict.wechatIdLabel}
        </p>
        <p className="mt-2 select-all break-all rounded-xs bg-surface px-3 py-2 font-semibold text-base text-brand-600">
          {WECHAT_ID}
        </p>
        <p className="mt-2 text-xs leading-[1.5] text-slate">{dict.wechatHint}</p>
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={copy}
            className="h-9 rounded-sm bg-brand-600 px-3 font-semibold text-sm text-white transition-colors hover:bg-brand-700"
          >
            <span aria-live="polite">{copied ? dict.copied : dict.copy}</span>
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="h-9 rounded-sm px-3 font-semibold text-sm text-brand-600 transition-colors hover:bg-surface"
          >
            {dict.close}
          </button>
        </div>
      </div>
    </div>
  );
}
