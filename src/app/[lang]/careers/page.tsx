import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JobBoard } from "@/components/careers/JobBoard";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getJobs } from "@/content/jobs";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { heroVideos } from "@/lib/media";

export async function generateMetadata({ params }: PageProps<"/[lang]/careers">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = (await getDictionary(lang)).careersPage;
  return { title: t.metaTitle, description: t.metaDescription };
}

export default async function CareersPage({ params }: PageProps<"/[lang]/careers">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.careersPage;

  return (
    <>
      <PageHero
        id="careers-hero-title"
        size="compact"
        eyebrow={<p>{t.heroEyebrow}</p>}
        title={t.heroTitle}
        subtitle={<p>{t.heroSubtitle}</p>}
        media={{ video: heroVideos.careers }}
      />
      <section aria-labelledby="positions-title" className="px-5 py-16 md:px-8 lg:py-[100px]">
        <div className="mx-auto flex w-full max-w-frame flex-col gap-10 lg:px-12">
          <Reveal>
            <SectionHeading id="positions-title" eyebrow={t.listEyebrow} title={t.listTitle} />
          </Reveal>
          <JobBoard lang={lang} jobs={getJobs(lang)} dict={t} />
        </div>
      </section>
    </>
  );
}
