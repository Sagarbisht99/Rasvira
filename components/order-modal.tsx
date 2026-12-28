"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { formatPrice } from "@/lib/catalog-data";
import type { CartItem } from "@/lib/cart";
import { useCart } from "./cart-context";
import { useSite } from "./site-provider";
import {
  ArrowRight,
  CheckIcon,
  CloseIcon,
  SparkleIcon,
  WhatsappIcon,
} from "./ui";

type OrderValues = {
  name: string;
  email: string;
  phone: string;
  address: string;
  message: string;
};

type OrderErrors = Partial<Record<keyof OrderValues, string>>;

const EMPTY_VALUES: OrderValues = {
  name: "",
  email: "",
  phone: "",
  address: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: OrderValues): OrderErrors {
  const errors: OrderErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = "Please enter a valid 10-digit phone number.";
  }
  if (values.address.trim().length < 2) {
    errors.address = "Please enter your delivery address.";
  }
  if (values.message.trim().length < 5) {
    errors.message = "Please add a short message.";
  } else if (values.message.trim().length > 4000) {
    errors.message = "Please keep your message under 4,000 characters.";
  }
  return errors;
}

function buildOrderMessage(items: CartItem[], total: number): string {
  const lines = ["Order from your cart:"];
  items.forEach((item, index) => {
    const lineTotal =
      item.price !== undefined
        ? formatPrice(item.price * item.quantity)
        : "Price on request";
    lines.push(
      `${index + 1}. ${item.name} (${item.weight}) × ${item.quantity} — ${lineTotal}`,
    );
  });
  lines.push(`Total: ${formatPrice(total)}`);
  return lines.join("\n");
}

type SubmittedOrder = {
  reference: string;
  firstName: string;
  itemCount: number;
  total: number;
};

export function OrderModal() {
  const { orderOpen, closeOrder } = useCart();
  if (!orderOpen) return null;
  return <OrderDialog closeOrder={closeOrder} />;
}

function OrderDialog({ closeOrder }: { closeOrder: () => void }) {
  const { items, itemCount, total, clearCart } = useCart();
  const { site } = useSite();
  const [values, setValues] = useState<OrderValues>(() => ({
    ...EMPTY_VALUES,
    message: buildOrderMessage(items, total),
  }));
  const [errors, setErrors] = useState<OrderErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [submitted, setSubmitted] = useState<SubmittedOrder | null>(null);
  const [submitError, setSubmitError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(
      () => nameInputRef.current?.focus(),
      80,
    );
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeOrder();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [closeOrder]);

  const setField = (field: keyof OrderValues, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    if (errors[field]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    setSubmitError("");
    const firstError = (Object.keys(nextErrors) as (keyof OrderValues)[])[0];
    if (firstError) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstError}"]`)
        ?.focus();
      return;
    }

    setStatus("sending");

    const message = [
      values.message.trim(),
      `Delivery address: ${values.address.trim()}`,
    ]
      .join("\n")
      .slice(0, 3900);
    const firstName = values.name.trim().split(/\s+/)[0] || "there";

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "order",
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          spice: `Cart order · ${items.length} products · ${itemCount} packs`.slice(0, 160),
          quantity: `${itemCount} packs`,
          topic: "Cart order",
          message,
        }),
      });
      const data = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            reference?: string;
            error?: string;
            fieldErrors?: Record<string, string>;
          }
        | null;

      if (!response.ok || !data?.ok || !data.reference) {
        if (data?.fieldErrors) {
          const nextServerErrors: OrderErrors = {};
          for (const key of ["name", "email", "phone", "address"] as const) {
            if (data.fieldErrors[key]) nextServerErrors[key] = data.fieldErrors[key];
          }
          if (Object.keys(nextServerErrors).length) {
            setErrors(nextServerErrors);
            const first = (Object.keys(nextServerErrors) as (keyof OrderValues)[])[0];
            if (first) {
              formRef.current
                ?.querySelector<HTMLElement>(`[name="${first}"]`)
                ?.focus();
            }
          }
        }
        setSubmitError(
          data?.error ||
            "We could not send your order request right now. Please try again, or WhatsApp us directly.",
        );
        setStatus("idle");
        return;
      }

      const orderSnapshot: SubmittedOrder = {
        reference: data.reference,
        firstName,
        itemCount,
        total,
      };
      setSubmitted(orderSnapshot);
      setStatus("success");
      clearCart();
    } catch {
      setSubmitError(
        "Could not connect. Check your internet and try again, or WhatsApp us directly.",
      );
      setStatus("idle");
    }
  };

  return (
    <div className="enquiry-layer order-layer">
      <div className="enquiry-backdrop" onClick={closeOrder} aria-hidden="true" />
      <div
        className="enquiry-modal order-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-title"
      >
        <button
          type="button"
          className="icon-button enquiry-close"
          onClick={closeOrder}
          aria-label="Close order form"
        >
          <CloseIcon />
        </button>

        <header className="enquiry-head">
          <p className="eyebrow">
            <SparkleIcon className="eyebrow-icon" />
            Order form
          </p>
          <h2 id="order-title">
            {status === "success" ? (
              <>
                Order request <em>received.</em>
              </>
            ) : (
              <>
                Your cart is <em>ready to order.</em>
              </>
            )}
          </h2>
          {status === "success" ? (
            <p>
              Thank you. Our team will confirm your bulk price, GST and
              delivery on WhatsApp or phone.
            </p>
          ) : (
            <p>
              Your products and quantities are already filled from your cart.
              Just add your details.
            </p>
          )}
        </header>

        {status === "success" && submitted ? (
          <div className="enquiry-success" role="status">
            <span className="enquiry-success-icon" aria-hidden="true">
              <CheckIcon />
            </span>
            <h3>Thank you, {submitted.firstName}.</h3>
            <p>
              We have your order request for{" "}
              <strong>
                {submitted.itemCount} {submitted.itemCount === 1 ? "pack" : "packs"}
              </strong>{" "}
              with an estimated total of <strong>{formatPrice(submitted.total)}</strong>.
              Our team will contact you soon to confirm stock, final bulk price
              and delivery.
            </p>
            <div className="enquiry-success-card">
              <span>
                <small>Reference</small>
                <strong>{submitted.reference}</strong>
              </span>
              <span>
                <small>Need us sooner?</small>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp {site.phoneDisplay}
                </a>
              </span>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-lg w-full"
              onClick={closeOrder}
            >
              Done
              <ArrowRight className="btn-icon arrow-icon" />
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="order-empty">
            <p>Your cart is empty. Add products before placing an order.</p>
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={closeOrder}
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="order-summary" aria-label="Order summary from your cart">
              <div className="order-summary-head">
                <span>Your order</span>
                <strong>
                  {itemCount} {itemCount === 1 ? "pack" : "packs"}
                </strong>
              </div>
              <ul className="order-summary-list">
                {items.map((item) => (
                  <li key={item.id} className="order-summary-item">
                    <span className="order-summary-item-copy">
                      <strong>{item.name}</strong>
                      <small>
                        {item.weight} × {item.quantity}
                      </small>
                    </span>
                    <span className="order-summary-item-price">
                      {item.price !== undefined
                        ? formatPrice(item.price * item.quantity)
                        : "Price on request"}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="order-summary-totals">
                <span className="order-summary-total">
                  Total <strong>{formatPrice(total)}</strong>
                </span>
              </div>
            </div>

            <form
              ref={formRef}
              className="enquiry-form order-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="order-form-grid">
                <div className="enquiry-field order-field-half">
                  <label htmlFor="order-name">
                    Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="order-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={values.name}
                    onChange={(event) => setField("name", event.target.value)}
                    className={`enquiry-input ${errors.name ? "has-error" : ""}`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "order-name-error" : undefined}
                  />
                  {errors.name ? (
                    <p id="order-name-error" className="enquiry-error">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className="enquiry-field order-field-half">
                  <label htmlFor="order-phone">
                    Number <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="order-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    value={values.phone}
                    onChange={(event) => setField("phone", event.target.value)}
                    className={`enquiry-input ${errors.phone ? "has-error" : ""}`}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "order-phone-error" : undefined}
                  />
                  {errors.phone ? (
                    <p id="order-phone-error" className="enquiry-error">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>

                <div className="enquiry-field order-field-half">
                  <label htmlFor="order-email">
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="order-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@business.com"
                    value={values.email}
                    onChange={(event) => setField("email", event.target.value)}
                    className={`enquiry-input ${errors.email ? "has-error" : ""}`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "order-email-error" : undefined}
                  />
                  {errors.email ? (
                    <p id="order-email-error" className="enquiry-error">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div className="enquiry-field order-field-full">
                  <label htmlFor="order-address">
                    Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="order-address"
                    name="address"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="Shop address, area or city"
                    value={values.address}
                    onChange={(event) => setField("address", event.target.value)}
                    className={`enquiry-input ${errors.address ? "has-error" : ""}`}
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={errors.address ? "order-address-error" : undefined}
                  />
                  {errors.address ? (
                    <p id="order-address-error" className="enquiry-error">
                      {errors.address}
                    </p>
                  ) : null}
                </div>

                <div className="enquiry-field order-field-full">
                  <label htmlFor="order-message">
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="order-message"
                    name="message"
                    rows={5}
                    placeholder="We will fill in the masala prices, quantities and total..."
                    value={values.message}
                    onChange={(event) => setField("message", event.target.value)}
                    className={`enquiry-input enquiry-textarea ${errors.message ? "has-error" : ""}`}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "order-message-error" : undefined}
                  />
                  {errors.message ? (
                    <p id="order-message-error" className="enquiry-error">
                      {errors.message}
                    </p>
                  ) : null}
                </div>
              </div>

              {submitError ? (
                <p className="enquiry-error enquiry-submit-error" role="alert">
                  {submitError}
                </p>
              ) : null}

              <div className="enquiry-form-foot">
                <p className="enquiry-form-note">
                  No online payment now. We&apos;ll confirm bulk price, GST and
                  delivery with you first.
                </p>
                <div className="enquiry-form-actions">
                  <a
                    href={site.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-lg"
                  >
                    <WhatsappIcon className="btn-icon" /> WhatsApp instead
                  </a>
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? "Sending…" : "Send order request"}
                    <ArrowRight className="btn-icon arrow-icon" />
                  </button>
                </div>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
