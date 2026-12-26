import { formatPrice } from "@/lib/catalog-data";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  findProduct,
  getArticles,
  getCollections,
  getProducts,
  pickBestsellers,
  pickDealProduct,
  pickFeaturedArticles,
} from "@/lib/content";
import { getRitual } from "@/lib/rituals-data";
import { ABOUT_PROCESS, ABOUT_STATS, COOK_TODAY, JOURNEY, REVIEWS } from "@/lib/site-data";
import { Accordion } from "./accordion";
import { EnquiryButton } from "./enquiry-button";
import { DinnerCarousel } from "./dinner-carousel";
import {
  ArrowRight,
  ArrowUpRight,
  ClockIcon,
  FlameIcon,
  LeafIcon,
  MandalaCorner,
  SearchIcon,
  ShieldCheckIcon,
  SparkleIcon,
  StarAniseIcon,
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
                <span className="shelf-media">
                  <span className="shelf-sun" aria-hidden="true" />
                  <Image
                    src="/images/rasvira-product-pack.png"
                    alt=""
                    width={521}
                    height={794}
                    sizes="(max-width: 519px) 30vw, (max-width: 1119px) 15vw, 10vw"
                    className="shelf-pack"
                  />
                  <span className="shelf-dish">
                    <Image
                      src={collection.image}
                      alt={collection.imageAlt}
                      fill
                      sizes="(max-width: 519px) 16vw, (max-width: 1119px) 7vw, 5vw"
                      className="object-cover"
                    />
                  </span>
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
  const bestsellers = pickBestsellers(products, 10);
  if (bestsellers.length === 0) return null;

  const renderShelfCard = (product: (typeof bestsellers)[number]) => (
    <article key={product.id} className="shelf-card" data-reveal>
      <Link
        href={`/products/${product.slug}`}
        className="shelf-media"
        aria-label={`View ${product.name}`}
      >
        <span className="shelf-sun" aria-hidden="true" />
        <Image
          src="/images/rasvira-product-pack.png"
          alt=""
          width={521}
          height={794}
          sizes="(max-width: 519px) 44vw, (max-width: 1119px) 22vw, 19vw"
          className="shelf-pack"
        />
        <span className="shelf-dish">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 519px) 20vw, (max-width: 1119px) 10vw, 8vw"
            className="object-cover"
          />
        </span>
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

/* ------------------------------ Deal of the day --------------------------- */

export async function DealBanner() {
  const deal = pickDealProduct(await getProducts());
  if (!deal) return null;

  return (
    <section className="deal-band" aria-labelledby="deal-heading">
      <div className="container-r">
        <div className="deal-card" data-reveal>
          <MandalaCorner className="deal-mandala" />

          <div className="deal-art">
            <div className="deal-frame">
              <Image
                src={deal.image}
                alt={deal.imageAlt}
                fill
                sizes="(max-width: 899px) 86vw, 36vw"
                className="object-contain"
              />
            </div>
            <span className="deal-chip">
              <FlameIcon aria-hidden="true" />
              Deal of the day
            </span>
          </div>

          <div className="deal-copy">
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              Today&apos;s pick from the spice room
            </p>
            <h2 id="deal-heading">
              {deal.name}, <em>made to sell.</em>
            </h2>
            <p className="deal-text">{deal.short}</p>

            <div className="deal-meta">
              <span className="deal-price">
                <strong>{deal.price ? formatPrice(deal.price) : "Bulk rate on enquiry"}</strong>
              </span>
              <span className="deal-weight">{deal.weight}</span>

            </div>

            <div className="deal-actions">
              <EnquiryButton
                productName={deal.name}
                label="Enquiry"
                className="btn btn-primary btn-lg"
              />
              <Link
                href={`/products/${deal.slug}`}
                className="btn btn-outline btn-lg"
              >
                See the blend
                <ArrowRight className="btn-icon arrow-icon" />
              </Link>
            </div>

            <p className="deal-note">
              Fresh from this week&apos;s grind · Bulk rates on enquiry
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------- Hands behind the pack ------------------------ */

const PROCESS_ICONS = [
  <LeafIcon key="leaf" />,
  <SearchIcon key="search" />,
  <FlameIcon key="flame" />,
  <StarAniseIcon key="anise" />,
  <ShieldCheckIcon key="shield" />,
];

export function HumansSection() {
  return (
    <section className="humans-band" aria-labelledby="humans-heading">
      <div className="container-r humans-grid">
        <div className="humans-art" data-reveal>
          <div className="humans-frame">
            <Image
              src="/images/story-kitchen.jpg"
              alt="Copper pots, spice bowls and a stone chakki inside the Rasvira kitchen in Jaipur"
              fill
              sizes="(max-width: 899px) 92vw, 44vw"
              className="object-cover"
            />
          </div>
          <div className="humans-since">
            <strong>Since 1998</strong>
            <span>CTS No 149, House No 2, Dhariwali Village, Madh, Mumbai</span>
          </div>
          <figure className="humans-quote">
            <blockquote>
              &ldquo;If it isn&apos;t good enough for our family table, it
              doesn&apos;t leave the kitchen.&rdquo;
            </blockquote>
            <figcaption>Nani Rasvira · Founder</figcaption>
          </figure>
        </div>

        <div className="humans-copy" data-reveal>
          <p className="eyebrow">
            <SparkleIcon className="eyebrow-icon" />
            In the grinding room
          </p>
          <h2 id="humans-heading" className="section-title">
            The hands behind <em>every pinch.</em>
          </h2>
          <p className="section-sub">
            From the mandi to the masala dabba, five careful steps stand between
            a whole spice and your table. Here is what happens in between.
          </p>

          <Accordion
            className="humans-accordion"
            defaultOpenId="process-01"
            items={ABOUT_PROCESS.map((step, index) => ({
              id: index === 0 ? "process-01" : `process-${step.number}`,
              title: step.title,
              meta: step.number,
              icon: PROCESS_ICONS[index] ?? <LeafIcon />,
              content: <p>{step.text}</p>,
            }))}
          />

          <div className="humans-foot">
            <p className="story-footnote">
              <span className="story-footnote-dot" aria-hidden="true" />
              Every batch passes six pairs of hands and one very strict nose.
            </p>
            <Link href="/about" className="section-link">
              Read our story
              <ArrowUpRight className="arrow-icon" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Cook today -------------------------------- */

export function CookToday() {
  return <DinnerCarousel items={COOK_TODAY} />;
}

/* ----------------------------- Ready-to-cook ------------------------------ */

export async function PromoCards() {
  const products = await getProducts();
  const korma = findProduct(products, "paneer-shahi-korma-mix");
  const tandoori = findProduct(products, "tandoori-marinade-mix");
  if (!korma || !tandoori) return null;

  return (
    <section className="promo-band" aria-label="Ready-to-cook mixes">
      <div className="container-r promo-grid">
        <article className="promo-card promo-card-light" data-reveal>
          <div className="promo-art">
            <Image
              src="/images/dish-paneer.jpg"
              alt="Paneer simmered in a golden cashew-khoya gravy"
              fill
              sizes="(max-width: 899px) 90vw, 22vw"
              className="object-cover"
            />
            <span className="promo-tag">
              <ClockIcon aria-hidden="true" />
              5-minute gravy
            </span>
          </div>
          <div className="promo-copy">
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              The weeknight shortcut
            </p>
            <h3>
              Five minutes to <em>shahi korma.</em>
            </h3>
            <p>
              A golden cashew-and-khoya gravy base, cooked slow in our kitchen
              and packed for yours. Add paneer, a knob of butter and a splash of
              milk. Nobody needs to know how little you did.
            </p>
            <div className="promo-foot">
              <span className="promo-price">
                <strong>{korma.price ? formatPrice(korma.price) : "Bulk rate on enquiry"}</strong>
                <small>{korma.weight}</small>
              </span>
              <div className="promo-actions">
                <EnquiryButton
                  productName={korma.name}
                  label="Enquiry"
                  className="btn btn-primary"
                />
                <Link
                  href={`/products/${korma.slug}`}
                  className="btn btn-outline"
                >
                  Details
                  <ArrowRight className="btn-icon arrow-icon" />
                </Link>
              </div>
            </div>
          </div>
        </article>

        <article className="promo-card promo-card-light" data-reveal>
          <div className="promo-art">
            <Image
              src="/images/cat-tandoor.jpg"
              alt="Sizzling paneer tikka with charred peppers and onions"
              fill
              sizes="(max-width: 899px) 90vw, 22vw"
              className="object-cover"
            />
            <span className="promo-tag">
              <FlameIcon aria-hidden="true" />
              1-minute marinade
            </span>
          </div>
          <div className="promo-copy">
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              Fire up the grill
            </p>
            <h3>
              Charred, smoky, <em>weeknight tandoori.</em>
            </h3>
            <p>
              Hung curd, Kashmiri chilli and ajwain in one pack. Mix with thick
              yoghurt, coat paneer or chicken, and let the grill turn out
              something that tastes like a Saturday night out.
            </p>
            <div className="promo-foot">
              <span className="promo-price">
                <strong>{tandoori.price ? formatPrice(tandoori.price) : "Bulk rate on enquiry"}</strong>
                <small>{tandoori.weight}</small>
              </span>
              <div className="promo-actions">
                <EnquiryButton
                  productName={tandoori.name}
                  label="Enquiry"
                  className="btn btn-primary"
                />
                <Link
                  href={`/products/${tandoori.slug}`}
                  className="btn btn-outline"
                >
                  Details
                  <ArrowRight className="btn-icon arrow-icon" />
                </Link>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

/* ------------------------------- Recipe strip ----------------------------- */

const RECIPE_SLUGS = [
  "royal-butter-chicken-at-home",
  "dum-biryani-at-home",
  "samosa-chaat-for-a-crowd",
];

export async function HomeRecipes() {
  const articles = await getArticles();
  const recipes = RECIPE_SLUGS.map((slug) =>
    articles.find((article) => article.slug === slug),
  ).filter((article): article is NonNullable<typeof article> => Boolean(article));
  if (recipes.length === 0) return null;

  return (
    <section className="recipes-band" aria-labelledby="home-recipes-heading">
      <div className="container-r">
        <div className="sec-head" data-reveal>
          <div>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              From the Rasvira kitchen
            </p>
            <h2 id="home-recipes-heading" className="section-title">
              Recipes worth <em>the extra spoon.</em>
            </h2>
          </div>
          <div className="sec-aside">
            <p className="sec-sub">
              The dishes we cook for our own families, written out plainly with
              the little details that make the difference.
            </p>
            <Link href="/journal" className="section-link">
              All recipes &amp; guides
              <ArrowUpRight className="arrow-icon" />
            </Link>
          </div>
        </div>

        <div className="recipe-grid">
          {recipes.map((article, index) => (
            <article
              key={article.slug}
              className="recipe-card"
              data-reveal
              style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
            >
              <Link
                href={`/journal/${article.slug}`}
                className="recipe-media"
                aria-label={`Read ${article.title}`}
              >
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  sizes="(max-width: 899px) 90vw, 30vw"
                  className="object-cover"
                />
                <span className="recipe-chip">{article.category}</span>
              </Link>
              <div className="recipe-body">
                <p className="recipe-meta">
                  <ClockIcon aria-hidden="true" />
                  {article.readTime} min read
                  {article.recipe ? <span>· {article.recipe.meta.split("·")[0].trim()}</span> : null}
                </p>
                <h3>
                  <Link href={`/journal/${article.slug}`}>{article.title}</Link>
                </h3>
                <p className="recipe-excerpt">{article.excerpt}</p>
                <Link
                  href={`/journal/${article.slug}`}
                  className="section-link recipe-link"
                >
                  Get the recipe
                  <ArrowUpRight className="arrow-icon" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Rituals band ------------------------------ */

const BAND_RITUAL_IDS = ["after-meal-ease", "golden-care", "evening-unwind"];

export function RitualsBand() {
  const bandRituals = BAND_RITUAL_IDS.map((id) => getRitual(id)).filter(
    (ritual): ritual is NonNullable<typeof ritual> => Boolean(ritual),
  );

  return (
    <section className="rituals-band" aria-labelledby="rituals-band-heading">
      <MandalaCorner className="rituals-band-mandala" />
      <div className="rituals-band-glow" aria-hidden="true" />

      <div className="container-r relative z-10">
        <div className="rituals-band-head" data-reveal>
          <div>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              Rasvira Rituals
            </p>
            <h2 id="rituals-band-heading" className="section-title">
              Five minutes of calm, <em>brewed slowly.</em>
            </h2>
          </div>
          <div className="rituals-band-aside">
            <p>
              Little habits built around the spices already in your kitchen — a
              fennel sip after lunch, golden haldi milk at dusk, a cardamom
              steep before bed. No claims, no pressure. Just a reason to slow
              down.
            </p>
            <Link href="/contact" className="btn btn-primary">
              Talk to us
              <ArrowRight className="btn-icon arrow-icon" />
            </Link>
          </div>
        </div>

        <div className="rituals-band-grid">
          {bandRituals.map((ritual, index) => (
            <Link
              key={ritual.id}
              href={`/contact`}
              className="ritual-mini"
              data-reveal
              style={
                { "--reveal-delay": `${index * 80}ms` } as CSSProperties
              }
            >
              <div className="ritual-mini-top">
                <span className="ritual-mini-time">
                  <ClockIcon aria-hidden="true" />
                  {ritual.time}
                </span>
                <span className="ritual-mini-num">0{index + 1}</span>
              </div>
              <h3>{ritual.name}</h3>
              <p>{ritual.intro}</p>
              <span className="ritual-mini-link">
                See the ritual
                <ArrowUpRight aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <p className="rituals-band-note">
          Familiar kitchen preparations for everyday comfort — not medicines,
          and not a substitute for medical advice.
        </p>
      </div>
    </section>
  );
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

/* -------------------------------- Our story ------------------------------- */

const STORY_MILESTONES = JOURNEY.filter((item) =>
  ["1998", "2012", "2018", "2024"].includes(item.year),
);

export function HomeStory() {
  return (
    <section className="story-band" aria-labelledby="story-band-heading">
      <div className="container-r">
        <div className="story-band-grid">
          <div className="story-band-art" data-reveal>
            <div className="story-band-frame">
              <Image
                src="/images/catering-feast.jpg"
                alt="A generous Rasvira festive feast laid out with curries, rice, breads and chutneys"
                fill
                sizes="(max-width: 899px) 92vw, 43vw"
                className="object-cover"
              />
            </div>
            <div className="story-band-seal">
              <span>25+</span>
              <small>years of<br />weekend feasts</small>
            </div>
            <div className="story-band-caption">
              <span className="story-band-caption-dot" aria-hidden="true" />
              Sunday lunch at CTS No 149, House No 2, Dhariwali Village, Madh, Mumbai
            </div>
          </div>

          <div className="story-band-copy" data-reveal>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              Our story
            </p>
            <h2 id="story-band-heading" className="section-title">
              It began with one chakki on <em>Heritage Lane.</em>
            </h2>
            <p className="story-band-lede">
              In 1998, Nani Rasvira set up a single stone grinder in her Jaipur
              kitchen and wrote her thirteen-spice garam masala in the margins
              of a school notebook. The first plates left at eight in the
              morning; by noon, the lane smelled of roasted cumin.
            </p>
            <p className="story-band-text">
              Twenty-five years on, the chakki still turns slowly, the ledger is
              still smudged with haldi, and every pack is still tasted by a
              Rasvira before it is sealed.
            </p>

            <dl className="story-band-stats">
              {ABOUT_STATS.slice(0, 3).map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.value}</dt>
                  <dd>{stat.label}</dd>
                </div>
              ))}
            </dl>

            <div className="story-band-actions">
              <Link href="/about" className="btn btn-primary">
                Read our story
                <ArrowRight className="btn-icon arrow-icon" />
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Visit the kitchen
              </Link>
            </div>
          </div>
        </div>

        <ol className="milestone-row" data-reveal>
          {STORY_MILESTONES.map((item) => (
            <li key={item.year}>
              <span className="milestone-year">{item.year}</span>
              <strong>{item.title}</strong>
            </li>
          ))}
        </ol>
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
