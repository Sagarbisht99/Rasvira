import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductBrowser } from "@/components/product-browser";
import {
  collections,
  getCollection,
  getCollectionPage,
  getProductsByCollection,
  products,
  SHOP_ALL,
  type CollectionSlug,
} from "@/lib/catalog-data";
import {
  ArrowUpRight,
  BookOpenIcon,
  CheckIcon,
  LeafIcon,
  SparkleIcon,
  SproutIcon,
  TruckIcon,
} from "@/components/ui";

type CollectionRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [
    { slug: SHOP_ALL.slug },
    ...collections.map((collection) => ({ slug: collection.slug })),
  ];
}

export async function generateMetadata({
  params,
}: CollectionRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getCollectionPage(slug);
  if (!page) return { title: "Collection not found" };

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/collections/${page.slug}` },
    openGraph: {
      title: `${page.title} · Rasvira`,
      description: page.description,
      images: [{ url: page.image, alt: page.imageAlt }],
    },
  };
}

export default async function CollectionPage({ params }: CollectionRouteProps) {
  const { slug } = await params;
  const page = getCollectionPage(slug);
  if (!page) notFound();

  const isShopAll = page.slug === "shop-all";
  const collection = isShopAll ? null : getCollection(page.slug);
  const pageProducts = collection
    ? getProductsByCollection(collection.slug)
    : products;

  const [firstWord, ...restWords] = page.title.split(" ");
  const restTitle = restWords.join(" ");

  return (
    <>
      <section
        className="coll-hero"
        style={{ "--coll-tone": page.tone } as CSSProperties}
        aria-labelledby="coll-heading"
      >
        <div className="container-r">
          <Breadcrumbs
            className="coll-hero-crumbs"
            items={
              isShopAll
                ? [{ label: "Home", href: "/" }, { label: "Shop all spices" }]
                : [
                    { label: "Home", href: "/" },
                    { label: "Shop", href: "/collections/shop-all" },
                    { label: page.title },
                  ]
            }
          />

          <div className="coll-hero-grid">
            <div className="coll-hero-copy" data-reveal>
              <p className="eyebrow">
                <SparkleIcon className="eyebrow-icon" />
                {isShopAll ? "The full spice rack" : `Shelf ${page.index} · Rasvira spice room`}
              </p>
              <h1 id="coll-heading" className="coll-hero-title">
                {firstWord} {restTitle ? <em>{restTitle}</em> : null}
              </h1>
              <p className="coll-hero-tagline">{page.tagline}</p>
              <p className="coll-hero-lede">{page.description}</p>

              <ul className="coll-hero-perks">
                <li>
                  <CheckIcon aria-hidden="true" />
                  {pageProducts.length} small-batch picks
                </li>
                <li>
                  <CheckIcon aria-hidden="true" />
                  Free delivery above ₹999
                </li>
                <li>
                  <CheckIcon aria-hidden="true" />
                  Dispatched within 24 hours
                </li>
              </ul>
            </div>

            <div className="coll-hero-art" data-reveal>
              <div className="coll-hero-frame">
                <Image
                  src={page.image}
                  alt={page.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 899px) 92vw, 42vw"
                  className="object-cover"
                />
              </div>
              <span className="coll-hero-num" aria-hidden="true">
                {page.index}
              </span>
              <span className="coll-hero-stamp">
                <LeafIcon aria-hidden="true" />
                Stone-ground · Small batch
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="shop-section" aria-label={`${page.title} products`}>
        <div className="container-r">
          <ProductBrowser
            products={pageProducts}
            activeCollection={
              isShopAll ? "shop-all" : (page.slug as CollectionSlug)
            }
          />
        </div>
      </section>

      <section className="shelf-help" aria-labelledby="shelf-help-heading">
        <div className="container-r">
          <div className="shelf-help-card" data-reveal>
            <div className="shelf-help-copy">
              <p className="eyebrow">
                <SparkleIcon className="eyebrow-icon" />
                A little guidance
              </p>
              <h2 id="shelf-help-heading">
                Not sure where to start? <em>We&apos;ve got you.</em>
              </h2>
              <p>
                Learn what each spice actually does, find a recipe for tonight,
                or let our three-question quiz point you to a comforting ritual.
              </p>
            </div>
            <div className="shelf-help-links">
              <Link href="/journal" className="shelf-help-link">
                <span className="shelf-help-icon" aria-hidden="true">
                  <BookOpenIcon />
                </span>
                <span>
                  <strong>Spice school</strong>
                  <small>Short guides from our kitchen</small>
                </span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link href="/rituals" className="shelf-help-link">
                <span className="shelf-help-icon" aria-hidden="true">
                  <SproutIcon />
                </span>
                <span>
                  <strong>Rasvira Rituals</strong>
                  <small>Five-minute cups &amp; everyday comfort</small>
                </span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link href="/contact" className="shelf-help-link">
                <span className="shelf-help-icon" aria-hidden="true">
                  <TruckIcon />
                </span>
                <span>
                  <strong>Orders &amp; delivery</strong>
                  <small>Tracking, returns and bulk queries</small>
                </span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
