import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ApplicationForm } from "@/components/careers/ApplicationForm";
import { JobHero } from "@/components/careers/JobHero";
import { JobSidebar } from "@/components/careers/JobSidebar";
import { Reveal } from "@/components/motion/Reveal";
import { notFound } from "next/navigation";
import { allJobSlugs, formatPostedDate, getJob } from "@/content/jobs";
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

/** Figma heading: Bold 36/48 brand blue (30px on phones). */
function ContentSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} data-anchor tabIndex={-1} aria-labelledby={`${id}-title`} className="flex flex-col gap-5 focus:outline-none">
      <Reveal className="flex flex-col gap-5">
        <h2 id={`${id}-title`} className="font-bold text-3xl leading-[1.33] text-brand-700 sm:text-4xl">
          {title}
        </h2>
        {children}
      </Reveal>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-2.5 pl-[30px] marker:text-charcoal">
      {items.map((item) => (
        <li key={item}>{item}</li>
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

  const overview = [
    [t.overview.position, job.title],
    [t.overview.level, options.level[job.level]],
    [t.overview.employmentType, options.employmentType[job.employmentType]],
    [t.overview.location, job.location],
  ] as const;

  return (
    <>
      <JobHero
        title={job.title}
        summary={job.summary}
        careersLabel={t.breadcrumb}
        careersHref={localeHref(lang, routes.careers)}
        department={options.department[job.department]}
        tags={[options.employmentType[job.employmentType], job.location]}
        tagsLabel={t.jobTags}
        colorVisionBadge={job.requiresNormalColorVision ? t.colorVisionBadge : undefined}
        image={jobHeroImage}
        links={[
          { label: t.applyNow, href: "#apply" },
          { label: t.viewDetails, href: "#overview" },
        ]}
      />

      <div className="mx-auto grid w-full max-w-frame items-start gap-9 px-5 pb-20 pt-8 sm:px-8 md:grid-cols-[minmax(190px,23%)_minmax(0,1fr)] md:pb-24 md:pt-12 xl:grid-cols-[280px_minmax(0,1fr)] xl:gap-[68px] xl:pb-[120px]">
        <JobSidebar dict={t} />

        <div className="flex min-w-0 flex-col gap-12 text-lg leading-8 text-charcoal md:text-xl">
          <ContentSection id="overview" title={t.sections.overview}>
            <dl className="grid max-w-[620px] grid-cols-[minmax(0,332fr)_minmax(0,272fr)] gap-x-4 gap-y-3">
              {overview.map(([label, value]) => (
                <div key={label} className="contents">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
              <div className="contents">
                <dt>{t.overview.datePosted}</dt>
                <dd>
                  <time dateTime={job.postedAt}>{formatPostedDate(job.postedAt)}</time>
                </dd>
              </div>
            </dl>
          </ContentSection>

          <ContentSection id="responsibilities" title={t.sections.responsibilities}>
            <BulletList items={job.responsibilities} />
          </ContentSection>

          <ContentSection id="requirements" title={t.sections.requirements}>
            <BulletList
              items={job.requiresNormalColorVision ? [...job.requirements, t.colorVisionRequirement] : job.requirements}
            />
          </ContentSection>

          <section id="apply" data-anchor tabIndex={-1} aria-labelledby="apply-title" className="flex flex-col gap-5 focus:outline-none">
            <h2 id="apply-title" className="font-bold text-3xl leading-[1.33] text-brand-700 sm:text-4xl">
              {t.sections.apply}
            </h2>
            <ApplicationForm
              lang={lang}
              jobSlug={job.slug}
              jobTitle={job.title}
              requiresNormalColorVision={job.requiresNormalColorVision}
              dict={t}
              formDict={dict.form}
            />
          </section>
        </div>
      </div>
    </>
  );
}
