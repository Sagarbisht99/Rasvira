"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
  formatPrice,
  getProductById,
} from "@/lib/catalog-data";
import { useStore } from "./store-context";
import {
  ArrowRight,
  BagIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TruckIcon,
} from "./ui";

export function OrderDrawer() {
  const {
    bag,
    drawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearBag,
  } = useStore();
  const [placed, setPlaced] = useState(false);
  const [orderTotal, setOrderTotal] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const items = Object.entries(bag)
    .filter(([, quantity]) => quantity > 0)
    .map(([id, quantity]) => ({ product: getProductById(id), quantity }))
    .filter(
      (item): item is { product: NonNullable<ReturnType<typeof getProductById>>; quantity: number } =>
        Boolean(item.product),
    );

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + (item.product?.price ?? 0) * item.quantity,
    0,
  );
  const delivery =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (drawerOpen) return;
    const timer = window.setTimeout(() => setPlaced(false), 200);
    return () => window.clearTimeout(timer);
  }, [drawerOpen]);

  useEffect(() => {
    if (!drawerOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (placed) {
        clearBag();
        setPlaced(false);
      }
      closeDrawer();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen, placed, clearBag, closeDrawer]);

  if (!drawerOpen) return null;

  const handleClose = () => {
    if (placed) {
      clearBag();
      setPlaced(false);
    }
    closeDrawer();
  };

  const handlePlaceOrder = () => {
    setOrderTotal(total);
    setPlaced(true);
  };

  return (
    <div className="drawer-layer">
      <div className="drawer-backdrop" onClick={handleClose} aria-hidden="true" />

      <aside
        className="order-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
      >
        <header className="drawer-head">
          <div>
            <span className="drawer-kicker">Rasvira wholesale desk</span>
            <h2 id="bag-title">
              {placed ? "Enquiry received" : "Your bulk list"}
              {!placed && itemCount > 0 ? (
                <span className="drawer-count">({itemCount})</span>
              ) : null}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="icon-button"
            onClick={handleClose}
            aria-label="Close your bulk list"
          >
            <CloseIcon />
          </button>
        </header>

        {placed ? (
          <div className="drawer-success">
            <span className="drawer-success-icon" aria-hidden="true">
              <CheckIcon />
            </span>
            <h3>Your bulk enquiry is with our team.</h3>
            <p>
              We&apos;ve saved your list. Our wholesale desk will call you to
              confirm quantity, bulk rate, GST and delivery.
            </p>

            <div className="drawer-success-card">
              <span className="drawer-success-card-icon" aria-hidden="true">
                <TruckIcon />
              </span>
              <span>
                <strong>Bulk rates confirmed on call</strong>
                <small>
                  Every order is packed, batch-coded and dispatched from Jaipur.
                </small>
              </span>
            </div>

            <div className="drawer-total drawer-success-total">
              <span>Indicative total</span>
              <strong>{formatPrice(orderTotal)}</strong>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-lg w-full"
              onClick={handleClose}
            >
              Done
              <ArrowRight className="btn-icon arrow-icon" />
            </button>
            <p className="drawer-note drawer-note-center">
              No online payment now · We confirm bulk rates and freight on call.
            </p>
          </div>
        ) : items.length === 0 ? (
          <div className="drawer-empty">
            <span className="drawer-empty-icon" aria-hidden="true">
              <BagIcon />
            </span>
            <h3>Your bulk list is empty.</h3>
            <p>
              Add the products you need a bulk price for. Our team will confirm
              rates, pack sizes and delivery for your business.
            </p>
            <Link
              href="/collections/shop-all"
              className="btn btn-primary"
              onClick={closeDrawer}
            >
              Browse full range
              <ArrowRight className="btn-icon arrow-icon" />
            </Link>
          </div>
        ) : (
          <>
            <div className="drawer-progress">
              <p>
                {remainingForFree === 0 ? (
                  <>
                    <strong>You&apos;ve unlocked free freight!</strong> We&apos;ll
                    cover the delivery on this order.
                  </>
                ) : (
                  <>
                    Add <strong>{formatPrice(remainingForFree)}</strong> more for
                    free freight.
                  </>
                )}
              </p>
              <div
                className="drawer-progress-track"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={FREE_DELIVERY_THRESHOLD}
                aria-valuenow={Math.min(subtotal, FREE_DELIVERY_THRESHOLD)}
                aria-label="Progress towards free freight"
              >
                <span
                  className="drawer-progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <ul className="bag-list">
              {items.map(({ product, quantity }) => (
                <li className="bag-item" key={product.id}>
                  <div className="bag-item-thumb">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>

                  <div className="bag-item-main">
                    <div className="bag-item-top">
                      <h3>{product.name}</h3>
                      <button
                        type="button"
                        className="bag-item-remove"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name} from your bulk list`}
                      >
                        Remove
                      </button>
                    </div>
                    <p className="bag-item-meta">
                      {product.weight} · {formatPrice(product.price)} each
                    </p>

                    <div className="bag-item-bottom">
                      <div className="qty-stepper">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, -1)}
                          aria-label={
                            quantity > 1
                              ? `Decrease ${product.name} quantity`
                              : `Remove ${product.name} from your bulk list`
                          }
                        >
                          <MinusIcon />
                        </button>
                        <span aria-live="polite">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, 1)}
                          aria-label={`Increase ${product.name} quantity`}
                        >
                          <PlusIcon />
                        </button>
                      </div>
                      <strong className="bag-item-total">
                        {formatPrice(product.price * quantity)}
                      </strong>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="drawer-foot">
              <div className="drawer-totals">
                <div>
                  <span>Indicative subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div>
                  <span>Freight (est.)</span>
                  <span>{delivery === 0 ? "Free" : formatPrice(delivery)}</span>
                </div>
                <div className="drawer-total">
                  <span>Indicative total</span>
                  <strong>{formatPrice(total)}</strong>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-lg w-full"
                onClick={handlePlaceOrder}
              >
                Send bulk enquiry
                <ArrowRight className="btn-icon arrow-icon" />
              </button>
              <p className="drawer-note drawer-note-center">
                <ClockIcon aria-hidden="true" /> Freight is indicative · Final bulk rate confirmed by our team.
              </p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
