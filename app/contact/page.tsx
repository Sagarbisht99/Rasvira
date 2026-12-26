import type { Metadata } from "next";
import Link from "next/link";
import { ContactExperience } from "@/components/contact-experience";
import { SITE } from "@/lib/site-data";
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
  title: "Contact & Stockists",
  description:
    "Write to the Rasvira kitchen in Jaipur — orders and returns, bulk and HORECA, retail and distribution, or press. Plus stockists, store hours and quick answers to common questions.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Rasvira · We actually write back",
    description:
      "Orders, bulk enquiries, stockists and the kitchen at 14 Heritage Lane, Jaipur.",
    images: [
      {
        url: "/images/story-kitchen.jpg",
        alt: "The Rasvira kitchen in Jaipur",
      },
    ],
  },
};

export default function ContactPage() {
  return (
    <>
      {/* ------------------------------- Hero ------------------------------- */}
      <section className="contact-hero" aria-labelledby="contact-heading">
        <MandalaCorner className="contact-hero-mandala" />
        <div className="contact-hero-glow" aria-hidden="true" />

        <div className="container-r contact-hero-inner">
          <div className="contact-hero-copy" data-reveal>
            <p className="eyebrow eyebrow-on-dark">
              <SparkleIcon className="eyebrow-icon" />
              Contact Rasvira · Jaipur kitchen
            </p>
            <h1 id="contact-heading" className="contact-hero-title">
              Say hello. <em>We write back.</em>
            </h1>
            <p className="contact-hero-lede">
              A question about your order, a feast to plan, or simply a recipe
              that worked — there&apos;s a real person at the other end of every
              note, right here in our Jaipur kitchen.
            </p>

            <div className="contact-hero-actions">
              <Link href="#write" className="btn btn-primary btn-lg">
                Write to us
                <ArrowRight className="btn-icon arrow-icon" />
              </Link>
              <Link href="#desks" className="btn btn-ghost-light btn-lg">
                Jump to a desk
                <SparkleIcon className="btn-icon" />
              </Link>
            </div>

            <p className="contact-hero-note">
              <ClockIcon aria-hidden="true" />
              We reply to every message within two working days.
            </p>
          </div>

          <div className="contact-hero-art" data-reveal>
            <div className="contact-hero-card">
              <p className="contact-hero-card-kicker">Reach us directly</p>
              <ul className="contact-hero-card-list">
                <li>
                  <a
                    href={SITE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact-hero-card-icon" aria-hidden="true">
                      <WhatsappIcon />
                    </span>
                    <span>
                      <small>WhatsApp · fastest</small>
                      <strong>{SITE.phoneDisplay}</strong>
                    </span>
                    <ArrowRight aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`}>
                    <span className="contact-hero-card-icon" aria-hidden="true">
                      <MailIcon />
                    </span>
                    <span>
                      <small>Email</small>
                      <strong>{SITE.email}</strong>
                    </span>
                    <ArrowRight aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={SITE.phoneHref}>
                    <span className="contact-hero-card-icon" aria-hidden="true">
                      <PhoneIcon />
                    </span>
                    <span>
                      <small>Customer care</small>
                      <strong>{SITE.phoneDisplay}</strong>
                      <em>{SITE.careHours}</em>
                    </span>
                    <ArrowRight aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact-hero-card-icon" aria-hidden="true">
                      <MapPinIcon />
                    </span>
                    <span>
                      <small>Visit the kitchen</small>
                      <strong>14 Heritage Lane, Civil Lines</strong>
                      <em>Jaipur, Rajasthan 302006</em>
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
