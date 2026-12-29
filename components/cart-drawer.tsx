"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/catalog-data";
import { useCart } from "./cart-context";
import {
  ArrowRight,
  BagIcon,
  ClockIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
} from "./ui";

export function CartDrawer() {
  const {
    items,
    itemCount,
    total,
    drawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    goToCheckout,
  } = useCart();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen, closeDrawer]);

  if (!drawerOpen) return null;

  return (
    <div className="drawer-layer">
      <div className="drawer-backdrop" onClick={closeDrawer} aria-hidden="true" />

      <aside
        className="order-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <header className="drawer-head">
          <div>
            <span className="drawer-kicker">Rasvira wholesale cart</span>
            <h2 id="cart-title">
              Your cart
              {itemCount > 0 ? (
                <span className="drawer-count">({itemCount})</span>
              ) : null}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="icon-button"
            onClick={closeDrawer}
            aria-label="Close your cart"
          >
            <CloseIcon />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <span className="drawer-empty-icon" aria-hidden="true">
              <BagIcon />
            </span>
            <h3>Your cart is empty.</h3>
            <p>
              Add the products and quantity you need, then send us your order
              request for a bulk price and delivery confirmation.
            </p>
            <Link
              href="/collections/shop-all"
              className="btn btn-primary"
              onClick={closeDrawer}
            >
              See all products
              <ArrowRight className="btn-icon arrow-icon" />
            </Link>
          </div>
        ) : (
          <>
            <ul className="bag-list">
              {items.map((item) => (
                <li className="bag-item" key={item.id}>
                  <div className="bag-item-thumb">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="80px"
                      className="object-contain"
                    />
                  </div>

                  <div className="bag-item-main">
                    <div className="bag-item-top">
                      <h3>{item.name}</h3>
                      <button
                        type="button"
                        className="bag-item-remove"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name} from your cart`}
                        title="Remove from cart"
                      >
                        <TrashIcon />
                      </button>
                    </div>
                    <p className="bag-item-meta">
                      {item.weight}
                      {item.price !== undefined
                        ? ` · ${formatPrice(item.price)} each`
                        : " · Bulk price on request"}
                    </p>

                    <div className="bag-item-bottom">
                      <div className="qty-stepper">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={
                            item.quantity > 1
                              ? `Decrease ${item.name} quantity`
                              : `Remove ${item.name} from your cart`
                          }
                        >
                          <MinusIcon />
                        </button>
                        <span aria-live="polite">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          <PlusIcon />
                        </button>
                      </div>
                      <strong className="bag-item-total">
                        {item.price !== undefined
                          ? formatPrice(item.price * item.quantity)
                          : "Price on request"}
                      </strong>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="drawer-foot">
              <div className="drawer-totals">
                <div>
                  <span>Items</span>
                  <span>
                    {itemCount} {itemCount === 1 ? "pack" : "packs"}
                  </span>
                </div>
                <div className="drawer-total">
                  <span>Total</span>
                  <strong>{formatPrice(total)}</strong>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-lg w-full"
                onClick={goToCheckout}
              >
                Proceed to checkout
                <ArrowRight className="btn-icon arrow-icon" />
              </button>
              <p className="drawer-note drawer-note-center">
                <ClockIcon aria-hidden="true" />
                <span>
                  Next you&apos;ll add delivery details and pay Cash on
                  Delivery. Final bulk price and GST are confirmed by our team.
                </span>
              </p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
