"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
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

/** Auto-scroll speed in px per second. */
const SPEED = 40;
/** After a swipe, wheel or arrow click, auto-scroll waits this long before resuming. */
const RESUME_DELAY = 3000;

/**
 * "Inside Polycolor" photo strip. It scrolls sideways on its own in an
 * endless loop (the photos are rendered twice and the strip wraps at the
 * halfway point). It holds while the pointer is over it, while a photo has
 * focus, while the lightbox is open and while it is off screen, and resumes
 * a moment after a swipe or an arrow click. The Pause button stops it for
 * good; with reduced motion it starts paused. Manual scrolling and the arrow
 * buttons always work. A photo opens in a lightbox with previous and next.
 * Photos and captions come from lib/media.ts.
 */
export function Gallery({ dict }: { dict: Dict }) {
  const strip = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const total = galleryImages.length;
  const photo = galleryImages[index];

  // Read by the animation loop without restarting it.
  const hold = useRef({ hover: false, focus: false, visible: false, until: 0 });
  const live = useRef({ playing, open });
  useEffect(() => {
    live.current = { playing, open };
  }, [playing, open]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (query.matches) setPlaying(false);
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      hold.current.visible = entry.isIntersecting;
    });
    observer.observe(el);

    let frame = 0;
    let last = 0;
    let pos = el.scrollLeft;
    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 100) : 0;
      last = now;
      // One loop = distance from the first photo to its copy (padding and gaps included).
      const items = el.children as HTMLCollectionOf<HTMLElement>;
      const half = items.length > total ? items[total].offsetLeft - items[0].offsetLeft : 0;
      const h = hold.current;
      const moving = live.current.playing && !live.current.open && h.visible && !h.hover && !h.focus && now >= h.until;
      if (moving && half > el.clientWidth) {
        pos += (dt * SPEED) / 1000;
        if (pos >= half) pos -= half;
        el.scrollLeft = pos;
      } else {
        // Follow manual scrolling, and keep it endless past the halfway point.
        if (el.scrollLeft >= half && half > 0) el.scrollLeft -= half;
        pos = el.scrollLeft;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [total]);

  const holdFor = (ms = RESUME_DELAY) => {
    hold.current.until = performance.now() + ms;
  };

  const scrollBy = (dir: 1 | -1) => {
    const el = strip.current;
    if (!el) return;
    holdFor();
    const item = el.querySelector("li");
    const distance = (item?.clientWidth ?? 400) + 8;
    // Going back from the start: jump to the same spot in the second copy first.
    const items = el.children as HTMLCollectionOf<HTMLElement>;
    if (dir < 0 && el.scrollLeft < distance && items.length > total) el.scrollLeft += items[total].offsetLeft - items[0].offsetLeft;
    el.scrollBy({ left: dir * distance, behavior: "smooth" });
  };
  const step = (dir: 1 | -1) => setIndex((i) => (i + dir + total) % total);

  return (
    <section aria-labelledby="gallery-title" className="overflow-hidden bg-surface py-16 lg:py-[100px]">
      <div className="mx-auto flex w-full max-w-frame items-end justify-between gap-6 px-5 md:px-8 lg:px-20">
        <Reveal>
          <SectionHeading id="gallery-title" eyebrow={dict.eyebrow} title={dict.title} />
        </Reveal>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? dict.pause : dict.play}
            className="flex size-11 items-center justify-center rounded-full border border-brand-600/30 bg-white text-brand-600 transition-[background-color,scale] hover:scale-105 hover:bg-surface"
          >
            <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              {playing ? <path d="M2 1h3v10H2zM7 1h3v10H7z" /> : <path d="M2.5 1l8.5 5-8.5 5z" />}
            </svg>
          </button>
          <ArrowButton dir="prev" label={dict.previous} onClick={() => scrollBy(-1)} className="max-sm:hidden" />
          <ArrowButton dir="next" label={dict.next} onClick={() => scrollBy(1)} className="max-sm:hidden" />
        </div>
      </div>

      <Reveal className="mx-auto mt-9 max-w-frame xl:mt-[60px]">
        <ul
          ref={strip}
          aria-label={dict.label}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") hold.current.hover = true;
          }}
          onPointerLeave={() => {
            hold.current.hover = false;
          }}
          onPointerDown={() => holdFor(60_000)}
          onPointerUp={() => holdFor()}
          onPointerCancel={() => holdFor()}
          onWheel={() => holdFor()}
          onFocus={() => {
            hold.current.focus = true;
          }}
          onBlur={() => {
            hold.current.focus = false;
          }}
          className="no-scrollbar flex gap-2 overflow-x-auto px-5 md:px-8"
        >
          {/* The second copy makes the loop endless; it is hidden from assistive tech and the tab order. */}
          {[0, 1].flatMap((copy) =>
            galleryImages.map((item, i) => {
              const caption = dict.captions[item.caption];
              return (
                <li
                  key={`${copy}-${item.src}`}
                  aria-hidden={copy === 1 || undefined}
                  inert={copy === 1}
                  className="aspect-[506/332] w-[82%] max-w-[506px] shrink-0 sm:w-[55%] lg:w-[37%]"
                >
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
            }),
          )}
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
