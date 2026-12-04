import Image from "next/image";
import Link from "next/link";

export type ProductImage = {
  src: string;
  /** Position and size of the image box as a % of the card, taken from the Figma crop. */
  box: { left: string; top: string; width: string; height: string };
  position?: string;
};

type ProductCardProps = {
  name: string;
  number: string;
  href: string;
  image: ProductImage;
  nameColor: "ink" | "charcoal";
};

export function ProductCard({ name, number, href, image, nameColor }: ProductCardProps) {
  return (
    <article className="group relative flex h-[500px] flex-col justify-end overflow-hidden rounded-lg bg-white transition-[translate,box-shadow] hover:-translate-y-1 hover:shadow-card-hover focus-within:-translate-y-1 focus-within:shadow-card-hover">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute transition-transform duration-300 group-hover:scale-[1.03]" style={image.box}>
          <Image
            src={image.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 640px, (min-width: 768px) 50vw, 100vw"
            className={image.position ?? "object-cover"}
          />
        </div>
        <div className="absolute inset-0 bg-(image:--gradient-card-fade)" />
      </div>

      <div className="relative flex flex-col gap-4 p-7">
        <h3 className="flex items-start gap-2 font-bold">
          <span className={`text-3xl ${nameColor === "ink" ? "text-ink" : "text-charcoal"}`}>{name}</span>
          <span className="text-base text-ink">{number}</span>
        </h3>
        <Link
          href={href}
          aria-label={`Discover more about ${name}`}
          className="flex items-center gap-1 font-bold text-sm text-brand-600 after:absolute after:inset-0 after:content-['']"
        >
          <span className="underline-offset-4 group-hover:underline">Discover more</span>
          <Image
            src="/icons/arrow-up-right-18.svg"
            alt=""
            width={18}
            height={18}
            unoptimized
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  );
}
