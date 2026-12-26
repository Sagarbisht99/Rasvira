"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  discountPercent,
  formatPrice,
  getProductById,
} from "@/lib/catalog-data";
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
  image: string;
  imageAlt: string;
  productId: string;
  badge: string;
};

const SLIDES: Slide[] = [
  {
    id: "real-spice",
    eyebrow: "Essence of Indian Flavour · Since 1998",
    title: "Real spice.",
    titleEm: "Timeless flavour.",
    lede: "Whole spices, stone-ground masalas and heirloom blends — roasted slowly, ground in small batches and packed fresh in our Jaipur kitchen.",
    primary: { label: "Shop all spices", href: "/collections/shop-all" },
    secondary: { label: "Explore our shelves", href: "/collections/whole-spices" },
    image: "/images/hero-thali.jpg",
    imageAlt:
      "A traditional Indian thali with curries, dal, rice and fresh roti served on a brass plate",
    productId: "garam-masala",
    badge: "Nani's 13-spice blend",
  },
  {
    id: "slow-grind",
    eyebrow: "Stone-ground · Small batch",
    title: "Ground slow.",
    titleEm: "Never scorched.",
    lede: "Our stone chakki turns whole spices at low temperature, so the essential oils stay in the powder — not in the air. That is where the aroma lives.",
    primary: { label: "Shop stone-ground", href: "/collections/stone-ground" },
    secondary: { label: "Why we grind cold", href: "/about#method" },
    image: "/images/spice-whole.jpg",
    imageAlt:
      "Whole Indian spices, green chillies, ginger and garlic arranged on a whitewashed wooden table",
    productId: "kashmiri-chilli-powder",
    badge: "Deep ruby colour",
  },
  {
    id: "five-minute",
    eyebrow: "Ready in five minutes",
    title: "Weeknight dinner,",
    titleEm: "slow-cooked soul.",
    lede: "The gravies our dining room is known for, cooked down into honest mixes. Add paneer, add cream, take the credit.",
    primary: { label: "Shop ready-to-cook", href: "/collections/ready-to-cook" },
    secondary: { label: "See the marinades", href: "/products/tandoori-marinade-mix" },
    image: "/images/dish-paneer.jpg",
    imageAlt:
      "Paneer simmered in a rich golden tomato-cashew gravy with fresh coriander",
    productId: "paneer-shahi-korma-mix",
    badge: "5-minute gravy",
  },
  {
    id: "sunday-biryani",
    eyebrow: "Today's pick · 25% off",
    title: "Saffron rice.",
    titleEm: "Every grain separate.",
    lede: "Our dining-room biryani masala carries saffron, rose petals and thirteen whole spices. Layer it with aged basmati and seal the handi on dum.",
    primary: { label: "Shop the deal", href: "/products/shahi-biryani-masala" },
    secondary: { label: "Shop signature blends", href: "/collections/signature-blends" },
    image: "/images/dish-biryani.jpg",
    imageAlt:
      "A steaming bowl of dum biryani with saffron rice, fried onions and whole spices",
    productId: "shahi-biryani-masala",
    badge: "Deal of the day",
  },
];

const AUTO_ADVANCE_MS = 6500;

export function HomeHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const slide = SLIDES[active];
  const product = getProductById(slide.productId);
  const discount = product ? discountPercent(product) : 0;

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
              {["MK", "AS", "RD"].map((initials) => (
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
                <strong>4.9 from 12,000+ kitchens</strong> across 140+ Indian
                cities
              </p>
            </div>
          </div>
        </div>

        <div className="home-hero-art">
          <div className="home-hero-disc" aria-hidden="true" />
          <LeafSprig className="home-hero-sprig" />

          <div className="home-hero-arch-wrap">
            <div className="home-hero-arch">
              <Image
                key={slide.image}
                src={slide.image}
                alt={slide.imageAlt}
                fill
                priority={active === 0}
                sizes="(max-width: 1023px) 92vw, 46vw"
                className="home-hero-img object-cover"
              />
              <div className="home-hero-arch-shade" aria-hidden="true" />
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
                    {discount > 0 ? `Save ${discount}% today` : "Featured this week"}
                  </span>
                  <Link
                    href={`/products/${product.slug}`}
                    className="home-hero-spot-name"
                  >
                    {product.name}
                  </Link>
                  <span className="home-hero-spot-price">
                    <strong>{formatPrice(product.price)}</strong>
                    {product.mrp ? <s>{formatPrice(product.mrp)}</s> : null}
                    <small>{product.weight}</small>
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
