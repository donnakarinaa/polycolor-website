"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { links } from "@/lib/site";

const navItems = [
  { label: "Home", href: links.home },
  { label: "Our Products", href: links.products, hasMenu: true },
  { label: "About Us", href: links.about },
  { label: "Contact Us", href: links.contact },
  { label: "Careers", href: links.careers },
];

function Chevron({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/icons/chevron-white.svg"
      alt=""
      width={24}
      height={24}
      unoptimized
      className={`rotate-90 transition-transform ${className}`}
    />
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-(image:--gradient-header)">
      <nav aria-label="Main" className="mx-auto flex max-w-frame items-center justify-between px-5 py-3 md:px-8">
        <Link href={links.home} className="relative block h-[58px] w-[55px] shrink-0" aria-label="Polycolor home">
          <Image src="/images/logo-mark.png" alt="Polycolor" fill sizes="55px" preload className="object-cover" />
        </Link>

        <ul className="hidden items-center gap-[60px] lg:flex">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="group flex items-center gap-1 font-black text-base leading-[1.2] text-white transition-opacity hover:opacity-80"
              >
                {item.label}
                {item.hasMenu && <Chevron />}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Language: English"
            className="flex items-center gap-3 rounded-xs px-3 py-4 font-black text-base leading-[1.2] text-white transition-opacity hover:opacity-80"
          >
            EN
            <Chevron />
          </button>

          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-md text-white lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-4 w-6" aria-hidden>
              <span
                className={`absolute left-0 top-0 h-0.5 w-6 rounded bg-white transition-transform ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-0.5 w-6 rounded bg-white transition-opacity ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 top-[14px] h-0.5 w-6 rounded bg-white transition-transform ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-white/15 lg:hidden"
      >
        <ul className="flex flex-col px-5 py-4 md:px-8">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-1 py-3 font-black text-base leading-[1.2] text-white"
              >
                {item.label}
                {item.hasMenu && <Chevron />}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
