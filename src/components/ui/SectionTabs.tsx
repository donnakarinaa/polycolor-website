"use client";

import { AppLink as Link } from "@/components/ui/AppLink";
import { useScrollSpy } from "@/lib/useScrollSpy";

export type SectionTab = {
  key: string;
  label: string;
  /** A page path ("/en/products/polydry") or an in-page anchor ("#polydry"). */
  href: string;
};

type SectionTabsProps = {
  items: SectionTab[];
  label: string;
  /**
   * "page": tabs are links to sibling pages and `activeKey` is the current one.
   * "anchor": tabs jump to sections on this page and follow the scroll position.
   */
  mode: "page" | "anchor";
  activeKey?: string;
  /** Uppercase labels (Products) or as written (About Us). Defaults to uppercase. */
  uppercase?: boolean;
  className?: string;
};

/**
 * Figma "Our Products Menu": numbered, uppercase labels spread across the
 * bottom of the hero. White Helixa Black for the current item, muted Regular
 * for the rest. Scrolls sideways on narrow screens.
 */
export function SectionTabs({ items, label, mode, activeKey, uppercase = true, className = "" }: SectionTabsProps) {
  const spied = useScrollSpy(
    items.map((i) => i.key),
    mode === "anchor",
  );
  const current = mode === "anchor" ? spied : activeKey;

  return (
    <nav aria-label={label} className={`no-scrollbar -mx-5 overflow-x-auto px-5 mask-r-from-85% md:-mx-8 md:px-8 lg:mask-none ${className}`}>
      <ul className="flex w-full min-w-max items-start justify-between gap-8 md:gap-12">
        {items.map((item, i) => {
          const active = current === item.key;
          return (
            <li key={item.key}>
              <Link
                href={item.href}
                aria-current={active ? (mode === "page" ? "page" : "location") : undefined}
                className={`group flex items-start gap-0.5 leading-normal transition-colors ${uppercase ? "uppercase" : ""} ${
                  active ? "font-black text-hero-text" : "font-normal text-slate hover:text-hero-text/85"
                }`}
              >
                <span className="text-xl md:text-2xl lg:text-[28px]">{item.label}</span>
                <span aria-hidden className="whitespace-pre text-sm md:text-base lg:text-xl">
                  ( {i + 1} )
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
