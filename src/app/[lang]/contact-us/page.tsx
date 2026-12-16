import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChannelCards } from "@/components/contact/ChannelCards";
import { ContactForm } from "@/components/contact/ContactForm";
import { VisitSection } from "@/components/contact/VisitSection";
import { FloatingChat } from "@/components/layout/FloatingChat";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Cta } from "@/components/sections/Cta";
import { PageHero } from "@/components/sections/PageHero";
import { hasLocale, localeHref, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { routes } from "@/lib/site";

/** Contact Us hero video. Swap the files in public/, or set src to "" to show the placeholder. */
const HERO_VIDEO = {
  src: "/videos/contact-hero.mp4",
  poster: "/images/contact-hero-poster.jpg",
  autoPlay: true,
  muted: true,
  loop: true,
  playsInline: true,
};

export async function generateMetadata({ params }: PageProps<"/[lang]/contact-us">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { contactPage } = await getDictionary(lang);
  return {
    title: contactPage.meta.title,
    description: contactPage.meta.description,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [l, localeHref(l, routes.contact)])),
    },
  };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact-us">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.contactPage;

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
        <PageHero id="contact-hero-title" eyebrow={t.hero.eyebrow} title={t.hero.title} subtitle={t.hero.subtitle} video={HERO_VIDEO} />
        <ContactForm dict={t.form} />
        <ChannelCards dict={t.channels} chat={dict.chat} />
        <VisitSection dict={t.visit} />
        {/* On this page the CTA scrolls back up to the enquiry form. */}
        <Cta lang={lang} dict={dict.cta} href="#enquiry" />
      </main>
      <Footer lang={lang} dict={dict} />
      <FloatingChat dict={dict.chat} />
    </>
  );
}
