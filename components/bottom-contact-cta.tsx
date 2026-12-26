"use client";

import { useSite } from "./site-provider";
import { PhoneIcon, WhatsappIcon } from "./ui";

export function BottomContactCta() {
  const { site } = useSite();

  return (
    <div className="bottom-contact-cta" aria-label="Contact options">
      <a
        href={site.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="float-contact-btn float-contact-whatsapp"
        aria-label="Chat with us on WhatsApp"
        title="WhatsApp"
      >
        <WhatsappIcon aria-hidden="true" />
      </a>
      <a
        href={site.phoneHref}
        className="float-contact-btn float-contact-call"
        aria-label="Call us"
        title="Call"
      >
        <PhoneIcon aria-hidden="true" />
      </a>
    </div>
  );
}
