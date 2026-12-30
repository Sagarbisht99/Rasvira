import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductBrowser } from "@/components/product-browser";
import {
  collections as seedCollections,
  products as seedProducts,
  SHOP_ALL,
} from "@/lib/catalog-data";
import {
  findCollection,
  getCollections,
  getProducts,
} from "@/lib/content";
import {
  ArrowUpRight,
  BookOpenIcon,
  CheckIcon,
  LeafIcon,
  SparkleIcon,
  TruckIcon,
} from "@/components/ui";

type CollectionRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  const usedSlugs = new Set(seedProducts.map((product) => product.collection));
  return [
    { slug: SHOP_ALL.slug },
    ...seedCollections
      .filter((collection) => usedSlugs.has(collection.slug))
      .map((collection) => ({ slug: collection.slug })),
  ];
}

export async function generateMetadata({
  params,
}: CollectionRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const isShopAll = slug === SHOP_ALL.slug;
  const collections = isShopAll ? [] : await getCollections();
  const collection = isShopAll ? null : findCollection(collections, slug);
  if (!isShopAll && !collection) return { title: "Page not found" };
  const page = collection ?? SHOP_ALL;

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
  const [collections, products] = await Promise.all([
    getCollections(),
    getProducts(),
  ]);
  const isShopAll = slug === SHOP_ALL.slug;
  const collection = isShopAll ? null : findCollection(collections, slug);
  if (!isShopAll && !collection) notFound();
  const page = collection ?? SHOP_ALL;
  const shelfSlug = collection?.slug ?? null;
  const pageProducts = shelfSlug
    ? products.filter((product) => product.collection === shelfSlug)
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
                ? [{ label: "Home", href: "/" }, { label: "All products" }]
                : [
                    { label: "Home", href: "/" },
                    { label: "Products", href: "/collections/shop-all" },
                    { label: page.title },
                  ]
            }
          />

          <div className="coll-hero-grid">
            <div className="coll-hero-copy" data-reveal>
              <p className="eyebrow">
                <SparkleIcon className="eyebrow-icon" />
                {isShopAll ? "All wholesale products" : `Wholesale range · Group ${page.index}`}
              </p>
              <h1 id="coll-heading" className="coll-hero-title">
                {firstWord} {restTitle ? <em>{restTitle}</em> : null}
              </h1>
              <p className="coll-hero-tagline">{page.tagline}</p>
              {page.descriptionHtml ? (
                <div className="article-content-html" dangerouslySetInnerHTML={{ __html: page.descriptionHtml }} />
              ) : (
                <p className="coll-hero-lede">{page.description}</p>
              )}

              <ul className="coll-hero-perks">
                <li>
                  <CheckIcon aria-hidden="true" />
                  {pageProducts.length} products for bulk supply
                </li>
                <li>
                  <CheckIcon aria-hidden="true" />
                  Bulk rates on request
                </li>
                <li>
                  <CheckIcon aria-hidden="true" />
                  GST bill · Delivery all over India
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
                Wholesale supply · Mumbai
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="shop-section" aria-label={`${page.title} products`}>
        <div className="container-r">
          <ProductBrowser
            products={products}
            collections={collections}
            activeCollection={isShopAll ? "shop-all" : (shelfSlug as string)}
          />
        </div>
      </section>

      <section className="shelf-help" aria-labelledby="shelf-help-heading">
        <div className="container-r">
          <div className="shelf-help-card" data-reveal>
            <div className="shelf-help-copy">
              <p className="eyebrow">
                <SparkleIcon className="eyebrow-icon" />
                Need some help?
              </p>
              <h2 id="shelf-help-heading">
                Need help choosing products? <em>Talk to our bulk team.</em>
              </h2>
              <p>
                Learn what each spice does, see dish ideas for your menu, or
                talk to our bulk team for rates, minimum order quantity and
                monthly supply.
              </p>
            </div>
            <div className="shelf-help-links">
              <Link href="/journal" className="shelf-help-link">
                <span className="shelf-help-icon" aria-hidden="true">
                  <BookOpenIcon />
                </span>
                <span>
                  <strong>Spice lessons</strong>
                  <small>Short guides from our kitchen</small>
                </span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link href="/contact" className="shelf-help-link">
                <span className="shelf-help-icon" aria-hidden="true">
                  <TruckIcon />
                </span>
                <span>
                  <strong>Bulk prices &amp; order details</strong>
                  <small>Minimum order, GST and monthly supply</small>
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
