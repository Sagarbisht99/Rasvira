import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { getSiteIdentity } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Rasvira collects, uses and protects the information you share when requesting bulk spice prices, placing wholesale orders or joining our newsletter.",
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
      intro="This Privacy Policy explains what information Rasvira collects through this website and our wholesale desk, how we use it, and the choices you have."
      updated="26 December 2026"
      sections={[
        {
          id: "information-we-collect",
          title: "Information we collect",
          content: (
            <>
              <p>
                We collect the details you choose to share with us when you
                request a bulk quote, contact our wholesale desk by phone,
                WhatsApp or email, subscribe to our price list or place an
                order. This may include your name, business name, phone number,
                email address, delivery city, GST number and the products or
                quantities you are interested in.
              </p>
              <p>
                We also receive basic technical information that browsers send
                automatically, such as device type, browser type and pages
                visited, to help us keep the website working smoothly.
              </p>
            </>
          ),
        },
        {
          id: "how-we-use-it",
          title: "How we use your information",
          content: (
            <>
              <p>We use the information you share only for running our business and serving your enquiries:</p>
              <ul>
                <li>Preparing bulk price quotes and confirming stock availability.</li>
                <li>Packing, invoicing and dispatching your orders.</li>
                <li>Sending price lists, stock updates or offers you asked to receive.</li>
                <li>Answering support questions and improving our products and website.</li>
                <li>Meeting our legal, tax and accounting obligations.</li>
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
                We do not sell your personal information. We share only what is
                needed with trusted service providers such as delivery partners,
                payment processors and IT providers, and only for the purposes
                above. We may also share information where required by law or a
                valid legal request.
              </p>
            </>
          ),
        },
        {
          id: "cookies",
          title: "Cookies and local storage",
          content: (
            <>
              <p>
                This website does not use advertising or tracking cookies. Any
                browser storage or essential cookie we use is strictly for core
                site functionality and remembering your basic preferences. You
                can clear this data in your browser settings at any time.
              </p>
            </>
          ),
        },
        {
          id: "retention-security",
          title: "Retention and security",
          content: (
            <>
              <p>
                We keep enquiry and order records only as long as needed to
                serve you and meet legal requirements. We use reasonable
                administrative and technical safeguards to protect your
                information, though no method of transmission over the internet
                is completely secure.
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
                You may ask us to access, correct or delete the personal
                information you have shared, or ask us to stop sending updates,
                by contacting us at{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a> or on WhatsApp
                at {site.phoneDisplay}.
              </p>
              <p>
                If you are in India, you may exercise applicable rights under
                the Digital Personal Data Protection Act, 2023. We may need to
                verify your request before acting on it.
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
