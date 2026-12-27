import type { CSSProperties } from "react";
import {
  FOUNDERS,
  getContactEmails,
  type SiteIdentity,
} from "@/lib/site-data";
import { MailIcon, PhoneIcon, SparkleIcon } from "./ui";

export function ContactDirectory({
  site,
  showAdmin = true,
  showAllEmails = true,
}: {
  site: SiteIdentity;
  showAdmin?: boolean;
  showAllEmails?: boolean;
}) {
  const emails = getContactEmails(site.email);

  return (
    <section
      className="contact-directory"
      id="founders"
      aria-labelledby="founders-heading"
    >
      <div className="container-r">
        <div className="sec-head" data-reveal>
          <div>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              Founder details
            </p>
            <h2 id="founders-heading" className="section-title">
              The people behind <em>Rasvira.</em>
            </h2>
          </div>
          <p className="sec-sub">
            Reach the admin desk for orders and wholesale, or write directly to
            our partners.
            {showAllEmails ? " All email IDs are listed together below." : ""}
          </p>
        </div>

        <div
          className={`contact-directory-grid ${showAdmin ? "" : "is-founders-only"}`}
        >
          {showAdmin ? (
            <article className="contact-person-card contact-person-card-admin" data-reveal>
              <div className="contact-person-top">
                <span className="contact-person-tag">Admin enquiry</span>
                <span className="contact-person-avatar" aria-hidden="true">
                  AD
                </span>
              </div>
              <h3>Wholesale &amp; admin desk</h3>
              <p className="contact-person-note">
                Orders, bulk quotes, distribution and GST invoices. We reply
                within one working day.
              </p>
              <ul className="contact-person-links">
                <li>
                  <MailIcon aria-hidden="true" />
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
                <li>
                  <PhoneIcon aria-hidden="true" />
                  <a href={site.phoneHref}>{site.phoneDisplay}</a>
                </li>
              </ul>
            </article>
          ) : null}

          {FOUNDERS.map((founder, index) => (
            <article
              key={founder.email}
              className="contact-person-card"
              data-reveal
              style={
                {
                  "--reveal-delay": `${(index + (showAdmin ? 1 : 0)) * 70}ms`,
                } as CSSProperties
              }
            >
              <div className="contact-person-top">
                <span className="contact-person-tag">{founder.role}</span>
                <span className="contact-person-avatar" aria-hidden="true">
                  {founder.initials}
                </span>
              </div>
              <h3>{founder.name}</h3>
              <p className="contact-person-note">{founder.note}</p>
              <ul className="contact-person-links">
                <li>
                  <MailIcon aria-hidden="true" />
                  <a href={`mailto:${founder.email}`}>{founder.email}</a>
                </li>
                <li>
                  <PhoneIcon aria-hidden="true" />
                  <a href={founder.phoneHref}>{founder.phoneDisplay}</a>
                </li>
              </ul>
            </article>
          ))}
        </div>

        {showAllEmails ? (
          <div className="contact-email-strip" data-reveal>
            <span className="contact-email-label">All email IDs</span>
            <p className="contact-email-list">
              {emails.map((email, index) => (
                <span key={email}>
                  <a href={`mailto:${email}`}>{email}</a>
                  {index < emails.length - 1 ? ", " : ""}
                </span>
              ))}
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
