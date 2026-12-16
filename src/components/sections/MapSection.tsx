import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/getDictionary";
import { IndonesiaRoutes } from "./IndonesiaRoutes";

export function MapSection({ dict, id }: { dict: Dictionary["map"]; id?: string }) {
  return (
    <section id={id} data-anchor={id ? "" : undefined} aria-labelledby="map-title" className="mx-auto flex max-w-frame flex-col gap-12 px-5 py-20 md:px-[60px] lg:gap-[72px] lg:py-[100px]">
      <Reveal>
        <SectionHeading
          id="map-title"
          align="center"
          title={dict.title}
          subtitle={dict.subtitle}
        />
      </Reveal>
      <Reveal>
        <IndonesiaRoutes altTemplate={dict.alt} />
      </Reveal>
    </section>
  );
}
