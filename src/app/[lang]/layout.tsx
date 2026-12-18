import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { FloatingChat } from "@/components/layout/FloatingChat";
import { Footer } from "@/components/layout/Footer";
import { LOADER_SEEN_SCRIPT, LoadingScreen } from "@/components/layout/LoadingScreen";
import { Navbar } from "@/components/layout/Navbar";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import "../globals.css";

const helixa = localFont({
  src: [
    { path: "../../../public/fonts/Helixa-Regular.otf", weight: "400", style: "normal" },
    { path: "../../../public/fonts/Helixa-Bold.otf", weight: "700", style: "normal" },
    { path: "../../../public/fonts/Helixa-Black.otf", weight: "900", style: "normal" },
  ],
  variable: "--font-helixa-face",
  display: "swap",
});

// Helixa Book shares weight 400 with Regular, so it gets its own family.
const helixaBook = localFont({
  src: [{ path: "../../../public/fonts/Helixa-Book.otf", weight: "400", style: "normal" }],
  variable: "--font-helixa-book-face",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-inter-face",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  // Header, footer and the floating WhatsApp / WeChat widget are shared by every page.
  return (
    // suppressHydrationWarning: the head script may add the "loader seen" class before React loads.
    <html lang={lang} className={`${helixa.variable} ${helixaBook.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LOADER_SEEN_SCRIPT }} />
        <noscript>
          <style>{".pc-loader{display:none}"}</style>
        </noscript>
      </head>
      <body>
        <LoadingScreen messages={dict.common.loaderMessages} label={dict.common.loading} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-brand-700"
        >
          {dict.common.skipToContent}
        </a>
        <Navbar lang={lang} dict={dict} />
        <main id="main">{children}</main>
        <Footer lang={lang} dict={dict} />
        <FloatingChat dict={dict.chat} />
      </body>
    </html>
  );
}
