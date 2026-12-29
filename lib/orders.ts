import "server-only";

import { randomInt, randomUUID } from "node:crypto";
import {
  ensureDatabaseReady,
  getDb,
  getEnquiriesCollection,
  getOrdersCollection,
  getSettingsCollection,
  isMongoConfigured,
  type EmailStatus,
  type EnquiryRecord,
  type OrderItem,
  type OrderRecord,
} from "./db";
import { getProducts } from "./content";
import { sendOrderEmails } from "./mail";
import { SITE, type SiteIdentity } from "./site-data";
import {
  formatIndianMobile,
  getEmailError,
  getIndianMobileError,
  normalizeIndianMobile,
} from "./validation";

const PINCODE_PATTERN = /^\d{6}$/;

export type OrderFieldErrors = Record<string, string>;

export class OrderValidationError extends Error {
  fieldErrors: OrderFieldErrors;
  constructor(fieldErrors: OrderFieldErrors) {
    super("Please check the highlighted fields and try again.");
    this.name = "OrderValidationError";
    this.fieldErrors = fieldErrors;
  }
}

export class OrderServiceError extends Error {
  status: number;
  constructor(message: string, status = 503) {
    super(message);
    this.name = "OrderServiceError";
    this.status = status;
  }
}

type ValidatedOrder = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  notes: string;
  paymentMethod: "cod";
  items: { productId: string; quantity: number }[];
};

function readText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function validateOrder(input: unknown): ValidatedOrder {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<
    string,
    unknown
  >;

  const name = readText(raw.name);
  const email = readText(raw.email).toLowerCase();
  const phone = readText(raw.phone);
  const address = readText(raw.address);
  const city = readText(raw.city);
  const state = readText(raw.state);
  const pincode = readText(raw.pincode);
  const notes = readText(raw.notes);
  const paymentMethod = readText(raw.paymentMethod) || "cod";

  const fieldErrors: OrderFieldErrors = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your name.";
  } else if (name.length > 120) {
    fieldErrors.name = "Please keep your name under 120 characters.";
  }

  const emailError = getEmailError(email);
  if (emailError) fieldErrors.email = emailError;

  const phoneError = getIndianMobileError(phone);
  if (phoneError) fieldErrors.phone = phoneError;
  const normalizedPhone = normalizeIndianMobile(phone);

  if (address.length < 5) {
    fieldErrors.address = "Please enter your full delivery address.";
  } else if (address.length > 300) {
    fieldErrors.address = "Please keep your address under 300 characters.";
  }

  if (city.length < 2) {
    fieldErrors.city = "Please enter your city.";
  } else if (city.length > 120) {
    fieldErrors.city = "Please keep the city under 120 characters.";
  }

  if (state.length < 2) {
    fieldErrors.state = "Please enter your state.";
  } else if (state.length > 120) {
    fieldErrors.state = "Please keep the state under 120 characters.";
  }

  if (!PINCODE_PATTERN.test(pincode)) {
    fieldErrors.pincode = "Please enter a valid 6-digit PIN code.";
  }

  if (notes.length > 600) {
    fieldErrors.notes = "Please keep notes under 600 characters.";
  }

  if (paymentMethod !== "cod") {
    fieldErrors.paymentMethod =
      "Only Cash on Delivery is available right now. UPI and card payments are coming soon.";
  }

  const rawItems = Array.isArray(raw.items) ? raw.items : [];
  const merged = new Map<string, number>();
  if (rawItems.length === 0) {
    fieldErrors.items = "Your cart is empty. Add products before placing an order.";
  } else if (rawItems.length > 100) {
    fieldErrors.items = "Please place a smaller order or contact us on WhatsApp.";
  } else {
    for (const entry of rawItems) {
      const item = (typeof entry === "object" && entry !== null ? entry : {}) as {
        productId?: unknown;
        quantity?: unknown;
      };
      const productId = readText(item.productId);
      const quantity =
        typeof item.quantity === "number" && Number.isFinite(item.quantity)
          ? Math.floor(item.quantity)
          : NaN;
      if (!productId || !Number.isFinite(quantity) || quantity < 1 || quantity > 99) {
        fieldErrors.items = "Some cart items are invalid. Please refresh and try again.";
        break;
      }
      merged.set(productId, (merged.get(productId) ?? 0) + quantity);
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    throw new OrderValidationError(fieldErrors);
  }

  return {
    name,
    email,
    phone: normalizedPhone ? formatIndianMobile(normalizedPhone) : phone,
    address,
    city,
    state,
    pincode,
    notes,
    paymentMethod: "cod",
    items: Array.from(merged.entries()).map(([productId, quantity]) => ({
      productId,
      quantity,
    })),
  };
}

async function resolveSettings(
  db: Awaited<ReturnType<typeof getDb>>,
): Promise<SiteIdentity> {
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

async function generateOrderNumber(
  db: Awaited<ReturnType<typeof getDb>>,
): Promise<string> {
  const orders = await getOrdersCollection(db);
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const orderNumber = `RV-ORD-${randomInt(100000, 1000000)}`;
    const exists = await orders.findOne(
      { orderNumber },
      { projection: { _id: 1 } },
    );
    if (!exists) return orderNumber;
  }
  return `RV-ORD-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

async function generateEnquiryReference(
  db: Awaited<ReturnType<typeof getDb>>,
): Promise<string> {
  const enquiries = await getEnquiriesCollection(db);
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const reference = `RV-${randomInt(100000, 1000000)}`;
    const exists = await enquiries.findOne(
      { reference },
      { projection: { _id: 1 } },
    );
    if (!exists) return reference;
  }
  return `RV-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

function formatInr(value: number): string {
  return `\u20b9${value.toLocaleString("en-IN")}`;
}

export type CreateOrderResult = {
  orderNumber: string;
  reference: string;
  total: number;
  itemCount: number;
  emailStatus: EmailStatus;
};

export async function createOrder(input: unknown): Promise<CreateOrderResult> {
  const data = validateOrder(input);

  if (!isMongoConfigured()) {
    throw new OrderServiceError(
      "Our order service is temporarily unavailable. Please WhatsApp or email us and we'll help right away.",
    );
  }

  let db: Awaited<ReturnType<typeof getDb>>;
  try {
    db = await getDb();
    await ensureDatabaseReady(db);
  } catch (error) {
    console.error("[orders] Database unavailable:", error);
    throw new OrderServiceError(
      "Our order service is temporarily unavailable. Please WhatsApp or email us and we'll help right away.",
    );
  }

  const products = await getProducts();
  const productMap = new Map(products.map((product) => [product.id, product]));
  const items: OrderItem[] = [];

  for (const entry of data.items) {
    const product = productMap.get(entry.productId);
    if (!product) {
      throw new OrderValidationError({
        items:
          "One or more products in your cart are no longer available. Please refresh your cart and try again.",
      });
    }
    const price = typeof product.price === "number" ? product.price : null;
    items.push({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      weight: product.weight,
      image: product.image,
      price,
      quantity: entry.quantity,
      lineTotal: price !== null ? price * entry.quantity : null,
    });
  }

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + (item.lineTotal ?? 0), 0);
  const total = subtotal;
  const now = new Date();

  const orders = await getOrdersCollection(db);
  const enquiries = await getEnquiriesCollection(db);
  const orderNumber = await generateOrderNumber(db);
  const reference = await generateEnquiryReference(db);

  const orderRecord: OrderRecord = {
    id: randomUUID(),
    orderNumber,
    name: data.name,
    email: data.email,
    phone: data.phone,
    address: data.address,
    city: data.city,
    state: data.state,
    pincode: data.pincode,
    ...(data.notes ? { notes: data.notes } : {}),
    items,
    itemCount,
    subtotal,
    total,
    paymentMethod: "cod",
    paymentStatus: "cod-pending",
    status: "new",
    enquiryReference: reference,
    emailStatus: "skipped",
    createdAt: now,
    updatedAt: now,
  };

  const itemLines = items.map((item, index) => {
    const line =
      item.lineTotal !== null ? formatInr(item.lineTotal) : "Price on request";
    return `${index + 1}. ${item.name} (${item.weight}) x ${item.quantity} - ${line}`;
  });

  const enquiryMessage = [
    `Order placed at checkout: ${orderNumber}`,
    `Payment method: Cash on Delivery`,
    "",
    "Items:",
    ...itemLines,
    "",
    `Total: ${formatInr(total)} (${itemCount} ${itemCount === 1 ? "pack" : "packs"})`,
    "",
    `Delivery address: ${data.address}, ${data.city}, ${data.state} - ${data.pincode}`,
    ...(data.notes ? ["", `Notes: ${data.notes}`] : []),
  ]
    .join("\n")
    .slice(0, 4000);

  const firstItem = items[0];
  const enquiryRecord: EnquiryRecord = {
    id: randomUUID(),
    reference,
    name: data.name,
    email: data.email,
    phone: data.phone,
    spice: `${firstItem?.name ?? "Order"}${items.length > 1 ? ` +${items.length - 1} more` : ""}`.slice(0, 160),
    quantity: `${itemCount} ${itemCount === 1 ? "pack" : "packs"}`,
    topic: "Checkout order",
    orderNumber,
    message: enquiryMessage,
    source: "order",
    status: "new",
    emailStatus: "skipped",
    createdAt: now,
    updatedAt: now,
  };

  let orderInserted = false;
  try {
    await orders.insertOne(orderRecord);
    orderInserted = true;
    await enquiries.insertOne(enquiryRecord);
  } catch (error) {
    if (orderInserted) {
      try {
        await orders.deleteOne({ id: orderRecord.id });
      } catch (rollbackError) {
        console.error("[orders] Failed to roll back order:", rollbackError);
      }
    }
    console.error("[orders] Failed to save order:", error);
    throw new OrderServiceError(
      "We couldn't save your order just now. Please try again, or WhatsApp us directly.",
      500,
    );
  }

  let emailStatus: EmailStatus = "skipped";
  let emailError: string | undefined;
  try {
    const settings = await resolveSettings(db);
    const mailResult = await sendOrderEmails(orderRecord, settings);
    emailStatus = mailResult.status;
    emailError = mailResult.error;
  } catch (error) {
    emailStatus = "failed";
    emailError =
      error instanceof Error ? error.message.slice(0, 500) : "Email failed.";
  }

  if (emailStatus !== "skipped" || emailError) {
    const emailUpdate = {
      emailStatus,
      ...(emailError ? { emailError } : {}),
      updatedAt: new Date(),
    };
    try {
      await Promise.all([
        orders.updateOne({ id: orderRecord.id }, { $set: emailUpdate }),
        enquiries.updateOne({ id: enquiryRecord.id }, { $set: emailUpdate }),
      ]);
    } catch (error) {
      console.error("[orders] Could not update email status:", error);
    }
  }

  return { orderNumber, reference, total, itemCount, emailStatus };
}
