import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const helixa = localFont({
  src: [
    { path: "../../public/fonts/Helixa-Regular.otf", weight: "400", style: "normal" },
    { path: "../../public/fonts/Helixa-Bold.otf", weight: "700", style: "normal" },
    { path: "../../public/fonts/Helixa-Black.otf", weight: "900", style: "normal" },
  ],
  variable: "--font-helixa-face",
  display: "swap",
});

// Helixa Book shares weight 400 with Regular, so it gets its own family.
const helixaBook = localFont({
  src: [{ path: "../../public/fonts/Helixa-Book.otf", weight: "400", style: "normal" }],
  variable: "--font-helixa-book-face",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-inter-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Polycolor | Your partner in mastering plastics",
  description: "Leading Indonesian provider of vibrant, high quality plastic colorant solutions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${helixa.variable} ${helixaBook.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
