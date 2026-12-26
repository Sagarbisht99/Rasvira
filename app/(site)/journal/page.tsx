import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JournalArchive } from "@/components/journal-archive";
import { MythCards } from "@/components/myth-cards";
import {
  articleCategories,
  getArticles,
  pickFeaturedArticles,
} from "@/lib/content";
import {
  ArrowRight,
  ArrowUpRight,
  ClockIcon,
  LeafSprig,
  MandalaCorner,
  PlayIcon,
  SparkleIcon,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "The Journal",
  description:
    "Spice guides, honest recipes and kitchen wisdom from the Rasvira kitchen in Jaipur — learn your haldi from your garam masala and cook with more confidence.",
  alternates: { canonical: "/journal" },
  openGraph: {
    title: "The Rasvira Journal · Spice guides, recipes & kitchen notes",
    description:
      "Practical guides, recipes and small kitchen wisdom from the people who grind, roast and taste every Rasvira batch.",
    images: [
      {
        url: "/images/journal-spices.jpg",
        alt: "Bowls of turmeric, chilli, coriander and whole Indian spices",
      },
    ],
  },
};

export default async function JournalPage() {
  const articles = await getArticles();
  const featured = pickFeaturedArticles(articles, 1)[0] ?? articles[0];
  const lessons = pickFeaturedArticles(articles, 4);
  const categories = articleCategories(articles);

  return (
    <>
      {/* ------------------------------- Hero ------------------------------- */}
      <section className="journal-hero" aria-labelledby="journal-heading">
        <MandalaCorner className="journal-hero-mandala" />
        <div className="container-r">
          <Breadcrumbs
            className="journal-crumbs"
            items={[{ label: "Home", href: "/" }, { label: "The Journal" }]}
          />

          <div className="journal-hero-grid">
            <div className="journal-hero-copy" data-reveal>
              <p className="eyebrow">
                <SparkleIcon className="eyebrow-icon" />
                The Rasvira Journal
              </p>
              <h1 id="journal-heading" className="journal-hero-title">
                Notes from <em>the spice room.</em>
              </h1>
              <p className="journal-hero-lede">
                Practical guides, honest recipes and small kitchen wisdom from
                the people who grind, roast and taste every Rasvira batch.
              </p>
              <p className="journal-hero-text">
                No kitchen folklore, no miracle claims — just clear explanations
                of what each spice does and how to get the best out of it.
              </p>

              <ul className="journal-hero-chips" aria-label="About the journal">
                <li>{articles.length} stories &amp; counting</li>
                <li>Guides, recipes &amp; rituals</li>
                <li>Written in our Jaipur kitchen</li>
              </ul>

              <div className="journal-hero-actions">
                <Link href="#archive" className="btn btn-primary btn-lg">
                  Browse all stories
                  <ArrowRight className="btn-icon arrow-icon" />
                </Link>
                <Link href="#myths" className="btn btn-outline btn-lg">
                  Bust a few myths
                </Link>
              </div>
            </div>

            {featured ? (
            <div className="journal-hero-feature" data-reveal>
              <LeafSprig className="journal-hero-sprig" />
              <Link
                href={`/journal/${featured.slug}`}
                className="feature-card"
              >
                <div className="feature-media">
                  <Image
                    src={featured.image}
                    alt={featured.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 899px) 92vw, 40vw"
                    className="object-cover"
                  />
                  <span className="feature-badge">
                    {featured.lesson ? `Featured · ${featured.lesson}` : "Featured story"}
                  </span>
                </div>
                <div className="feature-body">
                  <p className="feature-meta">
                    <span>{featured.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="journal-read">
                      <ClockIcon aria-hidden="true" />
                      {featured.readTime} min read
                    </span>
                  </p>
                  <h2>{featured.title}</h2>
                  <span className="feature-link">
                    Start reading
                    <PlayIcon aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* ------------------------------ Archive ----------------------------- */}
      <section className="journal-main" aria-label="Journal archive">
        <div className="container-r">
          <JournalArchive articles={articles} categories={categories} />
        </div>
      </section>

      {/* --------------------------- Lessons strip -------------------------- */}
      <section className="journal-lessons" aria-labelledby="lessons-heading">
        <div className="container-r">
          <div className="sec-head" data-reveal>
            <div>
              <p className="eyebrow">
                <SparkleIcon className="eyebrow-icon" />
                Spice school
              </p>
              <h2 id="lessons-heading" className="section-title">
                Start with the <em>first four lessons.</em>
              </h2>
            </div>
            <p className="sec-sub">
              Five minutes each. Enough to make your next dal, curry or plate
              of chaat taste noticeably better.
            </p>
          </div>

          <div className="lesson-strip">
            {lessons.map((article, index) => (
              <Link
                key={article.slug}
                href={`/journal/${article.slug}`}
                className="lesson-item"
                data-reveal
                style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
              >
                <span className="lesson-num">
                  {article.lesson?.replace("Lesson ", "") ?? `0${index + 1}`}
                </span>
                <span className="lesson-copy">
                  <small>{article.category}</small>
                  <strong>{article.title}</strong>
                </span>
                <ArrowUpRight className="lesson-arrow" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------- Myth busters --------------------------- */}
      <section className="myth-band" id="myths" aria-labelledby="myths-heading">
        <MandalaCorner className="myth-mandala" />
        <div className="container-r relative z-10">
          <div className="myth-head" data-reveal>
            <p className="eyebrow eyebrow-on-dark">
              <SparkleIcon className="eyebrow-icon" />
              Spice myths, busted
            </p>
            <h2 id="myths-heading" className="section-title">
              Flip the myth. <em>Find the truth.</em>
            </h2>
            <p className="myth-sub">
              Three things we hear often in the spice room — and what actually
              makes your cooking taste better.
            </p>
          </div>

          <MythCards />
        </div>
      </section>

      {/* -------------------------------- CTA ------------------------------- */}
      <section className="journal-cta" aria-labelledby="journal-cta-heading">
        <div className="container-r">
          <div className="journal-cta-card" data-reveal>
            <div className="journal-cta-copy">
              <p className="eyebrow eyebrow-on-dark">
                <SparkleIcon className="eyebrow-icon" />
                From reading to cooking
              </p>
              <h2 id="journal-cta-heading">
                Hungry yet? <em>Let&apos;s get you cooking.</em>
              </h2>
              <p>
                Every guide here is written around the spices on our shelves.
                Pick up a pack, try the recipe and tell us how it turned out.
              </p>
              <div className="journal-cta-actions">
                <Link href="/collections/shop-all" className="btn btn-primary btn-lg">
                  See full range
                  <ArrowRight className="btn-icon arrow-icon" />
                </Link>
              </div>
            </div>
            <div className="journal-cta-art" aria-hidden="true">
              <Image
                src="/images/spice-ground.jpg"
                alt=""
                fill
                sizes="(max-width: 899px) 0px, 34vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
