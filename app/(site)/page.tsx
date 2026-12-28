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
  title: "Rasvira — Wholesale Masala Supplier in Mumbai",
  description:
    "Rasvira sells masalas, whole spices, blends and seasonings in bulk to kirana stores, restaurants, caterers and distributors across India. Get wholesale rates from our Mumbai kitchen.",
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
        eyebrow="Wholesale prices"
        title="Order in bulk."
        titleEm="Best wholesale rates."
        text="Tell us your monthly requirement and your city. We will share bulk rates, pack sizes, and delivery time for your shop, restaurant, or distribution business."
        primary={{ label: "Get bulk price", href: "/contact#write" }}
        secondary={{
          label: "See all products",
          href: "/collections/shop-all",
        }}
        note="GST bill · Delivery all over India from Mumbai"
      />
      <WhyChooseUs />
      <JournalGuides />
      <ReviewsMarquee />
      <HomeCtaBand
        id="home-cta-fresh"
        variant="warm"
        eyebrow="Made for regular supply"
        title="One supplier."
        titleEm="Same good quality."
        text="We test every batch with the same recipe, so fresh stock reaches you on time. Start with a small trial order before placing your monthly order."
        primary={{
          label: "Place a bulk order",
          href: "/contact#write",
        }}
        secondary={{ label: "Talk to our bulk team", href: "/contact#desks" }}
        note="For shops, restaurants, caterers and distributors"
      />
      <HomeFaq />
      <CookToday />
    </>
  );
}
