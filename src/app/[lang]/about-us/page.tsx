import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/about/Gallery";
import { ProcessSteps } from "@/components/about/ProcessSteps";
import { Timeline } from "@/components/about/Timeline";
import { ValuesTabs } from "@/components/about/ValuesTabs";
import { WhyPolycolor } from "@/components/about/WhyPolycolor";
import { About } from "@/components/sections/About";
import { Cta } from "@/components/sections/Cta";
import { MapSection } from "@/components/sections/MapSection";
import { PageHero } from "@/components/sections/PageHero";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { hasLocale, localeHref } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { heroVideos } from "@/lib/media";
import { routes } from "@/lib/site";

/** Section ids, in page order, used by the anchor row under the hero. */
const anchors = ["values", "why", "process", "distribution"] as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/about-us">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = (await getDictionary(lang)).aboutPage;
  return { title: t.metaTitle, description: t.metaDescription };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about-us">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.aboutPage;

  return (
    <>
      <PageHero
        id="about-hero-title"
        eyebrow={<p>{t.heroEyebrow}</p>}
        title={t.heroTitle}
        subtitle={<p>{t.heroSubtitle}</p>}
        media={{ video: heroVideos.about }}
        bottom={
          <SectionTabs
            mode="anchor"
            uppercase={false}
            label={t.anchorsLabel}
            items={anchors.map((key) => ({ key, label: t.anchors[key], href: `#${key}` }))}
          />
        }
      />
      <About dict={dict.about} />
      <Timeline dict={t.timeline} />
      <ValuesTabs id="values" dict={t.values} />
      <WhyPolycolor id="why" dict={t.why} />
      <ProcessSteps id="process" dict={t.process} />
      <MapSection id="distribution" dict={dict.map} />
      <Gallery dict={t.gallery} />
      <Cta
        eyebrow={t.cta.eyebrow}
        title={t.cta.title}
        description={t.cta.description}
        actions={[{ label: t.cta.careers, href: localeHref(lang, routes.careers) }]}
      />
    </>
  );
}
