"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { Accordion } from "./accordion";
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
  CONTACT_TOPICS,
  SITE,
  STOCKIST_GROUPS,
} from "@/lib/site-data";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  orderNumber: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY_FORM: FormValues = {
  name: "",
  email: "",
  phone: "",
  topic: "",
  orderNumber: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please tell us your name so we know who we're replying to.";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "That email doesn't look quite right — please double-check it.";
  }
  if (values.phone.trim() && values.phone.replace(/\D/g, "").length < 10) {
    errors.phone = "Please enter a 10-digit phone number, or leave it blank.";
  }
  if (!values.topic) {
    errors.topic = "Pick the topic that fits best so your note reaches the right desk.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Give us a little more detail — at least 10 characters, please.";
  }

  return errors;
}

export function ContactExperience() {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [sentSummary, setSentSummary] = useState<{
    firstName: string;
    topic: string;
    reference: string;
  } | null>(null);
  const [activeStockist, setActiveStockist] = useState(STOCKIST_GROUPS[0].id);

  const formRef = useRef<HTMLFormElement>(null);
  const sendTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (sendTimerRef.current) window.clearTimeout(sendTimerRef.current);
    };
  }, []);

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstError = (Object.keys(nextErrors) as (keyof FormValues)[])[0];
    if (firstError) {
      const field = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstError}"]`,
      );
      field?.focus();
      return;
    }

    setStatus("sending");
    const firstName = values.name.trim().split(/\s+/)[0];
    const topic = values.topic;
    sendTimerRef.current = window.setTimeout(() => {
      setSentSummary({
        firstName,
        topic,
        reference: `RV-${String(Date.now()).slice(-6)}`,
      });
      setStatus("sent");
      setValues(EMPTY_FORM);
      setErrors({});
    }, 750);
  };

  const startOver = () => {
    setStatus("idle");
    setSentSummary(null);
  };

  const activeGroup =
    STOCKIST_GROUPS.find((group) => group.id === activeStockist) ??
    STOCKIST_GROUPS[0];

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
                Your note lands with our wholesale desk in Jaipur, and we reply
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
                  Your note about <strong>{sentSummary.topic}</strong> is with
                  our wholesale desk. We&apos;ll reply with bulk rates and next
                  steps within one working day — usually sooner.
                </p>
                <div className="contact-success-card">
                  <span>
                    <small>Your reference</small>
                    <strong>{sentSummary.reference}</strong>
                  </span>
                  <span>
                    <small>Need us sooner?</small>
                    <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer">
                      WhatsApp {SITE.phoneDisplay}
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
                    <label htmlFor="contact-name">
                      Your name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Rakesh Sharma"
                      value={values.name}
                      onChange={(event) => setField("name", event.target.value)}
                      className={inputClass("name")}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                    />
                    {errors.name ? (
                      <p id="contact-name-error" className="contact-error">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-email">
                      Email address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@business.com"
                      value={values.email}
                      onChange={(event) => setField("email", event.target.value)}
                      className={inputClass("email")}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                    />
                    {errors.email ? (
                      <p id="contact-email-error" className="contact-error">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="contact-phone">
                      Phone <small>Optional</small>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="+91 88502 69277"
                      value={values.phone}
                      onChange={(event) => setField("phone", event.target.value)}
                      className={inputClass("phone")}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                    />
                    {errors.phone ? (
                      <p id="contact-phone-error" className="contact-error">
                        {errors.phone}
                      </p>
                    ) : null}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-topic">
                      What&apos;s it about? <span aria-hidden="true">*</span>
                    </label>
                    <div className="contact-select-wrap">
                      <select
                        id="contact-topic"
                        name="topic"
                        value={values.topic}
                        onChange={(event) => setField("topic", event.target.value)}
                        className={inputClass("topic", "contact-select")}
                        aria-invalid={Boolean(errors.topic)}
                        aria-describedby={errors.topic ? "contact-topic-error" : undefined}
                      >
                        <option value="">Choose a topic</option>
                        {CONTACT_TOPICS.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                      </select>
                      <svg
                        className="contact-select-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </div>
                    {errors.topic ? (
                      <p id="contact-topic-error" className="contact-error">
                        {errors.topic}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-order">
                    Order number <small>Optional · if it&apos;s about an order</small>
                  </label>
                  <input
                    id="contact-order"
                    name="orderNumber"
                    type="text"
                    autoComplete="off"
                    placeholder="e.g. RV-20481"
                    value={values.orderNumber}
                    onChange={(event) => setField("orderNumber", event.target.value)}
                    className={inputClass("orderNumber")}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message">
                    Your message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell us what happened, what you're planning, or what you'd like to know…"
                    value={values.message}
                    onChange={(event) => setField("message", event.target.value)}
                    className={inputClass("message", "contact-textarea")}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                  />
                  {errors.message ? (
                    <p id="contact-message-error" className="contact-error">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="contact-form-foot">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg contact-submit"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? "Sending…" : "Send message"}
                    <ArrowRight className="btn-icon arrow-icon" />
                  </button>
                  <p className="contact-form-note">
                    We&apos;ll only use your details to reply to this enquiry. No
                    newsletters unless you ask.
                  </p>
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
                    href={SITE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-quick-link"
                  >
                    <span className="contact-quick-icon" aria-hidden="true">
                      <WhatsappIcon />
                    </span>
                    <span>
                      <strong>WhatsApp us</strong>
                      <small>{SITE.phoneDisplay} · fastest for bulk enquiries</small>
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`} className="contact-quick-link">
                    <span className="contact-quick-icon" aria-hidden="true">
                      <MailIcon />
                    </span>
                    <span>
                      <strong>Email the kitchen</strong>
                      <small>{SITE.email} · replies in 2 working days</small>
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={SITE.phoneHref} className="contact-quick-link">
                    <span className="contact-quick-icon" aria-hidden="true">
                      <PhoneIcon />
                    </span>
                    <span>
                      <strong>Call wholesale desk</strong>
                      <small>{SITE.careHours}</small>
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="contact-visit" id="visit" data-reveal>
              <div className="contact-visit-media">
                <Image
                  src="/images/story-kitchen.jpg"
                  alt="Copper pots, brass spice bowls and a stone chakki in the Rasvira kitchen, Jaipur"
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
                      {SITE.addressLines[0]}
                      <br />
                      {SITE.addressLines[1]}
                    </span>
                  </li>
                  <li>
                    <ClockIcon aria-hidden="true" />
                    <span>
                      Kitchen: {SITE.kitchenHours}
                      <br />
                      Spice room care: {SITE.careHours}
                    </span>
                  </li>
                </ul>
                <a
                  href={SITE.mapsHref}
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

      {/* ------------------------------ Stockists --------------------------- */}
      <section
        className="contact-stockists"
        id="stockists"
        aria-labelledby="stockists-heading"
      >
        <div className="container-r">
          <div className="sec-head" data-reveal>
            <div>
              <p className="eyebrow">
                <SparkleIcon className="eyebrow-icon" />
                Find Rasvira near you
              </p>
              <h2 id="stockists-heading" className="section-title">
                On shelves, <em>on apps, on time.</em>
              </h2>
            </div>
            <p className="sec-sub">
              Order straight from us for the freshest grind, or pick us up from
              your favourite delivery app, marketplace or neighbourhood store.
            </p>
          </div>

          <div className="stockist-tabs" role="tablist" aria-label="Where to buy Rasvira">
            {STOCKIST_GROUPS.map((group) => {
              const isActive = group.id === activeStockist;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  id={`stockist-tab-${group.id}`}
                  aria-selected={isActive}
                  aria-controls={`stockist-panel-${group.id}`}
                  className={`stockist-tab ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveStockist(group.id)}
                >
                  {group.label}
                </button>
              );
            })}
          </div>

          <div
            className="stockist-panel"
            role="tabpanel"
            id={`stockist-panel-${activeGroup.id}`}
            aria-labelledby={`stockist-tab-${activeGroup.id}`}
            key={activeGroup.id}
          >
            <div className="stockist-panel-head">
              <h3>{activeGroup.heading}</h3>
              <p>{activeGroup.description}</p>
            </div>
            <div className="stockist-grid">
              {activeGroup.items.map((item) => {
                const isExternal = item.href.startsWith("http");
                const content = (
                  <>
                    <span className="stockist-badge" aria-hidden="true">
                      {item.badge}
                    </span>
                    <span className="stockist-copy">
                      <strong>{item.name}</strong>
                      <small>{item.meta}</small>
                    </span>
                    <ArrowUpRight className="stockist-arrow" aria-hidden="true" />
                  </>
                );
                return isExternal ? (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="stockist-card"
                  >
                    {content}
                  </a>
                ) : item.href.startsWith("/contact") ? (
                  <Link key={item.name} href={item.href} className="stockist-card">
                    {content}
                  </Link>
                ) : (
                  <Link key={item.name} href={item.href} className="stockist-card">
                    {content}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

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
                <strong>Still stuck?</strong> WhatsApp {SITE.phoneDisplay} and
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
