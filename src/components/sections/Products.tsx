import { Reveal } from "@/components/motion/Reveal";
import { ProductCard, type ProductImage } from "@/components/ui/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { links } from "@/lib/site";

const products: { name: string; number: string; href: string; nameColor: "ink" | "charcoal"; image: ProductImage }[] = [
  {
    name: "POLYMASTER",
    number: "(1)",
    href: links.polymaster,
    nameColor: "ink",
    image: {
      src: "/images/product-polymaster.jpg",
      box: { left: "-24.25%", top: "-22.96%", width: "155.23%", height: "85.08%" },
    },
  },
  {
    name: "POLYDRY",
    number: "(2)",
    href: links.polydry,
    nameColor: "charcoal",
    image: {
      src: "/images/product-polydry.png",
      box: { left: "0", top: "0", width: "100%", height: "100%" },
      position: "object-fill object-bottom",
    },
  },
  {
    name: "POLYADD",
    number: "(3)",
    href: links.polyadd,
    nameColor: "charcoal",
    image: {
      src: "/images/product-polyadd.jpg",
      box: { left: "-88.39%", top: "-34.16%", width: "274.34%", height: "150.36%" },
    },
  },
];

export function Products() {
  return (
    <section id="products" aria-labelledby="products-title" className="bg-surface">
      <div className="mx-auto flex max-w-frame flex-col gap-8 px-5 pb-20 pt-16 md:px-10 lg:px-20 lg:pt-[72px]">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading id="products-title" title="Three ways to bring color to life" subtitle="Explore our core solutions" />
          <TextLink href={links.products} className="leading-[1.2]">
            View our products
          </TextLink>
        </Reveal>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 md:p-3 lg:grid-cols-3">
          {products.map((product, i) => (
            <li key={product.name}>
              <Reveal delay={i * 0.12}>
                <ProductCard {...product} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
