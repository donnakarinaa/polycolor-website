import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/products/ProductDetail";
import { ProductsHero } from "@/components/products/ProductsHero";
import { Cta } from "@/components/sections/Cta";
import { hasLocale } from "@/i18n/config";
import { format, getDictionary } from "@/i18n/getDictionary";
import { waProductMessage, whatsappMessageUrl } from "@/lib/contact";
import { productImages } from "@/lib/media";
import { isProductKey, productKeys } from "@/lib/site";

/** /products/polymaster, /products/polydry and /products/polyadd. */
export function generateStaticParams() {
  return productKeys.map((product) => ({ product }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/products/[product]">): Promise<Metadata> {
  const { lang, product } = await params;
  if (!hasLocale(lang) || !isProductKey(product)) return {};
  const dict = await getDictionary(lang);
  const { name, category } = dict.productNames[product];
  return { title: `${name} ${category} | Polycolor`, description: dict.productsPage.items[product].metaDescription };
}

export default async function ProductPage({ params }: PageProps<"/[lang]/products/[product]">) {
  const { lang, product } = await params;
  if (!hasLocale(lang) || !isProductKey(product)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.productsPage;
  const name = dict.productNames[product].name;

  return (
    <>
      <ProductsHero lang={lang} dict={dict} activeProduct={product} />
      <ProductDetail
        id={product}
        name={name}
        index={productKeys.indexOf(product) + 1}
        copy={t.items[product]}
        image={productImages[product]}
        labels={t}
        headingLevel="h2"
      />
      <Cta
        eyebrow={t.ctaEyebrow}
        title={format(t.enquire, { name: name.toUpperCase() })}
        actions={[{ label: t.ctaButton, href: whatsappMessageUrl(waProductMessage(name)) }]}
      />
    </>
  );
}
