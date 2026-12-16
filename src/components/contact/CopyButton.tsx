"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type CopyButtonProps = {
  value: string;
  label: string;
  copiedLabel: string;
  /** Accessible name, e.g. "Copy hello@polycolor.co.id". */
  ariaLabel: string;
  className?: string;
};

/** Copy pill: the copy icon flips to a check and the label to "Copied" for two seconds. */
export function CopyButton({ value, label, copiedLabel, ariaLabel, className = "" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const reduce = useReducedMotion();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (e.g. insecure context); the value stays visible and selectable.
    }
  };

  const swap = reduce
    ? {}
    : { initial: { opacity: 0, y: 6, scale: 0.8 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: -6, scale: 0.8 } };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={ariaLabel}
      className={`relative z-10 inline-flex h-9 shrink-0 items-center gap-1.5 rounded-sm px-2.5 font-inter font-semibold text-sm transition-colors ${
        copied ? "bg-teal/15 text-[#00866f]" : "text-brand-600 hover:bg-brand-600/8"
      } ${className}`}
    >
      <span className="relative size-4">
        <AnimatePresence initial={false} mode="popLayout">
          {copied ? (
            <motion.svg key="check" {...swap} aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" className="absolute inset-0">
              <path d="M3 8.5 6.5 12 13 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </motion.svg>
          ) : (
            <motion.svg key="copy" {...swap} aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" className="absolute inset-0">
              <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M10.5 3.5v-.5A1.5 1.5 0 0 0 9 1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </motion.svg>
          )}
        </AnimatePresence>
      </span>
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  );
}
