import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Important disclaimer about product photos, packaging, recipes, allergy information and general content on the Rasvira website.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <LegalPage
      crumb="Disclaimer"
      eyebrow="Legal · Disclaimer"
      title="A few simple"
      titleEm="points to note."
      intro="We want our wholesale buyers to have correct information. Please keep this disclaimer in mind when you use our website and product details."
      updated="26 December 2026"
      sections={[
        {
          id: "general-information",
          title: "General information only",
          content: (
            <>
              <p>
                Content on this website — product descriptions, recipes,
                serving ideas and storage tips — is general information about
                Rasvira and our products. It does not replace professional
                advice or the information printed on the product label.
              </p>
            </>
          ),
        },
        {
          id: "product-images",
          title: "Product photos and packaging",
          content: (
            <>
              <p>
                Photos, drawings and packaging shown on this website are only
                for reference. The actual pack design, label details, colour and
                look may be different from the images. Always check the actual
                pack and label that comes with your order.
              </p>
            </>
          ),
        },
        {
          id: "availability-pricing",
          title: "Availability and prices",
          content: (
            <>
              <p>
                Wholesale prices, minimum order quantities, pack sizes and
                availability are confirmed when you ask and may change without
                notice due to season, market rates and stock. Nothing on this
                website is a binding offer to sell.
              </p>
            </>
          ),
        },
        {
          id: "allergens",
          title: "Allergies and ingredients",
          content: (
            <>
              <p>
                Our products are made in a kitchen that handles many whole
                spices, seeds, nuts and other ingredients. If you or your
                customers have an allergy or food restriction, always read the
                ingredient list and allergy information on the pack before use.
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
                None of the statements on this website are meant to diagnose,
                treat, cure or prevent any disease. Spices and blends are food
                products, not medicines. Any traditional uses we mention are
                general cooking or cultural references.
              </p>
            </>
          ),
        },
        {
          id: "external-links",
          title: "Links to other websites",
          content: (
            <>
              <p>
                This website may link to other websites or services for your
                convenience. We do not control them and are not responsible for
                their content, policies or practices.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
