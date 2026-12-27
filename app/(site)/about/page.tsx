import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Accordion } from "@/components/accordion";
import { ContactDirectory } from "@/components/contact-directory";
import { getSiteIdentity } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";
import {
  ABOUT_FAQS,
  ABOUT_PROCESS,
  ABOUT_STATS,
  JOURNEY,
  TRANSPARENCY_CARDS,
} from "@/lib/site-data";
import {
  ArrowRight,
  ArrowUpRight,
  ClockIcon,
  FlameIcon,
  HeartIcon,
  LeafIcon,
  LeafSprig,
  MandalaCorner,
  MapPinIcon,
  PhoneIcon,
  RotatingSeal,
  SearchIcon,
  ShieldCheckIcon,
  SparkleIcon,
  StarAniseIcon,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us — Wholesale Masala & Spice Supplier in Mumbai",
  description:
    "Meet Rasvira, a Mumbai-based wholesale masala supplier since 1998. Stone-ground spices, whole spices and signature blends in bulk for shops, restaurants, caterers and distributors across India.",
  keywords: [
    "about Rasvira",
    "Rasvira masale Mumbai",
    "wholesale masala supplier Mumbai",
    "bulk spice supplier India",
    "stone-ground masala manufacturer",
    "spice wholesaler for restaurants",
    "masala distributor Mumbai",
    "HORECA spice supplier",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Rasvira — Wholesale Masala & Spice Supplier in Mumbai",
    description:
      "Since 1998, Rasvira has stone-ground masalas, whole spices and signature blends in bulk for shops, restaurants, caterers and distributors across India.",
    url: "/about",
    siteName: "Rasvira",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/about-hero.jpg",
        width: 1279,
        height: 853,
        alt: "Rasvira Premium Classic Series spice range",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Rasvira — Wholesale Masala & Spice Supplier in Mumbai",
    description:
      "Stone-ground masalas, whole spices and signature blends in bulk from our Mumbai kitchen since 1998.",
    images: ["/images/about-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const BELIEFS = [
  {
    title: "Freshness is a flavour.",
    text: "A ground spice starts losing its voice the day it is milled. We buy small lots, grind every week and would rather sell out than let a pack sit on a shelf.",
    Icon: LeafIcon,
  },
  {
    title: "Every blend earns its name.",
    text: "Whole spices came first. Every masala after that had to be tasted, re-balanced and approved by the family before it joined the rack.",
    Icon: StarAniseIcon,
  },
  {
    title: "The family table is the standard.",
    text: "We cook from the same packs you do. If a batch isn't good enough for Sunday lunch at Heritage Lane, it doesn't leave the building.",
    Icon: HeartIcon,
  },
];

const PROCESS_ICONS = [LeafIcon, SearchIcon, FlameIcon, StarAniseIcon, ShieldCheckIcon];
const PROMISE_ICONS = [LeafIcon, HeartIcon, ShieldCheckIcon];

export default async function AboutPage() {
  const site = await getSiteIdentity();

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#page`,
        url: `${SITE_URL}/about`,
        name: "About Rasvira — Wholesale Masala & Spice Supplier in Mumbai",
        description:
          "Rasvira is a Mumbai-based wholesale masala supplier since 1998, delivering stone-ground spices, whole spices and signature blends in bulk to shops, restaurants, caterers and distributors across India.",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: SITE_URL,
          name: site.name,
        },
        about: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: site.name,
          url: SITE_URL,
          logo: `${SITE_URL}/images/rasvira-mark.png`,
          email: site.email,
          telephone: site.phoneDisplay,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/about-hero.jpg`,
          width: 1279,
          height: 853,
          caption: "Rasvira Premium Classic Series spice range",
        },
        breadcrumb: { "@id": `${SITE_URL}/about#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/about#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "About",
            item: `${SITE_URL}/about`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/about#faq`,
        mainEntity: ABOUT_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      {/* ------------------------------- Hero ------------------------------- */}
      <section className="about-hero" aria-labelledby="about-heading">
        <MandalaCorner className="about-hero-mandala" />

        <div className="container-r about-hero-grid">
          <div className="about-hero-copy" data-reveal>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              Our story · Since 1998
            </p>
            <h1 id="about-heading" className="about-hero-title">
              Slow ground. <em>Deeply rooted.</em>
            </h1>
            <p className="about-hero-lede">
              Rasvira began in 1998 with one stone chakki, a handwritten ledger
              of thirteen spices and a simple conviction: everyday Indian food
              deserves the same care as a Sunday feast.
            </p>
            <p className="about-hero-text">
              Twenty-five years later, we are still in the same Mumbai kitchen,
              still roasting in small kadhais and still tasting every batch
              before it earns its label.
            </p>

            <div className="about-hero-actions">
              <Link href="/collections/shop-all" className="btn btn-primary btn-lg">
                See full range
                <ArrowUpRight className="btn-icon arrow-icon" />
              </Link>
              <Link href="#journey" className="btn btn-outline btn-lg">
                Walk through our years
                <ArrowRight className="btn-icon arrow-icon" />
              </Link>
            </div>

            <ul className="about-hero-chips" aria-label="Rasvira at a glance">
              <li>25+ years in Mumbai</li>
              <li>Stone-ground in small batches</li>
              <li>12,000+ kitchens served</li>
            </ul>
          </div>

          <div className="about-hero-art" data-reveal>
            <div className="about-hero-frame">
              <Image
                src="/images/about-hero.jpg"
                alt="Rasvira Premium Classic Series range — sambhar powder, garam masala, chicken masala, mutton masala and ragi flour packs"
                fill
                priority
                sizes="(max-width: 899px) 92vw, 44vw"
                className="object-cover"
              />
              <div className="about-hero-shade" aria-hidden="true" />
            </div>
            <LeafSprig className="about-hero-sprig" />
            <div className="about-hero-quote">
              <span className="about-hero-quote-mark" aria-hidden="true">
                &ldquo;
              </span>
              <p>
                Good masala cannot be rushed. You can smell the difference long
                before you taste it.
              </p>
              <small>Nani Rasvira · Founder</small>
            </div>
            <div className="about-hero-seal" aria-hidden="true">
              <RotatingSeal />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------- Stats ------------------------------ */}
      <section className="about-stats" aria-label="Rasvira in numbers">
        <div className="container-r">
          <div className="about-stats-grid">
            {ABOUT_STATS.map((stat, index) => (
              <div
                key={stat.label}
                className="stat-card"
                data-reveal
                style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
              >
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
                <small>{stat.note}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------ Meaning ----------------------------- */}
      <section className="about-meaning" aria-labelledby="about-meaning-heading">
        <div className="container-r about-meaning-grid">
          <div className="about-meaning-copy" data-reveal>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              What&apos;s in a name
            </p>
            <h2 id="about-meaning-heading" className="section-title">
              &ldquo;Ras&rdquo; is the first note. <em>&ldquo;Vira&rdquo; is the one who brings it.</em>
            </h2>
            <p className="about-meaning-text">
              In our family, <strong>ras</strong> means the essence of a dish —
              the first note you taste, the juice, the flavour that makes you
              close your eyes. <strong>Vira</strong> means hero, or bringer.
            </p>
            <p className="about-meaning-text">
              Put together, Rasvira is the one who brings the essence of flavour
              to the table. That is the job Nani gave herself in 1998, and it is
              the job every one of us has had ever since.
            </p>
            <Link href="/collections/shop-all" className="section-link">
              Taste what we mean
              <ArrowUpRight className="arrow-icon" />
            </Link>
          </div>

          <div className="about-beliefs">
            {BELIEFS.map((belief, index) => {
              const Icon = belief.Icon;
              return (
                <article
                  key={belief.title}
                  className="belief-card"
                  data-reveal
                  style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
                >
                  <span className="belief-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <div>
                    <h3>{belief.title}</h3>
                    <p>{belief.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------ Journey ----------------------------- */}
      <section className="about-journey" id="journey" aria-labelledby="journey-heading">
        <div className="container-r">
          <div className="sec-head" data-reveal>
            <div>
              <p className="eyebrow">
                <SparkleIcon className="eyebrow-icon" />
                The journey so far
              </p>
              <h2 id="journey-heading" className="section-title">
                Twenty-five years, <em>ground slowly.</em>
              </h2>
            </div>
            <div className="sec-aside">
              <p className="sec-sub">
                From a single corner kitchen to a spice room that ships across
                India — every chapter began with somebody asking for one more
                spoon.
              </p>
              <span className="journey-hint">
                Scroll the years
                <ArrowRight aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>

        <div className="journey-scroller">
          <div className="container-r">
            <ol className="journey-track">
              {JOURNEY.map((item, index) => (
                <li
                  key={item.year}
                  className="journey-card"
                  data-reveal
                  style={{ "--reveal-delay": `${Math.min(index, 4) * 70}ms` } as CSSProperties}
                >
                  <span className="journey-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="journey-year">{item.year}</span>
                  <span className="journey-dot" aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ------------------------------ Process ----------------------------- */}
      <section
        className="about-process"
        id="method"
        aria-labelledby="about-process-heading"
      >
        <div className="container-r about-process-grid">
          <div className="about-process-art" data-reveal>
            <div className="about-process-frame">
              <Image
                src="https://i.pinimg.com/736x/f4/9f/50/f49f50310040b8216f02b6b80121346d.jpg"
                alt="Whole spices being sorted and ground, from the mandi to the masala dabba"
                fill
                sizes="(max-width: 899px) 92vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="about-process-float">
              <span className="about-process-float-icon" aria-hidden="true">
                <FlameIcon />
              </span>
              <span>
                <strong>Never above 40°C</strong>
                <small>Our chakki turns slow to keep oils intact</small>
              </span>
            </div>
            <span className="about-process-tag">The grinding room, Mumbai</span>
          </div>

          <div className="about-process-copy" data-reveal>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              From mandi to dabba
            </p>
            <h2 id="about-process-heading" className="section-title">
              How a spice earns <em>its place.</em>
            </h2>
            <p className="section-sub">
              Five careful steps stand between a whole spice and your masala
              dabba. Nothing is outsourced and nothing is rushed.
            </p>

            <Accordion
              className="about-process-accordion"
              defaultOpenId="about-process-01"
              items={ABOUT_PROCESS.map((step, index) => {
                const Icon = PROCESS_ICONS[index] ?? LeafIcon;
                const id = `about-process-${step.number}`;
                return {
                  id,
                  title: step.title,
                  meta: step.number,
                  icon: <Icon />,
                  content: <p>{step.text}</p>,
                };
              })}
            />
          </div>
        </div>
      </section>

      {/* ------------------------------ Promise ----------------------------- */}
      <section className="about-promise" aria-labelledby="promise-heading">
        <MandalaCorner className="about-promise-mandala" />
        <div className="container-r relative z-10">
          <div className="about-promise-head" data-reveal>
            <div>
              <p className="eyebrow eyebrow-on-dark">
                <SparkleIcon className="eyebrow-icon" />
                Our promise
              </p>
              <h2 id="promise-heading" className="section-title">
                What&apos;s inside is <em>what&apos;s on the label.</em>
              </h2>
            </div>
            <p className="about-promise-lede">
              No added colour, no starch fillers, no anti-caking agents and no
              mystery &ldquo;masala&rdquo; blends. Our single spices list one
              ingredient, and our blends name every spice that goes in.
            </p>
          </div>

          <div className="promise-card-grid">
            {TRANSPARENCY_CARDS.map((card, index) => {
              const Icon = PROMISE_ICONS[index] ?? LeafIcon;
              return (
                <article
                  key={card.title}
                  className="promise-card-dark"
                  data-reveal
                  style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
                >
                  <div className="promise-card-dark-top">
                    <span className="promise-card-dark-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="promise-card-dark-num">0{index + 1}</span>
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              );
            })}
          </div>

          <p className="about-promise-note">
            <span aria-hidden="true" /> Batch code, grinding week and best-before
            date are printed on every pack. Ask us about any of them.
          </p>
        </div>
      </section>


      {/* --------------------------- Founders & partners -------------------- */}
      <ContactDirectory site={site} showAdmin={false} />

      {/* ------------------------------ FAQ + Visit ------------------------- */}
      <section className="about-faq" aria-labelledby="about-faq-heading">
        <div className="container-r about-faq-grid">
          <div className="about-faq-copy" data-reveal>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              Good to know
            </p>
            <h2 id="about-faq-heading" className="section-title">
              Questions, <em>answered.</em>
            </h2>
            <p className="section-sub">
              Still curious about something? Our team reads every message and
              replies within two working days.
            </p>
            <Link href="/contact" className="btn btn-outline about-faq-btn">
              Ask us anything
              <ArrowRight className="btn-icon arrow-icon" />
            </Link>
          </div>

          <div data-reveal>
            <Accordion
              className="about-faq-accordion"
              defaultOpenId="about-faq-0"
              items={ABOUT_FAQS.map((faq, index) => ({
                id: `about-faq-${index}`,
                title: faq.question,
                content: <p>{faq.answer}</p>,
              }))}
            />
          </div>
        </div>
      </section>

      <section className="visit-band" id="visit" aria-labelledby="visit-heading">
        <div className="container-r visit-card" data-reveal>
          <LeafSprig className="visit-sprig" />
          <div className="visit-copy">
            <p className="eyebrow eyebrow-on-dark">
              <SparkleIcon className="eyebrow-icon" />
              Come say hello
            </p>
            <h2 id="visit-heading">
              Come for the story. <em>Stay for lunch.</em>
            </h2>
            <p>
              Our dining room on Heritage Lane is open every day, and the
              grinding room is just behind it. Book a table, plan a feast or ask
              for a peek at the chakki.
            </p>
            <div className="visit-actions">
              <Link href="/contact" className="btn btn-primary btn-lg">
                Plan a visit
                <ArrowRight className="btn-icon arrow-icon" />
              </Link>
              <Link href="/collections/shop-all" className="btn btn-ghost-light btn-lg">
                See full range
                <ArrowUpRight className="btn-icon arrow-icon" />
              </Link>
            </div>
          </div>

          <div className="visit-info">
            <ul>
              <li>
                <span className="visit-info-icon" aria-hidden="true">
                  <MapPinIcon />
                </span>
                <span>
                  <strong>Rasvira Kitchen</strong>
                  {site.addressLines[0]}
                  <br />
                  {site.addressLines[1]}
                </span>
              </li>
              <li>
                <span className="visit-info-icon" aria-hidden="true">
                  <ClockIcon />
                </span>
                <span>
                  <strong>Open every day</strong>
                  {site.kitchenHours}
                  <br />
                  Spice room care: {site.careHours}
                </span>
              </li>
              <li>
                <span className="visit-info-icon" aria-hidden="true">
                  <PhoneIcon />
                </span>
                <span>
                  <strong>Call or WhatsApp</strong>
                  <a href={site.phoneHref}>{site.phoneDisplay}</a>
                </span>
              </li>
            </ul>
            <a
              href={site.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="visit-directions"
            >
              Get directions
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
