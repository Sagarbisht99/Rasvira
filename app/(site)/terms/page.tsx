import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { getSiteIdentity } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions for wholesale enquiries, bulk orders, pricing, dispatch and supply of Rasvira spices and blends.",
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  const site = await getSiteIdentity();

  return (
    <LegalPage
      crumb="Terms & Conditions"
      eyebrow="Legal · Terms"
      title="Clear terms for"
      titleEm="bulk supply."
      intro="These Terms & Conditions govern your use of the Rasvira website and any wholesale enquiry, quotation or order placed with us. Please read them before ordering."
      updated="26 December 2026"
      sections={[
        {
          id: "wholesale",
          title: "Wholesale nature of supply",
          content: (
            <>
              <p>
                Rasvira supplies spices, masalas, blends and seasonings in bulk
                to shops, restaurants, caterers, distributors and other
                businesses. We do not operate a retail counter. Prices are
                provided on enquiry and depend on product, pack size, quantity
                and delivery location.
              </p>
              <p>
                By sending an enquiry or placing an order you confirm that you
                are purchasing for business purposes and that the details you
                provide are accurate.
              </p>
            </>
          ),
        },
        {
          id: "quotes-orders",
          title: "Quotations and orders",
          content: (
            <>
              <p>
                Quotations shared by phone, WhatsApp, email or our website are
                estimates based on current stock and are valid for the period
                stated in the quote. An order is confirmed only when we accept
                it in writing and, where required, receive the agreed advance
                payment.
              </p>
              <p>
                Product availability is subject to seasonal supply and stock.
                If an item is unavailable, we will inform you and suggest an
                alternative or adjust the order.
              </p>
            </>
          ),
        },
        {
          id: "pricing-payment",
          title: "Pricing, GST and payment",
          content: (
            <>
              <p>
                All prices are exclusive of GST unless stated otherwise. GST will
                be charged as applicable and shown on the tax invoice. Delivery
                charges, if any, will be communicated before dispatch.
              </p>
              <p>
                Payment terms are confirmed with each order. We may require full
                or partial advance payment for first orders, custom packing or
                private-label runs. Late payments may delay future dispatches.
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
                We aim to dispatch confirmed orders within the timeline shared
                with you, usually from our kitchen in Jaipur. Delivery timelines
                depend on the courier or transporter and your location. Risk
                passes to you on handover to the carrier, and title passes on
                receipt of full payment.
              </p>
              <p>
                Please inspect packages on arrival. Report any shortage, leakage
                or damage in transit within 48 hours of delivery with photos of
                the outer box, inner packing and affected products.
              </p>
            </>
          ),
        },
        {
          id: "returns-quality",
          title: "Returns and quality claims",
          content: (
            <>
              <p>
                Because our products are food items, we cannot accept returns of
                opened or correctly delivered stock. If you receive an incorrect
                item, a damaged pack or a product that does not meet the agreed
                specification, contact us within 48 hours of delivery and we
                will arrange a replacement or issue a credit note after review.
              </p>
              <p>
                Storage conditions after delivery are your responsibility.
                Please follow the storage instructions on the pack.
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
                All content on this website — including text, product names,
                images, recipes and design — belongs to Rasvira Foods or its
                licensors and may not be copied or used commercially without
                our written permission. You agree not to misuse the website or
                attempt to interfere with its operation.
              </p>
            </>
          ),
        },
        {
          id: "liability",
          title: "Limitation of liability",
          content: (
            <>
              <p>
                To the extent permitted by law, our liability for any claim
                arising out of a wholesale order is limited to the value of the
                affected goods. We are not responsible for indirect or
                consequential loss, including loss of profit or business
                interruption.
              </p>
            </>
          ),
        },
        {
          id: "governing-law",
          title: "Governing law and contact",
          content: (
            <>
              <p>
                These terms are governed by the laws of India, and the courts at
                Mumbai, Maharashtra have exclusive jurisdiction. Questions about
                these terms can be sent to{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a> or{" "}
                <a href={site.phoneHref}>{site.phoneDisplay}</a>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
