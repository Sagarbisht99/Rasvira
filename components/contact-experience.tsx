"use client";

import {
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { Accordion } from "./accordion";
import { ContactDirectory } from "./contact-directory";
import { useSite } from "./site-provider";
import {
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SparkleIcon,
  WhatsappIcon,
} from "./ui";
import {
  CONTACT_DESKS,
  CONTACT_FAQS,
} from "@/lib/site-data";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY_FORM: FormValues = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[6-9]\d{9}$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  const digits = values.phone.replace(/\D/g, "");
  const phone = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
  if (!PHONE_PATTERN.test(phone)) {
    errors.phone = "Please enter a valid 10-digit mobile number.";
  }
  if (values.message.trim().length < 5) {
    errors.message = "Please add a short message (at least 5 characters).";
  }
  return errors;
}

export function ContactExperience() {
  const { site } = useSite();
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [sentSummary, setSentSummary] = useState<{
    firstName: string;
    reference: string;
  } | null>(null);

  const formRef = useRef<HTMLFormElement>(null);

  const setField = (field: keyof FormValues, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    if (errors[field]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    setSubmitError("");

    const firstError = (Object.keys(nextErrors) as (keyof FormValues)[])[0];
    if (firstError) {
      const field = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstError}"]`,
      );
      field?.focus();
      return;
    }

    setStatus("sending");
    const firstName = values.name.trim().split(/\s+/)[0] || values.name.trim();

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "contact", ...values }),
      });
      const data = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            reference?: string;
            error?: string;
            fieldErrors?: Partial<Record<keyof FormValues, string>>;
          }
        | null;

      if (!response.ok || !data?.ok || !data.reference) {
        if (data?.fieldErrors && Object.keys(data.fieldErrors).length > 0) {
          setErrors(data.fieldErrors);
          const serverFirst = (
            Object.keys(data.fieldErrors) as (keyof FormValues)[]
          )[0];
          if (serverFirst) {
            formRef.current
              ?.querySelector<HTMLElement>(`[name="${serverFirst}"]`)
              ?.focus();
          }
        }
        setSubmitError(
          data?.error ||
            "We couldn't send your message just now. Please try again, or WhatsApp us directly.",
        );
        setStatus("idle");
        return;
      }

      setSentSummary({ firstName, reference: data.reference });
      setStatus("sent");
      setValues(EMPTY_FORM);
      setErrors({});
    } catch {
      setSubmitError(
        "Couldn't reach the server. Check your connection and try again, or WhatsApp us directly.",
      );
      setStatus("idle");
    }
  };

  const startOver = () => {
    setStatus("idle");
    setSentSummary(null);
  };


  const inputClass = (field: keyof FormValues, extra = "") =>
    `contact-input ${extra} ${errors[field] ? "has-error" : ""}`.trim();

  return (
    <>
      {/* --------------------------- Form & visit --------------------------- */}
      <section className="contact-main" aria-labelledby="contact-form-heading">
        <div className="container-r contact-main-grid">
          <div className="contact-form-card" id="write" data-reveal>
            <div className="contact-form-head">
              <p className="eyebrow">
                <SparkleIcon className="eyebrow-icon" />
                Write to us
              </p>
              <h2 id="contact-form-heading" className="section-title">
                Tell us your <em>bulk requirement.</em>
              </h2>
              <p className="contact-form-lede">
                Share the products, pack sizes and monthly quantity you need.
                Your note lands with our wholesale desk in Mumbai, and we reply
                within one working day.
              </p>
            </div>

            {status === "sent" && sentSummary ? (
              <div className="contact-success" role="status">
                <span className="contact-success-icon" aria-hidden="true">
                  <CheckIcon />
                </span>
                <p className="contact-success-kicker">Message received</p>
                <h3>Thank you, {sentSummary.firstName}.</h3>
                <p className="contact-success-text">
                  Your message is with us. We&apos;ll reply within one working day — usually sooner.
                </p>
                <div className="contact-success-card">
                  <span>
                    <small>Your reference</small>
                    <strong>{sentSummary.reference}</strong>
                  </span>
                  <span>
                    <small>Need us sooner?</small>
                    <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">
                      WhatsApp {site.phoneDisplay}
                    </a>
                  </span>
                </div>
                <div className="contact-success-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={startOver}
                  >
                    Send another message
                    <ArrowRight className="btn-icon arrow-icon" />
                  </button>
                  <Link href="/collections/shop-all" className="btn btn-outline">
                    Browse full range
                  </Link>
                </div>
              </div>
            ) : (
              <form
                ref={formRef}
                className="contact-form"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="contact-name">Name <span aria-hidden="true">*</span></label>
                    <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Your full name" value={values.name} onChange={(e) => setField("name", e.target.value)} className={inputClass("name")} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} />
                    {errors.name ? <p id="contact-name-error" className="contact-error">{errors.name}</p> : null}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-email">Email <span aria-hidden="true">*</span></label>
                    <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={(e) => setField("email", e.target.value)} className={inputClass("email")} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} />
                    {errors.email ? <p id="contact-email-error" className="contact-error">{errors.email}</p> : null}
                  </div>
                </div>

                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="contact-phone">Phone number <span aria-hidden="true">*</span></label>
                    <input id="contact-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" value={values.phone} onChange={(e) => setField("phone", e.target.value)} className={inputClass("phone")} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "contact-phone-error" : undefined} />
                    {errors.phone ? <p id="contact-phone-error" className="contact-error">{errors.phone}</p> : null}
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message">Message <span aria-hidden="true">*</span></label>
                  <textarea id="contact-message" name="message" rows={5} placeholder="Tell us how we can help..." value={values.message} onChange={(e) => setField("message", e.target.value)} className={inputClass("message", "contact-textarea")} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} />
                  {errors.message ? <p id="contact-message-error" className="contact-error">{errors.message}</p> : null}
                </div>

                {submitError ? <p className="contact-error contact-submit-error" role="alert">{submitError}</p> : null}

                <div className="contact-form-foot">
                  <button type="submit" className="btn btn-primary btn-lg contact-submit" disabled={status === "sending"}>
                    {status === "sending" ? "Sending…" : "Send message"}
                    <ArrowRight className="btn-icon arrow-icon" />
                  </button>
                  <p className="contact-form-note">We&apos;ll only use your details to reply to this enquiry.</p>
                </div>
              </form>
            )}
          </div>

          <aside className="contact-aside" aria-label="Other ways to reach Rasvira">
            <div className="contact-quick" data-reveal>
              <p className="contact-aside-kicker">Prefer it direct?</p>
              <ul className="contact-quick-list">
                <li>
                  <a
                    href={site.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-quick-link"
                  >
                    <span className="contact-quick-icon" aria-hidden="true">
                      <WhatsappIcon />
                    </span>
                    <span>
                      <strong>WhatsApp us</strong>
                      <small>{site.phoneDisplay} · fastest for bulk enquiries</small>
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="contact-quick-link">
                    <span className="contact-quick-icon" aria-hidden="true">
                      <MailIcon />
                    </span>
                    <span>
                      <strong>Email the kitchen</strong>
                      <small>{site.email} · replies in 2 working days</small>
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={site.phoneHref} className="contact-quick-link">
                    <span className="contact-quick-icon" aria-hidden="true">
                      <PhoneIcon />
                    </span>
                    <span>
                      <strong>Call wholesale desk</strong>
                      <small>{site.careHours}</small>
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="contact-visit" id="visit" data-reveal>
              <div className="contact-visit-media">
                <Image
                  src="https://i.pinimg.com/736x/d7/10/f1/d710f1ac38cbed1dd13ac6cb50a259d6.jpg"
                  alt="Rasvira spices and wholesale range"
                  fill
                  sizes="(max-width: 899px) 92vw, 30vw"
                  className="object-cover"
                />
                <span className="contact-visit-badge">
                  <MapPinIcon aria-hidden="true" />
                  CTS No 149, House No 2, Dhariwali Village, Madh, Mumbai
                </span>
              </div>
              <div className="contact-visit-body">
                <p className="contact-aside-kicker">Come say hello</p>
                <h3>The kitchen is open every day.</h3>
                <ul className="contact-visit-info">
                  <li>
                    <MapPinIcon aria-hidden="true" />
                    <span>
                      {site.addressLines[0]}
                      <br />
                      {site.addressLines[1]}
                    </span>
                  </li>
                  <li>
                    <ClockIcon aria-hidden="true" />
                    <span>
                      Kitchen: {site.kitchenHours}
                      <br />
                      Spice room care: {site.careHours}
                    </span>
                  </li>
                </ul>
                <a
                  href={site.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline contact-visit-btn"
                >
                  Get directions
                  <ArrowUpRight className="btn-icon arrow-icon" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ------------------------------- Desks ------------------------------ */}
      <section className="contact-desks" id="desks" aria-labelledby="desks-heading">
        <div className="container-r">
          <div className="sec-head" data-reveal>
            <div>
              <p className="eyebrow">
                <SparkleIcon className="eyebrow-icon" />
                Straight to the right desk
              </p>
              <h2 id="desks-heading" className="section-title">
                One kitchen, <em>four inboxes.</em>
              </h2>
            </div>
            <p className="sec-sub">
              Orders, wholesale, retail and press each have their own desk so
              nothing gets lost. Pick one and write directly — a real person
              answers.
            </p>
          </div>

          <div className="contact-desk-grid">
            {CONTACT_DESKS.map((desk, index) => (
              <article
                key={desk.id}
                className="contact-desk-card"
                data-reveal
                style={
                  { "--reveal-delay": `${index * 70}ms` } as CSSProperties
                }
              >
                <div className="contact-desk-top">
                  <span className="contact-desk-num">0{index + 1}</span>
                  <MailIcon className="contact-desk-icon" aria-hidden="true" />
                </div>
                <h3>{desk.title}</h3>
                <p>{desk.text}</p>
                <a
                  href={`mailto:${desk.email}?subject=${desk.subject}`}
                  className="section-link contact-desk-link"
                >
                  {desk.action}
                  <ArrowUpRight className="arrow-icon" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------- Founders & emails --------------------- */}
      <ContactDirectory site={site} showAllEmails={false} />

      {/* -------------------------------- FAQ ------------------------------- */}
      <section className="contact-faq" id="faq" aria-labelledby="contact-faq-heading">
        <div className="container-r contact-faq-grid">
          <div className="contact-faq-copy" data-reveal>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              Quick answers
            </p>
            <h2 id="contact-faq-heading" className="section-title">
              Asked often, <em>answered plainly.</em>
            </h2>
            <p className="section-sub">
              Orders, damaged packs, batch codes and stocking Rasvira — the
              questions our inbox sees most, with honest answers.
            </p>
            <div className="contact-faq-note">
              <span className="contact-faq-note-icon" aria-hidden="true">
                <ClockIcon />
              </span>
              <p>
                <strong>Still stuck?</strong> WhatsApp {site.phoneDisplay} and
                we&apos;ll pick it up during care hours.
              </p>
            </div>
            <Link href="#write" className="section-link">
              Back to the form
              <ArrowUpRight className="arrow-icon" />
            </Link>
          </div>

          <div data-reveal>
            <Accordion
              className="contact-faq-accordion"
              defaultOpenId="contact-faq-0"
              items={CONTACT_FAQS.map((faq, index) => ({
                id: `contact-faq-${index}`,
                title: faq.question,
                content: <p>{faq.answer}</p>,
              }))}
            />
          </div>
        </div>
      </section>
    </>
  );
}
