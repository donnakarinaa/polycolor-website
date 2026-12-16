import { PageHero } from "@/components/sections/PageHero";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { localeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { heroVideos } from "@/lib/media";
import { productKeys, routes, type ProductKey } from "@/lib/site";

type ProductsHeroProps = {
  lang: Locale;
  dict: Dictionary;
  /** Set on a product's own page: tabs link to the sibling pages. Unset on /products: tabs jump to sections. */
  activeProduct?: ProductKey;
};

/** Figma product hero with the POLYMASTER ( 1 ) / POLYDRY ( 2 ) / POLYADD ( 3 ) row along its bottom edge. */
export function ProductsHero({ lang, dict, activeProduct }: ProductsHeroProps) {
  const t = dict.productsPage;
  const items = productKeys.map((key) => ({
    key,
    label: dict.productNames[key].name,
    href: activeProduct ? localeHref(lang, routes[key]) : `#${key}`,
  }));

  return (
    <PageHero
      id="products-hero-title"
      eyebrow={<p>{t.heroEyebrow}</p>}
      title={t.heroTitle}
      subtitle={<p>{t.heroSubtitle}</p>}
      media={{ video: heroVideos.products }}
      bottom={
        <SectionTabs
          label={t.tabsLabel}
          items={items}
          mode={activeProduct ? "page" : "anchor"}
          activeKey={activeProduct}
        />
      }
    />
  );
}
