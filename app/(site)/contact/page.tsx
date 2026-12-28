import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactExperience } from "@/components/contact-experience";
import { getSiteIdentity } from "@/lib/content";
import {
  ArrowRight,
  ClockIcon,
  LeafSprig,
  MailIcon,
  MandalaCorner,
  MapPinIcon,
  PhoneIcon,
  SparkleIcon,
  WhatsappIcon,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact Us — Get Bulk Price",
  description:
    "Talk to Rasvira's wholesale team in Mumbai — bulk prices, supply for hotels and restaurants, distributors, shops, GST bills and monthly orders.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Rasvira · We always reply",
    description:
      "Bulk prices, distributor enquiries and our Mumbai wholesale team.",
    images: [
      {
        url: "/images/story-kitchen.jpg",
        alt: "The Rasvira kitchen in Mumbai",
      },
    ],
  },
};

export default async function ContactPage() {
  const site = await getSiteIdentity();

  return (
    <>
      {/* ------------------------------- Hero ------------------------------- */}
      <section className="contact-hero" aria-labelledby="contact-heading">
        <MandalaCorner className="contact-hero-mandala" />
        <div className="contact-hero-glow" aria-hidden="true" />

        <div className="container-r crumbs-standalone">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
        </div>
        <div className="container-r contact-hero-inner">
          <div className="contact-hero-copy" data-reveal>
            <p className="eyebrow eyebrow-on-dark">
              <SparkleIcon className="eyebrow-icon" />
              Wholesale team · Mumbai kitchen
            </p>
            <h1 id="contact-heading" className="contact-hero-title">
              Let&apos;s talk bulk. <em>We reply to every message.</em>
            </h1>
            <p className="contact-hero-lede">
              Need bulk rates for your shop, restaurant or distribution
              business? Tell us the products, monthly quantity and your city —
              our wholesale team replies within one working day.
            </p>

            <div className="contact-hero-actions">
              <Link href="#write" className="btn btn-primary btn-lg">
                Get bulk price
                <ArrowRight className="btn-icon arrow-icon" />
              </Link>
              <Link href="#desks" className="btn btn-ghost-light btn-lg">
                See contact options
                <SparkleIcon className="btn-icon" />
              </Link>
            </div>

            <p className="contact-hero-note">
              <ClockIcon aria-hidden="true" />
              We reply to every wholesale enquiry within one working day.
            </p>
          </div>

          <div className="contact-hero-art" data-reveal>
            <div className="contact-hero-card">
              <p className="contact-hero-card-kicker">Contact us directly</p>
              <ul className="contact-hero-card-list">
                <li>
                  <a
                    href={site.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact-hero-card-icon" aria-hidden="true">
                      <WhatsappIcon />
                    </span>
                    <span>
                      <small>WhatsApp · fastest</small>
                      <strong>{site.phoneDisplay}</strong>
                    </span>
                    <ArrowRight aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`}>
                    <span className="contact-hero-card-icon" aria-hidden="true">
                      <MailIcon />
                    </span>
                    <span>
                      <small>Email</small>
                      <strong>{site.email}</strong>
                    </span>
                    <ArrowRight aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={site.phoneHref}>
                    <span className="contact-hero-card-icon" aria-hidden="true">
                      <PhoneIcon />
                    </span>
                    <span>
                      <small>Wholesale team</small>
                      <strong>{site.phoneDisplay}</strong>
                      <em>{site.careHours}</em>
                    </span>
                    <ArrowRight aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={site.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact-hero-card-icon" aria-hidden="true">
                      <MapPinIcon />
                    </span>
                    <span>
                      <small>Visit the kitchen</small>
                      <strong>CTS No 149, House No 2, Dhariwali Village, Madh, Mumbai</strong>
                      <em>Mumbai, Maharashtra 400061</em>
                    </span>
                    <ArrowRight aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
            <LeafSprig className="contact-hero-sprig" />
          </div>
        </div>
      </section>

      <ContactExperience />
    </>
  );
}
