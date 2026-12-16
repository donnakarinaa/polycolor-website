type SectionHeadingProps = {
  id?: string;
  /** Small uppercase label above the title, as on the homepage products section. */
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  /** "light" for headings on the brand gradient or a dark photo. */
  tone?: "dark" | "light";
};

/** 36/48 bold navy title with a 24/38 muted subtitle, 8px apart. */
export function SectionHeading({ id, eyebrow, title, subtitle, align = "left", tone = "dark" }: SectionHeadingProps) {
  const center = align === "center";
  const light = tone === "light";
  return (
    <div className={`flex flex-col gap-2 ${center ? "items-center text-center" : "items-start"}`}>
      {eyebrow && <p className={`text-base ${light ? "text-cyan" : "text-brand-600"}`}>{eyebrow}</p>}
      <h2
        id={id}
        className={`font-bold text-[28px] leading-9 md:text-4xl md:leading-12 ${light ? "text-hero-text" : "text-brand-600"}`}
      >
        {title}
      </h2>
      {subtitle && <p className={`text-xl md:text-2xl ${light ? "text-hero-subtitle" : "text-slate"}`}>{subtitle}</p>}
    </div>
  );
}
