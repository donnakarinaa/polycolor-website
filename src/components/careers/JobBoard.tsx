"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { useDeferredValue, useMemo, useRef, useState, type FormEvent } from "react";
import { AppLink as Link } from "@/components/ui/AppLink";
import { formatPostedDate, type Job } from "@/content/jobs";
import { localeHref, type Locale } from "@/i18n/config";
import { format, type Dictionary } from "@/i18n/getDictionary";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";
import { routes } from "@/lib/site";
import { ColorVisionBadge } from "./ColorVisionBadge";

type Dict = Dictionary["careersPage"];
type FilterKey = "employmentType" | "department" | "level";
type Filters = Record<FilterKey, string>;

const filterKeys: FilterKey[] = ["employmentType", "department", "level"];
const noFilters: Filters = { employmentType: "", department: "", level: "" };
const PAGE_SIZE = 5;

const label = (dict: Dict, key: FilterKey, value: string) => (dict.options[key] as Record<string, string>)[value] ?? value;

/** Page numbers with "…" gaps once there are more than seven pages. */
function pageList(current: number, total: number): (number | "gap")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current - 1, current, current + 1].filter((p) => p >= 1 && p <= total));
  const sorted = [...pages].sort((a, b) => a - b);
  return sorted.flatMap((p, i) => (i > 0 && p - sorted[i - 1] > 1 ? (["gap", p] as const) : [p]));
}

function SearchIcon() {
  return (
    <svg aria-hidden viewBox="0 0 28 28" className="size-7" fill="none" stroke="#0F172A" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.17 12.83a9.33 9.33 0 1 1-18.67 0 9.33 9.33 0 0 1 18.67 0ZM24.5 24.5l-5.08-5.08" />
    </svg>
  );
}

function CloseIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="m4 4 8 8M12 4l-8 8" />
    </svg>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={direction === "left" ? "M10 12 6 8l4-4" : "m6 12 4-4-4-4"} />
    </svg>
  );
}

/** Figma tag: light blue chip, bold 16/24 uppercase brand text. */
function Tag({ children }: { children: string }) {
  return <li className="rounded-md bg-hero-gradient-from p-2.5 font-bold text-base uppercase text-brand-700">{children}</li>;
}

function JobCard({ job, lang, dict }: { job: Job; lang: Locale; dict: Dict }) {
  return (
    <article className="group relative flex flex-col gap-4 rounded-md border border-edge bg-white p-5 transition-[translate,box-shadow,border-color,scale] duration-300 hover:-translate-y-1 hover:border-[#9cb5d0] hover:shadow-card-hover focus-within:-translate-y-1 focus-within:border-[#9cb5d0] focus-within:shadow-card-hover active:translate-y-0 active:scale-[0.995] md:gap-6 md:p-8">
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap justify-between gap-x-4 text-lg leading-[30px] text-muted">
          <p>{dict.options.department[job.department]}</p>
          <p>
            {dict.datePosted} <time dateTime={job.postedAt}>{formatPostedDate(job.postedAt)}</time>
          </p>
        </div>
        <h3 className="font-bold text-[28px] leading-[1.25] text-brand-700 md:text-4xl">{job.title}</h3>
        {job.requiresNormalColorVision && <ColorVisionBadge label={dict.colorVisionBadge} variant="outline" />}
      </div>
      <p className="text-xl text-black">{job.summary}</p>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <ul aria-label={dict.jobTags} className="flex flex-wrap gap-2 md:gap-[19px]">
          <Tag>{dict.options.employmentType[job.employmentType]}</Tag>
          <Tag>{dict.options.level[job.level]}</Tag>
          <Tag>{job.location}</Tag>
        </ul>
        {/* The link's ::after covers the whole card, so the card is one big click target. */}
        <Link
          href={localeHref(lang, `${routes.careers}/${job.slug}`)}
          aria-label={format(dict.viewDetailsLabel, { title: job.title })}
          className="inline-flex min-h-11 items-center justify-center gap-1 rounded-md bg-brand-600 px-2.5 py-2 font-bold text-base text-[#f9f9f9] transition-colors after:absolute after:inset-0 after:rounded-md after:content-[''] group-hover:bg-ink"
        >
          {dict.viewDetails}
          <Image
            src="/icons/arrow-up-right-white-24.svg"
            alt=""
            width={24}
            height={24}
            unoptimized
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  );
}

/** Search card (overlapping the hero), active filter chips, job cards and pagination. */
export function JobBoard({ lang, jobs, dict }: { lang: Locale; jobs: Job[]; dict: Dict }) {
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Filters>(noFilters);
  const [page, setPage] = useState(1);
  const deferredQuery = useDeferredValue(query);
  const resultsRef = useRef<HTMLParagraphElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const matches = useMemo(() => {
    const words = deferredQuery.toLowerCase().split(/\s+/).filter(Boolean);
    return jobs.filter((job) => {
      if (filterKeys.some((key) => filters[key] && job[key] !== filters[key])) return false;
      const haystack = [
        job.title,
        job.summary,
        job.location,
        ...filterKeys.map((key) => label(dict, key, job[key])),
      ]
        .join(" ")
        .toLowerCase();
      return words.every((word) => haystack.includes(word));
    });
  }, [jobs, filters, deferredQuery, dict]);

  const totalPages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const visible = matches.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  // Only offer filter values that at least one opening uses.
  const available = (key: FilterKey) => Object.keys(dict.options[key]).filter((value) => jobs.some((job) => job[key] === value));

  const active = filterKeys.filter((key) => filters[key]);
  const isFiltered = query.trim() !== "" || active.length > 0;

  const scrollToResults = () => {
    resultsRef.current?.focus({ preventScroll: true });
    resultsRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const updateQuery = (value: string) => {
    setQuery(value);
    setPage(1);
  };
  const updateFilter = (key: FilterKey, value: string) => {
    setFilters((f) => ({ ...f, [key]: value }));
    setPage(1);
  };
  const clearAll = () => {
    setQuery("");
    setFilters(noFilters);
    setPage(1);
  };
  const changePage = (next: number) => {
    setPage(next);
    scrollToResults();
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    inputRef.current?.blur();
    scrollToResults();
  };

  const ease = { duration: reduce ? 0 : MOTION_DURATION, ease: MOTION_EASE };
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: (i: number) => ({ opacity: 1, y: 0, transition: { ...ease, delay: reduce ? 0 : i * 0.06 } }),
    exit: { opacity: 0, scale: reduce ? 1 : 0.98, transition: { duration: reduce ? 0 : 0.18 } },
  };
  const chip = {
    initial: { opacity: 0, scale: reduce ? 1 : 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: reduce ? 1 : 0.9 },
    transition: { duration: reduce ? 0 : 0.2 },
  };

  return (
    <>
      <motion.form
        role="search"
        aria-label={dict.filtersLabel}
        onSubmit={submit}
        initial={{ opacity: 0, y: reduce ? 0 : 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...ease, delay: reduce ? 0 : 0.55 }}
        className="relative z-10 mx-5 -mt-16 flex flex-col gap-5 rounded-md border border-edge bg-white p-4 shadow-[0_2px_4px_#0000000d] sm:p-6 md:mx-auto md:-mt-[174px] md:w-[calc(100%-64px)] md:max-w-[1026px] md:gap-6 md:p-8"
      >
        <div className="group/search relative flex min-h-16 items-center rounded-md border border-[#e2e8f0] transition-[border-color,box-shadow] hover:border-brand-500 focus-within:border-brand-600 focus-within:ring-3 focus-within:ring-brand-600/15 md:min-h-[72px]">
          <label htmlFor="job-search" className="sr-only">
            {dict.searchLabel}
          </label>
          <input
            ref={inputRef}
            id="job-search"
            type="search"
            autoComplete="off"
            value={query}
            onChange={(e) => updateQuery(e.target.value)}
            placeholder={dict.searchPlaceholder}
            className="min-w-0 flex-1 self-stretch rounded-md bg-transparent px-4 text-xl text-ink placeholder:text-[#66758a] focus:outline-none md:text-2xl [&::-webkit-search-cancel-button]:appearance-none"
          />
          <AnimatePresence initial={false}>
            {query && (
              <motion.button
                key="clear"
                type="button"
                aria-label={dict.clearSearch}
                onClick={() => {
                  updateQuery("");
                  inputRef.current?.focus();
                }}
                {...chip}
                className="grid size-9 place-items-center rounded-full text-slate transition-colors hover:bg-surface hover:text-ink"
              >
                <CloseIcon />
              </motion.button>
            )}
          </AnimatePresence>
          <button
            type="submit"
            aria-label={dict.searchLabel}
            className="mr-2 grid size-11 place-items-center rounded-md opacity-50 transition-[opacity,background-color,scale] hover:bg-surface hover:opacity-100 active:scale-90 group-focus-within/search:opacity-100"
          >
            <SearchIcon />
          </button>
        </div>

        <div className="grid items-end gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-[repeat(3,minmax(0,1fr))_auto] lg:gap-6">
          {filterKeys.map((key) => {
            const on = filters[key] !== "";
            return (
              <div key={key} className="flex min-w-0 flex-col gap-1">
                <label htmlFor={`filter-${key}`} className="font-helixa-book text-lg leading-[30px] text-[#626975]">
                  {dict[key]}
                </label>
                <div className="relative">
                  <select
                    id={`filter-${key}`}
                    value={filters[key]}
                    onChange={(e) => updateFilter(key, e.target.value)}
                    className={`min-h-[50px] w-full cursor-pointer appearance-none truncate rounded-md border bg-white py-2 pl-4 pr-11 text-xl text-black transition-[border-color,box-shadow,background-color] hover:border-brand-500 focus:border-brand-600 focus:outline-none focus:ring-3 focus:ring-brand-600/15 ${
                      on ? "border-brand-600 bg-surface" : "border-[#d9d9d9]"
                    }`}
                  >
                    <option value="">{dict.all}</option>
                    {available(key).map((value) => (
                      <option key={value} value={value}>
                        {label(dict, key, value)}
                      </option>
                    ))}
                  </select>
                  <svg
                    aria-hidden
                    viewBox="0 0 28 28"
                    className="pointer-events-none absolute right-4 top-1/2 size-7 -translate-y-1/2"
                    fill="none"
                    stroke="black"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 10.5 14 17.5 21 10.5" />
                  </svg>
                </div>
              </div>
            );
          })}
          <button
            type="submit"
            className="inline-flex min-h-[52px] items-center justify-center rounded-md bg-brand-600 px-6 py-2 text-xl text-[#f9f9f9] transition-[background-color,scale] hover:bg-ink active:scale-[0.97]"
          >
            {dict.searchButton}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {isFiltered && (
            <motion.div
              key="chips"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.25, ease: MOTION_EASE }}
              className="-mt-1 overflow-hidden md:-mt-2"
            >
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="sr-only">{dict.activeFilters}</span>
                <AnimatePresence initial={false} mode="popLayout">
                  {query.trim() && (
                    <motion.button
                      layout={!reduce}
                      key="query"
                      type="button"
                      onClick={() => updateQuery("")}
                      aria-label={format(dict.removeFilter, { label: query.trim() })}
                      {...chip}
                      className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-edge bg-surface px-3 py-1.5 text-base text-brand-700 transition-colors hover:bg-hero-gradient-from"
                    >
                      <span className="truncate">“{query.trim()}”</span>
                      <CloseIcon className="size-3.5 shrink-0" />
                    </motion.button>
                  )}
                  {active.map((key) => (
                    <motion.button
                      layout={!reduce}
                      key={key}
                      type="button"
                      onClick={() => updateFilter(key, "")}
                      aria-label={format(dict.removeFilter, { label: label(dict, key, filters[key]) })}
                      {...chip}
                      className="inline-flex items-center gap-1.5 rounded-md border border-edge bg-surface px-3 py-1.5 text-base text-brand-700 transition-colors hover:bg-hero-gradient-from"
                    >
                      <span className="text-muted">{dict[key]}:</span> {label(dict, key, filters[key])}
                      <CloseIcon className="size-3.5 shrink-0" />
                    </motion.button>
                  ))}
                  <motion.button
                    layout={!reduce}
                    key="clear-all"
                    type="button"
                    onClick={clearAll}
                    {...chip}
                    className="px-2 py-1.5 font-bold text-base text-brand-600"
                  >
                    <span className="link-underline">{dict.clearFilters}</span>
                  </motion.button>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.form>

      <section
        aria-label={dict.openingsLabel}
        className="mx-auto flex w-[calc(100%-40px)] max-w-[1026px] flex-col gap-8 pb-24 pt-16 md:w-[calc(100%-64px)] md:gap-[68px] md:pb-[167px] md:pt-[100px]"
      >
        <p
          ref={resultsRef}
          tabIndex={-1}
          aria-live="polite"
          className="scroll-mt-[120px] text-lg leading-[30px] text-muted focus:outline-none"
        >
          <motion.span
            key={`${visible.length}-${matches.length}`}
            initial={{ opacity: reduce ? 1 : 0.3 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="inline-block"
          >
            {matches.length === 1 ? dict.showingOne : format(dict.showing, { shown: visible.length, total: matches.length })}
          </motion.span>
        </p>

        {visible.length > 0 ? (
          <ul className="flex flex-col gap-5 md:gap-8">
            <AnimatePresence initial={false} mode="popLayout">
              {visible.map((job, i) => (
                <motion.li
                  key={job.slug}
                  layout={!reduce}
                  custom={i}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="show"
                  exit="exit"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ layout: { duration: reduce ? 0 : 0.35, ease: MOTION_EASE } }}
                >
                  <JobCard job={job} lang={lang} dict={dict} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={ease}
            className="flex flex-col items-center gap-3 rounded-md border border-edge px-6 py-12 text-center md:p-16"
          >
            <h3 className="font-bold text-2xl text-brand-700">{dict.noResultsTitle}</h3>
            <p className="font-helixa-book text-lg text-muted">{dict.noResultsBody}</p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-2 inline-flex min-h-11 items-center justify-center rounded-md bg-brand-600 px-4 py-2 text-base text-[#f9f9f9] transition-[background-color,scale] hover:bg-ink active:scale-[0.97]"
            >
              {dict.clearFilters}
            </button>
          </motion.div>
        )}

        {totalPages > 1 && (
          <nav aria-label={dict.pagination} className="flex flex-wrap items-center justify-center gap-1 font-inter text-sm font-medium text-[#020617]">
            <button
              type="button"
              disabled={current === 1}
              onClick={() => changePage(current - 1)}
              className="flex min-h-11 items-center gap-1 rounded-md px-2 transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:text-slate/60 disabled:hover:bg-transparent sm:px-4"
            >
              <Chevron direction="left" />
              {dict.previous}
            </button>
            {pageList(current, totalPages).map((p, i) =>
              p === "gap" ? (
                <span key={`gap-${i}`} aria-hidden className="grid size-10 place-items-center">
                  …
                </span>
              ) : (
                <button
                  key={p}
                  type="button"
                  aria-label={format(dict.page, { page: p })}
                  aria-current={p === current ? "page" : undefined}
                  onClick={() => changePage(p)}
                  className="relative grid size-11 place-items-center rounded-md transition-colors hover:bg-surface"
                >
                  {p === current && (
                    <motion.span
                      layoutId="careers-page-indicator"
                      transition={{ duration: reduce ? 0 : 0.3, ease: MOTION_EASE }}
                      className="absolute inset-0 rounded-md border border-[#e2e8f0] bg-white shadow-[0_1px_2px_#0000000d]"
                    />
                  )}
                  <span className="relative">{p}</span>
                </button>
              ),
            )}
            <button
              type="button"
              disabled={current === totalPages}
              onClick={() => changePage(current + 1)}
              className="flex min-h-11 items-center gap-1 rounded-md px-2 transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:text-slate/60 disabled:hover:bg-transparent sm:px-4"
            >
              {dict.next}
              <Chevron direction="right" />
            </button>
          </nav>
        )}
      </section>
    </>
  );
}
