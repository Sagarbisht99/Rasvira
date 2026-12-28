import type { ReactNode } from "react";
import { BottomContactCta } from "@/components/bottom-contact-cta";
import { CartProvider } from "@/components/cart-provider";
import { EnquiryProvider } from "@/components/enquiry-provider";
import { RevealObserver } from "@/components/reveal-observer";
import { SiteFooter } from "@/components/site-footer";
import { AnnouncementTicker, SiteHeader } from "@/components/site-header";
import { SiteProvider } from "@/components/site-provider";
import {
  getCollections,
  getProducts,
  getSiteIdentity,
  pickDealProduct,
} from "@/lib/content";
import { SITE_URL } from "@/lib/seo";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const [site, collections, products] = await Promise.all([
    getSiteIdentity(),
    getCollections(),
    getProducts(),
  ]);
  const deal = pickDealProduct(products) ?? null;

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: SITE_URL,
    logo: `${SITE_URL}/images/rasvira-mark.png`,
    email: site.email,
    telephone: site.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.addressLines[0],
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400061",
      addressCountry: "IN",
    },
    sameAs: [SITE_URL],
  };

  return (
    <SiteProvider site={site} collections={collections} deal={deal}>
      <CartProvider>
        <EnquiryProvider>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <AnnouncementTicker />
          <BottomContactCta />
          <RevealObserver />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
          />
        </EnquiryProvider>
      </CartProvider>
    </SiteProvider>
  );
}
