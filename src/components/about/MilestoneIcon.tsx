/**
 * Line icons for the company journey, one per milestone, that grow with the company:
 * 0 a small starter workshop, 1 an expanded plant, 2 a full industrial campus.
 * Drawn on a 48px grid with one line weight so they read as one set.
 */
export function MilestoneIcon({ stage, size }: { stage: number; size: number }) {
  const common = {
    viewBox: "0 0 48 48",
    width: size,
    height: size,
    fill: "none",
    stroke: "currentColor",
    // Same rendered line weight (about 1.75px) at every size.
    strokeWidth: (1.75 * 48) / size,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (stage <= 0) {
    // Starter facility: one small building with a pitched roof and a door.
    return (
      <svg {...common}>
        <path d="M6 41h36" />
        <path d="M14 41V25l10-7 10 7v16" />
        <path d="M21 41v-8h6v8" />
        <path d="M19 27h2M27 27h2" />
      </svg>
    );
  }

  if (stage === 1) {
    // First expansion: the workshop gains a sawtooth production hall and a chimney.
    return (
      <svg {...common}>
        <path d="M4 41h40" />
        <path d="M7 41V27l8-6 8 6v14" />
        <path d="M13 41v-6h4v6" />
        <path d="M23 41V27l6-5v5l6-5v5l6-5v19" />
        <path d="M37 22V12h3v10" />
        <path d="M27 33h3M34 33h3" />
      </svg>
    );
  }

  // Second expansion: a multi-storey office, a large sawtooth plant and two stacks.
  return (
    <svg {...common}>
      <path d="M3 42h42" />
      <path d="M6 42V16h12v26" />
      <path d="M10 21h4M10 26h4M10 31h4M10 36h4" />
      <path d="M18 42V28l6-5v5l6-5v5l6-5v5l6-5v19" />
      <path d="M26 23V9h3v14M34 23V5h3v18" />
      <path d="M22 35h3M29 35h3M36 35h3" />
    </svg>
  );
}
