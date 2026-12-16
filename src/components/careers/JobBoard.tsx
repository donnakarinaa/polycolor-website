"use client";

import Image from "next/image";
import { useDeferredValue, useMemo, useState } from "react";
import { SelectField } from "@/components/forms/Field";
import { AppLink as Link } from "@/components/ui/AppLink";
import type { Job } from "@/content/jobs";
import { localeHref, type Locale } from "@/i18n/config";
import { format, type Dictionary } from "@/i18n/getDictionary";
import { routes } from "@/lib/site";

type FilterKey = "employmentType" | "department" | "level";
const filterKeys: FilterKey[] = ["employmentType", "department", "level"];

function Tag({ children }: { children: string }) {
  return <span className="rounded-xs bg-surface px-2.5 py-1 font-inter text-xs font-semibold text-brand-600">{children}</span>;
}

/** Keyword search, three filter dropdowns and the job card grid. */
export function JobBoard({ lang, jobs, dict }: { lang: Locale; jobs: Job[]; dict: Dictionary["careersPage"] }) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Record<FilterKey, string>>({ employmentType: "", department: "", level: "" });
  const deferredQuery = useDeferredValue(query);
  const options = dict.options;

  const results = useMemo(() => {
    const words = deferredQuery.toLowerCase().split(/\s+/).filter(Boolean);
    return jobs.filter((job) => {
      if (filterKeys.some((key) => filters[key] && job[key] !== filters[key])) return false;
      const haystack = [job.title, job.summary, ...job.overview, ...job.responsibilities].join(" ").toLowerCase();
      return words.every((word) => haystack.includes(word));
    });
  }, [jobs, filters, deferredQuery]);

  // Only offer filter values that at least one opening uses.
  const available = (key: FilterKey) =>
    (Object.keys(options[key]) as (keyof (typeof options)[FilterKey])[]).filter((value) => jobs.some((job) => job[key] === value));

  const filtered = query !== "" || filterKeys.some((key) => filters[key]);
  const clear = () => {
    setQuery("");
    setFilters({ employmentType: "", department: "", level: "" });
  };

  return (
    <div className="flex flex-col gap-8 lg:gap-10">
      <search className="flex flex-col gap-4 rounded-lg bg-surface p-5 md:p-6" aria-label={dict.filtersLabel}>
        <div className="relative">
          <label htmlFor="job-search" className="sr-only">
            {dict.searchLabel}
          </label>
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-brand-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            id="job-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.searchPlaceholder}
            className="h-14 w-full rounded-sm border border-[#c9d6e3] bg-white pl-12 pr-4 font-inter text-base text-ink placeholder:text-slate/70 transition-[border-color,box-shadow] hover:border-brand-500 focus:border-brand-600 focus:outline-none focus:ring-3 focus:ring-brand-600/15 focus-visible:outline-none"
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {filterKeys.map((key) => (
            <SelectField
              key={key}
              id={`filter-${key}`}
              label={dict[key]}
              value={filters[key]}
              onChange={(e) => setFilters((f) => ({ ...f, [key]: e.target.value }))}
            >
              <option value="">{dict.all}</option>
              {available(key).map((value) => (
                <option key={value} value={value}>
                  {(options[key] as Record<string, string>)[value]}
                </option>
              ))}
            </SelectField>
          ))}
        </div>
      </search>

      <div className="flex items-center justify-between gap-4">
        <p role="status" className="font-bold text-lg text-ink">
          {results.length === 1 ? dict.resultsOne : format(dict.results, { count: results.length })}
        </p>
        {filtered && (
          <button type="button" onClick={clear} className="font-bold text-base text-brand-600 underline-offset-4 hover:underline">
            {dict.clearFilters}
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-[#c9d6e3] px-6 py-16 text-center">
          <p className="font-bold text-xl text-ink">{dict.noResultsTitle}</p>
          <p className="font-helixa-book text-base text-slate">{dict.noResultsBody}</p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {results.map((job) => (
            <li key={job.slug}>
              <article className="group relative flex h-full flex-col gap-4 rounded-lg border border-gray-5 bg-white p-6 transition-[translate,box-shadow,border-color] hover:-translate-y-1 hover:border-transparent hover:shadow-card-hover focus-within:-translate-y-1 focus-within:shadow-card-hover md:p-7">
                <div className="flex flex-wrap gap-2">
                  <Tag>{options.department[job.department]}</Tag>
                  <Tag>{options.level[job.level]}</Tag>
                  <Tag>{options.employmentType[job.employmentType]}</Tag>
                </div>
                <h3 className="font-black text-2xl text-ink">{job.title}</h3>
                <p className="font-helixa-book text-base leading-[1.6] text-slate">{job.summary}</p>
                <div className="mt-auto flex items-center justify-between gap-4 pt-2">
                  <span className="flex items-center gap-2 font-inter text-sm text-slate">
                    <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
                      <circle cx="12" cy="9.5" r="2.5" />
                    </svg>
                    {job.location}
                  </span>
                  <Link
                    href={localeHref(lang, `${routes.careers}/${job.slug}`)}
                    aria-label={format(dict.viewRoleLabel, { title: job.title })}
                    className="flex items-center gap-1 font-bold text-lg text-brand-600 after:absolute after:inset-0 after:content-['']"
                  >
                    <span className="link-underline">{dict.viewRole}</span>
                    <Image
                      src="/icons/chevron-diagonal-32.svg"
                      alt=""
                      width={32}
                      height={32}
                      unoptimized
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
