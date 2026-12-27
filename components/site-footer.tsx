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
  { label: "Bulk pricing & MOQ", href: "/contact#faq" },
  { label: "GST & delivery", href: "/contact#faq" },
  { label: "Distributor enquiry", href: "/contact#write" },
  { label: "Bulk & HORECA", href: "/contact#desks" },
  { label: "Stock Rasvira", href: "/contact#desks" },
  { label: "FAQs", href: "/contact#faq" },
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
              We supply whole spices, stone-ground masalas, blends and
              seasonings in bulk to shops, restaurants, caterers and
              distributors across India — from our Jaipur kitchen since 1998.
            </p>
          </div>

          <div className="footer-news" data-reveal>
            <p className="eyebrow eyebrow-on-dark">
              <SparkleIcon className="eyebrow-icon" />
              Wholesale updates
            </p>
            <h3>Bulk rates. Fresh stock. No spam.</h3>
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
                    className={`newsletter-input ${
                      status === "error" ? "has-error" : ""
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
            <h4>Range</h4>
            <ul>
              <li>
                <Link href="/collections/shop-all">Full product range</Link>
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
            <h4>Visit &amp; say hello</h4>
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
                  Care: {site.careHours}
                </span>
              </li>
              <li>
                <PhoneIcon aria-hidden="true" />
                <a href={site.phoneHref}>{site.phoneDisplay}</a>
              </li>
              <li>
                <MailIcon aria-hidden="true" />
                <span className="footer-email-list">
                  {emails.map((item, index) => (
                    <span key={item}>
                      <a href={`mailto:${item}`}>{item}</a>
                      {index < emails.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <p className="footer-disclaimer">
          <strong>Disclaimer:</strong> Product images and packaging are for
          representation only. Wholesale pricing, pack sizes and availability
          are confirmed on enquiry. Information on this website is general and
          is not medical or nutritional advice.
        </p>

        <div className="footer-bottom">
          <p>
            © 2026 Rasvira Foods. Wholesale spice supplier, Jaipur.
          </p>
          <p className="footer-bottom-right">
            <span className="footer-bottom-dot" aria-hidden="true" />
            Made in Jaipur · Supplied across India
          </p>
        </div>
      </div>
    </footer>
  );
}
