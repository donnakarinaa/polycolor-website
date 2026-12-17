"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Modal } from "@/components/ui/Modal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { format, type Dictionary } from "@/i18n/getDictionary";
import { galleryImages } from "@/lib/media";

type Dict = Dictionary["aboutPage"]["gallery"];

function ArrowButton({ dir, label, onClick, className = "" }: { dir: "prev" | "next"; label: string; onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`flex size-11 items-center justify-center rounded-full border border-brand-600/30 bg-white text-brand-600 transition-[background-color,scale] hover:scale-105 hover:bg-surface ${className}`}
    >
      <svg aria-hidden width="18" height="18" viewBox="0 0 18 18" fill="none" className={dir === "prev" ? "rotate-180" : ""}>
        <path d="M6.5 3.5L12 9l-5.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

/**
 * "Inside Polycolor" photo strip: scrolls sideways with snap points (and the
 * arrow buttons); a photo opens in a lightbox with previous and next.
 * Photos and captions come from lib/media.ts.
 */
export function Gallery({ dict }: { dict: Dict }) {
  const strip = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const total = galleryImages.length;
  const photo = galleryImages[index];

  const scrollBy = (dir: 1 | -1) => {
    const el = strip.current;
    if (!el) return;
    const item = el.querySelector("li");
    el.scrollBy({ left: dir * ((item?.clientWidth ?? 400) + 8), behavior: "smooth" });
  };
  const step = (dir: 1 | -1) => setIndex((i) => (i + dir + total) % total);

  return (
    <section aria-labelledby="gallery-title" className="overflow-hidden bg-surface py-16 lg:py-[100px]">
      <div className="mx-auto flex w-full max-w-frame items-end justify-between gap-6 px-5 md:px-8 lg:px-20">
        <Reveal>
          <SectionHeading id="gallery-title" eyebrow={dict.eyebrow} title={dict.title} />
        </Reveal>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <ArrowButton dir="prev" label={dict.previous} onClick={() => scrollBy(-1)} />
          <ArrowButton dir="next" label={dict.next} onClick={() => scrollBy(1)} />
        </div>
      </div>

      <Reveal className="mx-auto mt-9 max-w-frame xl:mt-[60px]">
        <ul
          ref={strip}
          aria-label={dict.label}
          className="no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-2 overflow-x-auto px-5 md:scroll-px-8 md:px-8"
        >
          {galleryImages.map((item, i) => {
            const caption = dict.captions[item.caption];
            return (
              <li key={item.src} className="aspect-[506/332] w-[82%] max-w-[506px] shrink-0 snap-start sm:w-[55%] lg:w-[37%]">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={format(dict.enlarge, { caption })}
                  onClick={() => {
                    setIndex(i);
                    setOpen(true);
                  }}
                  className="group relative block size-full overflow-hidden bg-ink focus-visible:-outline-offset-4"
                >
                  <Image
                    src={item.src}
                    alt={caption}
                    fill
                    sizes="(min-width: 1024px) 506px, (min-width: 640px) 55vw, 82vw"
                    className="object-cover transition-[scale,opacity] duration-700 ease-brand group-hover:scale-[1.05] group-hover:opacity-90"
                  />
                  <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-linear-to-t from-black/70 to-transparent px-5 pb-4 pt-10 text-left font-bold text-base text-white opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    {caption}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </Reveal>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={dict.eyebrow}
        description={dict.captions[photo.caption]}
        closeLabel={dict.close}
        size="lg"
        footer={
          <div className="flex w-full items-center justify-between gap-3">
            <ArrowButton dir="prev" label={dict.previous} onClick={() => step(-1)} />
            <p aria-live="polite" className="font-helixa-book text-base text-slate">
              {format(dict.counter, { current: index + 1, total })}
            </p>
            <ArrowButton dir="next" label={dict.next} onClick={() => step(1)} />
          </div>
        }
      >
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-md bg-surface">
          <Image
            key={photo.src}
            src={photo.src}
            alt={dict.captions[photo.caption]}
            fill
            sizes="(min-width: 1024px) 900px, 100vw"
            className="object-contain motion-safe:animate-[purpose-in_400ms_var(--ease-brand)_both]"
          />
        </div>
      </Modal>
    </section>
  );
}
