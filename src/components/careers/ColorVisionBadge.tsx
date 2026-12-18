const styles = {
  /** Job page Requirements section: under the heading, filled brand navy with a teal eye. */
  filled: "inline-flex items-center gap-2 self-start rounded-md bg-brand-600 p-2.5 font-bold text-base uppercase text-white ring-1 ring-teal ring-inset",
  /** Job card: on its own line under the title, no background or border, #218DFD text and eye. */
  outline: "inline-flex items-center gap-2 self-start font-bold text-base uppercase text-[#218dfd]",
};

/**
 * "Normal Color Vision Required" badge for colour-critical jobs (Job.requiresNormalColorVision).
 * "filled" (default) sits in the job page's Requirements section; "outline" is the plain label under the title on job cards.
 */
export function ColorVisionBadge({ label, variant = "filled" }: { label: string; variant?: keyof typeof styles }) {
  return (
    <p className={styles[variant]}>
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
        className={`shrink-0 ${variant === "filled" ? "text-teal" : ""}`}
      >
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
      {label}
    </p>
  );
}
