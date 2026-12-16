import { notFound } from "next/navigation";
import { About } from "@/components/sections/About";
import { Cta } from "@/components/sections/Cta";
import { Hero } from "@/components/sections/Hero";
import { MapSection } from "@/components/sections/MapSection";
import { Products } from "@/components/sections/Products";
import { hasLocale, localeHref } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { routes } from "@/lib/site";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <Hero lang={lang} dict={dict.hero} />
      <About dict={dict.about} />
      <Products lang={lang} dict={dict.products} names={dict.productNames} />
      <MapSection dict={dict.map} />
      <Cta
        edge="home"
        eyebrow={dict.cta.eyebrow}
        title={
          <>
            {dict.cta.headlineLine1}
            <br />
            {dict.cta.headlineLine2}
          </>
        }
        actions={[{ label: dict.cta.button, href: localeHref(lang, routes.contact) }]}
      />
    </>
  );
}
