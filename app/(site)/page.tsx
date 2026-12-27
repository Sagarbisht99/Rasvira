import type { Metadata } from "next";
import { HomeCtaBand, HomeFaq, WhyChooseUs } from "@/components/home-extras";
import { HomeHero } from "@/components/home-hero";
import { HERO_PRODUCT_IDS } from "@/lib/catalog-data";
import { findProductById, getProducts } from "@/lib/content";
import {
  Bestsellers,
  CollectionsGrid,
  CookToday,
  JournalGuides,
  ReviewsMarquee,
} from "@/components/home-sections";

export const metadata: Metadata = {
  title: "Rasvira — Wholesale Masala Supplier in Mumbai | Bulk Spices & Blends",
  description:
    "Rasvira supplies stone-ground masalas, whole spices, blends and seasonings in bulk to kirana stores, restaurants, caterers and distributors across India. Get wholesale rates from our Mumbai kitchen.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const products = await getProducts();
  const heroProducts = HERO_PRODUCT_IDS.map((id) =>
    findProductById(products, id),
  ).filter((product): product is NonNullable<typeof product> => Boolean(product));

  return (
    <>
      <HomeHero products={heroProducts} />
      <CollectionsGrid />
      <Bestsellers />
      <HomeCtaBand
        id="home-cta-shop"
        variant="paper"
        eyebrow="Wholesale pricing"
        title="Buy by the kilo."
        titleEm="Not by the packet."
        text="Tell us your monthly volume and city. We'll share bulk rates, pack sizes and delivery time for your shop, restaurant or distribution business."
        primary={{ label: "Get a bulk quote", href: "/contact#write" }}
        secondary={{
          label: "See all products",
          href: "/collections/shop-all",
        }}
        note="GST invoice · Pan-India dispatch from Mumbai"
      />
      <WhyChooseUs />
      <JournalGuides />
      <ReviewsMarquee />
      <HomeCtaBand
        id="home-cta-fresh"
        variant="warm"
        eyebrow="Built for repeat supply"
        title="One supplier."
        titleEm="Zero quality surprises."
        text="Fixed recipes, batch-tested spices and fresh stock that arrives when you need it. Start with a small trial order, then scale to your monthly requirement."
        primary={{
          label: "Start a bulk order",
          href: "/contact#write",
        }}
        secondary={{ label: "Talk to bulk desk", href: "/contact#desks" }}
        note="For shops, restaurants, caterers and distributors"
      />
      <HomeFaq />
      <CookToday />
    </>
  );
}
