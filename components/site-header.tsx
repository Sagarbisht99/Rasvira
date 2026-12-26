"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { collections, formatPrice, getDealProduct } from "@/lib/catalog-data";
import { Logo } from "./rasvira-logo";
import { useStore } from "./store-context";
import {
  ArrowUpRight,
  BagIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  PhoneIcon,
  SparkleIcon,
} from "./ui";

const NAV_LINKS = [
  { id: "story", label: "Our Story", href: "/about" },
  { id: "rituals", label: "Rituals", href: "/rituals" },
  { id: "journal", label: "Journal", href: "/journal" },
  { id: "contact", label: "Contact", href: "/contact" },
];

const TICKER_ITEMS = [
  "Free delivery on orders above ₹999",
  "Stone-ground in small batches",
  "Farm-sourced Indian spices",
  "Crafted with tradition since 1998",
  "New: 5-minute gravies & marinades",
  "Now shipping across India",
];

export function AnnouncementTicker() {
  return (
    <div className="ticker-bar" aria-label="Rasvira announcements">
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <div
            className="ticker-group"
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
          >
            {TICKER_ITEMS.map((item) => (
              <span className="ticker-item" key={item}>
                {item}
                <SparkleIcon className="ticker-spark" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const { bagCount, openDrawer } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const shopRef = useRef<HTMLDivElement>(null);
  const deal = getDealProduct();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close the mobile nav after any link tap. */
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1280) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!shopOpen) return;

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      if (shopRef.current && !shopRef.current.contains(event.target as Node)) {
        setShopOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShopOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [shopOpen]);

  const shopActive =
    pathname.startsWith("/collections") ||
    pathname.startsWith("/products") ||
    pathname === "/shop";

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container-r header-inner">
          <Link
            href="/"
            className="header-logo"
            aria-label="Rasvira — home"
            onClick={closeMenu}
          >
            <Logo tone="light" />
          </Link>

          <nav className="primary-nav" aria-label="Primary navigation">
            <div
              ref={shopRef}
              className={`nav-shop ${shopOpen ? "is-open" : ""}`}
              onMouseEnter={() => setShopOpen(true)}
              onMouseLeave={() => setShopOpen(false)}
            >
              <button
                type="button"
                className={`nav-link nav-shop-trigger ${
                  shopActive ? "is-active" : ""
                }`}
                aria-expanded={shopOpen}
                aria-controls="shop-menu"
                aria-haspopup="true"
                onClick={() => setShopOpen((open) => !open)}
              >
                Shop
                <ChevronDownIcon className="nav-shop-chevron" aria-hidden="true" />
              </button>

              <div id="shop-menu" className="nav-shop-panel">
                <div className="nav-shop-card">
                  <div className="nav-shop-list">
                    <p className="nav-shop-kicker">Shop by shelf</p>
                    {collections.map((collection) => (
                      <Link
                        key={collection.slug}
                        href={`/collections/${collection.slug}`}
                        className="nav-shop-link"
                        onClick={() => setShopOpen(false)}
                      >
                        <span className="nav-shop-num">{collection.index}</span>
                        <span className="nav-shop-copy">
                          <strong>{collection.title}</strong>
                          <small>{collection.tagline}</small>
                        </span>
                        <ArrowUpRight className="nav-shop-arrow" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>

                  <div className="nav-shop-aside">
                    <p className="nav-shop-kicker">Today&apos;s pick</p>
                    <Link
                      href={`/products/${deal.slug}`}
                      className="nav-shop-feature"
                      onClick={() => setShopOpen(false)}
                    >
                      <span className="nav-shop-feature-tag">25% off today</span>
                      <strong>{deal.name}</strong>
                      <small>{deal.short}</small>
                      <span className="nav-shop-feature-price">
                        {formatPrice(deal.price)}
                        {deal.mrp ? <s>{formatPrice(deal.mrp)}</s> : null}
                      </span>
                    </Link>
                    <Link
                      href="/collections/shop-all"
                      className="nav-shop-all"
                      onClick={() => setShopOpen(false)}
                    >
                      Shop all spices
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {NAV_LINKS.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                className={`nav-link ${
                  isActivePath(pathname, link.href) ? "is-active" : ""
                }`}
                aria-current={
                  isActivePath(pathname, link.href) ? "page" : undefined
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="bag-button"
              onClick={openDrawer}
              aria-label={`Open your bag, ${bagCount} ${
                bagCount === 1 ? "item" : "items"
              }`}
            >
              <BagIcon className="bag-button-icon" />
              <span className="bag-button-label">Bag</span>
              <span className="bag-count" aria-hidden="true">
                {bagCount}
              </span>
            </button>

            <Link href="/collections/shop-all" className="btn btn-primary btn-sm header-cta">
              Shop All
              <ArrowUpRight className="btn-icon arrow-icon" />
            </Link>

            <button
              type="button"
              className="burger-button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="mobile-navigation"
          className="mobile-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="container-r mobile-panel-top">
            <Logo tone="light" />
            <button
              ref={closeButtonRef}
              type="button"
              className="icon-button icon-button-light"
              onClick={closeMenu}
              aria-label="Close navigation menu"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="container-r mobile-panel-body">
            <p className="mobile-panel-kicker">Explore Rasvira</p>
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {[
                { id: "home", label: "Home", href: "/" },
                { id: "shop", label: "Shop All Spices", href: "/collections/shop-all" },
                ...NAV_LINKS,
              ].map((link, index) => (
                <Link
                  key={link.id}
                  href={link.href}
                  className={`mobile-nav-link ${
                    isActivePath(pathname, link.href) ? "is-active" : ""
                  }`}
                  onClick={closeMenu}
                >
                  <span className="mobile-nav-num">0{index + 1}</span>
                  {link.label}
                  <ArrowUpRight className="mobile-nav-arrow" />
                </Link>
              ))}
            </nav>

            <div className="mobile-collections">
              <p className="mobile-panel-kicker">Shop by shelf</p>
              <div className="mobile-collection-grid">
                {collections.map((collection) => (
                  <Link
                    key={collection.slug}
                    href={`/collections/${collection.slug}`}
                    className="mobile-collection-link"
                    onClick={closeMenu}
                  >
                    {collection.shortTitle}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mobile-panel-cta">
              <Link
                href="/collections/shop-all"
                className="btn btn-primary btn-lg w-full"
                onClick={closeMenu}
              >
                Shop all spices
                <BagIcon className="btn-icon" />
              </Link>
              <a href="tel:+919876543210" className="mobile-phone">
                <PhoneIcon />
                +91 98765 43210
              </a>
              <p className="mobile-panel-note">
                Customer care · Mon–Sat, 10:00 AM – 7:00 PM IST
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
