import type { CSSProperties, ComponentType, SVGProps } from "react";
import Link from "next/link";
import { getSiteIdentity } from "@/lib/content";
import { HOME_FAQS } from "@/lib/site-data";
import { Accordion } from "./accordion";
import {
  ArrowRight,
  ArrowUpRight,
  ClockIcon,
  FlameIcon,
  HeartIcon,
  LeafIcon,
  ShieldCheckIcon,
  SparkleIcon,
} from "./ui";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const WHY_REASONS: {
  title: string;
  text: string;
  tag: string;
  Icon: IconComponent;
}[] = [
  {
    title: "Same taste, every batch.",
    text: "We use fixed recipes and taste test every batch. So your customers get the same taste every time they buy from you.",
    tag: "Tested every batch",
    Icon: LeafIcon,
  },
  {
    title: "Ground fresh, every week.",
    text: "We grind fresh in small lots every week and send fresh stock. No old stock lying in a godown for months.",
    tag: "Fresh stock",
    Icon: FlameIcon,
  },
  {
    title: "Fair bulk prices.",
    text: "Clear prices for the quantity you buy, with a GST invoice on every order. No hidden charges and no extra add-ons.",
    tag: "GST invoice",
    Icon: ShieldCheckIcon,
  },
  {
    title: "Made for bulk supply.",
    text: "From small trial packs to regular monthly supply, we pack, label and send to your city on time. One supplier, no follow-up calls.",
    tag: "Monthly supply",
    Icon: HeartIcon,
  },
];

export function WhyChooseUs() {
  return (
    <section className="why-band" id="why-rasvira" aria-labelledby="why-heading">
      <div className="container-r">
        <div className="sec-head" data-reveal>
          <div>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              Why Rasvira
            </p>
            <h2 id="why-heading" className="section-title">
              Good masala. <em>Reliable supply.</em>
            </h2>
          </div>
          <p className="sec-sub">
            You need stock that tastes the same every month and arrives on time.
            That is what we do — in bulk, from our Mumbai kitchen, for shops,
            restaurants and distributors across India.
          </p>
        </div>

        <div className="why-grid">
          {WHY_REASONS.map((reason, index) => {
            const Icon = reason.Icon;
            return (
              <article
                key={reason.title}
                className={`why-card ${index === 0 ? "why-card-featured" : ""}`}
                data-reveal
                style={
                  { "--reveal-delay": `${index * 70}ms` } as CSSProperties
                }
              >
                <div className="why-card-top">
                  <span className="why-card-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="why-card-num">
                    0{index + 1}
                  </span>
                </div>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
                <span className="why-card-tag">{reason.tag}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

type CtaBandProps = {
  id: string;
  variant?: "paper" | "warm";
  eyebrow: string;
  title: string;
  titleEm: string;
  text: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  note: string;
};

export function HomeCtaBand({
  id,
  variant = "paper",
  eyebrow,
  title,
  titleEm,
  text,
  primary,
  secondary,
  note,
}: CtaBandProps) {
  return (
    <section
      className={`home-cta-band home-cta-${variant}`}
      id={id}
      aria-labelledby={`${id}-heading`}
    >
      <div className="container-r">
        <div className="home-cta-card" data-reveal>
          <div className="home-cta-copy">
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              {eyebrow}
            </p>
            <h2 id={`${id}-heading`} className="section-title">
              {title} <em>{titleEm}</em>
            </h2>
            <p className="home-cta-text">{text}</p>
          </div>

          <div className="home-cta-actions">
            <div className="home-cta-buttons">
              <Link href={primary.href} className="btn btn-primary btn-lg">
                {primary.label}
                <ArrowUpRight className="btn-icon arrow-icon" />
              </Link>
              <Link href={secondary.href} className="btn btn-outline btn-lg">
                {secondary.label}
                <ArrowRight className="btn-icon arrow-icon" />
              </Link>
            </div>
            <p className="home-cta-note">
              <span aria-hidden="true" />
              {note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export async function HomeFaq() {
  const site = await getSiteIdentity();

  return (
    <section className="home-faq" id="home-faq" aria-labelledby="home-faq-heading">
      <div className="container-r home-faq-grid">
        <div className="home-faq-copy" data-reveal>
          <p className="eyebrow">
            <SparkleIcon className="eyebrow-icon" />
            Good to know
          </p>
          <h2 id="home-faq-heading" className="section-title">
            Common questions, <em>simple answers.</em>
          </h2>
          <p className="section-sub">
            Bulk prices, minimum order, freshness and delivery — the things
            bulk buyers ask us most before their first order.
          </p>

          <div className="home-faq-note">
            <span className="home-faq-note-icon" aria-hidden="true">
              <ClockIcon />
            </span>
            <p>
              <strong>Need a bulk price?</strong> Message our bulk team on{" "}
              <a href={site.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp {site.phoneDisplay}
              </a>{" "}
              with your products and monthly quantity.
            </p>
          </div>

          <Link href="/contact#write" className="btn btn-outline home-faq-btn">
            Get bulk price
            <ArrowRight className="btn-icon arrow-icon" />
          </Link>
        </div>

        <div data-reveal>
          <Accordion
            className="home-faq-accordion"
            defaultOpenId="home-faq-0"
            items={HOME_FAQS.map((faq, index) => ({
              id: `home-faq-${index}`,
              title: faq.question,
              content: <p>{faq.answer}</p>,
            }))}
          />
        </div>
      </div>
    </section>
  );
}
