import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { HOME_PRODUCT_SLUGS } from "@/lib/catalog-data";
import {
  findProduct,
  getArticles,
  getCollections,
  getProducts,
  pickBestsellers,
  pickFeaturedArticles,
} from "@/lib/content";
import { COOK_TODAY, REVIEWS } from "@/lib/site-data";
import { DinnerCarousel } from "./dinner-carousel";
import { EnquiryButton } from "./enquiry-button";
import {
  ArrowRight,
  ArrowUpRight,
  ClockIcon,
  SparkleIcon,
  StarIcon,
} from "./ui";

/* ---------------------------- Collections grid ---------------------------- */

const SHELF_THEMES: Record<
  string,
  { bg: string; band: string; border: string; shadow: string; label: string }
> = {
  "whole-spices": {
    bg: "#6fc7f2",
    band: "#d4ebfb",
    border: "#174b74",
    shadow: "#174b74",
    label: "Whole Spices",
  },
  "stone-ground": {
    bg: "#b475df",
    band: "#ecdaf8",
    border: "#4d2b6b",
    shadow: "#4d2b6b",
    label: "Powdered Spices",
  },
  "signature-blends": {
    bg: "#ff6a1a",
    band: "#ffd9bd",
    border: "#8a2d05",
    shadow: "#8a2d05",
    label: "Blended Masalas",
  },
  "ready-to-cook": {
    bg: "#6fd6a8",
    band: "#d4f2e2",
    border: "#1c5c45",
    shadow: "#1c5c45",
    label: "Ready to Cook",
  },
  pastes: {
    bg: "#ff5a5f",
    band: "#ffd6d7",
    border: "#7d1d21",
    shadow: "#7d1d21",
    label: "Fresh Pastes",
  },
  "kitchen-staples": {
    bg: "#7dbbf0",
    band: "#dbeafb",
    border: "#204c74",
    shadow: "#204c74",
    label: "Kitchen Staples",
  },
  seasonings: {
    bg: "#f7d34e",
    band: "#fff1bd",
    border: "#73520a",
    shadow: "#73520a",
    label: "Seasonings",
  },
};

export async function CollectionsGrid() {
  const collections = await getCollections();
  if (collections.length === 0) return null;

  return (
    <section className="home-colls shelf-section" aria-labelledby="home-colls-heading">
      <div className="container-r">
        <div className="shelf-head" data-reveal>
          <h2 id="home-colls-heading" className="shelf-title">
            Jump to a shelf
          </h2>
          <Link href="/collections/shop-all" className="shelf-see-all">
            View products
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="shelf-grid">
          {collections.map((collection, index) => {
            const theme = SHELF_THEMES[collection.slug];
            return (
              <Link
                key={collection.slug}
                href={`/collections/${collection.slug}`}
                className="shelf-card shelf-card-category"
                data-reveal
                style={
                  {
                    "--shelf-bg": theme?.bg ?? "#f0a02a",
                    "--shelf-band": theme?.band ?? "#f6e5c5",
                    "--shelf-border": theme?.border ?? "#143d2e",
                    "--shelf-shadow": theme?.shadow ?? "#143d2e",
                    "--reveal-delay": `${index * 55}ms`,
                  } as CSSProperties
                }
              >
                <span className="shelf-media shelf-media-category">
                  <Image
                    src={collection.image}
                    alt={collection.imageAlt}
                    fill
                    sizes="(max-width: 519px) 46vw, (max-width: 819px) 30vw, (max-width: 1119px) 23vw, 14vw"
                    className="shelf-cat-img"
                  />
                </span>
                <span className="shelf-band shelf-band-category">
                  <span className="shelf-label">
                    {theme?.label ?? collection.title}
                  </span>
                  <span className="shelf-view-cat">
                    View category
                    <ArrowUpRight aria-hidden="true" />
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Bestsellers ------------------------------ */

export async function Bestsellers() {
  const products = await getProducts();
  const shelfProducts = HOME_PRODUCT_SLUGS.map((slug) =>
    findProduct(products, slug),
  ).filter((product): product is NonNullable<typeof product> => Boolean(product));
  const bestsellers = shelfProducts.length
    ? shelfProducts
    : pickBestsellers(products, 10);
  if (bestsellers.length === 0) return null;

  const renderShelfCard = (product: (typeof bestsellers)[number]) => (
    <article key={product.id} className="shelf-card" data-reveal>
      <Link
        href={`/products/${product.slug}`}
        className="shelf-media"
        aria-label={`View ${product.name}`}
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 519px) 44vw, (max-width: 1119px) 22vw, 19vw"
          className="object-cover"
        />
      </Link>
      <div className="shelf-band">
        <Link href={`/products/${product.slug}`} className="shelf-label">
          {product.name}
        </Link>
        <ArrowRight className="shelf-arrow" aria-hidden="true" />
      </div>
      <EnquiryButton
        productName={product.name}
        label="Enquiry"
        className="shelf-enquiry-btn"
      />
    </article>
  );

  return (
    <section className="home-bests shelf-section" aria-labelledby="home-bests-heading">
      <div className="container-r">
        <div className="shelf-head" data-reveal>
          <h2 id="home-bests-heading" className="shelf-title">
            The ones that sell out first.
          </h2>
        </div>

        <div className="shelf-grid">
          {bestsellers.map(renderShelfCard)}
        </div>
        <div className="shelf-foot" data-reveal>
          <Link href="/collections/shop-all" className="btn btn-outline">
            View products
            <ArrowRight className="btn-icon arrow-icon" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Cook today -------------------------------- */

export function CookToday() {
  return <DinnerCarousel items={COOK_TODAY} />;
}

/* ----------------------------- Reviews marquee ---------------------------- */

export function ReviewsMarquee() {
  return (
    <section className="reviews-section" aria-labelledby="reviews-heading">
      <div className="container-r">
        <div className="reviews-head" data-reveal>
          <div>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              Notes from our wholesale buyers
            </p>
            <h2 id="reviews-heading" className="section-title">
              Straight from <em>the shop floor.</em>
            </h2>
          </div>

          <div className="reviews-summary">
            <strong>4.9</strong>
            <span>
              <span className="reviews-summary-stars" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((star) => (
                  <StarIcon key={star} />
                ))}
              </span>
              <small>from 500+ stores, kitchens &amp; distributors</small>
            </span>
          </div>
        </div>
      </div>

      <div className="reviews-marquee">
        <div className="reviews-track">
          {[0, 1].map((copy) => (
            <div
              className="review-group"
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
            >
              {REVIEWS.map((review) => (
                <article className="review-card" key={`${copy}-${review.name}`}>
                  <span className="review-quote-mark" aria-hidden="true">
                    &ldquo;
                  </span>
                  <span className="review-stars" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <StarIcon key={star} />
                    ))}
                  </span>
                  <p className="review-text">&ldquo;{review.quote}&rdquo;</p>
                  <footer className="review-footer">
                    <span className="review-avatar" aria-hidden="true">
                      <Image
                        src={review.image}
                        alt=""
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </span>
                    <span className="review-meta">
                      <strong>{review.name}</strong>
                      <small>{review.meta}</small>
                    </span>
                  </footer>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Journal guides ---------------------------- */

export async function JournalGuides() {
  const stories = pickFeaturedArticles(await getArticles(), 5);
  if (stories.length === 0) return null;

  return (
    <section
      className="home-journal journal-teasers-section"
      aria-labelledby="guides-heading"
    >
      <div className="container-r">
        <div className="journal-teasers-head" data-reveal>
          <div>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              The Rasvira Journal
            </p>
            <h2 id="guides-heading" className="journal-teasers-title">
              From the <em>journal.</em>
            </h2>
          </div>
          <div className="journal-teasers-aside">
            <p>
              Spice guides, honest recipes and small kitchen wisdom from the
              people who grind, roast and taste every batch.
            </p>
            <Link href="/journal" className="section-link">
              See all lessons
              <ArrowUpRight className="arrow-icon" />
            </Link>
          </div>
        </div>

        <div className="journal-teaser-grid">
          {stories.map((article, index) => (
            <article
              key={article.slug}
              className="journal-teaser"
              data-reveal
              style={{ "--reveal-delay": `${index * 65}ms` } as CSSProperties}
            >
              <Link
                href={`/journal/${article.slug}`}
                className="journal-teaser-media"
                aria-label={`Read ${article.title}`}
              >
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  sizes="(max-width: 639px) 46vw, (max-width: 1119px) 30vw, 19vw"
                  className="object-cover"
                />
                {article.lesson ? (
                  <span className="journal-teaser-lesson">
                    {article.lesson}
                  </span>
                ) : null}
                <span className="journal-teaser-chip">{article.category}</span>
              </Link>

              <div className="journal-teaser-body">
                <p className="journal-teaser-meta">
                  <span>{article.dateLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="journal-read">
                    <ClockIcon aria-hidden="true" />
                    {article.readTime} min read
                  </span>
                </p>
                <h3>
                  <Link href={`/journal/${article.slug}`}>{article.title}</Link>
                </h3>
                <p className="journal-teaser-excerpt">{article.excerpt}</p>
                <Link
                  href={`/journal/${article.slug}`}
                  className="journal-teaser-link"
                >
                  Read story
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
