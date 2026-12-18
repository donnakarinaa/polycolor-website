/**
 * "Normal Color Vision Required" label for colour-critical jobs (Job.requiresNormalColorVision).
 * Plain #218DFD text with an eye icon, under the job title on job cards and in the job hero.
 */
export function ColorVisionBadge({ label }: { label: string }) {
  return (
    <p className="inline-flex items-center gap-2 self-start font-bold text-base uppercase text-[#218dfd]">
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        width={20}
        height={20}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
      >
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
      {label}
    </p>
  );
}
