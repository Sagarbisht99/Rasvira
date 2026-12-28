"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Logo } from "./rasvira-logo";
import { useSite } from "./site-provider";
import { getContactEmails } from "@/lib/site-data";
import {
  ArrowRight,
  CheckIcon,
  ClockIcon,
  MailIcon,
  MandalaCorner,
  MapPinIcon,
  PhoneIcon,
  SparkleIcon,
} from "./ui";

const FOOTER_EXPLORE = [
  { label: "About", href: "/about" },
  { label: "Blogs", href: "/journal" },
  { label: "Catering & Events", href: "/contact#desks" },
  { label: "Founders & Partners", href: "/contact#founders" },
  { label: "Contact Us", href: "/contact" },
];

const FOOTER_HELP = [
  { label: "Bulk prices & minimum order", href: "/contact#faq" },
  { label: "GST & delivery", href: "/contact#faq" },
  { label: "Become a distributor", href: "/contact#write" },
  { label: "Bulk & restaurant supply", href: "/contact#desks" },
  { label: "Sell Rasvira", href: "/contact#desks" },
  { label: "Common questions", href: "/contact#faq" },
];

const FOOTER_LEGAL = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Sitemap", href: "/sitemap" },
];

export function SiteFooter() {
  const { site, collections } = useSite();
  const emails = getContactEmails(site.email);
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
              Masala in bulk.
              <br />
              <em>Made to sell.</em>
            </h2>
            <p className="footer-intro-text">
              We supply whole spices, fresh ground masalas, mixes and
              seasonings in bulk to shops, restaurants, caterers and
              distributors across India — from our Mumbai kitchen since 1998.
            </p>
          </div>

          <div className="footer-news" data-reveal>
            <p className="eyebrow eyebrow-on-dark">
              <SparkleIcon className="eyebrow-icon" />
              Bulk supply updates
            </p>
            <h3>Bulk prices. Fresh stock. No spam.</h3>
            <p className="footer-news-text">
              Share your email and we&apos;ll send our latest bulk price list,
              new stock and pack sizes for your business. No spam, ever.
            </p>

            <div aria-live="polite">
              {status === "success" ? (
                <div className="newsletter-success">
                  <span className="newsletter-success-icon" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  <span>
                    <strong>You&apos;re on the list!</strong>
                    <small>Our bulk price list is on its way.</small>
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
                    placeholder="you@business.com"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    className={`newsletter-input ${status === "error" ? "has-error" : ""
                      }`}
                    aria-invalid={status === "error"}
                    aria-describedby={
                      status === "error" ? "newsletter-error" : undefined
                    }
                  />
                  <button type="submit" className="btn btn-primary newsletter-btn">
                    Send price list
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
            <h4>Products</h4>
            <ul>
              <li>
                <Link href="/collections/shop-all">All products</Link>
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

          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              {FOOTER_LEGAL.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-col-follow">
            <h4>Visit</h4>
            <ul className="footer-contact-list">
              <li>
                <MapPinIcon aria-hidden="true" />
                <span>
                  {site.addressLines[0]}
                  <br />
                  {site.addressLines[1]}
                </span>
              </li>
              <li>
                <ClockIcon aria-hidden="true" />
                <span>
                  {site.kitchenHours}
                  <br />
                  Order help: {site.careHours}
                </span>
              </li>
              <li>
                <PhoneIcon aria-hidden="true" />
                <a href={site.phoneHref}>{site.phoneDisplay}</a>
              </li>
              {site.phoneDisplaySecondary ? (
                <li>
                  <PhoneIcon aria-hidden="true" />
                  <a href={site.phoneHrefSecondary ?? site.phoneHref}>
                    {site.phoneDisplaySecondary}
                  </a>
                </li>
              ) : null}
              <li>
                <MailIcon aria-hidden="true" />
                <span className="footer-email-list">
                  {emails.slice(0, 2).map((item, index, arr) => (
                    <span key={item}>
                      <a href={`mailto:${item}`}>{item}</a>
                      {index < arr.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <p className="footer-disclaimer">
          <strong>Disclaimer:</strong> Product photos and packaging are only
          for display. Bulk prices, pack sizes and stock are confirmed when you
          ask us. Information on this website is general and is not medical or
          health advice.
        </p>

        <div className="footer-bottom">
          <p>
            © 2026 Rasvira Foods. Bulk spice supplier, Mumbai.
          </p>
          <p className="footer-bottom-right">
            <span className="footer-bottom-dot" aria-hidden="true" />
            Made in Mumbai · Supplied across India
          </p>
        </div>
      </div>
    </footer>
  );
}
