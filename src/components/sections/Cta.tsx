import Image from "next/image";
import type { ReactNode } from "react";
import { AppLink as Link } from "@/components/ui/AppLink";
import { Reveal } from "@/components/motion/Reveal";

export type CtaAction = { label: string; href: string; variant?: "primary" | "secondary" };

type CtaProps = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  actions: CtaAction[];
  /** Desktop side padding: 80px on the homepage, 60px on the inner pages (Figma). */
  edge?: "home" | "page";
};

const buttonBase =
  "group flex h-[50px] shrink-0 items-center justify-center gap-3 rounded-sm px-[22px] font-inter font-semibold text-lg transition-[translate,box-shadow,background-color]";

/**
 * Figma "Contact Information" banner: brand gradient with the supergraphic,
 * cyan eyebrow, 48px white headline and white "Contact us" button. Used on
 * every page with its own headline and actions.
 */
export function Cta({ id = "cta-title", eyebrow, title, description, actions, edge = "page" }: CtaProps) {
  return (
    <section aria-labelledby={id} className="relative isolate overflow-hidden bg-(image:--gradient-cta)">
      <div
        aria-hidden
        className="pointer-events-none absolute -z-10 h-[913px] w-[1030px] left-[calc(50%-186px)] top-[-285px] max-md:left-[10%] max-md:top-[-120px]"
      >
        <Image src="/images/cta-supergraphic.png" alt="" fill sizes="1030px" className="object-cover opacity-50" />
      </div>

      <Reveal className={`mx-auto flex max-w-frame flex-col items-start gap-10 px-5 py-20 md:flex-row md:items-center md:justify-between md:px-10 lg:min-h-[372px] lg:py-0 ${
          edge === "home" ? "lg:px-20" : "lg:px-[60px]"
        }`}>
        <div className="flex max-w-[1027px] flex-col gap-4">
          <p className="font-bold text-base text-cyan">{eyebrow}</p>
          <h2
            id={id}
            className="font-bold text-[28px] leading-9 text-hero-text md:text-4xl md:leading-12 lg:text-5xl lg:leading-[58px]"
          >
            {title}
          </h2>
          {description && <p className="font-helixa-book text-lg text-hero-subtitle md:text-xl">{description}</p>}
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row md:flex-col lg:flex-row">
          {actions.map((action) => {
            // External links (e.g. WhatsApp) open in a new tab instead of going through next/link.
            const external = /^https?:\/\//.test(action.href);
            const ActionLink = external ? "a" : Link;
            const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
            return action.variant === "secondary" ? (
              <ActionLink
                key={action.href}
                href={action.href}
                {...externalProps}
                className={`${buttonBase} border border-white/80 text-white hover:-translate-y-0.5 hover:bg-white/10`}
              >
                {action.label}
              </ActionLink>
            ) : (
              <ActionLink
                key={action.href}
                href={action.href}
                {...externalProps}
                className={`${buttonBase} bg-white text-brand-600 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(8,42,89,0.45)]`}
              >
                {action.label}
                <Image
                  src="/icons/arrow-up-right-22.svg"
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </ActionLink>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
