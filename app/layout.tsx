import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { AnnouncementTicker, SiteHeader } from "@/components/site-header";
import { RevealObserver } from "@/components/reveal-observer";
import { StoreProvider } from "@/components/store-provider";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rasvira.in"),
  title: {
    default: "Rasvira — Whole Spices, Stone-ground Masalas & Indian Flavours",
    template: "%s · Rasvira",
  },
  description:
    "Shop Rasvira's small-batch whole spices, stone-ground masalas, heirloom blends, five-minute gravies and everyday staples — made slowly in our Jaipur kitchen since 1998.",
  keywords: [
    "Rasvira",
    "Indian spices online",
    "whole spices",
    "stone-ground masala",
    "garam masala",
    "Kashmiri chilli powder",
    "ready to cook gravies",
    "Indian spice brand",
    "Jaipur spices",
  ],
  openGraph: {
    title: "Rasvira — Essence of Indian Flavour",
    description:
      "Whole spices, stone-ground masalas and heirloom blends, ground slowly in small batches in Jaipur. Free delivery above ₹999.",
    type: "website",
    siteName: "Rasvira",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rasvira — Essence of Indian Flavour",
    description:
      "Whole spices, stone-ground masalas and heirloom blends, ground slowly in small batches in Jaipur.",
  },
};

export const viewport: Viewport = {
  themeColor: "#143D2E",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <StoreProvider>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <AnnouncementTicker />
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <RevealObserver />
        </StoreProvider>
      </body>
    </html>
  );
}
