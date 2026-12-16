"use client";

import Image from "next/image";
import { AppLink as Link } from "@/components/ui/AppLink";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { localeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { COMPANY_PROFILE_PDF_URL, productKeys, routes } from "@/lib/site";
import { LanguageSwitcher } from "./LanguageSwitcher";

type NavbarProps = { lang: Locale; dict: Dictionary };

function CompanyProfileLink({ label, ariaLabel, className = "" }: { label: string; ariaLabel: string; className?: string }) {
  return (
    <a
      href={COMPANY_PROFILE_PDF_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`group flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-white/80 px-4 font-black text-sm leading-[1.2] text-white transition-colors hover:bg-white/15 ${className}`}
    >
      {label}
      <Image
        src="/icons/download.svg"
        alt=""
        width={20}
        height={20}
        unoptimized
        className="transition-transform group-hover:translate-y-0.5"
      />
    </a>
  );
}

function Chevron({ open = false, className = "" }: { open?: boolean; className?: string }) {
  return (
    <Image
      src="/icons/chevron-white.svg"
      alt=""
      width={24}
      height={24}
      unoptimized
      className={`transition-transform ${open ? "-rotate-90" : "rotate-90"} ${className}`}
    />
  );
}

/**
 * Desktop scroll behaviour (md and up). The bar hides when the page scrolls in
 * this direction and shows again in the other one. Mobile keeps the bar fixed.
 */
const HIDE_WHEN_SCROLLING: "up" | "down" = "up";
/** Pixels the page must move in one direction before the bar toggles (stops flicker). */
const SCROLL_THRESHOLD = 12;
/** Near the top of the page the bar always stays visible. */
const TOP_OFFSET = 82;

export function Navbar({ lang, dict }: NavbarProps) {
  const nav = dict.nav;
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const productsRef = useRef<HTMLLIElement>(null);

  const href = (path: string) => localeHref(lang, path);
  const current = (path: string) => (pathname === href(path) ? "page" : undefined);
  // Section links (Our Products, Careers) also light up on their sub-pages.
  const inSection = (path: string) =>
    pathname === href(path) ? "page" : path !== routes.home && pathname.startsWith(`${href(path)}/`) ? "true" : undefined;
  // Job postings (/careers/[job-slug]) follow the Figma header, which has no Company Profile button.
  const showCompanyProfile = !pathname.startsWith(`${href(routes.careers)}/`);

  const items = [
    // Same order as the Figma navbar.
    { key: "home", label: nav.home, path: routes.home },
    { key: "products", label: nav.products, path: routes.products, menu: true },
    { key: "about", label: nav.about, path: routes.about },
    { key: "contact", label: nav.contact, path: routes.contact },
    { key: "careers", label: nav.careers, path: routes.careers },
  ];

  const subItems = productKeys.map((key) => ({
    key,
    name: dict.productNames[key].name,
    category: dict.productNames[key].category,
    path: routes[key],
  }));

  // Escape closes any open menu; a click outside closes the products dropdown.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMobileOpen(false);
      setProductsOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!productsRef.current?.contains(e.target as Node)) setProductsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  // Show/hide on scroll for md and up. Direction changes are only counted once the
  // page has moved SCROLL_THRESHOLD px, and the bar always shows near the top.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    let lastY = window.scrollY;
    let anchorY = lastY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (!desktop.matches || y <= TOP_OFFSET) {
        setHidden(false);
        anchorY = lastY = y;
        return;
      }
      const direction = y > lastY ? "down" : y < lastY ? "up" : null;
      const previous = lastY > anchorY ? "down" : lastY < anchorY ? "up" : null;
      if (direction && previous && direction !== previous) anchorY = lastY; // direction changed
      lastY = y;
      if (Math.abs(y - anchorY) < SCROLL_THRESHOLD || !direction) return;
      setHidden(direction === HIDE_WHEN_SCROLLING);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    desktop.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      desktop.removeEventListener("change", update);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Keep the bar in view while one of its menus is open.
  const barHidden = hidden && !mobileOpen && !productsOpen;

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-(image:--gradient-header) transition-transform duration-300 ease-brand motion-reduce:transition-none ${
        barHidden ? "md:-translate-y-full" : ""
      }`}
    >
      <nav aria-label={nav.label} className="mx-auto flex max-w-frame items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link href={href(routes.home)} className="relative block h-[58px] w-[55px] shrink-0" aria-label={dict.common.homeLabel}>
          <Image src="/images/logo-mark.png" alt={dict.common.logoAlt} fill sizes="55px" preload className="object-cover" />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-6 lg:flex xl:gap-10 2xl:gap-[60px]">
          {items.map((item) =>
            item.menu ? (
              <li
                key={item.key}
                ref={productsRef}
                className="group/menu relative"
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
              >
                <div className="flex items-center gap-1">
                  <Link
                    href={href(item.path)}
                    aria-current={inSection(item.path)}
                    className="whitespace-nowrap py-2 font-black text-base leading-[1.2] text-white"
                  >
                    <span className="link-underline">{item.label}</span>
                  </Link>
                  <button
                    type="button"
                    aria-expanded={productsOpen}
                    aria-controls="products-menu"
                    aria-label={nav.productsMenuToggle}
                    onClick={() => setProductsOpen((v) => !v)}
                    className="flex size-6 items-center justify-center rounded-xs"
                  >
                    <Chevron open={productsOpen} />
                  </button>
                </div>

                {/* pt-3 bridges the gap so the pointer can travel into the panel */}
                <div
                  className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 transition-[opacity,translate,visibility] duration-200 ${
                    productsOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0"
                  }`}
                >
                  <ul
                    id="products-menu"
                    aria-label={nav.productsMenuLabel}
                    className="w-[260px] overflow-hidden rounded-md bg-white py-2 shadow-menu"
                  >
                    {subItems.map((sub) => (
                      <li key={sub.key}>
                        <Link
                          href={href(sub.path)}
                          aria-current={current(sub.path)}
                          onClick={() => setProductsOpen(false)}
                          className="flex flex-col gap-0.5 px-5 py-3 transition-colors hover:bg-surface focus-visible:bg-surface"
                        >
                          <span className="link-underline self-start font-black text-base leading-[1.2] text-brand-700">
                            {sub.name}
                          </span>
                          <span className="font-helixa-book text-sm text-slate">{sub.category}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ) : (
              <li key={item.key}>
                <Link
                  href={href(item.path)}
                  aria-current={inSection(item.path)}
                  className="whitespace-nowrap py-2 font-black text-base leading-[1.2] text-white"
                >
                  <span className="link-underline">{item.label}</span>
                </Link>
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center gap-1 lg:gap-3">
          {showCompanyProfile && (
            <CompanyProfileLink label={nav.companyProfile} ariaLabel={nav.companyProfileLabel} className="hidden lg:flex" />
          )}
          <LanguageSwitcher lang={lang} dict={dict.language} />

          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-md text-white lg:hidden"
            aria-label={mobileOpen ? nav.closeMenu : nav.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="relative block h-4 w-6" aria-hidden>
              <span
                className={`absolute left-0 top-0 h-0.5 w-6 rounded bg-white transition-transform ${
                  mobileOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-0.5 w-6 rounded bg-white transition-opacity ${mobileOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 top-[14px] h-0.5 w-6 rounded bg-white transition-transform ${
                  mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile and tablet drawer */}
      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className="max-h-[calc(100dvh-82px)] overflow-y-auto border-t border-white/15 lg:hidden"
      >
        <ul className="flex flex-col px-5 py-3 md:px-8">
          {items.map((item) =>
            item.menu ? (
              <li key={item.key}>
                <div className="flex items-center justify-between">
                  <Link
                    href={href(item.path)}
                    aria-current={current(item.path)}
                    onClick={closeMobile}
                    className="py-3 font-black text-lg leading-[1.2] text-white"
                  >
                    <span className="link-underline">{item.label}</span>
                  </Link>
                  <button
                    type="button"
                    aria-expanded={mobileProductsOpen}
                    aria-controls="mobile-products-menu"
                    aria-label={nav.productsMenuToggle}
                    onClick={() => setMobileProductsOpen((v) => !v)}
                    className="flex size-11 items-center justify-center rounded-md"
                  >
                    <Chevron open={mobileProductsOpen} />
                  </button>
                </div>
                <ul id="mobile-products-menu" hidden={!mobileProductsOpen} aria-label={nav.productsMenuLabel} className="mb-2 border-l-2 border-white/30 pl-4">
                  {subItems.map((sub) => (
                    <li key={sub.key}>
                      <Link
                        href={href(sub.path)}
                        aria-current={current(sub.path)}
                        onClick={closeMobile}
                        className="flex items-baseline gap-2 py-2.5 text-white"
                      >
                        <span className="link-underline font-bold text-base">{sub.name}</span>
                        <span className="font-helixa-book text-sm text-white/75">{sub.category}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={item.key}>
                <Link
                  href={href(item.path)}
                  aria-current={current(item.path)}
                  onClick={closeMobile}
                  className="block py-3 font-black text-lg leading-[1.2] text-white"
                >
                  <span className="link-underline">{item.label}</span>
                </Link>
              </li>
            ),
          )}
          {showCompanyProfile && (
            <li className="pb-4 pt-3">
              <CompanyProfileLink label={nav.companyProfile} ariaLabel={nav.companyProfileLabel} className="h-11 w-full sm:w-auto" />
            </li>
          )}
        </ul>
      </div>
    </header>
  );
}
