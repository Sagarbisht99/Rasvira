"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/catalog-data";
import { ProductBuyControls } from "./cart-controls";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeftIcon,
  ChevronRightIcon,
  LeafSprig,
  MandalaCorner,
  RotatingSeal,
  SparkleIcon,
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
    eyebrow: "Masala supplier in Mumbai",
    title: "Fresh masalas.",
    titleEm: "Bulk supply.",
    lede: "We supply masalas in bulk to shops, hotels, and distributors. You get good quality, fair prices, and on-time delivery.",
    primary: { label: "Get bulk price", href: "/contact#write" },
    secondary: { label: "See all products", href: "/collections/shop-all" },
    productId: "garam-masala",
    badge: "Bulk supply · Mumbai",
  },
  {
    id: "buy-kilo",
    eyebrow: "For shops and restaurants",
    title: "Wholesale spices.",
    titleEm: "Direct from Mumbai.",
    lede: "We pack whole spices, ground masalas, and ready mixes in our Mumbai kitchen for your shop or business.",
    primary: { label: "Ask for bulk price", href: "/contact#write" },
    secondary: { label: "See whole spices", href: "/collections/whole-spices" },
    productId: "kashmiri-chilli-powder",
    badge: "Bulk packs for business",
  },
  {
    id: "same-taste",
    eyebrow: "For restaurants and caterers",
    title: "Same good taste.",
    titleEm: "Every time.",
    lede: "We grind fresh spices every week with the same recipe, so your food always tastes great.",
    primary: { label: "Talk to our bulk team", href: "/contact#write" },
    secondary: { label: "See ready-to-cook", href: "/collections/ready-to-cook" },
    productId: "paneer-shahi-korma-mix",
    badge: "Fixed recipe · Tested every batch",
  },
  {
    id: "good-margin",
    eyebrow: "For kirana stores",
    title: "Daily use masalas.",
    titleEm: "Good shop profit.",
    lede: "Stock the spices your customers buy every day. We offer clear rates, a proper GST bill, and regular delivery.",
    primary: { label: "Become a distributor", href: "/contact#write" },
    secondary: { label: "See our masala mixes", href: "/collections/signature-blends" },
    productId: "shahi-biryani-masala",
    badge: "GST bill · Supply across India",
  },
];

const AUTO_ADVANCE_MS = 8000;

export function HomeHero({ products }: { products: Product[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const slide = SLIDES[active];
  const product = products.find((item) => item.id === slide.productId);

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


        </div>

        <div className="home-hero-art">
          <div className="home-hero-disc" aria-hidden="true" />
          <LeafSprig className="home-hero-sprig" />

          <div className="home-hero-arch-wrap">
            <div className="home-hero-showcase">
              <Image
                src="/images/hero-product-lineup.png"
                alt="The Rasvira wholesale range — cumin, turmeric, chilli, biryani masala and paneer tikka marinade packs"
                width={1344}
                height={757}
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
                  aria-label={`See ${product.name}`}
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
                    <strong>Bulk price</strong>
                    <small>on request · {product.weight}</small>
                  </span>
                </div>
                <ProductBuyControls
                  product={product}
                  variant="spot"
                  label="Add to cart"
                  addedLabel="Added"
                />
              </div>
            ) : null}
          </div>

          <div className="home-hero-seal" aria-hidden="true">
            <RotatingSeal />
          </div>
        </div>
      </div>

      <button
        type="button"
        className="home-hero-side-nav prev icon-button"
        onClick={() => goTo(active - 1)}
        aria-label="Previous slide"
      >
        <ChevronLeftIcon />
      </button>
      <button
        type="button"
        className="home-hero-side-nav next icon-button"
        onClick={() => goTo(active + 1)}
        aria-label="Next slide"
      >
        <ChevronRightIcon />
      </button>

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
        </div>
      </div>
    </section>
  );
}
