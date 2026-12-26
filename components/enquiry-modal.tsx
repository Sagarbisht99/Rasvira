"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useEnquiry } from "./enquiry-context";
import { useSite } from "./site-provider";
import { ArrowRight, CheckIcon, CloseIcon, SparkleIcon, WhatsappIcon } from "./ui";

type EnquiryValues = { name: string; email: string; phone: string; message: string; };
type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

const EMPTY_VALUES: EnquiryValues = { name: "", email: "", phone: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[6-9]\d{9}$/;

function validate(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  const digits = values.phone.replace(/\D/g, "");
  const phone = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
  if (!PHONE_PATTERN.test(phone)) errors.phone = "Please enter a valid 10-digit mobile number.";
  if (values.message.trim().length < 5) errors.message = "Please add a short message (at least 5 characters).";
  return errors;
}

export function EnquiryModal() {
  const { isOpen, closeEnquiry } = useEnquiry();
  if (!isOpen) return null;
  return <EnquiryDialog closeEnquiry={closeEnquiry} />;
}

function EnquiryDialog({ closeEnquiry }: { closeEnquiry: () => void }) {
  const [values, setValues] = useState<EnquiryValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [reference, setReference] = useState("");
  const [submitError, setSubmitError] = useState("");
  const { site } = useSite();
  const formRef = useRef<HTMLFormElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => nameInputRef.current?.focus(), 80);
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") closeEnquiry(); };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [closeEnquiry]);

  const setField = (field: keyof EnquiryValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => { const next = { ...prev }; delete next[field]; return next; });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setSubmitError("");
    const firstError = (Object.keys(nextErrors) as (keyof EnquiryValues)[])[0];
    if (firstError) { formRef.current?.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus(); return; }

    setStatus("sending");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "popup", ...values }),
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean; reference?: string; error?: string; fieldErrors?: Partial<Record<keyof EnquiryValues, string>> } | null;
      if (!response.ok || !data?.ok || !data.reference) {
        if (data?.fieldErrors && Object.keys(data.fieldErrors).length > 0) {
          setErrors(data.fieldErrors);
          const serverFirst = (Object.keys(data.fieldErrors) as (keyof EnquiryValues)[])[0];
          if (serverFirst) formRef.current?.querySelector<HTMLElement>(`[name="${serverFirst}"]`)?.focus();
        }
        setSubmitError(data?.error || "We couldn't send your enquiry just now. Please try again, or WhatsApp us directly.");
        setStatus("idle");
        return;
      }
      setReference(data.reference);
      setStatus("success");
    } catch {
      setSubmitError("Couldn't reach the server. Check your connection and try again, or WhatsApp us directly.");
      setStatus("idle");
    }
  };

  const firstName = values.name.trim().split(/\s+/)[0] || "there";

  return (
    <div className="enquiry-layer">
      <div className="enquiry-backdrop" onClick={closeEnquiry} aria-hidden="true" />
      <div className="enquiry-modal" role="dialog" aria-modal="true" aria-labelledby="enquiry-title">
        <button type="button" className="icon-button enquiry-close" onClick={closeEnquiry} aria-label="Close enquiry form">
          <CloseIcon />
        </button>

        <header className="enquiry-head">
          <p className="eyebrow"><SparkleIcon className="eyebrow-icon" />Get a quote</p>
          <h2 id="enquiry-title">{status === "success" ? <>Enquiry <em>received.</em></> : <>Tell us what <em>you need.</em></>}</h2>
          {status === "success" ? (
            <p>Thank you for reaching out. Our team will contact you soon.</p>
          ) : (
            <p>Share your details and our team will get back to you within one working day.</p>
          )}
        </header>

        {status === "success" ? (
          <div className="enquiry-success" role="status">
            <span className="enquiry-success-icon" aria-hidden="true"><CheckIcon /></span>
            <h3>Thank you, {firstName}.</h3>
            <p>We&apos;ve received your enquiry. Our team will call or email you shortly.</p>
            <div className="enquiry-success-card">
              <span><small>Reference</small><strong>{reference}</strong></span>
              <span><small>Need us sooner?</small><a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp {site.phoneDisplay}</a></span>
            </div>
            <button type="button" className="btn btn-primary btn-lg w-full" onClick={closeEnquiry}>Done <ArrowRight className="btn-icon arrow-icon" /></button>
          </div>
        ) : (
          <form ref={formRef} className="enquiry-form" onSubmit={handleSubmit} noValidate>
            <div className="enquiry-grid">
              <div className="enquiry-field">
                <label htmlFor="enquiry-name">Name <span aria-hidden="true">*</span></label>
                <input ref={nameInputRef} id="enquiry-name" name="name" type="text" autoComplete="name" placeholder="Your full name" value={values.name} onChange={(e) => setField("name", e.target.value)} className={`enquiry-input ${errors.name ? "has-error" : ""}`} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "enquiry-name-error" : undefined} />
                {errors.name ? <p id="enquiry-name-error" className="enquiry-error">{errors.name}</p> : null}
              </div>

              <div className="enquiry-field">
                <label htmlFor="enquiry-email">Email <span aria-hidden="true">*</span></label>
                <input id="enquiry-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={(e) => setField("email", e.target.value)} className={`enquiry-input ${errors.email ? "has-error" : ""}`} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "enquiry-email-error" : undefined} />
                {errors.email ? <p id="enquiry-email-error" className="enquiry-error">{errors.email}</p> : null}
              </div>

              <div className="enquiry-field">
                <label htmlFor="enquiry-phone">Phone number <span aria-hidden="true">*</span></label>
                <input id="enquiry-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" value={values.phone} onChange={(e) => setField("phone", e.target.value)} className={`enquiry-input ${errors.phone ? "has-error" : ""}`} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "enquiry-phone-error" : undefined} />
                {errors.phone ? <p id="enquiry-phone-error" className="enquiry-error">{errors.phone}</p> : null}
              </div>

              <div className="enquiry-field enquiry-field-wide">
                <label htmlFor="enquiry-message">Message <span aria-hidden="true">*</span></label>
                <textarea id="enquiry-message" name="message" rows={4} placeholder="Tell us about your requirement..." value={values.message} onChange={(e) => setField("message", e.target.value)} className={`enquiry-input enquiry-textarea ${errors.message ? "has-error" : ""}`} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "enquiry-message-error" : undefined} />
                {errors.message ? <p id="enquiry-message-error" className="enquiry-error">{errors.message}</p> : null}
              </div>
            </div>

            {submitError ? <p className="enquiry-error enquiry-submit-error" role="alert">{submitError}</p> : null}

            <div className="enquiry-form-foot">
              <p className="enquiry-form-note">We&apos;ll only use your details to reply to this enquiry.</p>
              <div className="enquiry-form-actions">
                <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-lg">
                  <WhatsappIcon className="btn-icon" /> WhatsApp instead
                </a>
                <button type="submit" className="btn btn-primary btn-lg" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send enquiry"} <ArrowRight className="btn-icon arrow-icon" />
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
