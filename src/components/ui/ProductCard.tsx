import Image from "next/image";
import { AppLink as Link } from "@/components/ui/AppLink";

export type ProductImage = {
  src: string;
  /**
   * Position and size of the photo inside the 258px image area, as a % of that
   * area, taken from the Figma crop. Omit to fill the area with object-cover.
   */
  box?: { left: string; top: string; width: string; height: string };
};

type ProductCardProps = {
  name: string;
  category: string;
  description: string;
  href: string;
  linkLabel: string;
  linkAriaLabel: string;
  image: ProductImage;
};

/** Figma "Product card": photo on top, name, description and a "Discover more" link. */
export function ProductCard({ name, category, description, href, linkLabel, linkAriaLabel, image }: ProductCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg bg-white transition-[translate,box-shadow] hover:-translate-y-1 hover:shadow-card-hover focus-within:-translate-y-1 focus-within:shadow-card-hover">
      <div aria-hidden className="relative h-[220px] shrink-0 overflow-hidden rounded-t-lg sm:h-[258px]">
        <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-[1.04]">
          {image.box ? (
            <div className="absolute" style={image.box}>
              <Image src={image.src} alt="" fill sizes="(min-width: 1024px) 600px, (min-width: 768px) 50vw, 100vw" />
            </div>
          ) : (
            <Image
              src={image.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 420px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col items-start gap-3 p-7">
        <h3 className="flex flex-col">
          <span className="font-black text-2xl uppercase text-ink">{name}</span>
          <span className="sr-only"> – {category}</span>
        </h3>
        <p className="font-helixa-book text-base text-slate">{description}</p>
        <Link
          href={href}
          aria-label={linkAriaLabel}
          className="mt-auto flex items-center gap-1 font-black text-lg leading-[30px] text-brand-600 after:absolute after:inset-0 after:content-['']"
        >
          <span className="link-underline">{linkLabel}</span>
          <Image
            src="/icons/chevron-diagonal-32.svg"
            alt=""
            width={32}
            height={32}
            unoptimized
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  );
}
