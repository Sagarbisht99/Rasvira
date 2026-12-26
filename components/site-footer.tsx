"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { collections } from "@/lib/catalog-data";
import { SITE } from "@/lib/site-data";
import { Logo } from "./rasvira-logo";
import {
  ArrowRight,
  CheckIcon,
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MandalaCorner,
  MapPinIcon,
  PhoneIcon,
  SparkleIcon,
  YoutubeIcon,
} from "./ui";

const FOOTER_EXPLORE = [
  { label: "Our Story", href: "/about" },
  { label: "Rasvira Rituals", href: "/rituals" },
  { label: "The Journal", href: "/journal" },
  { label: "Catering & Events", href: "/contact#desks" },
  { label: "Contact Us", href: "/contact" },
];

const FOOTER_HELP = [
  { label: "Track your order", href: "/contact#faq" },
  { label: "Shipping & delivery", href: "/contact#faq" },
  { label: "Returns & replacements", href: "/contact#faq" },
  { label: "Bulk & HORECA", href: "/contact#desks" },
  { label: "Stock Rasvira", href: "/contact#desks" },
  { label: "FAQs", href: "/contact#faq" },
];

const SOCIALS = [
  {
    label: "Rasvira on Instagram",
    href: "https://www.instagram.com/",
    Icon: InstagramIcon,
  },
  {
    label: "Rasvira on Facebook",
    href: "https://www.facebook.com/",
    Icon: FacebookIcon,
  },
  {
    label: "Rasvira on YouTube",
    href: "https://www.youtube.com/",
    Icon: YoutubeIcon,
  },
];

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      setStatus("error");
      return;
    }

    setStatus("success");
  };

  return (
    <footer className="site-footer">
      <MandalaCorner className="footer-mandala" />
      <div className="footer-glow" aria-hidden="true" />

      <div className="container-r relative z-10">
        <div className="footer-top">
          <div className="footer-intro" data-reveal>
            <Logo tone="light" className="footer-logo" />
            <h2 className="footer-big">
              Real spices.
              <br />
              <em>Timeless flavour.</em>
            </h2>
            <p className="footer-intro-text">
              Whole spices, stone-ground masalas and heirloom blends, made
              slowly in our Jaipur kitchen since 1998 — and delivered from our
              spice room to your table.
            </p>
          </div>

          <div className="footer-news" data-reveal>
            <p className="eyebrow eyebrow-on-dark">
              <SparkleIcon className="eyebrow-icon" />
              The Sunday Masala Note
            </p>
            <h3>One recipe. One spice tip. Every Sunday.</h3>
            <p className="footer-news-text">
              A little note from our kitchen — seasonal recipes, spice swaps
              and stories from the grinding room. No spam, no hard feelings.
            </p>

            <div aria-live="polite">
              {status === "success" ? (
                <div className="newsletter-success">
                  <span className="newsletter-success-icon" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  <span>
                    <strong>You&apos;re on the list!</strong>
                    <small>Your first note lands this Sunday.</small>
                  </span>
                </div>
              ) : (
                <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@email.com"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    className={`newsletter-input ${
                      status === "error" ? "has-error" : ""
                    }`}
                    aria-invalid={status === "error"}
                    aria-describedby={
                      status === "error" ? "newsletter-error" : undefined
                    }
                  />
                  <button type="submit" className="btn btn-primary newsletter-btn">
                    Sign me up
                    <ArrowRight className="btn-icon arrow-icon" />
                  </button>
                </form>
              )}

              {status === "error" ? (
                <p id="newsletter-error" className="newsletter-error">
                  Please enter a valid email address.
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="footer-links-grid">
          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li>
                <Link href="/collections/shop-all">Shop all spices</Link>
              </li>
              {collections.map((collection) => (
                <li key={collection.slug}>
                  <Link href={`/collections/${collection.slug}`}>
                    {collection.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              {FOOTER_EXPLORE.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Help</h4>
            <ul>
              {FOOTER_HELP.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-col-follow">
            <h4>Visit &amp; say hello</h4>
            <ul className="footer-contact-list">
              <li>
                <MapPinIcon aria-hidden="true" />
                <span>
                  {SITE.addressLines[0]}
                  <br />
                  {SITE.addressLines[1]}
                </span>
              </li>
              <li>
                <ClockIcon aria-hidden="true" />
                <span>
                  {SITE.kitchenHours}
                  <br />
                  Care: {SITE.careHours}
                </span>
              </li>
              <li>
                <PhoneIcon aria-hidden="true" />
                <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
              </li>
              <li>
                <MailIcon aria-hidden="true" />
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
            </ul>
            <div className="footer-socials">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="footer-social"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © 2026 Rasvira Foods. Crafted with love and a lot of haldi.
          </p>
          <p className="footer-bottom-right">
            <span className="footer-bottom-dot" aria-hidden="true" />
            Made in India, shared with the world
          </p>
        </div>
      </div>
    </footer>
  );
}
