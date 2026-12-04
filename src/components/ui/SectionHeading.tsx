type SectionHeadingProps = {
  id?: string;
  title: string;
  subtitle: string;
  align?: "left" | "center";
};

/** 36/48 bold title with a 24/38 subtitle, 8px apart. */
export function SectionHeading({ id, title, subtitle, align = "left" }: SectionHeadingProps) {
  const center = align === "center";
  return (
    <div className={`flex flex-col gap-2 ${center ? "items-center text-center" : "items-start"}`}>
      <h2 id={id} className="font-bold text-[28px] leading-9 text-brand-700 md:text-4xl md:leading-12">
        {title}
      </h2>
      <p className="text-xl text-brand-500 md:text-2xl">{subtitle}</p>
    </div>
  );
}
