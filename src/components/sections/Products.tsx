import Image from "next/image";
import { AppLink as Link } from "@/components/ui/AppLink";
import { Reveal } from "@/components/motion/Reveal";
import { ProductCard, type ProductImage } from "@/components/ui/ProductCard";
import { localeHref, type Locale } from "@/i18n/config";
import { format, type Dictionary } from "@/i18n/getDictionary";
import { routes } from "@/lib/site";

const products: { key: "polymaster" | "polydry" | "polyadd"; image: ProductImage }[] = [
  {
    key: "polymaster",
    image: {
      src: "/images/card-polymaster.jpg",
      box: { left: "-23.9%", top: "-47.02%", width: "147.48%", height: "156.65%" },
    },
  },
  {
    key: "polydry",
    image: {
      src: "/images/card-polydry.jpg",
      box: { left: "-138.94%", top: "-189.46%", width: "357.84%", height: "426%" },
    },
  },
  {
    key: "polyadd",
    image: {
      src: "/images/card-polyadd.jpg",
      box: { left: "-48.75%", top: "-77.95%", width: "199.57%", height: "237.59%" },
    },
  },
];

type ProductsProps = {
  lang: Locale;
  dict: Dictionary["products"];
  names: Dictionary["productNames"];
};

export function Products({ lang, dict, names }: ProductsProps) {
  const productsHref = localeHref(lang, routes.products);

  return (
    <section id="products" aria-labelledby="products-title" className="bg-surface">
      <div className="mx-auto flex max-w-frame flex-col gap-10 px-5 py-16 md:px-10 lg:gap-[72px] lg:px-20 lg:py-[100px]">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-[780px] flex-col gap-2 text-brand-600">
            <p className="text-base">{dict.eyebrow}</p>
            <h2 id="products-title" className="font-bold text-[28px] leading-9 md:text-4xl">
              {dict.title}
            </h2>
          </div>
          <Link
            href={productsHref}
            className="group flex shrink-0 items-center gap-1 font-bold text-xl text-brand-600"
          >
            <span className="link-underline">{dict.viewAll}</span>
            <Image
              src="/icons/chevron-diagonal-32.svg"
              alt=""
              width={32}
              height={32}
              unoptimized
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </Reveal>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-[25px]">
          {products.map(({ key, image }, i) => (
            <li key={key} className={i === 2 ? "md:col-span-2 md:mx-auto md:w-[calc(50%-12px)] lg:col-span-1 lg:w-auto" : ""}>
              <Reveal delay={i * 0.12} className="h-full">
                <ProductCard
                  name={names[key].name}
                  category={names[key].category}
                  description={dict.items[key]}
                  href={localeHref(lang, routes[key])}
                  linkLabel={dict.discoverMore}
                  linkAriaLabel={format(dict.discoverMoreLabel, { name: names[key].name })}
                  image={image}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
