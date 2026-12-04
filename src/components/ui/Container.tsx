import type { ReactNode } from "react";

/** Centers content at the 1440px Figma frame width with responsive side padding. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-frame ${className}`}>{children}</div>;
}
