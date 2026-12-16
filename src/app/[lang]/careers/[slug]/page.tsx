import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ApplicationForm } from "@/components/careers/ApplicationForm";
import { HrContactBox, JobSectionNav } from "@/components/careers/JobSidebar";
import { PageHero } from "@/components/sections/PageHero";
import { AppLink as Link } from "@/components/ui/AppLink";
import { allJobSlugs, getJob } from "@/content/jobs";
import { hasLocale, localeHref } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { jobHeroImage } from "@/lib/media";
import { routes } from "@/lib/site";

export function generateStaticParams() {
  return allJobSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/careers/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const job = getJob(lang, slug);
  return job ? { title: `${job.title} | Careers | Polycolor`, description: job.summary } : {};
}

function ContentSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} data-anchor aria-labelledby={`${id}-title`} className="flex flex-col gap-5 border-b border-gray-5 pb-10 last:border-b-0">
      <h2 id={`${id}-title`} className="font-bold text-[28px] leading-9 text-brand-600 md:text-4xl md:leading-12">
        {title}
      </h2>
      {children}
    </section>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-lg leading-[1.6] text-graphite">
          <Image src="/icons/chevron-right-navy.svg" alt="" width={24} height={24} unoptimized className="mt-0.5 shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function JobPage({ params }: PageProps<"/[lang]/careers/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const job = getJob(lang, slug);
  if (!job) notFound();
  const dict = await getDictionary(lang);
  const t = dict.jobPage;
  const options = dict.careersPage.options;

  const meta = [options.department[job.department], options.employmentType[job.employmentType], job.location];

  return (
    <>
      {/* The only page with a static photo instead of a hero video. */}
      <PageHero
        id="job-title"
        size="compact"
        media={{ image: jobHeroImage }}
        eyebrow={
          <Link href={localeHref(lang, routes.careers)} className="group inline-flex items-center gap-2 hover:text-white">
            <span aria-hidden className="transition-transform group-hover:-translate-x-1">
              ←
            </span>
            <span className="underline-offset-4 group-hover:underline">{t.back}</span>
          </Link>
        }
        title={job.title}
        subtitle={
          <ul className="flex flex-wrap gap-2 pt-1">
            {meta.map((item) => (
              <li key={item} className="rounded-xs border border-white/40 bg-white/10 px-3 py-1 font-inter text-sm text-white backdrop-blur-sm md:text-base">
                {item}
              </li>
            ))}
          </ul>
        }
      />

      <div className="px-5 py-12 md:px-8 lg:py-[100px]">
        <div className="mx-auto grid w-full max-w-frame grid-cols-1 gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16 lg:px-12 xl:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="flex flex-col gap-8">
              <JobSectionNav dict={t} />
              <div className="hidden lg:block">
                <HrContactBox dict={t} />
              </div>
            </div>
          </div>

          <div className="flex min-w-0 max-w-[820px] flex-col gap-10">
            <ContentSection id="overview" title={t.sections.overview}>
              {job.overview.map((p) => (
                <p key={p} className="text-lg leading-[1.7] text-graphite md:text-xl md:leading-8">
                  {p}
                </p>
              ))}
            </ContentSection>
            <ContentSection id="responsibilities" title={t.sections.responsibilities}>
              <CheckList items={job.responsibilities} />
            </ContentSection>
            <ContentSection id="requirements" title={t.sections.requirements}>
              <CheckList items={job.requirements} />
            </ContentSection>
            <ContentSection id="apply" title={t.sections.apply}>
              <p className="font-helixa-book text-lg text-slate">{t.applyIntro}</p>
              <ApplicationForm lang={lang} jobSlug={job.slug} jobTitle={job.title} dict={t} formDict={dict.form} />
            </ContentSection>
            <div className="lg:hidden">
              <HrContactBox dict={t} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
