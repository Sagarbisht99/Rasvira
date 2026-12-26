"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  collectionSlugLabel,
  discountPercent,
  formatPrice,
  HEAT_LABELS,
  type CollectionSlug,
  type Product,
} from "@/lib/catalog-data";
import { Accordion } from "./accordion";
import { ProductCard } from "./product-card";
import { useStore } from "./store-context";
import {
  ArrowRight,
  ArrowUpRight,
  BagIcon,
  BookOpenIcon,
  CheckIcon,
  LeafIcon,
  MinusIcon,
  PlusIcon,
  PotIcon,
  RepeatIcon,
  ShieldCheckIcon,
  SparkleIcon,
  StarIcon,
  TruckIcon,
} from "./ui";

const SERVING_IDEAS: Record<CollectionSlug, { image: string; alt: string }> = {
  "whole-spices": {
    image: "/images/spice-market.jpg",
    alt: "Bowls of whole Indian spices arranged at a traditional market stall",
  },
  "stone-ground": {
    image: "/images/cat-curries.jpg",
    alt: "A richly spiced curry served with fresh naan bread",
  },
  "signature-blends": {
    image: "/images/dish-butter-chicken.jpg",
    alt: "Creamy butter chicken finished with white butter",
  },
  "ready-to-cook": {
    image: "/images/dish-paneer.jpg",
    alt: "Paneer in a golden shahi korma gravy with fresh coriander",
  },
  pastes: {
    image: "/images/cat-tandoor.jpg",
    alt: "Tandoori-spiced skewers and fresh marinades arranged on a dark platter",
  },
  "kitchen-staples": {
    image: "/images/dish-biryani.jpg",
    alt: "A steaming bowl of dum biryani with separate saffron grains",
  },
  seasonings: {
    image: "/images/cat-street.jpg",
    alt: "Crisp Indian street snacks with chutneys and sprinkles",
  },
};

type ProductDetailProps = {
  product: Product;
  related: Product[];
};

export function ProductDetail({ product, related }: ProductDetailProps) {
  const { addItem, addedProductId } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [activeView, setActiveView] = useState(0);

  const collectionTitle = collectionSlugLabel(product.collection);
  const discount = discountPercent(product);
  const idea = SERVING_IDEAS[product.collection];
  const isAdded = addedProductId === product.id;

  const views = [
    {
      id: "pack",
      label: "The pack",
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

  const decrease = () => setQuantity((value) => Math.max(1, value - 1));
  const increase = () => setQuantity((value) => Math.min(10, value + 1));

  const handleAdd = () => addItem(product.id, { quantity });
  const handleBuyNow = () =>
    addItem(product.id, { quantity, openDrawer: true });

  const accordionItems = [
    {
      id: "pdp-about",
      title: `About ${product.name}`,
      meta: product.meta,
      icon: <BookOpenIcon />,
      content: <p>{product.description}</p>,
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
            Packed in our Jaipur kitchen, which also handles nuts, dairy, sesame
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
      meta: "Wholesale orders",
      icon: <TruckIcon />,
      content: (
        <>
          <p>
            Bulk orders are packed and dispatched within 1–2 working days from
            our Jaipur kitchen. Freight is calculated on order weight and your
            city, and confirmed with your bulk quote. Every order comes with a
            GST invoice.
          </p>
          <p className="pdp-small">
            If a pack arrives damaged or leaking, send us a photo on WhatsApp
            within 48 hours and we&apos;ll replace it on priority.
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
              {discount > 0 ? (
                <span className="pdp-off">{discount}% off</span>
              ) : null}
              <span className="pdp-main-note">
                <LeafIcon aria-hidden="true" />
                Ground &amp; packed in Jaipur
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

            <div className="pdp-rating">
              <span className="pdp-stars" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((star) => (
                  <StarIcon key={star} />
                ))}
              </span>
              <strong>{product.rating.toFixed(1)}</strong>
              <span className="pdp-reviews">({product.reviews} reviews)</span>
              <span className="pdp-divider" aria-hidden="true" />
              <span className="pdp-stock">
                <span className="pdp-stock-dot" aria-hidden="true" />
                In stock · packed fresh weekly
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
                <span className="pdp-price">{formatPrice(product.price)}</span>
                {product.mrp && product.mrp > product.price ? (
                  <s className="pdp-mrp">{formatPrice(product.mrp)}</s>
                ) : null}
                {discount > 0 && product.mrp ? (
                  <span className="pdp-save">
                    Save {formatPrice(product.mrp - product.price)} ({discount}%)
                  </span>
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
                <div className="qty-stepper pdp-qty">
                  <button
                    type="button"
                    onClick={decrease}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    <MinusIcon />
                  </button>
                  <span aria-live="polite" aria-label={`Quantity: ${quantity}`}>
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={increase}
                    disabled={quantity >= 10}
                    aria-label="Increase quantity"
                  >
                    <PlusIcon />
                  </button>
                </div>

                <button
                  type="button"
                  className={`btn btn-primary btn-lg pdp-add ${
                    isAdded ? "is-added" : ""
                  }`}
                  onClick={handleAdd}
                >
                  {isAdded ? (
                    <CheckIcon className="btn-icon" aria-hidden="true" />
                  ) : (
                    <BagIcon className="btn-icon" aria-hidden="true" />
                  )}
                  {isAdded ? "Added to list" : "Add to bulk list"}
                </button>

                <button
                  type="button"
                  className="btn btn-outline btn-lg pdp-buy-now"
                  onClick={handleBuyNow}
                >
                  Request bulk quote
                  <ArrowRight className="btn-icon arrow-icon" aria-hidden="true" />
                </button>
              </div>

              <div className="pdp-delivery">
                <span className="pdp-delivery-icon" aria-hidden="true">
                  <TruckIcon />
                </span>
                <p>
                  <strong>Bulk rates &amp; GST invoice on every order</strong>
                  <span>
                    Dispatched within 1–2 working days from Jaipur · Freight
                    confirmed on call
                  </span>
                </p>
              </div>

              <ul className="pdp-trust">
                <li>
                  <LeafIcon aria-hidden="true" />
                  <span>
                    <strong>Batch tested</strong>
                    <small>Same taste every batch</small>
                  </span>
                </li>
                <li>
                  <ShieldCheckIcon aria-hidden="true" />
                  <span>
                    <strong>Honest label</strong>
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
                Fast-moving picks that pair well with this product for your customers.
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
