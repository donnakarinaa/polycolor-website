"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  /** Visible heading, also the dialog's accessible name. */
  title: ReactNode;
  /** Short line under the title. */
  description?: ReactNode;
  closeLabel: string;
  children: ReactNode;
  /** Footer row, e.g. an "Open in new tab" link. */
  footer?: ReactNode;
  /** "md" for previews, "lg" for photos and PDFs. */
  size?: "md" | "lg";
};

/**
 * Native <dialog> shown as a modal: focus is trapped inside, Escape and a
 * click on the backdrop close it, and focus goes back to the button that
 * opened it. Fades and scales in and out (see .modal in globals.css), with no
 * motion when the visitor prefers reduced motion.
 */
export function Modal({ open, onClose, title, description, closeLabel, children, footer, size = "md" }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-description` : undefined}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`modal m-auto max-h-[min(92dvh,900px)] w-[calc(100%-2rem)] overflow-hidden rounded-lg bg-white p-0 text-ink shadow-menu ${
        size === "lg" ? "max-w-[960px]" : "max-w-[640px]"
      }`}
    >
      <div className="flex max-h-[inherit] flex-col">
        <div className="flex items-start justify-between gap-4 border-b border-gray-5 px-5 py-4 md:px-7 md:py-5">
          <div className="flex min-w-0 flex-col gap-1">
            <h2 id={`${id}-title`} className="font-bold text-xl leading-7 text-brand-600 md:text-2xl md:leading-8">
              {title}
            </h2>
            {description && (
              <p id={`${id}-description`} className="font-helixa-book text-base text-slate">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="-mr-2 flex size-11 shrink-0 items-center justify-center rounded-full text-brand-600 transition-colors hover:bg-surface"
          >
            <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-5 md:p-7">{children}</div>
        {footer && <div className="flex flex-wrap items-center justify-end gap-3 border-t border-gray-5 px-5 py-4 md:px-7">{footer}</div>}
      </div>
    </dialog>
  );
}
