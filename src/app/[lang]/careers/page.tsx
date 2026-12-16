import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { ComingSoon } from "@/components/sections/ComingSoon";
import { hasLocale, localeHref, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { routes } from "@/lib/site";

// Placeholder until the careers design is ready.

export async function generateMetadata({ params }: PageProps<"/[lang]/careers">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: `${dict.nav.careers} | Polycolor`,
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, localeHref(l, routes.careers)])) },
  };
}

export default async function Page({ params }: PageProps<"/[lang]/careers">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <PageShell lang={lang} dict={dict}>
      <ComingSoon lang={lang} title={dict.nav.careers} dict={dict.comingSoon} />
    </PageShell>
  );
}
