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
            <span className="drawer-kicker">Rasvira spice room</span>
            <h2 id="bag-title">
              {placed ? "Order received" : "Your bag"}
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
            aria-label="Close your bag"
          >
            <CloseIcon />
          </button>
        </header>

        {placed ? (
          <div className="drawer-success">
            <span className="drawer-success-icon" aria-hidden="true">
              <CheckIcon />
            </span>
            <h3>Your order is headed to the kitchen.</h3>
            <p>
              We&apos;ve saved your bag. Our team will call you on the number
              on file to confirm your address and delivery slot.
            </p>

            <div className="drawer-success-card">
              <span className="drawer-success-card-icon" aria-hidden="true">
                <TruckIcon />
              </span>
              <span>
                <strong>Packed fresh, dispatched in 24 hours</strong>
                <small>
                  Every pouch is weighed, sealed and batch-coded in Jaipur.
                </small>
              </span>
            </div>

            <div className="drawer-total drawer-success-total">
              <span>Order total</span>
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
              Pay on delivery · No online payment needed right now.
            </p>
          </div>
        ) : items.length === 0 ? (
          <div className="drawer-empty">
            <span className="drawer-empty-icon" aria-hidden="true">
              <BagIcon />
            </span>
            <h3>Your bag is waiting.</h3>
            <p>
              Something fragrant is only a click away. Start with our
              guest-favourite blends and stone-ground masalas.
            </p>
            <Link
              href="/collections/shop-all"
              className="btn btn-primary"
              onClick={closeDrawer}
            >
              Explore the spice rack
              <ArrowRight className="btn-icon arrow-icon" />
            </Link>
          </div>
        ) : (
          <>
            <div className="drawer-progress">
              <p>
                {remainingForFree === 0 ? (
                  <>
                    <strong>You&apos;ve unlocked free delivery!</strong> We&apos;ll
                    send your spices on us.
                  </>
                ) : (
                  <>
                    Add <strong>{formatPrice(remainingForFree)}</strong> more for
                    free delivery.
                  </>
                )}
              </p>
              <div
                className="drawer-progress-track"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={FREE_DELIVERY_THRESHOLD}
                aria-valuenow={Math.min(subtotal, FREE_DELIVERY_THRESHOLD)}
                aria-label="Progress towards free delivery"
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
                        aria-label={`Remove ${product.name} from your bag`}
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
                              : `Remove ${product.name} from your bag`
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
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div>
                  <span>Delivery</span>
                  <span>{delivery === 0 ? "Free" : formatPrice(delivery)}</span>
                </div>
                <div className="drawer-total">
                  <span>Total</span>
                  <strong>{formatPrice(total)}</strong>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-lg w-full"
                onClick={handlePlaceOrder}
              >
                Place order
                <ArrowRight className="btn-icon arrow-icon" />
              </button>
              <p className="drawer-note drawer-note-center">
                <ClockIcon aria-hidden="true" /> Pay on delivery · No online
                payment needed right now.
              </p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
