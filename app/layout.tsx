import type { Metadata, Viewport } from "next";
import { Caveat, IBM_Plex_Mono, Instrument_Serif, Space_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { AnnouncementTicker, SiteHeader } from "@/components/site-header";
import { RevealObserver } from "@/components/reveal-observer";
import { StoreProvider } from "@/components/store-provider";
import { BottomContactCta } from "@/components/bottom-contact-cta";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

const hand = Caveat({
  variable: "--font-caveat",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rasvira.in"),
  title: {
    default: "Rasvira — Wholesale Masalas, Spices & Blends in Bulk | Jaipur",
    template: "%s · Rasvira",
  },
  description:
    "Rasvira is a wholesale masala supplier in Jaipur. We supply stone-ground masalas, whole spices, blends, pastes and seasonings in bulk to shops, restaurants, caterers and distributors across India.",
  keywords: [
    "Rasvira",
    "wholesale masala supplier",
    "bulk masala supplier India",
    "spice wholesaler Jaipur",
    "bulk spices for restaurants",
    "masala distributor",
    "kirana wholesale masala",
    "HORECA spice supplier",
    "private label masala",
  ],
  openGraph: {
    title: "Rasvira — Essence of Indian Flavour",
    description:
      "Whole spices, stone-ground masalas and heirloom blends in bulk for shops, restaurants, caterers and distributors. Wholesale rates from Jaipur.",
    type: "website",
    siteName: "Rasvira",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rasvira — Essence of Indian Flavour",
    description:
      "Wholesale supplier of stone-ground masalas, whole spices and blends in bulk for shops, restaurants, caterers and distributors across India.",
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
      className={`${display.variable} ${serif.variable} ${mono.variable} ${hand.variable} h-full antialiased`}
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
          <BottomContactCta />
          <RevealObserver />
        </StoreProvider>
      </body>
    </html>
  );
}
