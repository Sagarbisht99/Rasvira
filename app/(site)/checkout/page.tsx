import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CheckoutClient } from "@/components/checkout-client";
import { SparkleIcon } from "@/components/ui";

export const metadata: Metadata = {
  title: "Checkout — Cash on Delivery",
  description:
    "Complete your Rasvira order with Cash on Delivery. Add your contact and shipping details and confirm your order.",
  alternates: { canonical: "/checkout" },
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <section className="checkout-page" aria-labelledby="checkout-heading">
      <div className="container-r">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Checkout" }]}
        />
        <header className="checkout-head">
          <p className="eyebrow">
            <SparkleIcon className="eyebrow-icon" />
            Wholesale checkout
          </p>
          <h1 id="checkout-heading">
            Your order, <em>almost done.</em>
          </h1>
          <p>
            Add your contact and delivery details, choose Cash on Delivery and
            place your order. Our team will confirm bulk pricing, GST and
            delivery with you directly.
          </p>
        </header>
        <CheckoutClient />
      </div>
    </section>
  );
}
