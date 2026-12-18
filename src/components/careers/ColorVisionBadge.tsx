const styles = {
  /** Job hero: a list item in the tag row, filled brand navy with a teal eye. */
  filled: "inline-flex items-center gap-2 rounded-md bg-brand-600 p-2.5 font-bold text-base uppercase text-white ring-1 ring-teal ring-inset",
  /** Job card: on its own line under the title, transparent with #04DCBD text, eye and outline. */
  outline:
    "inline-flex items-center gap-2 self-start rounded-md p-2.5 font-bold text-base uppercase text-[#04dcbd] ring-1 ring-[#04dcbd] ring-inset",
};

/**
 * "Normal Color Vision Required" badge for colour-critical jobs (Job.requiresNormalColorVision).
 * "filled" (default) sits in the job hero's tag row; "outline" goes under the title on job cards.
 */
export function ColorVisionBadge({ label, variant = "filled" }: { label: string; variant?: keyof typeof styles }) {
  const Tag = variant === "filled" ? "li" : "p";
  return (
    <Tag className={styles[variant]}>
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
    </Tag>
  );
}
