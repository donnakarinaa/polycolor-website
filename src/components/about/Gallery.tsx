import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/getDictionary";
import { galleryImages } from "@/lib/media";

/** Bento layout on desktop: the 1st and 6th photos span two columns. */
const spans = ["lg:col-span-2", "", "", "", "", "lg:col-span-2"];

/** "Inside Polycolor" photo gallery. Photos and captions come from lib/media.ts. */
export function Gallery({ dict }: { dict: Dictionary["aboutPage"]["gallery"] }) {
  return (
    <section aria-labelledby="gallery-title" className="bg-surface px-5 py-16 md:px-8 lg:py-[100px]">
      <div className="mx-auto flex w-full max-w-frame flex-col gap-10 lg:gap-[60px] lg:px-12">
        <Reveal>
          <SectionHeading id="gallery-title" eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle} />
        </Reveal>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {galleryImages.map((photo, i) => {
            const caption = dict.captions[photo.caption];
            return (
              <li key={photo.src} className={spans[i]}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <figure className="group relative h-[240px] overflow-hidden rounded-lg md:h-[280px]">
                    <Image
                      src={photo.src}
                      alt={caption}
                      fill
                      sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 to-transparent px-5 pb-4 pt-12 font-bold text-base text-white">
                      {caption}
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
