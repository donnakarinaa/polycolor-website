import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/products/ProductDetail";
import { ProductsHero } from "@/components/products/ProductsHero";
import { Cta } from "@/components/sections/Cta";
import { AppLink as Link } from "@/components/ui/AppLink";
import { hasLocale, localeHref } from "@/i18n/config";
import { format, getDictionary } from "@/i18n/getDictionary";
import { productImages } from "@/lib/media";
import { enquireHref, productKeys, routes } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/products">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = (await getDictionary(lang)).productsPage;
  return { title: t.metaTitle, description: t.metaDescription };
}

export default async function ProductsPage({ params }: PageProps<"/[lang]/products">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.productsPage;

  return (
    <>
      <ProductsHero lang={lang} dict={dict} />

      {productKeys.map((key, i) => {
        const name = dict.productNames[key].name;
        return (
          <div key={key} className={i % 2 === 1 ? "bg-surface" : undefined}>
            <ProductDetail
              id={key}
              name={name}
              index={i + 1}
              copy={t.items[key]}
              image={productImages[key]}
              labels={t}
              footer={
                <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
                  <Link
                    href={localeHref(lang, enquireHref(key))}
                    className="group flex h-[50px] items-center gap-3 rounded-sm bg-brand-600 px-[22px] font-inter font-semibold text-lg text-white transition-[translate,background-color] hover:-translate-y-0.5 hover:bg-brand-700"
                  >
                    {format(t.enquire, { name: name.toUpperCase() })}
                  </Link>
                  <Link
                    href={localeHref(lang, routes[key])}
                    className="group flex items-center gap-1 font-bold text-lg text-brand-600"
                  >
                    <span className="link-underline">{format(t.viewPage, { name })}</span>
                    <Image
                      src="/icons/chevron-diagonal-32.svg"
                      alt=""
                      width={32}
                      height={32}
                      unoptimized
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              }
            />
          </div>
        );
      })}

      <Cta
        eyebrow={t.ctaEyebrow}
        title={t.overviewCtaTitle}
        description={t.overviewCtaDescription}
        actions={[{ label: t.ctaButton, href: localeHref(lang, routes.contact) }]}
      />
    </>
  );
}
