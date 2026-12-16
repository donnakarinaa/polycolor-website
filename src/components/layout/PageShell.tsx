import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { FloatingChat } from "./FloatingChat";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

/** Site chrome shared by every page: skip link, fixed navbar, footer and the floating chat button. */
export function PageShell({ lang, dict, children }: { lang: Locale; dict: Dictionary; children: ReactNode }) {
  return (
    <>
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
    </>
  );
}
