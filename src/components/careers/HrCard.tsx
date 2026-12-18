import type { Dictionary } from "@/i18n/getDictionary";
import { hrEmailUrl, HR_EMAIL, whatsappUrl } from "@/lib/contact";

type Dict = Dictionary["jobPage"];

/** Figma "Questions?" card: brand blue to teal gradient, 20/32 white copy. */
export function HrCard({ dict }: { dict: Dict }) {
  const link = "underline decoration-white/50 underline-offset-4 transition-[text-decoration-color] hover:decoration-white";
  return (
    <section
      aria-labelledby="hr-card-title"
      className="flex flex-col gap-2.5 rounded-md bg-[linear-gradient(90deg,#0044a2_0%,#008377_108%)] px-5 py-3.5 text-lg leading-8 text-hero-text transition-[translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-card-hover sm:text-xl"
    >
      <h2 id="hr-card-title" className="font-black">
        {dict.hrTitle}
      </h2>
      <p>
        {dict.hrBodyStart}{" "}
        <a href={hrEmailUrl} className={`break-words ${link}`}>
          {HR_EMAIL}
        </a>{" "}
        {dict.hrBodyMiddle}{" "}
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={link}>
          {dict.hrWhatsapp}
        </a>
        .
      </p>
    </section>
  );
}
