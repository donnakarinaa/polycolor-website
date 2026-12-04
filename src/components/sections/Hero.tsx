import Image from "next/image";
import Link from "next/link";
import { StaggerItem, StaggerOnLoad } from "@/components/motion/Stagger";
import { links } from "@/lib/site";
import { HeroVideo } from "./HeroVideo";

function HeroLink({ href, label, icon }: { href: string; label: string; icon: string }) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-2 text-xl leading-[1.2] text-hero-text transition-opacity hover:opacity-80"
    >
      <span className="underline-offset-4 group-hover:underline">{label}</span>
      <Image
        src={icon}
        alt=""
        width={24}
        height={24}
        unoptimized
        className="transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate h-[640px] overflow-hidden bg-black md:h-[750px]">
      <div className="absolute inset-0 -z-10">
        <HeroVideo />
        <div className="absolute inset-0 bg-(image:--gradient-hero-overlay)" />
      </div>

      <div className="mx-auto h-full max-w-frame px-5 pt-[180px] md:px-8 md:pt-[270px]">
        <StaggerOnLoad className="flex max-w-[614px] flex-col gap-8">
          <div className="flex flex-col gap-4">
            <StaggerItem>
              <h1 id="hero-title" className="text-[40px] leading-[1.2] md:text-hero">
                <span className="block text-hero-text">Your partner in</span>
                <span className="block bg-(image:--gradient-hero-title) bg-clip-text font-black text-transparent">
                  mastering plastics
                </span>
              </h1>
            </StaggerItem>
            <StaggerItem>
              <p className="max-w-[548px] text-[22px] leading-[1.2143] text-hero-subtitle md:text-hero-sub">
                Leading Indonesian provider of vibrant, high quality plastic colorant solutions
              </p>
            </StaggerItem>
          </div>
          <StaggerItem className="flex flex-wrap items-center gap-x-[42px] gap-y-4">
            <HeroLink href={links.products} label="Our Products" icon="/icons/arrow-diagonal.svg" />
            <HeroLink href={links.companyProfile} label="Company Profile" icon="/icons/download.svg" />
          </StaggerItem>
        </StaggerOnLoad>
      </div>
    </section>
  );
}
