import { SITE } from "@/lib/site-data";
import { PhoneIcon, WhatsappIcon } from "./ui";

export function BottomContactCta() {
  return (
    <div className="bottom-contact-cta" aria-label="Contact options">
      <a
        href={SITE.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary btn-sm"
      >
        <WhatsappIcon className="btn-icon" aria-hidden="true" />
        WhatsApp
      </a>
      <a href={SITE.phoneHref} className="btn btn-outline btn-sm">
        <PhoneIcon className="btn-icon" aria-hidden="true" />
        Call
      </a>
    </div>
  );
}
