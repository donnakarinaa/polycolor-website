import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import type { Dictionary } from "@/i18n/getDictionary";

export type ProductCopy = {
  description: string;
  imageAlt: string;
  listIntro: string;
  list: readonly string[];
  applicationsIntro: string;
  applications: readonly string[];
};

type ProductDetailProps = {
  /** Section id, also the anchor target on /products (e.g. "polymaster"). */
  id: string;
  name: string;
  /** 1-based position in the product line, shown as "( 1 )". */
  index: number;
  copy: ProductCopy;
  image: string;
  labels: Pick<Dictionary["productsPage"], "isoAlt" | "halalAlt">;
  /** h1 on a product's own page, h2 when listed on /products. */
  headingLevel?: "h1" | "h2";
  /** Extra row under the lists, e.g. the enquire button on /products. */
  footer?: ReactNode;
  preloadImage?: boolean;
};

/**
 * Figma "Our Products" block (node 347:3114): name with its index, intro and
 * certifications, the 1027 x 638 product photo, then the resin carrier list
 * beside the applications list, split by a vertical rule.
 */
export function ProductDetail({
  id,
  name,
  index,
  copy,
  image,
  labels,
  headingLevel = "h2",
  footer,
  preloadImage = false,
}: ProductDetailProps) {
  const Heading = headingLevel;
  const titleId = `${id}-title`;
  const hasApplications = copy.applications.length > 0;
  const rows = Math.ceil(copy.list.length / 2);

  return (
    <section id={id} data-anchor aria-labelledby={titleId} className="px-5 py-16 md:px-8 lg:pb-[100px] lg:pt-[134px]">
      <div className="mx-auto flex w-full max-w-content flex-col gap-10 lg:gap-[60px]">
        <Reveal className="flex flex-col gap-8 text-graphite md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="flex max-w-[780px] flex-col gap-3">
            <Heading id={titleId} className="flex items-start gap-0.5 font-bold uppercase">
              <span className="text-[34px] leading-[1.2] md:text-5xl md:leading-[58px]">{name}</span>
              <span aria-hidden className="whitespace-pre text-lg leading-[1.6] md:text-2xl md:leading-[38px]">
                ( {index} )
              </span>
            </Heading>
            <p className="text-lg leading-[30px] md:text-2xl md:leading-[38px]">{copy.description}</p>
          </div>
          <div className="flex shrink-0 items-center gap-6">
            <div className="relative h-[70px] w-[105px] md:h-[87px] md:w-[131px]">
              <Image src="/images/products/cert-iso.png" alt={labels.isoAlt} fill sizes="131px" className="object-cover" />
            </div>
            <div className="relative h-[70px] w-[39px] md:h-[87px] md:w-[49px]">
              <Image src="/images/products/cert-halal.png" alt={labels.halalAlt} fill sizes="49px" className="object-cover" />
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="relative aspect-[1027/638] w-full overflow-hidden bg-surface">
            <Image
              src={image}
              alt={copy.imageAlt}
              fill
              preload={preloadImage}
              sizes="(min-width: 1091px) 1027px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12">
          <div className={`flex min-w-0 flex-col gap-6 ${hasApplications ? "lg:flex-1" : "w-full"}`}>
            <p className="text-lg leading-[30px] text-graphite md:text-xl md:leading-8">{copy.listIntro}</p>
            <ul
              className="grid grid-cols-1 gap-y-3 sm:grid-flow-col sm:grid-cols-[repeat(2,max-content)] sm:gap-x-[42px] lg:grid-cols-[minmax(266px,max-content)_minmax(271px,max-content)]"
              style={{ gridTemplateRows: `repeat(${rows}, auto)` }}
            >
              {copy.list.map((item) => (
                <li key={item} className="flex items-center gap-1">
                  <Image src="/icons/chevron-right-navy.svg" alt="" width={24} height={24} unoptimized className="shrink-0" />
                  <span className="font-black text-lg leading-8 text-brand-600 md:text-xl lg:whitespace-nowrap">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {hasApplications && (
            <>
              <div aria-hidden className="h-px w-full bg-graphite/60 lg:h-[234px] lg:w-px lg:shrink-0 lg:bg-graphite" />
              <div className="flex flex-col gap-6 lg:w-[320px] lg:shrink-0">
                <p className="text-lg leading-[30px] text-graphite md:text-xl md:leading-8">{copy.applicationsIntro}</p>
                <ul className="list-disc font-black text-lg leading-8 text-graphite md:text-xl">
                  {copy.applications.map((item) => (
                    <li key={item} className="ms-[30px]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </Reveal>

        {footer && <Reveal>{footer}</Reveal>}
      </div>
    </section>
  );
}
