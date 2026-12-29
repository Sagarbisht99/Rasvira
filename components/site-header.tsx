"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./rasvira-logo";
import { useCart } from "./cart-context";
import { useEnquiry } from "./enquiry-context";
import { useSite } from "./site-provider";
import {
  ArrowUpRight,
  BagIcon,
  ChevronDownIcon,
  CloseIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  SparkleIcon,
} from "./ui";

const HOME_LINK = { id: "home", label: "Home", href: "/" };

const NAV_LINKS = [
  { id: "about", label: "About", href: "/about" },
  { id: "blog", label: "Blogs", href: "/journal" },
  { id: "contact", label: "Contact", href: "/contact" },
];

const TICKER_ITEMS = [
  "Bulk masala supplier · Mumbai",
  "Bulk packs for shops, restaurants & distributors",
  "GST invoice on every order",
  "Fixed recipes · Same taste every batch",
  "We send across India from our Mumbai kitchen",
  "Your own brand label & custom pack sizes on request",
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
  const { openEnquiry } = useEnquiry();
  const { itemCount, openDrawer } = useCart();
  const { site, collections, deal } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const shopRef = useRef<HTMLDivElement>(null);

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
      <div className="top-contact-strip">
        <div className="container-r top-contact-inner">
          <div className="top-contact-group">
            <a href={site.phoneHref} className="top-contact-item">
              <span className="top-contact-emoji" aria-hidden="true">
                📞
              </span>
              <span>{site.phoneDisplay}</span>
            </a>
            {site.phoneDisplaySecondary ? (
              <a
                href={site.phoneHrefSecondary ?? site.phoneHref}
                className="top-contact-item"
              >
                <span className="top-contact-emoji" aria-hidden="true">
                  📞
                </span>
                <span>{site.phoneDisplaySecondary}</span>
              </a>
            ) : null}
            <a
              href={`mailto:${site.email}`}
              className="top-contact-item top-contact-email"
            >
              <MailIcon aria-hidden="true" />
              <span>{site.email}</span>
            </a>
          </div>
          <a
            href={site.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="top-contact-item top-contact-address"
            aria-label={`Visit Rasvira — ${site.addressLines.join(", ")}`}
          >
            <MapPinIcon aria-hidden="true" />
            <span className="top-contact-address-full">
              {site.addressLines.join(", ")}
            </span>
            <span className="top-contact-address-short">
              Madh, Mumbai 400061
            </span>
          </a>
        </div>
      </div>

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container-r header-inner">
          <Link
            href="/"
            className="header-logo"
            aria-label="Rasvira — home"
            onClick={closeMenu}
          >
            <Logo tone="light" priority />
          </Link>

          <nav className="primary-nav" aria-label="Primary navigation">
            <Link
              href={HOME_LINK.href}
              className={`nav-link ${
                isActivePath(pathname, HOME_LINK.href) ? "is-active" : ""
              }`}
              aria-current={
                isActivePath(pathname, HOME_LINK.href) ? "page" : undefined
              }
            >
              {HOME_LINK.label}
            </Link>

            <div
              ref={shopRef}
              className={`nav-shop ${shopOpen ? "is-open" : ""}`}
              onMouseEnter={() => setShopOpen(true)}
              onMouseLeave={() => setShopOpen(false)}
            >
              <Link
                href="/collections/shop-all"
                className={`nav-link nav-shop-trigger ${
                  shopActive ? "is-active" : ""
                }`}
                aria-current={shopActive ? "page" : undefined}
                onClick={() => setShopOpen(false)}
              >
                Shops
                <ChevronDownIcon className="nav-shop-chevron" aria-hidden="true" />
              </Link>

              <div id="shop-menu" className="nav-shop-panel">
                <div className="nav-shop-card">
                  <div className="nav-shop-list">
                    <p className="nav-shop-kicker">Shop by category</p>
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
                    <p className="nav-shop-kicker">Fast sellers this week</p>
                    {deal ? (
                      <Link
                        href={`/products/${deal.slug}`}
                        className="nav-shop-feature"
                        onClick={() => setShopOpen(false)}
                      >
                        <span className="nav-shop-feature-tag">Ready for bulk supply</span>
                        <strong>{deal.name}</strong>
                        <small>{deal.short}</small>
                        <span className="nav-shop-feature-price">
                          Bulk prices on request
                        </span>
                      </Link>
                    ) : null}
                    <Link
                      href="/collections/shop-all"
                      className="nav-shop-all"
                      onClick={() => setShopOpen(false)}
                    >
                      See all products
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

            <button
              type="button"
              className="nav-link cursor-pointer"
              onClick={() => openEnquiry()}
            >
              Wholesale Buy
            </button>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="bag-button"
              onClick={openDrawer}
              aria-label={
                itemCount > 0
                  ? `Open cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`
                  : "Open cart"
              }
            >
              <BagIcon className="bag-button-icon" aria-hidden="true" />
              <span className="bag-button-label">Cart</span>
              {itemCount > 0 ? (
                <span className="bag-count">{itemCount > 99 ? "99+" : itemCount}</span>
              ) : null}
            </button>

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
                HOME_LINK,
                { id: "shop", label: "All Shops", href: "/collections/shop-all" },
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
              <button
                type="button"
                className="mobile-nav-link w-full bg-transparent text-left cursor-pointer"
                onClick={() => {
                  closeMenu();
                  openEnquiry();
                }}
              >
                <span className="mobile-nav-num">0{NAV_LINKS.length + 3}</span>
                Wholesale Buy
                <ArrowUpRight className="mobile-nav-arrow" />
              </button>
            </nav>

            <div className="mobile-collections">
              <p className="mobile-panel-kicker">Shop by category</p>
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
              <button
                type="button"
                className="btn btn-outline btn-lg w-full mobile-cart-btn"
                onClick={() => {
                  closeMenu();
                  openDrawer();
                }}
              >
                <BagIcon className="btn-icon" />
                View cart{itemCount > 0 ? ` (${itemCount})` : ""}
              </button>
              <a href={site.phoneHref} className="mobile-phone">
                <span aria-hidden="true">📞</span>
                {site.phoneDisplay}
              </a>
              {site.phoneDisplaySecondary ? (
                <a
                  href={site.phoneHrefSecondary ?? site.phoneHref}
                  className="mobile-phone"
                >
                  <span aria-hidden="true">📞</span>
                  {site.phoneDisplaySecondary}
                </a>
              ) : null}
              <p className="mobile-panel-note">
                Bulk team · {site.careHours}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
