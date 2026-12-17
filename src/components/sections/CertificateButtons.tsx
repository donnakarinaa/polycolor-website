"use client";

import Image from "next/image";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { format, type Dictionary } from "@/i18n/getDictionary";
import { CERTIFICATE_PAGE_SIZE, certificateFiles, type CertificateKey } from "@/lib/media";

type Dict = Dictionary["about"]["certificates"];

const arrow = (
  <svg aria-hidden width="18" height="18" viewBox="0 0 18 18" fill="none" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
    <path d="M12.75 12.75v-7.5h-7.5m7.5 0l-7.5 7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const keys: CertificateKey[] = ["iso", "halal"];

/** The certificate's page images, one under another, or the certification mark with a "coming soon" note. */
function CertificatePreview({ which, dict }: { which: CertificateKey; dict: Dict }) {
  const { pages, mark } = certificateFiles[which];
  const name = dict[which].title;
  const total = pages.length;

  if (total === 0) {
    return (
      <div className="flex flex-col items-center gap-6 rounded-md border-2 border-dashed border-gray-5 bg-surface px-6 py-10 text-center md:py-14">
        <div className="relative h-[120px] w-[160px]">
          <Image src={mark} alt="" fill sizes="160px" className="object-contain" />
        </div>
        <div className="flex max-w-[420px] flex-col gap-2">
          <p className="font-bold text-lg text-brand-600">{dict.placeholderTitle}</p>
          <p className="font-helixa-book text-base leading-[1.6] text-slate">{dict.placeholderBody}</p>
        </div>
      </div>
    );
  }

  return (
    <ol className="flex flex-col gap-6">
      {pages.map((src, i) => (
        <li key={src} className="flex flex-col gap-2 motion-safe:animate-[purpose-in_400ms_var(--ease-brand)_both]" style={{ animationDelay: `${i * 120}ms` }}>
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="font-helixa-book text-slate">{total > 1 && format(dict.pageLabel, { current: i + 1, total })}</span>
            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center gap-1 font-bold text-brand-600"
            >
              <span className="link-underline">{dict.openFile}</span>
              {arrow}
            </a>
          </div>
          <Image
            src={src}
            alt={format(dict.pageAlt, { name, current: i + 1, total })}
            width={CERTIFICATE_PAGE_SIZE.width}
            height={CERTIFICATE_PAGE_SIZE.height}
            sizes="(min-width: 700px) 584px, 100vw"
            className="h-auto w-full rounded-sm border border-gray-5 bg-white shadow-float"
          />
        </li>
      ))}
    </ol>
  );
}


/**
 * "ISO Certification" and "Halal Certificate" buttons in the company brief.
 * Each opens a modal with the certificate's page images from lib/media.ts (certificateFiles).
 */
export function CertificateButtons({ dict }: { dict: Dict }) {
  const [open, setOpen] = useState<CertificateKey | null>(null);
  // Keep the last certificate rendered while the dialog fades out.
  const [shown, setShown] = useState<CertificateKey>("iso");

  return (
    <>
      <ul aria-label={dict.groupLabel} className="flex flex-wrap gap-x-7 gap-y-2">
        {keys.map((key) => (
          <li key={key}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => {
                setShown(key);
                setOpen(key);
              }}
              className="group inline-flex min-h-11 items-center gap-1.5 font-bold text-lg leading-[30px] text-brand-600"
            >
              <span className="link-underline">{dict[key].label}</span>
              {arrow}
            </button>
          </li>
        ))}
      </ul>

      <Modal
        open={open !== null}
        onClose={() => setOpen(null)}
        title={dict[shown].title}
        description={dict[shown].description}
        closeLabel={dict.close}
      >
        <CertificatePreview which={shown} dict={dict} />
      </Modal>
    </>
  );
}
