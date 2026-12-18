/**
 * "Normal Color Vision Required" badge for colour-critical jobs (Job.requiresNormalColorVision).
 * Sits in the same row as the pale blue tags but is filled brand navy with a teal eye,
 * so it stands out on the white job cards and on the dark job hero alike.
 */
export function ColorVisionBadge({ label }: { label: string }) {
  return (
    <li className="inline-flex items-center gap-2 rounded-md bg-brand-600 p-2.5 font-bold text-base uppercase text-white ring-1 ring-teal ring-inset">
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
        className="shrink-0 text-teal"
      >
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
      {label}
    </li>
  );
}
