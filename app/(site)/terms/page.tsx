import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { getSiteIdentity } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions for wholesale enquiries, bulk orders, prices, delivery and supply of Rasvira spices and blends.",
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  const site = await getSiteIdentity();

  return (
    <LegalPage
      crumb="Terms & Conditions"
      eyebrow="Legal · Terms"
      title="Simple terms for"
      titleEm="bulk orders."
      intro="These Terms & Conditions apply when you use the Rasvira website or send us a wholesale enquiry, ask for a price or place an order. Please read them before you order."
      updated="26 December 2026"
      sections={[
        {
          id: "wholesale",
          title: "We sell only in bulk",
          content: (
            <>
              <p>
                Rasvira sells spices, masalas, blends and seasonings in bulk to
                shops, restaurants, caterers, distributors and other businesses.
                We do not have a retail shop. Prices are given on request and
                depend on the product, pack size, quantity and delivery city.
              </p>
              <p>
                When you send an enquiry or place an order, you confirm that you
                are buying for business use and that the details you give us
                are correct.
              </p>
            </>
          ),
        },
        {
          id: "quotes-orders",
          title: "Prices and orders",
          content: (
            <>
              <p>
                Prices we give by phone, WhatsApp, email or on our website are
                estimates based on current stock. They are valid only for the
                period written in our price message. An order is confirmed only when we
                accept it in writing and, if needed, receive the advance payment
                we agreed on.
              </p>
              <p>
                Product availability depends on the season and stock. If an item
                is not available, we will tell you and suggest another option or
                change the order.
              </p>
            </>
          ),
        },
        {
          id: "pricing-payment",
          title: "Prices, GST and payment",
          content: (
            <>
              <p>
                All prices are without GST unless we say otherwise. GST will be
                added as per the law and shown on the tax bill. Delivery
                charges, if any, will be told to you before dispatch.
              </p>
              <p>
                Payment terms are confirmed with each order. We may ask for full
                or part advance payment for first orders, custom packing or
                private-label orders. Late payment may delay future dispatches.
              </p>
            </>
          ),
        },
        {
          id: "dispatch-delivery",
          title: "Dispatch and delivery",
          content: (
            <>
              <p>
                We try to dispatch confirmed orders within the time we tell you,
                usually from our kitchen in Mumbai. Delivery time depends on the
                courier or transporter and your location. Risk passes to you
                when the goods are handed to the carrier, and ownership passes
                when we receive full payment.
              </p>
              <p>
                Please check the packages when they arrive. Report any shortage,
                leak or damage during transit within 48 hours of delivery, with
                photos of the outer box, inner packing and affected products.
              </p>
            </>
          ),
        },
        {
          id: "returns-quality",
          title: "Returns and quality complaints",
          content: (
            <>
              <p>
                Our products are food items, so we cannot take back opened stock
                or stock that was delivered correctly. If you get the wrong
                item, a damaged pack or a product that does not match what we
                agreed, contact us within 48 hours of delivery. After we check,
                we will send a replacement or give you a credit note.
              </p>
              <p>
                You are responsible for how you store the products after
                delivery. Please follow the storage instructions on the pack.
              </p>
            </>
          ),
        },
        {
          id: "website-use",
          title: "Use of this website",
          content: (
            <>
              <p>
                All content on this website — text, product names, images,
                recipes and design — belongs to Rasvira Foods or its licensors.
                You may not copy it or use it for business without our written
                permission. You agree not to misuse the website or try to
                disturb how it works.
              </p>
            </>
          ),
        },
        {
          id: "liability",
          title: "Limit on our responsibility",
          content: (
            <>
              <p>
                As far as the law allows, our responsibility for any claim from
                a wholesale order is limited to the value of the goods affected.
                We are not responsible for indirect loss, including loss of
                profit or business interruption.
              </p>
            </>
          ),
        },
        {
          id: "governing-law",
          title: "Law and contact",
          content: (
            <>
              <p>
                These terms are governed by the laws of India, and only the
                courts in Mumbai, Maharashtra can hear disputes. If you have
                questions about these terms, write to{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a> or call{" "}
                <a href={site.phoneHref}>{site.phoneDisplay}</a>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
