import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getArticles, getCollections, getProducts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "Browse the main pages, product groups, products and journal stories on Rasvira.",
  alternates: { canonical: "/sitemap" },
  robots: { index: true, follow: true },
};

export default async function SitemapPage() {
  const [collections, products, articles] = await Promise.all([
    getCollections(),
    getProducts(),
    getArticles(),
  ]);

  const productsByCollection = collections.map((collection) => ({
    collection,
    items: products.filter((p) => p.collection === collection.slug),
  }));

  const mainPages = [
    ["/", "Home"],
    ["/about", "About Us"],
    ["/collections/shop-all", "All Products"],
    ["/journal", "Journal"],
    ["/contact", "Contact"],
    ["/privacy-policy", "Privacy Policy"],
    ["/terms", "Terms & Conditions"],
    ["/disclaimer", "Disclaimer"],
  ] as const;

  return (
    <>
      <section className="page-hero" style={{ paddingBottom: 20 }}>
        <div className="container-r">
          <div className="crumbs-standalone">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Sitemap" }]} />
          </div>
          <p className="eyebrow">Rasvira</p>
          <h1 className="page-hero-title">Sitemap</h1>
          <p className="page-hero-lede">
            Quick links to all the main pages on this website.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 8 }}>
        <div className="container-r sitemap-page">
          <div className="sitemap-grid">
            <div className="sitemap-block">
              <div className="sitemap-block-head">
                <h2>Main pages</h2>
                <span>{mainPages.length}</span>
              </div>
              <ul className="sitemap-list">
                {mainPages.map(([href, label]) => (
                  <li key={href}><Link href={href} className="footer-link">{label}</Link></li>
                ))}
              </ul>
            </div>

            <div className="sitemap-block">
              <div className="sitemap-block-head">
                <h2>Product groups</h2>
                <span>{collections.length}</span>
              </div>
              <ul className="sitemap-list">
                <li><Link href="/collections/shop-all" className="footer-link">All Products</Link></li>
                {collections.map((c) => (
                  <li key={c.slug}><Link href={`/collections/${c.slug}`} className="footer-link">{c.title}</Link></li>
                ))}
              </ul>
            </div>

            <div className="sitemap-block">
              <div className="sitemap-block-head">
                <h2>Journal</h2>
                <span>{articles.length}</span>
              </div>
              <ul className="sitemap-list">
                {articles.map((a) => (
                  <li key={a.slug}><Link href={`/journal/${a.slug}`} className="footer-link">{a.title}</Link></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="sitemap-products">
            <div className="sitemap-block-head">
              <h2>Products</h2>
              <span>{products.length}</span>
            </div>
            <div className="sitemap-product-groups">
              {productsByCollection.map(({ collection, items }) => (
                <details key={collection.slug} className="sitemap-group" open={items.length <= 12}>
                  <summary className="sitemap-group-summary">
                    <span>{collection.title}</span>
                    <small>{items.length}</small>
                  </summary>
                  <ul className="sitemap-list sitemap-list-compact">
                    {items.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/products/${p.slug}`} className="footer-link">{p.name}</Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
