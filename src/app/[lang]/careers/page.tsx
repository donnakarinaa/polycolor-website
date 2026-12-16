import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { JobBoard } from "@/components/careers/JobBoard";
import { PageHero } from "@/components/sections/PageHero";
import { AppLink as Link } from "@/components/ui/AppLink";
import { getJobs } from "@/content/jobs";
import { hasLocale, localeHref } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { heroVideos } from "@/lib/media";
import { routes } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/careers">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = (await getDictionary(lang)).careersPage;
  return { title: t.metaTitle, description: t.metaDescription };
}

/** Figma "Careers" listing: hero video, overlapping search card, job cards with pagination. */
export default async function CareersPage({ params }: PageProps<"/[lang]/careers">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = (await getDictionary(lang)).careersPage;

  return (
    <>
      <PageHero
        id="careers-hero-title"
        eyebrow={<p>{t.heroEyebrow}</p>}
        title={t.heroTitle}
        subtitle={<p>{t.heroSubtitle}</p>}
        actions={
          <Link
            href={localeHref(lang, routes.about)}
            className="group inline-flex min-h-11 items-center gap-2 text-xl text-hero-text"
          >
            <span className="link-underline">{t.heroLink}</span>
            <Image
              src="/icons/arrow-up-right-white-24.svg"
              alt=""
              width={24}
              height={24}
              unoptimized
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        }
        media={{ video: heroVideos.careers }}
      />
      <JobBoard lang={lang} jobs={getJobs(lang)} dict={t} />
    </>
  );
}
