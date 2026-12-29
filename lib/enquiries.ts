import "server-only";

import { randomInt, randomUUID } from "node:crypto";
import {
  ensureDatabaseReady,
  getDb,
  getEnquiriesCollection,
  getSettingsCollection,
  isMongoConfigured,
  type EmailStatus,
  type EnquiryRecord,
} from "./db";
import { sendEnquiryEmails } from "./mail";
import { SITE, type SiteIdentity } from "./site-data";
import {
  formatIndianMobile,
  getEmailError,
  getIndianMobileError,
  normalizeIndianMobile,
} from "./validation";

export type EnquirySource = "popup" | "contact" | "order";

export type ValidatedEnquiry = {
  name: string;
  email: string;
  phone: string;
  spice: string;
  quantity: string;
  topic: string;
  orderNumber: string;
  message: string;
  source: EnquirySource;
};

export type EnquiryFieldErrors = Record<string, string>;

export class EnquiryValidationError extends Error {
  fieldErrors: EnquiryFieldErrors;
  constructor(fieldErrors: EnquiryFieldErrors) {
    super("Please check the highlighted fields and try again.");
    this.name = "EnquiryValidationError";
    this.fieldErrors = fieldErrors;
  }
}

export class EnquiryServiceError extends Error {
  status: number;
  constructor(message: string, status = 503) {
    super(message);
    this.name = "EnquiryServiceError";
    this.status = status;
  }
}

function readText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function validateEnquiry(input: unknown): ValidatedEnquiry {
  const rawSource =
    typeof input === "object" && input !== null
      ? (input as { source?: unknown }).source
      : undefined;
  const source: EnquirySource =
    rawSource === "contact"
      ? "contact"
      : rawSource === "order"
        ? "order"
        : "popup";

  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<
    string,
    unknown
  >;

  const name = readText(raw.name);
  const email = readText(raw.email).toLowerCase();
  const phone = readText(raw.phone);
  const spice = readText(raw.spice);
  const quantity = readText(raw.quantity);
  const topic = readText(raw.topic);
  const orderNumber = readText(raw.orderNumber);
  const message = readText(raw.message);
  const normalizedPhone = normalizeIndianMobile(phone);

  const fieldErrors: EnquiryFieldErrors = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your name.";
  } else if (name.length > 120) {
    fieldErrors.name = "Please keep your name under 120 characters.";
  }

  const emailError = getEmailError(email);
  if (emailError) fieldErrors.email = emailError;

  const phoneError = getIndianMobileError(phone);
  if (phoneError) fieldErrors.phone = phoneError;

  // spice/quantity/topic/orderNumber are optional (simplified form).
  if (spice.length > 160) {
    fieldErrors.spice = "Please keep the product name under 160 characters.";
  }
  if (quantity.length > 160) {
    fieldErrors.quantity = "Please keep the quantity under 160 characters.";
  }
  if (topic.length > 160) {
    fieldErrors.topic = "Please keep the topic under 160 characters.";
  }
  if (orderNumber.length > 80) {
    fieldErrors.orderNumber = "Please keep the order number under 80 characters.";
  }

  if (message.length < 5) {
    fieldErrors.message = "Please add a short message (at least 5 characters).";
  } else if (message.length > 4000) {
    fieldErrors.message = "Please keep your message under 4,000 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    throw new EnquiryValidationError(fieldErrors);
  }

  return {
    name,
    email,
    phone: normalizedPhone ? formatIndianMobile(normalizedPhone) : phone,
    spice,
    quantity,
    topic,
    orderNumber,
    message,
    source,
  };
}

async function resolveSettings(db: Awaited<ReturnType<typeof getDb>>): Promise<SiteIdentity> {
  try {
    const settings = await getSettingsCollection(db);
    const doc = await settings.findOne({ _id: "identity" });
    if (!doc) return SITE;
    const { _id: _ignoredId, updatedAt: _updatedAt, ...stored } = doc;
    void _ignoredId;
    void _updatedAt;
    return { ...SITE, ...stored };
  } catch {
    return SITE;
  }
}

async function generateReference(db: Awaited<ReturnType<typeof getDb>>): Promise<string> {
  const enquiries = await getEnquiriesCollection(db);
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const reference = `RV-${randomInt(100000, 1000000)}`;
    const exists = await enquiries.findOne({ reference }, { projection: { _id: 1 } });
    if (!exists) return reference;
  }
  return `RV-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

export type CreateEnquiryResult = {
  reference: string;
  emailStatus: EmailStatus;
};

export async function createEnquiry(input: unknown): Promise<CreateEnquiryResult> {
  const data = validateEnquiry(input);

  if (!isMongoConfigured()) {
    throw new EnquiryServiceError(
      "Our enquiry service is temporarily unavailable. Please WhatsApp or email us and we'll help right away.",
    );
  }

  let db: Awaited<ReturnType<typeof getDb>>;
  try {
    db = await getDb();
    await ensureDatabaseReady(db);
  } catch (error) {
    console.error("[enquiries] Database unavailable:", error);
    throw new EnquiryServiceError(
      "Our enquiry service is temporarily unavailable. Please WhatsApp or email us and we'll help right away.",
    );
  }

  const now = new Date();
  const reference = await generateReference(db);
  const enquiries = await getEnquiriesCollection(db);

  const record: EnquiryRecord = {
    id: randomUUID(),
    reference,
    name: data.name,
    email: data.email,
    phone: data.phone,
    spice: data.spice,
    quantity: data.quantity,
    topic: data.topic || undefined,
    orderNumber: data.orderNumber || undefined,
    message: data.message,
    source: data.source,
    status: "new",
    emailStatus: "skipped",
    createdAt: now,
    updatedAt: now,
  };

  try {
    await enquiries.insertOne(record);
  } catch (error) {
    console.error("[enquiries] Failed to save enquiry:", error);
    throw new EnquiryServiceError(
      "We couldn't save your enquiry just now. Please try again, or WhatsApp us directly.",
      500,
    );
  }

  let emailStatus: EmailStatus = "skipped";
  let emailError: string | undefined;
  try {
    const settings = await resolveSettings(db);
    const mailResult = await sendEnquiryEmails(record, settings);
    emailStatus = mailResult.status;
    emailError = mailResult.error;
  } catch (error) {
    emailStatus = "failed";
    emailError =
      error instanceof Error ? error.message.slice(0, 500) : "Email failed.";
  }

  if (emailStatus !== "skipped" || emailError) {
    try {
      await enquiries.updateOne(
        { id: record.id },
        {
          $set: {
            emailStatus,
            ...(emailError ? { emailError } : {}),
            updatedAt: new Date(),
          },
        },
      );
    } catch (error) {
      console.error("[enquiries] Could not update email status:", error);
    }
  }

  return { reference, emailStatus };
}
