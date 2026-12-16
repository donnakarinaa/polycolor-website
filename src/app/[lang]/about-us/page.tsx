import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { ComingSoon } from "@/components/sections/ComingSoon";
import { hasLocale, localeHref, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { routes } from "@/lib/site";

// Placeholder until the about-us design is ready.

export async function generateMetadata({ params }: PageProps<"/[lang]/about-us">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: `${dict.nav.about} | Polycolor`,
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, localeHref(l, routes.about)])) },
  };
}

export default async function Page({ params }: PageProps<"/[lang]/about-us">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <PageShell lang={lang} dict={dict}>
      <ComingSoon lang={lang} title={dict.nav.about} dict={dict.comingSoon} />
    </PageShell>
  );
}
