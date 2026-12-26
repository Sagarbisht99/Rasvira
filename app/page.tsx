import type { Metadata } from "next";
import { GrindFeature } from "@/components/grind-feature";
import { HomeHero } from "@/components/home-hero";
import {
  Bestsellers,
  CollectionsGrid,
  CookToday,
  DealBanner,
  HomeRecipes,
  HomeStory,
  HumansSection,
  JournalGuides,
  PromoCards,
  ReviewsMarquee,
  RitualsBand,
} from "@/components/home-sections";

export const metadata: Metadata = {
  title: "Rasvira — Whole Spices, Stone-ground Masalas & Indian Flavours",
  description:
    "Shop Rasvira's small-batch whole spices, stone-ground masalas, heirloom blends, five-minute gravies and everyday staples — made slowly in our Jaipur kitchen since 1998.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <CollectionsGrid />
      <Bestsellers />
      <DealBanner />
      <HumansSection />
      <GrindFeature />
      <CookToday />
      <PromoCards />
      <HomeRecipes />
      <RitualsBand />
      <ReviewsMarquee />
      <HomeStory />
      <JournalGuides />
    </>
  );
}
