import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactChannels } from "@/components/contact/ContactChannels";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { Reveal } from "@/components/motion/Reveal";
import { Cta } from "@/components/sections/Cta";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { heroVideos } from "@/lib/media";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact-us">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = (await getDictionary(lang)).contactPage;
  return { title: t.metaTitle, description: t.metaDescription };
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
        size="compact"
        eyebrow={<p>{t.heroEyebrow}</p>}
        title={t.heroTitle}
        subtitle={<p>{t.heroSubtitle}</p>}
        media={{ video: heroVideos.contact }}
      />

      <section id="inquiry" data-anchor aria-labelledby="inquiry-title" className="px-5 py-16 md:px-8 lg:py-[100px]">
        <div className="mx-auto grid w-full max-w-frame grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16 lg:px-12">
          <Reveal className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <SectionHeading id="inquiry-title" eyebrow={t.formEyebrow} title={t.formTitle} />
              <p className="font-helixa-book text-lg text-slate">{t.formIntro}</p>
            </div>
            <InquiryForm lang={lang} dict={t} formDict={dict.form} productNames={dict.productNames} />
          </Reveal>
          <Reveal delay={0.1}>
            <ContactChannels dict={t} chat={dict.chat} />
          </Reveal>
        </div>
      </section>

      <Cta
        eyebrow={t.ctaEyebrow}
        title={
          <>
            {t.ctaLine1}
            <br />
            {t.ctaLine2}
          </>
        }
        actions={[{ label: t.ctaButton, href: "#inquiry" }]}
      />
    </>
  );
}
