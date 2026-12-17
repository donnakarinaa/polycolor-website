"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/getDictionary";

type Dict = Dictionary["aboutPage"]["why"];

/** Photo per card, how much of the card it covers, and its zoom (Figma crops). */
const photos = [
  { src: "/images/about/why-color.jpg", box: "h-[85%]", zoom: 1, origin: "50% 50%" },
  { src: "/images/about/why-expertise.jpg", box: "h-full", zoom: 1.05, origin: "60% 30%" },
  { src: "/images/about/why-partnership.jpg", box: "h-full", zoom: 1.5, origin: "50% 30%" },
];

function BenefitCard({ item, index }: { item: Dict["items"][number]; index: number }) {
  // Tap toggles the details on touch screens; hover and keyboard focus show them with CSS.
  const [pressed, setPressed] = useState(false);
  const photo = photos[index % photos.length];
  const detailsId = `why-details-${index}`;

  return (
    <article
      data-open={pressed}
      className="group relative h-[420px] overflow-hidden rounded-lg bg-white transition-shadow duration-300 hover:shadow-card-hover has-focus-visible:shadow-card-hover data-[open=true]:shadow-card-hover md:h-[500px]"
    >
      <div aria-hidden className={`absolute inset-x-0 top-0 overflow-hidden ${photo.box}`}>
        <Image
          src={photo.src}
          alt=""
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          style={{ transform: `scale(${photo.zoom})`, transformOrigin: photo.origin }}
          className="object-cover transition-[scale] duration-700 ease-brand group-hover:scale-[1.06] group-has-focus-visible:scale-[1.06] group-data-[open=true]:scale-[1.06]"
        />
      </div>
      {/* White fade that rises to make room for the details */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,#fff_22.6%,transparent_50%)] transition-opacity duration-300"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,#fff_55%,transparent_85%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-has-focus-visible:opacity-100 group-data-[open=true]:opacity-100"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 xl:p-7">
        <h3 className={`font-bold text-[25px] leading-[1.35] lg:text-3xl ${index === 0 ? "text-ink" : "text-graphite"}`}>{item.title}</h3>
        {/* Collapsed to 0 rows until revealed, so the title slides up as the text opens */}
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-brand group-hover:grid-rows-[1fr] group-has-focus-visible:grid-rows-[1fr] group-data-[open=true]:grid-rows-[1fr]">
          <p
            id={detailsId}
            className="min-h-0 overflow-hidden font-helixa-book text-lg leading-[30px] text-slate opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:delay-100 group-has-focus-visible:opacity-100 group-data-[open=true]:opacity-100"
          >
            {item.body}
          </p>
        </div>
      </div>

      <button
        type="button"
        aria-label={item.title}
        aria-describedby={detailsId}
        aria-expanded={pressed}
        aria-controls={detailsId}
        onClick={() => setPressed((p) => !p)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setPressed(false);
        }}
        className="absolute inset-0 rounded-lg focus-visible:-outline-offset-4 focus-visible:outline-brand-600"
      />
    </article>
  );
}

/** "Why Polycolor?": three photo cards that reveal their details on hover, focus or tap. */
export function WhyPolycolor({ id, dict }: { id: string; dict: Dict }) {
  return (
    <section id={id} data-anchor aria-labelledby={`${id}-title`} className="bg-surface px-5 py-16 md:px-8 lg:py-[100px]">
      <div className="mx-auto flex w-full max-w-frame flex-col gap-9 lg:gap-[60px] lg:px-12">
        <Reveal>
          <SectionHeading id={`${id}-title`} title={dict.title} subtitle={dict.subtitle} />
        </Reveal>
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {dict.items.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={i * 0.08}>
                <BenefitCard item={item} index={i} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
