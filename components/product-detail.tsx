"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  formatPrice,
  HEAT_LABELS,
  type Product,
} from "@/lib/catalog-data";
import { Accordion } from "./accordion";
import { EnquiryButton } from "./enquiry-button";
import { ProductCard } from "./product-card";
import {
  ArrowUpRight,
  BookOpenIcon,
  LeafIcon,
  PotIcon,
  RepeatIcon,
  ShieldCheckIcon,
  SparkleIcon,
  TruckIcon,
} from "./ui";

const DEFAULT_SERVING_IDEA = {
  image: "/images/spice-market.jpg",
  alt: "Bowls of whole Indian spices at a market stall",
};

const SERVING_IDEAS: Record<string, { image: string; alt: string }> = {
  "whole-spices": {
    image: "/images/spice-market.jpg",
    alt: "Bowls of whole Indian spices at a market stall",
  },
  "stone-ground": {
    image: "/images/cat-curries.jpg",
    alt: "A spicy curry served with fresh naan",
  },
  "signature-blends": {
    image: "/images/dish-butter-chicken.jpg",
    alt: "Creamy butter chicken with white butter on top",
  },
  "ready-to-cook": {
    image: "/images/dish-paneer.jpg",
    alt: "Paneer in a golden shahi korma gravy with fresh coriander",
  },
  pastes: {
    image: "/images/cat-tandoor.jpg",
    alt: "Tandoori skewers and fresh marinades on a dark plate",
  },
  "kitchen-staples": {
    image: "/images/dish-biryani.jpg",
    alt: "A hot bowl of dum biryani with saffron rice",
  },
  seasonings: {
    image: "/images/cat-street.jpg",
    alt: "Crisp Indian street snacks with chutneys and sprinkles",
  },
};

type ProductDetailProps = {
  product: Product;
  related: Product[];
  collectionTitle: string;
};

export function ProductDetail({
  product,
  related,
  collectionTitle: collectionTitleProp,
}: ProductDetailProps) {
  const [activeView, setActiveView] = useState(0);

  const collectionTitle = collectionTitleProp.trim() || "Rasvira";
  const idea = SERVING_IDEAS[product.collection] ?? DEFAULT_SERVING_IDEA;

  const views = [
    {
      id: "pack",
      label: "Pack",
      image: product.image,
      alt: product.imageAlt,
      zoom: false,
    },
    {
      id: "close",
      label: "Close-up",
      image: product.image,
      alt: `Close-up of ${product.name}`,
      zoom: true,
    },
    {
      id: "serve",
      label: "Serving idea",
      image: idea.image,
      alt: idea.alt,
      zoom: false,
    },
  ];
  const view = views[activeView] ?? views[0];

  const accordionItems = [
    {
      id: "pdp-about",
      title: `About ${product.name}`,
      meta: product.meta,
      icon: <BookOpenIcon />,
      content: product.descriptionHtml ? (
        <div
          className="article-content-html"
          dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
        />
      ) : (
        <p>{product.description}</p>
      ),
    },
    {
      id: "pdp-ingredients",
      title: "Ingredients",
      meta: "What's inside",
      icon: <LeafIcon />,
      content: (
        <>
          <p>{product.ingredients}</p>
          <p className="pdp-small">
            Packed in our Mumbai kitchen. It also handles nuts, dairy, sesame
            and mustard.
          </p>
        </>
      ),
    },
    {
      id: "pdp-usage",
      title: "How to use it",
      meta: "In your kitchen",
      icon: <PotIcon />,
      content: <p>{product.usage}</p>,
    },
    {
      id: "pdp-shipping",
      title: "Bulk supply & delivery",
      meta: "Bulk orders",
      icon: <TruckIcon />,
      content: (
        <>
          <p>
            We pack and send bulk orders in 1–2 working days from our Mumbai
            kitchen. Delivery charge depends on order weight and your city, and
            we confirm it with your bulk price. Every order comes with a GST
            invoice.
          </p>
          <p className="pdp-small">
            If a pack arrives damaged or leaking, send us a photo on WhatsApp
            within 48 hours and we&apos;ll replace it quickly.
          </p>
        </>
      ),
    },
  ];

  return (
    <div className="pdp">
      <div className="container-r">
        <div className="pdp-grid">
          <div className="pdp-gallery" data-reveal>
            <div
              className={`pdp-main ${
                view.zoom ? "is-zoom" : ""
              }`}
            >
              <Image
                key={view.id}
                src={view.image}
                alt={view.alt}
                fill
                priority
                sizes="(max-width: 899px) 92vw, 48vw"
                className={`pdp-main-img ${
                  view.id === "serve"
                    ? "object-cover"
                    : "pdp-pack-img object-contain"
                } ${view.zoom ? "is-zoom" : ""}`}
              />
              {product.tag ? (
                <span className="pdp-flag">{product.tag}</span>
              ) : null}
              <span className="pdp-main-note">
                <LeafIcon aria-hidden="true" />
                Ground &amp; packed in Mumbai
              </span>
            </div>

            <div className="pdp-thumbs" role="group" aria-label="Product views">
              {views.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`pdp-thumb ${
                    index === activeView ? "is-active" : ""
                  }`}
                  onClick={() => setActiveView(index)}
                  aria-pressed={index === activeView}
                  aria-label={`Show ${item.label}`}
                >
                  <span className="pdp-thumb-img">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="96px"
                      className={`${
                        item.id === "serve"
                          ? "object-cover"
                          : "pdp-pack-img object-contain"
                      } ${item.zoom ? "is-zoom" : ""}`}
                    />
                  </span>
                  <span className="pdp-thumb-label">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pdp-info" data-reveal>
            <Link
              href={`/collections/${product.collection}`}
              className="pdp-coll"
            >
              {collectionTitle}
              <ArrowUpRight aria-hidden="true" />
            </Link>

            <h1 id="pdp-title" className="pdp-title">
              {product.name}
            </h1>

            <div className="pdp-stock-row">
              <span className="pdp-stock">
                <span className="pdp-stock-dot" aria-hidden="true" />
                In stock · packed fresh every week
              </span>
            </div>

            <p className="pdp-short">{product.short}</p>

            <ul className="pdp-notes" aria-label="Highlights">
              {product.notes.map((note) => (
                <li key={note}>
                  <SparkleIcon aria-hidden="true" />
                  {note}
                </li>
              ))}
            </ul>

            <div className="pdp-buybox">
              <div className="pdp-price-row">
                {product.price ? (
                  <span className="pdp-price">{formatPrice(product.price)}</span>
                ) : (
                  <span className="pdp-price pdp-price-enquiry">Bulk price on request</span>
                )}
                {product.mrp && product.price && product.mrp > product.price ? (
                  <s className="pdp-mrp">{formatPrice(product.mrp)}</s>
                ) : null}
              </div>
              <p className="pdp-tax">
                Inclusive of all taxes
                <span aria-hidden="true">·</span>
                {product.weight}
                {product.meta ? (
                  <>
                    <span aria-hidden="true">·</span>
                    {product.meta}
                  </>
                ) : null}
              </p>

              <div className="pdp-heat">
                <span className="pdp-heat-title">Heat level</span>
                <span className="pdp-heat-dots" aria-hidden="true">
                  {[1, 2, 3].map((level) => (
                    <i
                      key={level}
                      className={level <= product.heat ? "is-on" : ""}
                    />
                  ))}
                </span>
                <span className="pdp-heat-label">{HEAT_LABELS[product.heat]}</span>
              </div>

              <div className="pdp-buy">
                <EnquiryButton
                  productName={product.name}
                  label="Ask for price"
                  className="btn btn-primary btn-lg pdp-add"
                />
              </div>

              <div className="pdp-delivery">
                <span className="pdp-delivery-icon" aria-hidden="true">
                  <TruckIcon />
                </span>
                <p>
                  <strong>Bulk prices &amp; GST invoice on every order</strong>
                  <span>
                    Sent in 1–2 working days from Mumbai · Delivery charge
                    confirmed on call
                  </span>
                </p>
              </div>

              <ul className="pdp-trust">
                <li>
                  <LeafIcon aria-hidden="true" />
                  <span>
                    <strong>Tested every batch</strong>
                    <small>Same taste every batch</small>
                  </span>
                </li>
                <li>
                  <ShieldCheckIcon aria-hidden="true" />
                  <span>
                    <strong>Clear label</strong>
                    <small>No artificial colour or fillers</small>
                  </span>
                </li>
                <li>
                  <RepeatIcon aria-hidden="true" />
                  <span>
                    <strong>Regular supply</strong>
                    <small>Monthly stock, on time</small>
                  </span>
                </li>
              </ul>
            </div>

            <Accordion
              className="pdp-accordion"
              items={accordionItems}
              defaultOpenId="pdp-about"
            />
          </div>
        </div>
      </div>

      <section className="pdp-related" aria-labelledby="pdp-related-heading">
        <div className="container-r">
          <div className="sec-head" data-reveal>
            <div>
              <p className="eyebrow">
                <SparkleIcon className="eyebrow-icon" />
                Goes well with
              </p>
              <h2 id="pdp-related-heading" className="section-title">
                Stock these <em>together.</em>
              </h2>
            </div>
            <div className="sec-aside">
              <p className="sec-sub">
                Fast-selling items that go well with this product for your customers.
              </p>
              <Link
                href={`/collections/${product.collection}`}
                className="section-link"
              >
                More {collectionTitle.toLowerCase()}
                <ArrowUpRight className="arrow-icon" />
              </Link>
            </div>
          </div>

          <div className="prod-grid prod-grid-4">
            {related.map((item, index) => (
              <ProductCard key={item.id} product={item} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
