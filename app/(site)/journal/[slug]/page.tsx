import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/seo";
import { ProductBuyControls } from "@/components/cart-controls";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { formatPrice, type Product } from "@/lib/catalog-data";
import {
  findProduct,
  getArticles,
  getProducts,
  pickRelatedArticles,
} from "@/lib/content";
import { articles as seedArticles } from "@/lib/journal-data";
import { Logo } from "@/components/rasvira-logo";
import {
  ArrowRight,
  ArrowUpRight,
  ClockIcon,
  LeafIcon,
  LightbulbIcon,
  MandalaCorner,
  PotIcon,
  SparkleIcon,
} from "@/components/ui";

type ArticleRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return seedArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticleRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const articles = await getArticles();
  const article = articles.find((item) => item.slug === slug);
  if (!article) return { title: "Story not found" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/journal/${article.slug}` },
    openGraph: {
      title: `${article.title} · The Rasvira Journal`,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
  };
}

export default async function ArticlePage({ params }: ArticleRouteProps) {
  const { slug } = await params;
  const [articles, products] = await Promise.all([
    getArticles(),
    getProducts(),
  ]);
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  const related = pickRelatedArticles(articles, article.slug, 3);
  const relatedProducts = article.relatedProducts
    .map((productSlug) => findProduct(products, productSlug))
    .filter((product): product is Product => Boolean(product));

  const headings = article.sections
    .map((section, index) => ({
      id: `section-${index}`,
      label: section.heading ?? `Part ${index + 1}`,
    }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: [article.image.startsWith('http') ? article.image : `${SITE_URL}${article.image}`],
    datePublished: article.date,
    author: { "@type": "Organization", name: "Rasvira Kitchen" },
    publisher: { "@type": "Organization", name: "Rasvira" },
    mainEntityOfPage: `${SITE_URL}/journal/${article.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="article">
        <div className="container-r">
          <Breadcrumbs
            className="article-crumbs"
            items={[
              { label: "Home", href: "/" },
              { label: "Journal", href: "/journal" },
              { label: article.title },
            ]}
          />

          <header className="article-head" data-reveal>
            <div className="article-head-meta">
              <Link href="/journal" className="article-chip">
                {article.category}
              </Link>
              {article.lesson ? (
                <span className="article-lesson">{article.lesson}</span>
              ) : null}
              <span className="article-date">{article.dateLabel}</span>
              <span className="article-read">
                <ClockIcon aria-hidden="true" />
                {article.readTime} min read
              </span>
            </div>

            <h1 className="article-title">{article.title}</h1>
            <p className="article-excerpt">{article.excerpt}</p>

            <div className="article-byline">
              <span className="article-avatar" aria-hidden="true">
                RK
              </span>
              <span>
                <strong>By the Rasvira Kitchen</strong>
                <small>Grinding, roasting &amp; tasting in Mumbai since 2021</small>
              </span>
            </div>
          </header>

          <figure className="article-hero" data-reveal>
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              priority
              sizes="(max-width: 1279px) 96vw, 1200px"
              className="object-cover"
            />
            <figcaption>
              <SparkleIcon aria-hidden="true" />
              {article.category} · from our Mumbai kitchen
            </figcaption>
          </figure>

          <div className="article-layout">
            <div className="article-main">
              {article.contentHtml ? (
                <div className="article-content-html" dangerouslySetInnerHTML={{ __html: article.contentHtml }} />
              ) : null}
              {!article.contentHtml ? article.sections.map((section, index) => (
                <section
                  key={`${article.slug}-section-${index}`}
                  id={`section-${index}`}
                  className="article-section"
                >
                  {section.heading ? <h2>{section.heading}</h2> : null}
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                  ))}
                  {section.list ? (
                    <ul className="article-list">
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                  {section.tip ? (
                    <aside className="article-tip">
                      <span className="article-tip-icon" aria-hidden="true">
                        <LightbulbIcon />
                      </span>
                      <p>
                        <strong>Quick tip.</strong> {section.tip}
                      </p>
                    </aside>
                  ) : null}
                </section>
              )) : null}

              {article.videoUrl ? (() => {
                const id = /(?:v=|youtu\.be\/)([\w-]{11})/.exec(article.videoUrl || "")?.[1];
                return id ? (
                  <div className="article-video">
                    <iframe src={`https://www.youtube.com/embed/${id}`} title="Story video" allowFullScreen />
                  </div>
                ) : null;
              })() : null}

              {article.visitUrl ? (
                <a href={article.visitUrl} target="_blank" rel="noopener noreferrer" className="article-visit-link">
                  Visit website <ArrowUpRight aria-hidden="true" />
                </a>
              ) : null}

              {article.recipe ? (
                <section
                  className="article-recipe"
                  id="recipe"
                  aria-labelledby="recipe-heading"
                >
                  <header className="article-recipe-head">
                    <p className="eyebrow eyebrow-on-dark">
                      <PotIcon className="eyebrow-icon" />
                      From our kitchen
                    </p>
                    <h2 id="recipe-heading">{article.recipe.title}</h2>
                    <p>{article.recipe.meta}</p>
                  </header>

                  <div className="article-recipe-body">
                    <div>
                      <h3>What you&apos;ll need</h3>
                      <ul className="recipe-ingredients">
                        {article.recipe.ingredients.map((ingredient) => (
                          <li key={ingredient}>
                            <LeafIcon aria-hidden="true" />
                            <span>{ingredient}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3>How to make it</h3>
                      <ol className="recipe-steps">
                        {article.recipe.steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  {article.recipe.note ? (
                    <p className="article-recipe-note">
                      <SparkleIcon aria-hidden="true" />
                      {article.recipe.note}
                    </p>
                  ) : null}
                </section>
              ) : null}

              <footer className="article-footer">
                <div className="article-tags">
                  {article.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                </div>
                <div className="article-author">
                  <Logo tone="dark" />
                  <p>
                    Written by the Rasvira Kitchen — the people who grind,
                    roast and taste every small batch in Mumbai.
                  </p>
                  <Link href="/about" className="section-link">
                    Read our story
                    <ArrowUpRight className="arrow-icon" />
                  </Link>
                </div>
              </footer>
            </div>

            <aside className="article-side" aria-label="Article sidebar">
              <div className="side-card">
                <h2 className="side-title">
                  <SparkleIcon aria-hidden="true" />
                  In this story
                </h2>
                <nav aria-label="Article contents">
                  <ol className="side-toc">
                    {headings.map((heading, index) => (
                      <li key={heading.id}>
                        <a href={`#${heading.id}`}>
                          <span>0{index + 1}</span>
                          {heading.label}
                        </a>
                      </li>
                    ))}
                    {article.recipe ? (
                      <li>
                        <a href="#recipe">
                          <span>
                            0{headings.length + 1}
                          </span>
                          {article.recipe.title}
                        </a>
                      </li>
                    ) : null}
                  </ol>
                </nav>
              </div>

              <div className="side-card">
                <h2 className="side-title">
                  <PotIcon aria-hidden="true" />
                  Spices in this story
                </h2>
                <div className="side-products">
                  {relatedProducts.map((product) => (
                    <div className="side-product" key={product.id}>
                      <Link
                        href={`/products/${product.slug}`}
                        className="side-product-thumb"
                        aria-label={`View ${product.name}`}
                      >
                        <Image
                          src={product.image}
                          alt=""
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="side-product-copy">
                        <Link href={`/products/${product.slug}`}>
                          {product.name}
                        </Link>
                        <small>
                          {product.price ? formatPrice(product.price) : "Bulk rate on enquiry"} · {product.weight}
                        </small>
                      </div>
                      <ProductBuyControls
                        product={product}
                        variant="side"
                        label="Add"
                        addedLabel="Added"
                      />
                    </div>
                  ))}
                </div>
                <Link href="/collections/shop-all" className="side-link">
                  See all products
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>

              <div className="side-card side-card-dark">
                <span className="side-card-kicker">Bulk orders</span>
                <h2>Need it for your kitchen?</h2>
                <p>
                  Talk to our bulk team for rates, minimum order and monthly
                  supply — delivered from Mumbai to your door.
                </p>
                <Link href="/contact" className="btn btn-primary btn-sm">
                  Talk to us
                  <ArrowRight className="btn-icon arrow-icon" />
                </Link>
              </div>
            </aside>
          </div>
        </div>

        <section className="related-posts" aria-labelledby="related-posts-heading">
          <div className="container-r">
            <div className="sec-head" data-reveal>
              <div>
                <p className="eyebrow">
                  <SparkleIcon className="eyebrow-icon" />
                  Keep reading
                </p>
                <h2 id="related-posts-heading" className="section-title">
                  More from <em>the journal.</em>
                </h2>
              </div>
              <Link href="/journal" className="section-link">
                All stories
                <ArrowUpRight className="arrow-icon" />
              </Link>
            </div>

            <div className="related-posts-grid">
              {related.map((item, index) => {
                const product = findProduct(products, item.relatedProducts[0] ?? "");
                return (
                  <article
                    key={item.slug}
                    className="related-post"
                    data-reveal
                    style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
                  >
                    <Link
                      href={`/journal/${item.slug}`}
                      className="related-post-media"
                      aria-label={`Read ${item.title}`}
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 899px) 92vw, 30vw"
                        className="object-cover"
                      />
                      <span className="journal-chip">{item.category}</span>
                    </Link>
                    <div className="related-post-body">
                      <p className="journal-meta">
                        <span>{item.dateLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="journal-read">
                          <ClockIcon aria-hidden="true" />
                          {item.readTime} min read
                        </span>
                      </p>
                      <h3>
                        <Link href={`/journal/${item.slug}`}>{item.title}</Link>
                      </h3>
                      <p>{item.excerpt}</p>
                      <div className="related-post-foot">
                        <Link
                          href={`/journal/${item.slug}`}
                          className="section-link"
                        >
                          Read the story
                          <ArrowUpRight className="arrow-icon" />
                        </Link>
                        {product ? (
                          <Link
                            href={`/products/${product.slug}`}
                            className="related-post-product"
                          >
                            <Image
                              src={product.image}
                              alt=""
                              width={40}
                              height={40}
                            />
                            <span>
                              <small>Goes well with</small>
                              {product.name}
                            </span>
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <div className="container-r">
          <div className="journal-cta-card article-cta" data-reveal>
            <MandalaCorner className="journal-cta-mandala" />
            <div className="journal-cta-copy">
              <p className="eyebrow eyebrow-on-dark">
                <SparkleIcon className="eyebrow-icon" />
                Try it in your kitchen
              </p>
              <h2>
                Read it. Cook it. <em>Then tell us.</em>
              </h2>
              <p>
                Every spice mentioned here is ground in small batches in Mumbai
                and delivered to your door in 2–5 days.
              </p>
              <div className="journal-cta-actions">
                <Link href="/collections/shop-all" className="btn btn-primary btn-lg">
                  See all products
                  <ArrowRight className="btn-icon arrow-icon" />
                </Link>
                <Link href="/contact" className="btn btn-ghost-light btn-lg">
                  Send us a message
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
