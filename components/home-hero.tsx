"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getProductById } from "@/lib/catalog-data";
import { AddToBagButton } from "./add-to-bag-button";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeftIcon,
  ChevronRightIcon,
  LeafSprig,
  MandalaCorner,
  RotatingSeal,
  SparkleIcon,
  StarIcon,
} from "./ui";

type Slide = {
  id: string;
  eyebrow: string;
  title: string;
  titleEm: string;
  lede: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  productId: string;
  badge: string;
};

const SLIDES: Slide[] = [
  {
    id: "bulk-supply",
    eyebrow: "Wholesale masala supplier · Jaipur · Since 1998",
    title: "Masala in bulk.",
    titleEm: "Made to sell.",
    lede: "We supply fresh stone-ground masalas to shopkeepers, restaurants, caterers and distributors across India. One fixed recipe, a fair bulk price and stock that reaches you on time.",
    primary: { label: "Get a bulk quote", href: "/contact#write" },
    secondary: { label: "See all products", href: "/collections/shop-all" },
    productId: "garam-masala",
    badge: "Wholesale only · Since 1998",
  },
  {
    id: "buy-kilo",
    eyebrow: "For shops, restaurants & distributors",
    title: "Buy by the kilo.",
    titleEm: "Sell with confidence.",
    lede: "Whole spices, masalas, blends and seasonings — all made in our Jaipur kitchen and packed for your business. No retail counter. Only wholesale.",
    primary: { label: "Request bulk price", href: "/contact#write" },
    secondary: { label: "See the shelves", href: "/collections/whole-spices" },
    productId: "kashmiri-chilli-powder",
    badge: "Bulk packs for business",
  },
  {
    id: "same-taste",
    eyebrow: "Restaurants, cloud kitchens & caterers",
    title: "One spoon.",
    titleEm: "Same taste every time.",
    lede: "Your customers come back for the same taste. Our fixed recipes and weekly grinding keep every batch consistent — so your dal, biryani and curries never change.",
    primary: { label: "Talk to bulk desk", href: "/contact#write" },
    secondary: { label: "See ready-to-cook", href: "/collections/ready-to-cook" },
    productId: "paneer-shahi-korma-mix",
    badge: "Fixed recipe · Batch tested",
  },
  {
    id: "good-margin",
    eyebrow: "Kirana stores & distributors",
    title: "Good margin.",
    titleEm: "Fast-moving stock.",
    lede: "Stock the masalas your customers already buy every week. Clear bulk pricing, GST invoice and regular supply from Jaipur — so your shelves stay full.",
    primary: { label: "Become a distributor", href: "/contact#write" },
    secondary: { label: "See signature blends", href: "/collections/signature-blends" },
    productId: "shahi-biryani-masala",
    badge: "GST invoice · Pan-India supply",
  },
];

const AUTO_ADVANCE_MS = 6500;

export function HomeHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const slide = SLIDES[active];
  const product = getProductById(slide.productId);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % SLIDES.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused, reduceMotion]);

  const goTo = (index: number) =>
    setActive((index + SLIDES.length) % SLIDES.length);

  return (
    <section
      className="home-hero"
      id="home"
      aria-roledescription="carousel"
      aria-label="Rasvira highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <MandalaCorner className="home-hero-mandala" />
      <div className="home-hero-glow" aria-hidden="true" />

      <div className="container-r home-hero-inner">
        <div className="home-hero-copy" key={slide.id}>
          <p className="hero-chip home-hero-chip">
            <span className="hero-chip-dot" aria-hidden="true" />
            <span>{slide.eyebrow}</span>
          </p>

          <h1 className="hero-title home-hero-title">
            <span>{slide.title}</span>
            <span className="hero-em">{slide.titleEm}</span>
          </h1>

          <p className="hero-lede home-hero-lede">{slide.lede}</p>

          <div className="hero-actions home-hero-actions">
            <Link href={slide.primary.href} className="btn btn-primary btn-lg">
              {slide.primary.label}
              <ArrowUpRight className="btn-icon arrow-icon" />
            </Link>
            <Link href={slide.secondary.href} className="btn btn-outline btn-lg">
              {slide.secondary.label}
              <ArrowRight className="btn-icon arrow-icon" />
            </Link>
          </div>

          <div className="hero-proof home-hero-proof">
            <div className="avatar-stack" aria-hidden="true">
              {["RS", "AV", "SY"].map((initials) => (
                <span className="avatar" key={initials}>
                  {initials}
                </span>
              ))}
            </div>
            <div className="hero-proof-copy">
              <span className="hero-stars" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((star) => (
                  <StarIcon key={star} />
                ))}
              </span>
              <p>
                <strong>Trusted by 500+ stores, kitchens</strong> and
                distributors across India
              </p>
            </div>
          </div>
        </div>

        <div className="home-hero-art">
          <div className="home-hero-disc" aria-hidden="true" />
          <LeafSprig className="home-hero-sprig" />

          <div className="home-hero-arch-wrap">
            <div className="home-hero-showcase">
              <Image
                src="/images/hero-product-range.png"
                alt="The Rasvira range — whole cumin, turmeric powder, poha, shahi biryani masala, paneer tikka mix and marinade packs"
                width={1219}
                height={718}
                priority
                sizes="(max-width: 1023px) 94vw, 54vw"
                className="home-hero-showcase-img"
              />
              <span className="home-hero-badge">
                <SparkleIcon aria-hidden="true" />
                {slide.badge}
              </span>
            </div>

            {product ? (
              <div className="home-hero-spot" key={`spot-${product.id}`}>
                <Link
                  href={`/products/${product.slug}`}
                  className="home-hero-spot-thumb"
                  aria-label={`View ${product.name}`}
                >
                  <Image
                    src={product.image}
                    alt=""
                    fill
                    sizes="84px"
                    className="object-cover"
                  />
                </Link>
                <div className="home-hero-spot-copy">
                  <span className="home-hero-spot-kicker">
                    Ready for bulk supply
                  </span>
                  <Link
                    href={`/products/${product.slug}`}
                    className="home-hero-spot-name"
                  >
                    {product.name}
                  </Link>
                  <span className="home-hero-spot-price">
                    <strong>Bulk rate</strong>
                    <small>on enquiry · {product.weight}</small>
                  </span>
                </div>
                <AddToBagButton
                  productId={product.id}
                  label="Add"
                  addedLabel="Added"
                  icon="plus"
                  className="home-hero-spot-add"
                />
              </div>
            ) : null}
          </div>

          <div className="home-hero-seal" aria-hidden="true">
            <RotatingSeal />
          </div>
        </div>
      </div>

      <div className="container-r home-hero-controls">
        <div className="home-hero-dots" role="tablist" aria-label="Choose a slide">
          {SLIDES.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`Slide ${index + 1}: ${item.title} ${item.titleEm}`}
              className={`home-hero-dot ${index === active ? "is-active" : ""}`}
              onClick={() => goTo(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <i aria-hidden="true">
                {index === active ? (
                  <b
                    key={`${active}-${paused}-${reduceMotion}`}
                    className={`home-hero-progress ${paused ? "is-paused" : ""}`}
                  />
                ) : null}
              </i>
            </button>
          ))}
        </div>

        <div className="home-hero-nav">
          <span className="home-hero-count" aria-live="polite">
            {String(active + 1).padStart(2, "0")}
            <small>/ {String(SLIDES.length).padStart(2, "0")}</small>
          </span>
          <button
            type="button"
            className="icon-button"
            onClick={() => goTo(active - 1)}
            aria-label="Previous slide"
          >
            <ChevronLeftIcon />
          </button>
          <button
            type="button"
            className="icon-button"
            onClick={() => goTo(active + 1)}
            aria-label="Next slide"
          >
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
