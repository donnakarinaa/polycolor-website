"use client";

import Image from "next/image";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { format, type Dictionary } from "@/i18n/getDictionary";
import { certificateFiles, type CertificateKey } from "@/lib/media";

type Dict = Dictionary["about"]["certificates"];

const keys: CertificateKey[] = ["iso", "halal"];
const isPdf = (file: string) => /\.pdf($|[?#])/i.test(file);

/** The attached file (PDF viewer or image), or the certification mark with a "coming soon" note. */
function CertificatePreview({ which, dict }: { which: CertificateKey; dict: Dict }) {
  const { file, mark } = certificateFiles[which];
  const name = dict[which].title;

  if (!file) {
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

  if (isPdf(file)) {
    return (
      <iframe
        src={`${file}#view=FitH`}
        title={format(dict.pdfTitle, { name })}
        className="h-[70dvh] max-h-[720px] w-full rounded-md border border-gray-5 bg-surface"
      />
    );
  }

  return (
    <div className="relative h-[70dvh] max-h-[720px] w-full">
      <Image src={file} alt={name} fill sizes="(min-width: 1024px) 900px, 100vw" className="object-contain" />
    </div>
  );
}

const arrow = (
  <svg aria-hidden width="18" height="18" viewBox="0 0 18 18" fill="none" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
    <path d="M12.75 12.75v-7.5h-7.5m7.5 0l-7.5 7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/**
 * "ISO Certification" and "Halal Certificate" buttons in the company brief.
 * Each opens a modal preview of the file set in lib/media.ts (certificateFiles).
 */
export function CertificateButtons({ dict }: { dict: Dict }) {
  const [open, setOpen] = useState<CertificateKey | null>(null);
  // Keep the last certificate rendered while the dialog fades out.
  const [shown, setShown] = useState<CertificateKey>("iso");
  const file = certificateFiles[shown].file;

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
        size={file ? "lg" : "md"}
        footer={
          file ? (
            <a
              href={file}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-11 items-center gap-2 rounded-sm bg-brand-600 px-5 font-bold text-base text-white transition-colors hover:bg-brand-700"
            >
              {dict.openFile}
              {arrow}
            </a>
          ) : undefined
        }
      >
        <CertificatePreview which={shown} dict={dict} />
      </Modal>
    </>
  );
}
