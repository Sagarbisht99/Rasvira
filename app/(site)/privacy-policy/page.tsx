import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { getSiteIdentity } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Rasvira collects, uses and protects the details you share when you ask for bulk spice prices, place wholesale orders or join our newsletter.",
  alternates: { canonical: "/privacy-policy" },
};

export default async function PrivacyPolicyPage() {
  const site = await getSiteIdentity();

  return (
    <LegalPage
      crumb="Privacy Policy"
      eyebrow="Legal · Privacy"
      title="Your details stay"
      titleEm="between us."
      intro="This Privacy Policy explains what details Rasvira collects through this website and our wholesale team, how we use them and the choices you have."
      updated="26 December 2026"
      sections={[
        {
          id: "information-we-collect",
          title: "Details we collect",
          content: (
            <>
              <p>
                We collect the details you choose to share with us when you ask
                for bulk prices, contact our wholesale team by phone, WhatsApp
                or email, subscribe to our price list or place an order. This
                may include your name, shop or business name, phone number,
                email address, delivery city, GST number and the products or
                quantities you want.
              </p>
              <p>
                We also get basic technical details that browsers send on their
                own, such as device type, browser type and pages visited, to
                help us keep the website working smoothly.
              </p>
            </>
          ),
        },
        {
          id: "how-we-use-it",
          title: "How we use your details",
          content: (
            <>
              <p>We use the details you share only to run our business and answer your enquiries:</p>
              <ul>
                <li>Preparing price lists and checking stock.</li>
                <li>Packing, billing and sending your orders.</li>
                <li>Sending price lists, stock updates or offers that you asked for.</li>
                <li>Answering your questions and improving our products and website.</li>
                <li>Meeting our legal, tax and accounting duties.</li>
              </ul>
            </>
          ),
        },
        {
          id: "sharing",
          title: "Who we share it with",
          content: (
            <>
              <p>
                We do not sell your personal details. We share only what is
                needed with trusted service providers such as delivery partners,
                payment companies and IT providers, and only for the reasons
                above. We may also share details when the law or a valid legal
                request requires it.
              </p>
            </>
          ),
        },
        {
          id: "cookies",
          title: "Cookies and browser storage",
          content: (
            <>
              <p>
                This website does not use advertising or tracking cookies. Any
                browser storage or basic cookie we use is only to run the
                website and remember your simple preferences. You can clear
                this data in your browser settings at any time.
              </p>
            </>
          ),
        },
        {
          id: "retention-security",
          title: "Keeping and protecting your details",
          content: (
            <>
              <p>
                We keep enquiry and order records only as long as needed to
                serve you and meet legal requirements. We use reasonable steps
                to protect your details, but no method of sending data over the
                internet is fully secure.
              </p>
            </>
          ),
        },
        {
          id: "your-choices",
          title: "Your choices",
          content: (
            <>
              <p>
                You can ask us to see, correct or delete the personal details
                you shared, or ask us to stop sending updates, by contacting us
                at{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a> or on WhatsApp
                at {site.phoneDisplay}.
              </p>
              <p>
                If you are in India, you may have rights under the Digital
                Personal Data Protection Act, 2023. We may need to check your
                request before we act on it.
              </p>
            </>
          ),
        },
        {
          id: "contact",
          title: "Contact us",
          content: (
            <>
              <p>
                Rasvira Foods, {site.addressLines[0]}, {site.addressLines[1]}.
                Email: <a href={`mailto:${site.email}`}>{site.email}</a>. Phone:{" "}
                <a href={site.phoneHref}>{site.phoneDisplay}</a>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
