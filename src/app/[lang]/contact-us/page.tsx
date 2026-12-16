import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChannelCards } from "@/components/contact/ChannelCards";
import { ContactForm } from "@/components/contact/ContactForm";
import { VisitSection } from "@/components/contact/VisitSection";
import { Cta } from "@/components/sections/Cta";
import { PageHero } from "@/components/sections/PageHero";
import { hasLocale, localeHref, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { heroVideos } from "@/lib/media";
import { routes } from "@/lib/site";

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
      <PageHero
        id="contact-hero-title"
        eyebrow={<p>{t.hero.eyebrow}</p>}
        title={t.hero.title}
        subtitle={<p>{t.hero.subtitle}</p>}
        media={{ video: heroVideos.contact }}
      />
      <ContactForm dict={t.form} />
      <ChannelCards dict={t.channels} chat={dict.chat} />
      <VisitSection dict={t.visit} />
      {/* On this page the CTA scrolls back up to the enquiry form. */}
      <Cta
        eyebrow={dict.cta.eyebrow}
        title={
          <>
            {dict.cta.headlineLine1}
            <br />
            {dict.cta.headlineLine2}
          </>
        }
        actions={[{ label: dict.cta.button, href: "#enquiry" }]}
      />
    </>
  );
}
