import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  collections,
  discountPercent,
  formatPrice,
  getBestsellers,
  getDealProduct,
  getProduct,
  products,
} from "@/lib/catalog-data";
import { getArticle, getFeaturedArticles } from "@/lib/journal-data";
import { getRitual } from "@/lib/rituals-data";
import { ABOUT_PROCESS, ABOUT_STATS, COOK_TODAY, JOURNEY, REVIEWS } from "@/lib/site-data";
import { Accordion } from "./accordion";
import { AddToBagButton } from "./add-to-bag-button";
import { ProductCard } from "./product-card";
import {
  ArrowRight,
  ArrowUpRight,
  ClockIcon,
  FlameIcon,
  LeafIcon,
  MandalaCorner,
  PlayIcon,
  SearchIcon,
  ShieldCheckIcon,
  SparkleIcon,
  StarAniseIcon,
  StarIcon,
} from "./ui";

/* ---------------------------- Collections grid ---------------------------- */

export function CollectionsGrid() {
  return (
    <section className="home-colls" aria-labelledby="home-colls-heading">
      <div className="container-r">
        <div className="sec-head" data-reveal>
          <div>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              Explore the shelves
            </p>
            <h2 id="home-colls-heading" className="section-title">
              Six shelves, <em>one fragrant kitchen.</em>
            </h2>
          </div>
          <p className="sec-sub">
            From whole pods and seeds to five-minute gravies and everyday
            staples — every shelf is ground, blended and packed in small batches
            in Jaipur.
          </p>
        </div>

        <div className="coll-grid">
          {collections.map((collection, index) => {
            const count = products.filter(
              (product) => product.collection === collection.slug,
            ).length;
            return (
              <Link
                key={collection.slug}
                href={`/collections/${collection.slug}`}
                className="coll-card"
                data-reveal
                style={
                  {
                    "--coll-tone": collection.tone,
                    "--reveal-delay": `${index * 70}ms`,
                  } as CSSProperties
                }
              >
                <div className="coll-media">
                  <Image
                    src={collection.image}
                    alt={collection.imageAlt}
                    fill
                    sizes="(max-width: 639px) 88vw, (max-width: 1023px) 44vw, 30vw"
                    className="object-cover"
                  />
                  <span className="coll-num">{collection.index}</span>
                </div>
                <div className="coll-body">
                  <div className="coll-copy">
                    <h3>{collection.title}</h3>
                    <p>{collection.tagline}</p>
                  </div>
                  <span className="coll-meta">
                    {count} picks
                    <span className="coll-arrow" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Bestsellers ------------------------------ */

export function Bestsellers() {
  const bestsellers = getBestsellers(8);

  return (
    <section className="home-bests" aria-labelledby="home-bests-heading">
      <div className="container-r">
        <div className="sec-head" data-reveal>
          <div>
            <p className="eyebrow">
              <StarIcon className="eyebrow-icon" />
              Most reordered
            </p>
            <h2 id="home-bests-heading" className="section-title">
              The ones that <em>empty first.</em>
            </h2>
          </div>
          <div className="sec-aside">
            <p className="sec-sub">
              Tried once, then kept on the shelf. Start with the blends our
              regulars refuse to run out of.
            </p>
            <Link href="/collections/shop-all" className="section-link">
              Shop all spices
              <ArrowUpRight className="arrow-icon" />
            </Link>
          </div>
        </div>

        <div className="prod-grid prod-grid-4">
          {bestsellers.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Deal of the day --------------------------- */

export function DealBanner() {
  const deal = getDealProduct();
  const discount = discountPercent(deal);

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
                className="object-cover"
              />
            </div>
            <span className="deal-chip">
              <FlameIcon aria-hidden="true" />
              Deal of the day
            </span>
            {discount > 0 ? (
              <span className="deal-off" aria-label={`${discount} percent off`}>
                {discount}%<small>off</small>
              </span>
            ) : null}
          </div>

          <div className="deal-copy">
            <p className="eyebrow eyebrow-on-dark">
              <SparkleIcon className="eyebrow-icon" />
              Today&apos;s pick from the spice room
            </p>
            <h2 id="deal-heading">
              {deal.name}, <em>{discount}% off.</em>
            </h2>
            <p className="deal-text">{deal.short}</p>

            <div className="deal-meta">
              <span className="deal-price">
                <strong>{formatPrice(deal.price)}</strong>
                {deal.mrp ? <s>{formatPrice(deal.mrp)}</s> : null}
              </span>
              <span className="deal-weight">{deal.weight}</span>
              <span className="deal-rating">
                <StarIcon aria-hidden="true" />
                {deal.rating.toFixed(1)} ({deal.reviews} reviews)
              </span>
            </div>

            <div className="deal-actions">
              <AddToBagButton
                productId={deal.id}
                label="Add to bag"
                addedLabel="Added to bag"
                className="btn btn-primary btn-lg"
              />
              <Link
                href={`/products/${deal.slug}`}
                className="btn btn-ghost-light btn-lg"
              >
                See the blend
                <ArrowRight className="btn-icon arrow-icon" />
              </Link>
            </div>

            <p className="deal-note">
              Fresh from this week&apos;s grind · Free delivery on orders above
              ₹999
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
            <span>14 Heritage Lane, Jaipur</span>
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
  return (
    <section className="cook-band" aria-labelledby="cook-heading">
      <div className="container-r">
        <div className="sec-head sec-head-center" data-reveal>
          <div>
            <p className="eyebrow">
              <FlameIcon className="eyebrow-icon" />
              Cook by craving
            </p>
            <h2 id="cook-heading" className="section-title">
              What&apos;s simmering <em>tonight?</em>
            </h2>
            <p className="sec-sub sec-sub-center">
              Pick the dish you are dreaming about and we will point you to the
              spice that makes it sing.
            </p>
          </div>
        </div>

        <div className="cook-grid">
          {COOK_TODAY.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              className="cook-card"
              data-reveal
              style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 639px) 46vw, 23vw"
                className="object-cover"
              />
              <span className="cook-shade" aria-hidden="true" />
              <span className="cook-num">0{index + 1}</span>
              <span className="cook-copy">
                <strong>{item.label}</strong>
                <small>{item.tagline}</small>
              </span>
              <span className="cook-arrow" aria-hidden="true">
                <ArrowUpRight />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Ready-to-cook ------------------------------ */

export function PromoCards() {
  const korma = getProduct("paneer-shahi-korma-mix");
  const tandoori = getProduct("tandoori-marinade-mix");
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
                <strong>{formatPrice(korma.price)}</strong>
                <small>{korma.weight}</small>
              </span>
              <div className="promo-actions">
                <AddToBagButton
                  productId={korma.id}
                  label="Add to bag"
                  addedLabel="Added"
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

        <article className="promo-card promo-card-dark" data-reveal>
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
            <p className="eyebrow eyebrow-on-dark">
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
                <strong>{formatPrice(tandoori.price)}</strong>
                <small>{tandoori.weight}</small>
              </span>
              <div className="promo-actions">
                <AddToBagButton
                  productId={tandoori.id}
                  label="Add to bag"
                  addedLabel="Added"
                  className="btn btn-primary"
                />
                <Link
                  href={`/products/${tandoori.slug}`}
                  className="btn btn-ghost-light"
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

export function HomeRecipes() {
  const recipes = RECIPE_SLUGS.map((slug) => getArticle(slug)).filter(
    (article): article is NonNullable<typeof article> => Boolean(article),
  );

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
            <p className="eyebrow eyebrow-on-dark">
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
            <Link href="/rituals" className="btn btn-primary">
              Explore all rituals
              <ArrowRight className="btn-icon arrow-icon" />
            </Link>
          </div>
        </div>

        <div className="rituals-band-grid">
          {bandRituals.map((ritual, index) => (
            <Link
              key={ritual.id}
              href={`/rituals#${ritual.id}`}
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
              Notes from our diners
            </p>
            <h2 id="reviews-heading" className="section-title">
              Straight from <em>your tables.</em>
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
              <small>from 2,400+ verified reviews</small>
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
                      {review.initials}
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
              Sunday lunch at 14 Heritage Lane, Jaipur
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

export function JournalGuides() {
  const lessons = getFeaturedArticles(4);

  return (
    <section className="guides-band" aria-labelledby="guides-heading">
      <div className="container-r">
        <div className="sec-head" data-reveal>
          <div>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              Spice school
            </p>
            <h2 id="guides-heading" className="section-title">
              A little know-how goes <em>a long way.</em>
            </h2>
          </div>
          <div className="sec-aside">
            <p className="sec-sub">
              Short, practical lessons on the spices you cook with every day —
              what they are, how they behave and when to reach for them.
            </p>
            <Link href="/journal" className="section-link">
              Visit the journal
              <ArrowUpRight className="arrow-icon" />
            </Link>
          </div>
        </div>

        <div className="guide-grid">
          {lessons.map((article, index) => (
            <article
              key={article.slug}
              className="guide-card"
              data-reveal
              style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
            >
              <Link
                href={`/journal/${article.slug}`}
                className="guide-media"
                aria-label={`Read ${article.title}`}
              >
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  sizes="(max-width: 599px) 88vw, (max-width: 1023px) 44vw, 23vw"
                  className="object-cover"
                />
                {article.lesson ? (
                  <span className="guide-lesson">{article.lesson}</span>
                ) : null}
              </Link>
              <div className="guide-body">
                <p className="guide-meta">
                  {article.category}
                  <span aria-hidden="true">·</span>
                  {article.readTime} min read
                </p>
                <h3>
                  <Link href={`/journal/${article.slug}`}>{article.title}</Link>
                </h3>
                <span className="guide-more">
                  Start the lesson
                  <PlayIcon aria-hidden="true" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
