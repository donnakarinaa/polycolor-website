import Image from "next/image";
import Link from "next/link";

type TextLinkProps = {
  href: string;
  children: string;
  gap?: "sm" | "md";
  className?: string;
};

/** Bold blue text link with the 18px up-right arrow. */
export function TextLink({ href, children, gap = "md", className = "" }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center font-bold text-sm text-brand-600 transition-colors hover:text-brand-700 ${
        gap === "sm" ? "gap-1" : "gap-3"
      } ${className}`}
    >
      <span className="underline-offset-4 group-hover:underline">{children}</span>
      <Image
        src="/icons/arrow-up-right-18.svg"
        alt=""
        width={18}
        height={18}
        unoptimized
        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </Link>
  );
}
