"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/catalog-data";
import { getEmailError, getIndianMobileError } from "@/lib/validation";
import { useCart } from "./cart-context";
import { useSite } from "./site-provider";
import {
  ArrowRight,
  BagIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  LockIcon,
  ShieldCheckIcon,
  SparkleIcon,
  TruckIcon,
} from "./ui";

type CheckoutValues = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  notes: string;
};

type CheckoutErrors = Record<string, string>;

const EMPTY_VALUES: CheckoutValues = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  notes: "",
};

const PINCODE_PATTERN = /^\d{6}$/;

const FIELD_ORDER: (keyof CheckoutValues)[] = [
  "name",
  "phone",
  "email",
  "address",
  "city",
  "state",
  "pincode",
  "notes",
];

function validate(values: CheckoutValues): CheckoutErrors {
  const errors: CheckoutErrors = {};
  const name = values.name.trim();
  const address = values.address.trim();
  const city = values.city.trim();
  const state = values.state.trim();
  const pincode = values.pincode.trim();
  const notes = values.notes.trim();

  if (name.length < 2) errors.name = "Please enter your name.";
  const emailError = getEmailError(values.email);
  if (emailError) errors.email = emailError;
  const phoneError = getIndianMobileError(values.phone);
  if (phoneError) errors.phone = phoneError;
  if (address.length < 5) {
    errors.address = "Please enter your full delivery address.";
  }
  if (city.length < 2) errors.city = "Please enter your city.";
  if (state.length < 2) errors.state = "Please enter your state.";
  if (!PINCODE_PATTERN.test(pincode)) {
    errors.pincode = "Please enter a valid 6-digit PIN code.";
  }
  if (notes.length > 600) {
    errors.notes = "Please keep notes under 600 characters.";
  }
  return errors;
}

type ConfirmedOrder = {
  orderNumber: string;
  reference: string;
  firstName: string;
  itemCount: number;
  total: number;
  email: string;
  emailStatus?: string;
};

const PAYMENT_OPTIONS = [
  {
    id: "cod",
    mark: "COD",
    title: "Cash on Delivery",
    description: "Pay cash when your order arrives at your door.",
    available: true,
  },
  {
    id: "upi",
    mark: "UPI",
    title: "UPI",
    description: "Google Pay, PhonePe, Paytm and other UPI apps.",
    available: false,
  },
  {
    id: "debit",
    mark: "DEBIT",
    title: "Debit Card",
    description: "Visa, Mastercard and RuPay debit cards.",
    available: false,
  },
  {
    id: "credit",
    mark: "CREDIT",
    title: "Credit Card",
    description: "Visa, Mastercard and RuPay credit cards.",
    available: false,
  },
] as const;

export function CheckoutClient() {
  const { items, itemCount, subtotal, total, clearCart } = useCart();
  const { site } = useSite();
  const formRef = useRef<HTMLFormElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const popupCloseRef = useRef<HTMLButtonElement>(null);

  const [values, setValues] = useState<CheckoutValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [status, setStatus] = useState<"idle" | "sending">("idle");
  const [submitError, setSubmitError] = useState("");
  const [confirmed, setConfirmed] = useState<ConfirmedOrder | null>(null);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    if (!showPopup) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => popupCloseRef.current?.focus(), 80);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowPopup(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showPopup]);

  const focusField = (field: string) => {
    const target =
      formRef.current?.querySelector<HTMLElement>(`[name="${field}"]`) ?? null;
    if (target) {
      target.focus();
      return;
    }
    formRef.current?.querySelector<HTMLElement>(".checkout-pay-option.is-active")?.focus();
  };

  const setField = (field: keyof CheckoutValues, value: string) => {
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
    const firstError = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstError) {
      focusField(firstError);
      return;
    }
    if (items.length === 0) {
      setSubmitError("Your cart is empty. Add products before placing an order.");
      return;
    }

    setStatus("sending");
    const firstName = values.name.trim().split(/\s+/)[0] || "there";

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          address: values.address.trim(),
          city: values.city.trim(),
          state: values.state.trim(),
          pincode: values.pincode.trim(),
          notes: values.notes.trim(),
          paymentMethod: "cod",
          items: items.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
          })),
        }),
      });
      const data = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            orderNumber?: string;
            reference?: string;
            total?: number;
            itemCount?: number;
            emailStatus?: string;
            error?: string;
            fieldErrors?: Record<string, string>;
          }
        | null;

      if (
        !response.ok ||
        !data?.ok ||
        !data.orderNumber ||
        !data.reference ||
        typeof data.total !== "number"
      ) {
        if (data?.fieldErrors && Object.keys(data.fieldErrors).length > 0) {
          setErrors(data.fieldErrors);
          const first = FIELD_ORDER.find((field) => data.fieldErrors?.[field]);
          if (first) {
            focusField(first);
          } else {
            formRef.current
              ?.querySelector<HTMLElement>(".checkout-pay-option.is-active")
              ?.focus();
          }
        }
        setSubmitError(
          data?.error ||
            "We couldn't place your order right now. Please try again, or WhatsApp us directly.",
        );
        setStatus("idle");
        return;
      }

      const snapshot: ConfirmedOrder = {
        orderNumber: data.orderNumber,
        reference: data.reference,
        firstName,
        itemCount: data.itemCount ?? itemCount,
        total: data.total,
        email: values.email.trim(),
        emailStatus: data.emailStatus,
      };
      setConfirmed(snapshot);
      setShowPopup(true);
      setStatus("idle");
      clearCart();
    } catch {
      setSubmitError(
        "Could not connect. Check your internet and try again, or WhatsApp us directly.",
      );
      setStatus("idle");
    }
  };

  if (confirmed) {
    return (
      <>
        <div className="checkout-success">
          <span className="checkout-success-icon" aria-hidden="true">
            <CheckIcon />
          </span>
          <p className="eyebrow">
            <SparkleIcon className="eyebrow-icon" />
            Order confirmed
          </p>
          <h2>
            Thank you, {confirmed.firstName}. <em>Your order is placed.</em>
          </h2>
          <p>
            We have received your order for{" "}
            <strong>
              {confirmed.itemCount}{" "}
              {confirmed.itemCount === 1 ? "pack" : "packs"}
            </strong>{" "}
            totalling <strong>{formatPrice(confirmed.total)}</strong>. Our team
            will call or email you to confirm delivery details. Please keep the
            exact amount ready in cash.
          </p>
          <div className="enquiry-success-card checkout-success-card">
            <span>
              <small>Order number</small>
              <strong>{confirmed.orderNumber}</strong>
            </span>
            <span>
              <small>Enquiry reference</small>
              <strong>{confirmed.reference}</strong>
            </span>
            <span>
              <small>Payment</small>
              <strong>Cash on Delivery</strong>
            </span>
            <span>
              <small>Total to pay</small>
              <strong>{formatPrice(confirmed.total)}</strong>
            </span>
          </div>
          <div className="checkout-success-actions">
            <Link href="/collections/shop-all" className="btn btn-primary btn-lg">
              Continue shopping
              <ArrowRight className="btn-icon arrow-icon" />
            </Link>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-lg"
            >
              WhatsApp us
            </a>
          </div>
        </div>

        {showPopup ? (
          <div className="checkout-popup-layer">
            <div
              className="enquiry-backdrop"
              onClick={() => setShowPopup(false)}
              aria-hidden="true"
            />
            <div
              className="checkout-popup"
              role="dialog"
              aria-modal="true"
              aria-labelledby="order-confirmed-title"
            >
              <button
                ref={popupCloseRef}
                type="button"
                className="icon-button enquiry-close"
                onClick={() => setShowPopup(false)}
                aria-label="Close order confirmation"
              >
                <CloseIcon />
              </button>
              <header className="checkout-popup-head">
                <span className="checkout-success-icon" aria-hidden="true">
                  <CheckIcon />
                </span>
                <p className="eyebrow">
                  <SparkleIcon className="eyebrow-icon" />
                  Order confirmed
                </p>
                <h2 id="order-confirmed-title">
                  Thank you, {confirmed.firstName}.{" "}
                  <em>Your order is placed.</em>
                </h2>
                <p>
                  Our team will contact you on <strong>{confirmed.email}</strong>{" "}
                  or by phone to confirm delivery.
                </p>
              </header>
              <div className="enquiry-success-card checkout-popup-card">
                <span>
                  <small>Order number</small>
                  <strong>{confirmed.orderNumber}</strong>
                </span>
                <span>
                  <small>Total · Cash on Delivery</small>
                  <strong>{formatPrice(confirmed.total)}</strong>
                </span>
              </div>
              <div className="checkout-popup-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-lg w-full"
                  onClick={() => setShowPopup(false)}
                >
                  View order details
                  <ArrowRight className="btn-icon arrow-icon" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </>
    );
  }

  if (items.length === 0) {
    return (
      <div className="checkout-empty">
        <span className="checkout-empty-icon" aria-hidden="true">
          <BagIcon />
        </span>
        <h2>Your cart is empty.</h2>
        <p>
          Add the products and quantities you need, then come back here to
          complete your Cash on Delivery order.
        </p>
        <Link href="/collections/shop-all" className="btn btn-primary btn-lg">
          See all products
          <ArrowRight className="btn-icon arrow-icon" />
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout-layout">
      <form
        ref={formRef}
        id="checkout-form"
        className="checkout-main"
        onSubmit={handleSubmit}
        noValidate
      >
        <section className="checkout-card" aria-labelledby="checkout-contact-title">
          <div className="checkout-card-head">
            <span className="checkout-step" aria-hidden="true">
              01
            </span>
            <div>
              <h2 id="checkout-contact-title">Contact details</h2>
              <p>We&apos;ll use these to confirm your order and delivery.</p>
            </div>
          </div>
          <div className="checkout-grid">
            <div className="enquiry-field checkout-field-full">
              <label htmlFor="checkout-name">
                Full name <span aria-hidden="true">*</span>
              </label>
              <input
                ref={nameInputRef}
                id="checkout-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                value={values.name}
                onChange={(event) => setField("name", event.target.value)}
                className={`enquiry-input ${errors.name ? "has-error" : ""}`}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "checkout-name-error" : undefined}
              />
              {errors.name ? (
                <p id="checkout-name-error" className="enquiry-error">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div className="enquiry-field">
              <label htmlFor="checkout-phone">
                Phone number <span aria-hidden="true">*</span>
              </label>
              <input
                id="checkout-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                value={values.phone}
                onChange={(event) => setField("phone", event.target.value)}
                className={`enquiry-input ${errors.phone ? "has-error" : ""}`}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "checkout-phone-error" : undefined}
              />
              {errors.phone ? (
                <p id="checkout-phone-error" className="enquiry-error">
                  {errors.phone}
                </p>
              ) : null}
            </div>

            <div className="enquiry-field">
              <label htmlFor="checkout-email">
                Email address <span aria-hidden="true">*</span>
              </label>
              <input
                id="checkout-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@business.com"
                value={values.email}
                onChange={(event) => setField("email", event.target.value)}
                className={`enquiry-input ${errors.email ? "has-error" : ""}`}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "checkout-email-error" : undefined}
              />
              {errors.email ? (
                <p id="checkout-email-error" className="enquiry-error">
                  {errors.email}
                </p>
              ) : null}
            </div>
          </div>
        </section>

        <section className="checkout-card" aria-labelledby="checkout-shipping-title">
          <div className="checkout-card-head">
            <span className="checkout-step" aria-hidden="true">
              02
            </span>
            <div>
              <h2 id="checkout-shipping-title">Shipping address</h2>
              <p>Where should we deliver your order?</p>
            </div>
          </div>
          <div className="checkout-grid">
            <div className="enquiry-field checkout-field-full">
              <label htmlFor="checkout-address">
                Address <span aria-hidden="true">*</span>
              </label>
              <input
                id="checkout-address"
                name="address"
                type="text"
                autoComplete="street-address"
                placeholder="Shop / house number, building, street, area"
                value={values.address}
                onChange={(event) => setField("address", event.target.value)}
                className={`enquiry-input ${errors.address ? "has-error" : ""}`}
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? "checkout-address-error" : undefined}
              />
              {errors.address ? (
                <p id="checkout-address-error" className="enquiry-error">
                  {errors.address}
                </p>
              ) : null}
            </div>

            <div className="enquiry-field">
              <label htmlFor="checkout-city">
                City <span aria-hidden="true">*</span>
              </label>
              <input
                id="checkout-city"
                name="city"
                type="text"
                autoComplete="address-level2"
                placeholder="Mumbai"
                value={values.city}
                onChange={(event) => setField("city", event.target.value)}
                className={`enquiry-input ${errors.city ? "has-error" : ""}`}
                aria-invalid={Boolean(errors.city)}
                aria-describedby={errors.city ? "checkout-city-error" : undefined}
              />
              {errors.city ? (
                <p id="checkout-city-error" className="enquiry-error">
                  {errors.city}
                </p>
              ) : null}
            </div>

            <div className="enquiry-field">
              <label htmlFor="checkout-state">
                State <span aria-hidden="true">*</span>
              </label>
              <input
                id="checkout-state"
                name="state"
                type="text"
                autoComplete="address-level1"
                placeholder="Maharashtra"
                value={values.state}
                onChange={(event) => setField("state", event.target.value)}
                className={`enquiry-input ${errors.state ? "has-error" : ""}`}
                aria-invalid={Boolean(errors.state)}
                aria-describedby={errors.state ? "checkout-state-error" : undefined}
              />
              {errors.state ? (
                <p id="checkout-state-error" className="enquiry-error">
                  {errors.state}
                </p>
              ) : null}
            </div>

            <div className="enquiry-field">
              <label htmlFor="checkout-pincode">
                PIN code <span aria-hidden="true">*</span>
              </label>
              <input
                id="checkout-pincode"
                name="pincode"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={6}
                autoComplete="postal-code"
                placeholder="400061"
                value={values.pincode}
                onChange={(event) =>
                  setField("pincode", event.target.value.replace(/\D/g, "").slice(0, 6))
                }
                className={`enquiry-input ${errors.pincode ? "has-error" : ""}`}
                aria-invalid={Boolean(errors.pincode)}
                aria-describedby={errors.pincode ? "checkout-pincode-error" : undefined}
              />
              {errors.pincode ? (
                <p id="checkout-pincode-error" className="enquiry-error">
                  {errors.pincode}
                </p>
              ) : null}
            </div>

            <div className="enquiry-field checkout-field-full">
              <label htmlFor="checkout-notes">Order notes (optional)</label>
              <textarea
                id="checkout-notes"
                name="notes"
                rows={3}
                placeholder="Delivery instructions, GST details, preferred delivery time…"
                value={values.notes}
                onChange={(event) => setField("notes", event.target.value)}
                className={`enquiry-input enquiry-textarea ${errors.notes ? "has-error" : ""}`}
                aria-invalid={Boolean(errors.notes)}
                aria-describedby={errors.notes ? "checkout-notes-error" : undefined}
              />
              {errors.notes ? (
                <p id="checkout-notes-error" className="enquiry-error">
                  {errors.notes}
                </p>
              ) : null}
            </div>
          </div>
        </section>

        <section className="checkout-card" aria-labelledby="checkout-payment-title">
          <div className="checkout-card-head">
            <span className="checkout-step" aria-hidden="true">
              03
            </span>
            <div>
              <h2 id="checkout-payment-title">Payment method</h2>
              <p>Only Cash on Delivery is available right now.</p>
            </div>
          </div>

          <div className="checkout-pay-list" role="radiogroup" aria-label="Payment method">
            {PAYMENT_OPTIONS.map((option) => (
              <label
                key={option.id}
                className={`checkout-pay-option ${
                  option.available ? "is-active" : "is-disabled"
                }`}
                aria-disabled={!option.available}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={option.id}
                  checked={option.id === "cod"}
                  disabled={!option.available}
                  onChange={() => undefined}
                />
                <span className="checkout-pay-mark" aria-hidden="true">
                  {option.mark}
                </span>
                <span className="checkout-pay-copy">
                  <strong>{option.title}</strong>
                  <small>{option.description}</small>
                </span>
                <span
                  className={`checkout-pay-tag ${
                    option.available ? "is-available" : "is-unavailable"
                  }`}
                >
                  {option.available ? "Available" : "Disabled"}
                </span>
              </label>
            ))}
          </div>

          <p className="checkout-pay-note">
            <LockIcon aria-hidden="true" />
            UPI, debit card and credit card payments are temporarily disabled.
            Please choose Cash on Delivery — no online payment is needed now.
          </p>
          {errors.paymentMethod ? (
            <p className="enquiry-error" role="alert">
              {errors.paymentMethod}
            </p>
          ) : null}
        </section>

        {submitError ? (
          <p className="enquiry-error enquiry-submit-error checkout-submit-error" role="alert">
            {submitError}
          </p>
        ) : null}
      </form>

      <aside className="checkout-summary" aria-label="Order summary">
        <div className="checkout-summary-card">
          <div className="checkout-summary-head">
            <h2>Order summary</h2>
            <Link href="/collections/shop-all">Add more</Link>
          </div>

          <ul className="checkout-summary-list">
            {items.map((item) => (
              <li className="checkout-summary-item" key={item.id}>
                <div className="checkout-summary-thumb">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="56px"
                    className="object-contain"
                  />
                </div>
                <div className="checkout-summary-copy">
                  <strong>{item.name}</strong>
                  <small>
                    {item.weight} · Qty {item.quantity}
                    {item.price !== undefined
                      ? ` × ${formatPrice(item.price)}`
                      : " · Bulk price on request"}
                  </small>
                </div>
                <strong className="checkout-summary-price">
                  {item.price !== undefined
                    ? formatPrice(item.price * item.quantity)
                    : "Price on request"}
                </strong>
              </li>
            ))}
          </ul>

          <div className="checkout-summary-totals">
            <div>
              <span>
                Items ({itemCount} {itemCount === 1 ? "pack" : "packs"})
              </span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div>
              <span>Delivery</span>
              <span>Confirmed by our team</span>
            </div>
            <div className="checkout-summary-total">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>
          </div>

          <button
            type="submit"
            form="checkout-form"
            className="btn btn-primary btn-lg w-full checkout-submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Placing order…" : "Place order · Cash on Delivery"}
            <ArrowRight className="btn-icon arrow-icon" />
          </button>

          <ul className="checkout-assurances">
            <li>
              <TruckIcon aria-hidden="true" />
              <span>Bulk pricing and GST confirmed by our team</span>
            </li>
            <li>
              <ShieldCheckIcon aria-hidden="true" />
              <span>No online payment — pay cash on delivery</span>
            </li>
            <li>
              <ClockIcon aria-hidden="true" />
              <span>We confirm every order within one working day</span>
            </li>
          </ul>

          <p className="checkout-help">
            Need help?{" "}
            <a href={site.phoneHref}>{site.phoneDisplay}</a> or{" "}
            <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">
              WhatsApp us
            </a>
          </p>
        </div>
      </aside>
    </div>
  );
}
