import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Important disclaimer about product images, packaging, recipes, allergen information and general content on the Rasvira website.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <LegalPage
      crumb="Disclaimer"
      eyebrow="Legal · Disclaimer"
      title="A few honest"
      titleEm="clarifications."
      intro="We want our wholesale buyers to have accurate information. Please keep this disclaimer in mind when using our website and product details."
      updated="26 December 2026"
      sections={[
        {
          id: "general-information",
          title: "General information only",
          content: (
            <>
              <p>
                Content on this website — including product descriptions,
                recipes, serving ideas and storage tips — is provided for
                general information about Rasvira and our products. It is not a
                substitute for professional advice or the information printed on
                the product label.
              </p>
            </>
          ),
        },
        {
          id: "product-images",
          title: "Product images and packaging",
          content: (
            <>
              <p>
                Photographs, illustrations and packaging shown on this website
                are for representation only. Actual pack design, label details,
                colour and appearance may differ from the images shown. Always
                refer to the physical pack and label supplied with your order.
              </p>
            </>
          ),
        },
        {
          id: "availability-pricing",
          title: "Availability and pricing",
          content: (
            <>
              <p>
                Wholesale pricing, minimum order quantities, pack sizes and
                availability are confirmed on enquiry and may change without
                notice due to seasonality, market rates and stock. Nothing on
                this website is a binding offer to sell.
              </p>
            </>
          ),
        },
        {
          id: "allergens",
          title: "Allergens and ingredients",
          content: (
            <>
              <p>
                Our products are made in a kitchen that handles a wide range of
                whole spices, seeds, nuts and other ingredients. If you or your
                customers have an allergy or dietary restriction, always read the
                ingredient list and allergen information on the pack before use.
              </p>
            </>
          ),
        },
        {
          id: "health",
          title: "No medical claims",
          content: (
            <>
              <p>
                None of the statements on this website are intended to diagnose,
                treat, cure or prevent any disease. Spices and blends are
                food products, not medicines. Any traditional uses described are
                general culinary or cultural references.
              </p>
            </>
          ),
        },
        {
          id: "external-links",
          title: "External links",
          content: (
            <>
              <p>
                This website may link to third-party websites or services for
                convenience. We do not control and are not responsible for the
                content, policies or practices of those third parties.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
