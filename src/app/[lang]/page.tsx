import { notFound } from "next/navigation";
import { FloatingChat } from "@/components/layout/FloatingChat";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Cta } from "@/components/sections/Cta";
import { Hero } from "@/components/sections/Hero";
import { MapSection } from "@/components/sections/MapSection";
import { Products } from "@/components/sections/Products";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-brand-700"
      >
        {dict.common.skipToContent}
      </a>
      <Navbar lang={lang} dict={dict} />
      <main id="main">
        <Hero lang={lang} dict={dict.hero} />
        <About dict={dict.about} />
        <Products lang={lang} dict={dict.products} names={dict.productNames} />
        <MapSection dict={dict.map} />
        <Cta lang={lang} dict={dict.cta} />
      </main>
      <Footer lang={lang} dict={dict} />
      <FloatingChat dict={dict.chat} />
    </>
  );
}
