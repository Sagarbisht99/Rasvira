import type { Metadata, Viewport } from "next";
import {
  Caveat,
  IBM_Plex_Mono,
  Instrument_Serif,
  Space_Grotesk,
} from "next/font/google";
import { getSiteIdentity } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";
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

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteIdentity();

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${site.name} — Wholesale Masalas, Spices & Blends in Bulk | Jaipur`,
      template: `%s | ${site.name}`,
    },
    description:
      `${site.name} is a wholesale masala supplier in Jaipur. We supply stone-ground masalas, whole spices, blends, pastes and seasonings in bulk to shops, restaurants, caterers and distributors across India.`,
    applicationName: site.name,
    keywords: [
      site.name,
      "Rasvira Masale",
      "wholesale masala supplier",
      "bulk masala supplier India",
      "spice wholesaler Jaipur",
      "bulk spices for restaurants",
      "masala distributor",
      "kirana wholesale masala",
      "HORECA spice supplier",
      "private label masala",
      "buy spices in bulk India",
    ],
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: `${site.name} — Wholesale Masala Supplier in Jaipur`,
      description:
        "Stone-ground masalas, whole spices, blends and seasonings in bulk for shops, restaurants, caterers and distributors across India.",
      url: SITE_URL,
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      images: [{ url: "/images/hero-thali.jpg", width: 1200, height: 630, alt: `${site.name} spices and masalas` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${site.name} — Wholesale Masala Supplier in Jaipur`,
      description:
        "Bulk masalas, whole spices and blends supplied from Jaipur to businesses across India.",
      images: ["/images/hero-thali.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    category: "food",
  };
}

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
      <body className="min-h-full">{children}</body>
    </html>
  );
}
