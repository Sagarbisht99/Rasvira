import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Accordion } from "@/components/accordion";
import { RitualsExperience } from "@/components/rituals-experience";
import { beyondCupRecipes, ritualFaqs } from "@/lib/rituals-data";
import {
  ArrowRight,
  ArrowUpRight,
  ClockIcon,
  LeafSprig,
  MandalaCorner,
  PotIcon,
  RotatingSeal,
  ShieldCheckIcon,
  SparkleIcon,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Rasvira Rituals",
  description:
    "Small, comforting spice rituals for everyday moments — fennel after-meal cups, golden haldi milk, cardamom evenings and sesame sprinkles. Five simple rituals and a three-question quiz.",
  alternates: { canonical: "/rituals" },
  openGraph: {
    title: "Rasvira Rituals · Everyday comfort, brewed slowly",
    description:
      "Five-minute cups and everyday kitchen habits built around familiar Indian spices.",
    images: [{ url: "/images/spice-whole.jpg", alt: "Whole Indian spices on a table" }],
  },
};

const HOW_STEPS = [
  {
    number: "01",
    title: "Pick your moment",
    text: "Choose the ritual that fits the hour — a fennel sip after lunch, a golden cup at dusk, a cardamom steep before bed.",
  },
  {
    number: "02",
    title: "Measure. Steep. Breathe.",
    text: "Whole spices need little more than hot water or warm milk and a few quiet minutes. Crush a pod, bruise the ginger, let it bloom.",
  },
  {
    number: "03",
    title: "Keep it small, keep it steady",
    text: "One cup. One spoon over dinner. There is no streak to keep and no pressure to do it every day — that is rather the point.",
  },
];

export default function RitualsPage() {
  return (
    <>
      {/* ------------------------------- Hero ------------------------------- */}
      <section className="rituals-hero" aria-labelledby="rituals-hero-heading">
        <MandalaCorner className="rituals-hero-mandala" />
        <div className="rituals-hero-glow" aria-hidden="true" />

        <div className="container-r rituals-hero-grid">
          <div className="rituals-hero-copy" data-reveal>
            <p className="eyebrow eyebrow-on-dark">
              <SparkleIcon className="eyebrow-icon" />
              Rasvira Rituals · Everyday comfort
            </p>
            <h1 id="rituals-hero-heading" className="rituals-hero-title">
              A slower cup. <em>A softer day.</em>
            </h1>
            <p className="rituals-hero-lede">
              Warm drinks and little kitchen habits built around the spices
              already on your shelf — fennel after lunch, golden haldi milk at
              dusk, a cardamom steep before bed.
            </p>
            <p className="rituals-hero-text">
              No complicated equipment, no long ingredient lists and no
              promises we can&apos;t keep. Just five minutes, a small pan and a
              reason to sit down.
            </p>

            <div className="rituals-hero-actions">
              <Link href="#explorer" className="btn btn-primary btn-lg">
                Find your ritual
                <ArrowRight className="btn-icon arrow-icon" />
              </Link>
              <Link href="#quiz" className="btn btn-ghost-light btn-lg">
                Take the quiz
                <SparkleIcon className="btn-icon" />
              </Link>
            </div>

            <ul className="rituals-hero-chips" aria-label="About these rituals">
              <li>
                <ClockIcon aria-hidden="true" />
                Ready in 3–10 minutes
              </li>
              <li>
                <ShieldCheckIcon aria-hidden="true" />
                No medical claims
              </li>
              <li>
                <PotIcon aria-hidden="true" />
                Five everyday rituals
              </li>
            </ul>
          </div>

          <div className="rituals-hero-art" data-reveal>
            <div className="rituals-hero-frame">
              <Image
                src="/images/spice-whole.jpg"
                alt="Whole Indian spices, ginger, garlic and green chillies arranged across a whitewashed table"
                fill
                priority
                sizes="(max-width: 899px) 92vw, 42vw"
                className="object-cover"
              />
              <div className="rituals-hero-shade" aria-hidden="true" />
            </div>
            <LeafSprig className="rituals-hero-sprig" />
            <div className="rituals-hero-note">
              <span className="rituals-hero-note-icon" aria-hidden="true">
                <PotIcon />
              </span>
              <span>
                <small>Today&apos;s small pause</small>
                <strong>Golden haldi milk</strong>
                <em>3 minutes · makes 1 cup</em>
              </span>
            </div>
            <div className="rituals-hero-seal" aria-hidden="true">
              <RotatingSeal />
            </div>
          </div>
        </div>
      </section>

      <RitualsExperience />

      {/* ---------------------------- Beyond the cup ------------------------ */}
      <section className="beyond-band" aria-labelledby="beyond-heading">
        <div className="container-r">
          <div className="sec-head" data-reveal>
            <div>
              <p className="eyebrow">
                <SparkleIcon className="eyebrow-icon" />
                Beyond the cup
              </p>
              <h2 id="beyond-heading" className="section-title">
                More than a <em>warm drink.</em>
              </h2>
            </div>
            <p className="sec-sub">
              Three easy ways to take the same spices from your cup to your
              plate — a dressing, a dessert sip and a cool finish to lunch.
            </p>
          </div>

          <div className="beyond-grid">
            {beyondCupRecipes.map((recipe, index) => (
              <article
                key={recipe.title}
                className="beyond-card"
                data-reveal
                style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
              >
                <div className="beyond-top">
                  <span className="beyond-num">0{index + 1}</span>
                  <Link
                    href={`/rituals#${recipe.ritualId}`}
                    className="beyond-chip"
                  >
                    {recipe.ritualName}
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </div>
                <h3>{recipe.title}</h3>
                <p className="beyond-teaser">{recipe.teaser}</p>
                <p className="beyond-meta">
                  <ClockIcon aria-hidden="true" />
                  {recipe.time} · {recipe.serves}
                </p>
                <div className="beyond-ingredients">
                  <span>What goes in</span>
                  <p>{recipe.ingredients}</p>
                </div>
                <p className="beyond-note">{recipe.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------- How-to ----------------------------- */}
      <section className="ritual-how" aria-labelledby="how-heading">
        <div className="container-r">
          <div className="ritual-how-head" data-reveal>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              The only method you need
            </p>
            <h2 id="how-heading" className="section-title">
              Three unhurried steps.
            </h2>
          </div>
          <ol className="ritual-how-grid">
            {HOW_STEPS.map((step, index) => (
              <li
                key={step.number}
                className="ritual-how-card"
                data-reveal
                style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
              >
                <span className="ritual-how-num">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* --------------------------------- FAQ ------------------------------ */}
      <section className="ritual-faq" aria-labelledby="ritual-faq-heading">
        <div className="container-r ritual-faq-grid">
          <div className="ritual-faq-copy" data-reveal>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              A few honest answers
            </p>
            <h2 id="ritual-faq-heading" className="section-title">
              Before you <em>put the kettle on.</em>
            </h2>
            <p className="section-sub">
              We make no medical claims. These are familiar kitchen
              preparations, meant to bring a little warmth and comfort to an
              ordinary day.
            </p>
            <div className="ritual-faq-note">
              <ShieldCheckIcon aria-hidden="true" />
              <p>
                If you are pregnant, managing a health condition or taking
                medication, speak to your doctor before making changes to your
                diet.
              </p>
            </div>
          </div>

          <div data-reveal>
            <Accordion
              className="ritual-faq-accordion"
              defaultOpenId="ritual-faq-0"
              items={ritualFaqs.map((faq, index) => ({
                id: `ritual-faq-${index}`,
                title: faq.question,
                content: <p>{faq.answer}</p>,
              }))}
            />
          </div>
        </div>
      </section>

      {/* --------------------------------- CTA ------------------------------ */}
      <section className="rituals-cta" aria-labelledby="rituals-cta-heading">
        <div className="container-r">
          <div className="rituals-cta-card" data-reveal>
            <MandalaCorner className="rituals-cta-mandala" />
            <div className="rituals-cta-copy">
              <p className="eyebrow eyebrow-on-dark">
                <SparkleIcon className="eyebrow-icon" />
                Start with a single cup
              </p>
              <h2 id="rituals-cta-heading">
                Keep the good stuff <em>within arm&apos;s reach.</em>
              </h2>
              <p>
                Golden Haldi Blend, whole fennel, green cardamom and more —
                everything you need for a slower five minutes, delivered fresh
                from Jaipur.
              </p>
              <div className="rituals-cta-actions">
                <Link
                  href="/products/golden-haldi-blend"
                  className="btn btn-primary btn-lg"
                >
                  Shop Golden Haldi Blend
                  <ArrowRight className="btn-icon arrow-icon" />
                </Link>
                <Link
                  href="/collections/whole-spices"
                  className="btn btn-ghost-light btn-lg"
                >
                  Browse whole spices
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
