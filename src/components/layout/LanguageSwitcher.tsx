"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { LOCALE_COOKIE, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";

type LanguageSwitcherProps = {
  lang: Locale;
  dict: Dictionary["language"];
  /** "bar" sits in the desktop navbar, "menu" in the mobile drawer. */
  variant?: "bar" | "menu";
};

const ONE_YEAR = 60 * 60 * 24 * 365;

/** Remembers the choice so src/proxy.ts sends "/" to the same language next time. */
function saveLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
}

/** EN / ID dropdown. Saves the choice in a cookie and swaps the locale prefix in the URL. */
export function LanguageSwitcher({ lang, dict, variant = "bar" }: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const listId = useId();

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

  const choose = (next: Locale) => {
    setOpen(false);
    saveLocale(next);
    if (next === lang) return;
    const rest = pathname.replace(/^\/(en|id)(?=\/|$)/, "");
    router.push(`/${next}${rest}${window.location.hash}`);
  };

  const menu = variant === "menu";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={dict.current}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-3 rounded-xs px-3 py-4 font-black text-base leading-[1.2] text-white"
      >
        <span className="link-underline">{lang.toUpperCase()}</span>
        <Image
          src="/icons/chevron-white.svg"
          alt=""
          width={24}
          height={24}
          unoptimized
          className={`transition-transform ${open ? "-rotate-90" : "rotate-90"}`}
        />
      </button>

      <ul
        id={listId}
        aria-label={dict.label}
        hidden={!open}
        className={`absolute z-10 min-w-[200px] overflow-hidden rounded-md bg-white py-2 shadow-menu ${
          menu ? "left-0 top-full" : "right-0 top-full"
        }`}
      >
        {locales.map((l) => (
          <li key={l}>
            <button
              type="button"
              lang={l}
              onClick={() => choose(l)}
              aria-current={l === lang ? "true" : undefined}
              className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-base transition-colors hover:bg-surface ${
                l === lang ? "font-bold text-brand-700" : "text-ink"
              }`}
            >
              <span className="w-6 font-black text-brand-600">{l.toUpperCase()}</span>
              <span className="link-underline">{dict[l]}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
