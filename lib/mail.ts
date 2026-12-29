import "server-only";

import nodemailer from "nodemailer";
import type { EmailStatus, EnquiryRecord, OrderRecord } from "./db";
import { getContactEmails, type SiteIdentity } from "./site-data";

type EnquiryEmailData = Pick<
  EnquiryRecord,
  | "reference"
  | "name"
  | "email"
  | "phone"
  | "spice"
  | "quantity"
  | "topic"
  | "orderNumber"
  | "message"
  | "source"
>;

type MailConfig = {
  host: string;
  port: number;
  secure: boolean;
  user?: string;
  pass?: string;
  from: string;
};

function readMailConfig(): MailConfig | null {
  const host = process.env.SMTP_HOST?.trim();
  if (!host) return null;

  const rawPort = process.env.SMTP_PORT?.trim();
  const parsedPort = rawPort ? Number(rawPort) : 587;
  const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 587;

  const rawSecure = process.env.SMTP_SECURE?.trim().toLowerCase();
  const secure =
    rawSecure === "true" || rawSecure === "1"
      ? true
      : rawSecure === "false" || rawSecure === "0"
        ? false
        : port === 465;

  const user = process.env.SMTP_USER?.trim() || undefined;
  const pass = process.env.SMTP_PASS || undefined;
  const from =
    process.env.MAIL_FROM?.trim() ||
    (user ? `Rasvira Website <${user}>` : "Rasvira Website <no-reply@rasviramasale.in>");

  return { host, port, secure, user, pass, from };
}

export function isMailConfigured(): boolean {
  return readMailConfig() !== null;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function cleanSingleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function resolveRecipient(settings: SiteIdentity): string | null {
  const override = process.env.ENQUIRY_NOTIFICATION_EMAIL?.trim();
  if (override) return override;
  const primary = settings.enquiryEmail?.trim() || settings.email?.trim();
  if (!primary) return null;
  return getContactEmails(primary).join(", ");
}

function buildAdminHtml(
  enquiry: EnquiryEmailData,
  settings: SiteIdentity,
  isContactSource: boolean,
): string {
  const rows: [string, string][] = [
    ["Reference", enquiry.reference],
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone],
  ];
  if (isContactSource) {
    if (enquiry.topic) rows.push(["Topic", enquiry.topic]);
    if (enquiry.orderNumber) rows.push(["Order number", enquiry.orderNumber]);
  } else {
    if (enquiry.spice) rows.push(["Spice / product", enquiry.spice]);
    if (enquiry.quantity) rows.push(["Quantity", enquiry.quantity]);
  }
  rows.push(["Source", enquiry.source || (isContactSource ? "contact" : "website")]);
  rows.push(["Received", new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST"]);

  const tableRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #eee5d6;color:#6b5f52;font-size:12px;font-family:Arial,sans-serif;letter-spacing:.03em;white-space:nowrap;vertical-align:top;width:160px;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #eee5d6;color:#1f2937;font-size:14px;font-family:Arial,sans-serif;font-weight:600;vertical-align:top;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join("");

  const interest = isContactSource ? enquiry.topic || "General enquiry" : enquiry.spice || "Bulk spices";
  const preheader = `New enquiry ${enquiry.reference} from ${cleanSingleLine(enquiry.name)} for ${cleanSingleLine(interest)}.`;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>New enquiry ${escapeHtml(enquiry.reference)}</title>
  </head>
  <body style="margin:0;padding:0;background:#f4eee3;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(preheader)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4eee3;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:680px;background:#ffffff;border:1px solid #e6dcc8;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:28px 30px;background:#143d2e;background-image:linear-gradient(135deg,#143d2e 0%,#1f5a43 100%);">
                <p style="margin:0 0 8px;font-family:Arial,sans-serif;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#f0c36a;">${escapeHtml(settings.name)} Website</p>
                <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:28px;line-height:1.2;color:#fffaf2;font-weight:700;">New Enquiry Received</h1>
                <p style="margin:10px 0 0;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#dbe8df;">A customer has submitted an enquiry from the website. Details are below.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:22px 30px 8px;">
                <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 18px;">
                  <tr>
                    <td style="background:#fff8ea;border:1px solid #f0d9a8;border-radius:999px;padding:8px 14px;font-family:Arial,sans-serif;font-size:12px;color:#7a4a12;">
                      <strong style="color:#5a360d;">Reference:</strong> ${escapeHtml(enquiry.reference)}
                    </td>
                  </tr>
                </table>

                <h2 style="margin:0 0 12px;font-family:Arial,sans-serif;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#6b5f52;">Customer details</h2>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #eee5d6;border-radius:12px;border-collapse:separate;overflow:hidden;">
                  ${tableRows}
                </table>

                <h2 style="margin:22px 0 10px;font-family:Arial,sans-serif;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#6b5f52;">Message</h2>
                <div style="padding:18px 18px;background:#fbf7ef;border:1px solid #efe3cc;border-left:4px solid #d98a2b;border-radius:10px;">
                  <p style="margin:0;font-family:Arial,sans-serif;font-size:15px;line-height:1.75;color:#24312b;white-space:pre-line;">${escapeHtml(enquiry.message)}</p>
                </div>

                <table role="presentation" cellpadding="0" cellspacing="0" style="margin:22px 0 8px;">
                  <tr>
                    <td style="border-radius:10px;background:#143d2e;">
                      <a href="mailto:${escapeHtml(enquiry.email)}?subject=${encodeURIComponent(`Re: Your enquiry ${enquiry.reference} - ${settings.name}`).replace(/"/g, '&quot;')}" style="display:inline-block;padding:13px 20px;font-family:Arial,sans-serif;font-size:14px;font-weight:700;color:#fffaf2;text-decoration:none;">Reply to customer</a>
                    </td>
                    <td style="padding-left:12px;">
                      <a href="tel:${escapeHtml(enquiry.phone.replace(/[^\d+]/g, ""))}" style="font-family:Arial,sans-serif;font-size:14px;color:#143d2e;font-weight:700;text-decoration:underline;">Call ${escapeHtml(enquiry.phone)}</a>
                    </td>
                  </tr>
                </table>

                <p style="margin:16px 0 0;font-family:Arial,sans-serif;font-size:12px;line-height:1.7;color:#6b7280;">
                  You can also reply directly to this email. The customer's email address is set as reply-to.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 30px;background:#faf7f1;border-top:1px solid #ece3d2;">
                <p style="margin:0;font-family:Arial,sans-serif;font-size:12px;line-height:1.7;color:#6b7280;">
                  <strong style="color:#3f4a45;">${escapeHtml(settings.name)}</strong> · ${escapeHtml(settings.tagline)}<br/>
                  ${escapeHtml(settings.addressLines.join(", "))}<br/>
                  ${escapeHtml(settings.phoneDisplay)} · ${escapeHtml(settings.email)}
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`; 
}

function buildAdminText(
  enquiry: EnquiryEmailData,
  isContactSource: boolean,
): string {
  const lines = [
    `New bulk enquiry · ${enquiry.reference}`,
    "",
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone}`,
  ];
  if (isContactSource) {
    if (enquiry.topic) lines.push(`Topic: ${enquiry.topic}`);
    if (enquiry.orderNumber) lines.push(`Order number: ${enquiry.orderNumber}`);
  } else {
    if (enquiry.spice) lines.push(`Spice / product: ${enquiry.spice}`);
    if (enquiry.quantity) lines.push(`Quantity: ${enquiry.quantity}`);
  }
  lines.push("", "Message:", enquiry.message, "", "— Sent from the Rasvira website");
  return lines.join("\n");
}

function buildCustomerHtml(
  enquiry: EnquiryEmailData,
  settings: SiteIdentity,
  isContactSource: boolean,
): string {
  const interest = isContactSource
    ? enquiry.topic || "your message"
    : enquiry.spice || "Rasvira spices";

  return `
  <div style="margin:0;padding:24px;background:#f6f1e7;font-family:Georgia,'Times New Roman',serif;">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e5ddcc;border-radius:14px;overflow:hidden;">
      <div style="padding:22px 26px;background:#143d2e;color:#f8f1e2;">
        <p style="margin:0 0 6px;font-family:Arial,sans-serif;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#f0a02a;">${escapeHtml(
          settings.name,
        )} · ${escapeHtml(settings.tagline)}</p>
        <h1 style="margin:0;font-size:24px;line-height:1.25;color:#ffffff;">Thank you, ${escapeHtml(
          enquiry.name.split(/\s+/)[0],
        )}. We&rsquo;ve got your enquiry.</h1>
      </div>
      <div style="padding:24px 26px;color:#1f2937;font-size:15px;line-height:1.65;">
        <p style="margin:0 0 14px;">Your reference is <strong style="color:#143d2e;">${escapeHtml(
          enquiry.reference,
        )}</strong>. Our wholesale desk will reply within one working day with bulk rates, pack sizes and availability for <strong>${escapeHtml(
          cleanSingleLine(interest),
        )}</strong>.</p>
        <p style="margin:0 0 14px;">Need us sooner? WhatsApp or call <a href="${escapeHtml(
          settings.phoneHref,
        )}" style="color:#143d2e;font-weight:700;">${escapeHtml(settings.phoneDisplay)}</a> and mention your reference.</p>
        <p style="margin:0;padding-top:14px;border-top:1px solid #e8e0d0;font-family:Arial,sans-serif;font-size:12px;color:#6b7280;">${escapeHtml(
          settings.addressLines.join(", "),
        )}<br/>${escapeHtml(settings.careHours)}</p>
      </div>
    </div>
  </div>`;
}

/**
 * Sends the admin notification (and a short customer acknowledgement when the
 * customer supplied an email). Never throws — returns the resulting email
 * status so the enquiry record can be updated.
 */
export async function sendEnquiryEmails(
  enquiry: EnquiryEmailData,
  settings: SiteIdentity,
): Promise<{ status: EmailStatus; error?: string }> {
  const config = readMailConfig();
  if (!config) return { status: "skipped" };

  const recipient = resolveRecipient(settings);
  if (!recipient) return { status: "skipped" };

  const isContactSource = enquiry.source === "contact";

  try {
    const transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth:
        config.user && config.pass
          ? { user: config.user, pass: config.pass }
          : undefined,
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 12000,
    });

    const interest = isContactSource
      ? enquiry.topic || "General enquiry"
      : enquiry.spice || "Bulk spices";

    await transporter.sendMail({
      from: config.from,
      to: recipient,
      replyTo: {
        name: cleanSingleLine(enquiry.name),
        address: enquiry.email,
      },
      subject: `New bulk enquiry ${enquiry.reference} — ${cleanSingleLine(
        enquiry.name,
      )} · ${cleanSingleLine(interest)}`,
      text: buildAdminText(enquiry, isContactSource),
      html: buildAdminHtml(enquiry, settings, isContactSource),
    });

    // The acknowledgement is a courtesy — a failure here should not mark the
    // desk notification as undelivered.
    try {
      await transporter.sendMail({
        from: config.from,
        to: enquiry.email,
        subject: `We received your enquiry · ${enquiry.reference} · ${settings.name}`,
        text: [
          `Hello ${enquiry.name.split(/\s+/)[0]},`,
          "",
          `Thank you for writing to ${settings.name}. We have received your enquiry (${enquiry.reference}) and our wholesale desk will reply within one working day.`,
          "",
          `Need us sooner? Call or WhatsApp ${settings.phoneDisplay}.`,
          "",
          settings.addressLines.join(", "),
        ].join("\n"),
        html: buildCustomerHtml(enquiry, settings, isContactSource),
      });
    } catch (ackError) {
      console.warn("[mail] Customer acknowledgement failed:", ackError);
    }

    return { status: "sent" };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown email transport error.";
    console.error("[mail] Failed to send enquiry notification:", message);
    return { status: "failed", error: message.slice(0, 500) };
  }
}

/* ------------------------------- Orders ---------------------------------- */

type OrderEmailData = Pick<
  OrderRecord,
  | "orderNumber"
  | "enquiryReference"
  | "name"
  | "email"
  | "phone"
  | "address"
  | "city"
  | "state"
  | "pincode"
  | "notes"
  | "items"
  | "itemCount"
  | "subtotal"
  | "total"
  | "paymentMethod"
  | "createdAt"
>;

function formatInr(value: number): string {
  return `\u20b9${value.toLocaleString("en-IN")}`;
}

function formatOrderDate(value: Date | string): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return `${date.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST`;
}

function orderItemLine(item: OrderEmailData["items"][number]): string {
  const price = item.lineTotal !== null ? formatInr(item.lineTotal) : "Price on request";
  return `${item.name} (${item.weight}) \u00d7 ${item.quantity} \u2014 ${price}`;
}

function buildOrderAdminText(order: OrderEmailData): string {
  const lines = [
    `New order ${order.orderNumber} (Cash on Delivery)`,
    order.enquiryReference ? `Linked enquiry: ${order.enquiryReference}` : "",
    "",
    `Name: ${order.name}`,
    `Email: ${order.email}`,
    `Phone: ${order.phone}`,
    `Ship to: ${order.address}, ${order.city}, ${order.state} - ${order.pincode}`,
    "",
    "Items:",
    ...order.items.map((item, index) => `${index + 1}. ${orderItemLine(item)}`),
    "",
    `Total: ${formatInr(order.total)}`,
    `Payment: Cash on Delivery`,
    order.notes ? `Notes: ${order.notes}` : "",
    "",
    `Placed: ${formatOrderDate(order.createdAt)}`,
    "",
    "\u2014 Sent from the Rasvira website",
  ];
  return lines.filter((line, index) => line !== "" || lines[index - 1] !== "").join("\n");
}

function buildOrderAdminHtml(
  order: OrderEmailData,
  settings: SiteIdentity,
): string {
  const detailRows: [string, string][] = [
    ["Order number", order.orderNumber],
    ...(order.enquiryReference ? [["Enquiry ref", order.enquiryReference] as [string, string]] : []),
    ["Name", order.name],
    ["Email", order.email],
    ["Phone", order.phone],
    ["Payment", "Cash on Delivery"],
    ["Placed", formatOrderDate(order.createdAt)],
  ];

  const detailRowsHtml = detailRows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:9px 14px;border-bottom:1px solid #eee5d6;color:#6b5f52;font-size:12px;font-family:Arial,sans-serif;letter-spacing:.03em;white-space:nowrap;vertical-align:top;width:150px;">${escapeHtml(label)}</td>
          <td style="padding:9px 14px;border-bottom:1px solid #eee5d6;color:#1f2937;font-size:14px;font-family:Arial,sans-serif;font-weight:600;vertical-align:top;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join("");

  const itemRowsHtml = order.items
    .map(
      (item) => `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #eee5d6;color:#1f2937;font-size:13px;font-family:Arial,sans-serif;font-weight:600;">${escapeHtml(item.name)}<br/><span style="color:#6b5f52;font-size:11px;font-weight:400;">${escapeHtml(item.weight)}</span></td>
          <td style="padding:10px 12px;border-bottom:1px solid #eee5d6;color:#1f2937;font-size:13px;font-family:Arial,sans-serif;text-align:center;">${item.quantity}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #eee5d6;color:#1f2937;font-size:13px;font-family:Arial,sans-serif;text-align:right;font-weight:700;white-space:nowrap;">${escapeHtml(
            item.lineTotal !== null ? formatInr(item.lineTotal) : "Price on request",
          )}</td>
        </tr>`,
    )
    .join("");

  const preheader = `New COD order ${order.orderNumber} from ${cleanSingleLine(order.name)} \u2014 ${formatInr(order.total)}.`;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>New order ${escapeHtml(order.orderNumber)}</title>
  </head>
  <body style="margin:0;padding:0;background:#f4eee3;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(preheader)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4eee3;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:680px;background:#ffffff;border:1px solid #e6dcc8;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:28px 30px;background:#143d2e;background-image:linear-gradient(135deg,#143d2e 0%,#1f5a43 100%);">
                <p style="margin:0 0 8px;font-family:Arial,sans-serif;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#f0c36a;">${escapeHtml(settings.name)} \u00b7 Website checkout</p>
                <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:28px;line-height:1.2;color:#fffaf2;font-weight:700;">New Order Received</h1>
                <p style="margin:10px 0 0;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#dbe8df;">A customer has placed a Cash on Delivery order on the website.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:22px 30px 26px;">
                <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 18px;">
                  <tr>
                    <td style="background:#fff8ea;border:1px solid #f0d9a8;border-radius:999px;padding:8px 14px;font-family:Arial,sans-serif;font-size:12px;color:#7a4a12;">
                      <strong style="color:#5a360d;">Order:</strong> ${escapeHtml(order.orderNumber)} \u00b7 <strong style="color:#5a360d;">Total:</strong> ${escapeHtml(formatInr(order.total))}
                    </td>
                  </tr>
                </table>

                <h2 style="margin:0 0 12px;font-family:Arial,sans-serif;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#6b5f52;">Customer details</h2>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #eee5d6;border-radius:12px;border-collapse:separate;overflow:hidden;margin-bottom:20px;">
                  ${detailRowsHtml}
                </table>

                <h2 style="margin:0 0 10px;font-family:Arial,sans-serif;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#6b5f52;">Shipping address</h2>
                <div style="padding:14px 16px;background:#fbf7ef;border:1px solid #efe3cc;border-radius:10px;margin-bottom:20px;">
                  <p style="margin:0;font-family:Arial,sans-serif;font-size:14px;line-height:1.65;color:#24312b;white-space:pre-line;">${escapeHtml(
                    `${order.address}\n${order.city}, ${order.state} - ${order.pincode}`,
                  )}</p>
                  ${order.notes ? `<p style="margin:10px 0 0;font-family:Arial,sans-serif;font-size:12px;line-height:1.6;color:#6b5f52;"><strong>Notes:</strong> ${escapeHtml(order.notes)}</p>` : ""}
                </div>

                <h2 style="margin:0 0 10px;font-family:Arial,sans-serif;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#6b5f52;">Items (${order.itemCount} ${order.itemCount === 1 ? "pack" : "packs"})</h2>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #eee5d6;border-radius:12px;border-collapse:separate;overflow:hidden;">
                  <tr style="background:#faf7f1;">
                    <td style="padding:8px 12px;color:#6b5f52;font-size:11px;font-family:Arial,sans-serif;text-transform:uppercase;letter-spacing:.06em;">Product</td>
                    <td style="padding:8px 12px;color:#6b5f52;font-size:11px;font-family:Arial,sans-serif;text-transform:uppercase;letter-spacing:.06em;text-align:center;">Qty</td>
                    <td style="padding:8px 12px;color:#6b5f52;font-size:11px;font-family:Arial,sans-serif;text-transform:uppercase;letter-spacing:.06em;text-align:right;">Total</td>
                  </tr>
                  ${itemRowsHtml}
                  <tr>
                    <td colspan="2" style="padding:12px;font-family:Arial,sans-serif;font-size:13px;color:#1f2937;font-weight:700;text-align:right;">Order total</td>
                    <td style="padding:12px;font-family:Arial,sans-serif;font-size:15px;color:#143d2e;font-weight:800;text-align:right;white-space:nowrap;">${escapeHtml(formatInr(order.total))}</td>
                  </tr>
                </table>

                <table role="presentation" cellpadding="0" cellspacing="0" style="margin:22px 0 8px;">
                  <tr>
                    <td style="border-radius:10px;background:#143d2e;">
                      <a href="mailto:${escapeHtml(order.email)}?subject=${encodeURIComponent(`Re: Your order ${order.orderNumber} - ${settings.name}`).replace(/"/g, '&quot;')}" style="display:inline-block;padding:13px 20px;font-family:Arial,sans-serif;font-size:14px;font-weight:700;color:#fffaf2;text-decoration:none;">Reply to customer</a>
                    </td>
                    <td style="padding-left:12px;">
                      <a href="tel:${escapeHtml(order.phone.replace(/[^\d+]/g, ""))}" style="font-family:Arial,sans-serif;font-size:14px;color:#143d2e;font-weight:700;text-decoration:underline;">Call ${escapeHtml(order.phone)}</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 30px;background:#faf7f1;border-top:1px solid #ece3d2;">
                <p style="margin:0;font-family:Arial,sans-serif;font-size:12px;line-height:1.7;color:#6b7280;">
                  <strong style="color:#3f4a45;">${escapeHtml(settings.name)}</strong> \u00b7 ${escapeHtml(settings.tagline)}<br/>
                  ${escapeHtml(settings.addressLines.join(", "))}<br/>
                  ${escapeHtml(settings.phoneDisplay)} \u00b7 ${escapeHtml(settings.email)}
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildOrderCustomerText(order: OrderEmailData, settings: SiteIdentity): string {
  return [
    `Hello ${order.name.split(/\s+/)[0] || "there"},`,
    "",
    `Thank you for your order at ${settings.name}. Your order is confirmed.`,
    `Order number: ${order.orderNumber}`,
    "",
    "Items:",
    ...order.items.map((item, index) => `${index + 1}. ${orderItemLine(item)}`),
    "",
    `Total: ${formatInr(order.total)}`,
    "Payment: Cash on Delivery",
    "",
    `Delivery address: ${order.address}, ${order.city}, ${order.state} - ${order.pincode}`,
    "",
    "Our team will call or email you to confirm dispatch and delivery. Please keep the exact amount ready when your order arrives.",
    "",
    `Need help? Call or WhatsApp ${settings.phoneDisplay}.`,
    "",
    settings.addressLines.join(", "),
  ].join("\n");
}

function buildOrderCustomerHtml(order: OrderEmailData, settings: SiteIdentity): string {
  const itemRows = order.items
    .map(
      (item) => `
        <tr>
          <td style="padding:9px 0;border-bottom:1px solid #e8e0d0;font-family:Arial,sans-serif;font-size:14px;color:#1f2937;">${escapeHtml(item.name)} <span style="color:#6b7280;font-size:12px;">(${escapeHtml(item.weight)}) \u00d7 ${item.quantity}</span></td>
          <td style="padding:9px 0;border-bottom:1px solid #e8e0d0;font-family:Arial,sans-serif;font-size:14px;color:#143d2e;font-weight:700;text-align:right;white-space:nowrap;">${escapeHtml(
            item.lineTotal !== null ? formatInr(item.lineTotal) : "Price on request",
          )}</td>
        </tr>`,
    )
    .join("");

  return `
  <div style="margin:0;padding:24px;background:#f6f1e7;font-family:Georgia,'Times New Roman',serif;">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e5ddcc;border-radius:14px;overflow:hidden;">
      <div style="padding:22px 26px;background:#143d2e;color:#f8f1e2;">
        <p style="margin:0 0 6px;font-family:Arial,sans-serif;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#f0a02a;">${escapeHtml(settings.name)} \u00b7 Order confirmed</p>
        <h1 style="margin:0;font-size:24px;line-height:1.25;color:#ffffff;">Thank you, ${escapeHtml(order.name.split(/\s+/)[0] || "there")}.</h1>
      </div>
      <div style="padding:24px 26px;color:#1f2937;font-size:15px;line-height:1.65;">
        <p style="margin:0 0 14px;">We have received your order <strong style="color:#143d2e;">${escapeHtml(order.orderNumber)}</strong> and our team will call or email you to confirm delivery.</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 14px;">
          ${itemRows}
          <tr>
            <td style="padding:12px 0 0;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#1f2937;">Total \u00b7 Cash on Delivery</td>
            <td style="padding:12px 0 0;font-family:Arial,sans-serif;font-size:16px;font-weight:800;color:#143d2e;text-align:right;">${escapeHtml(formatInr(order.total))}</td>
          </tr>
        </table>
        <p style="margin:0 0 14px;font-family:Arial,sans-serif;font-size:13px;line-height:1.65;color:#4b5563;"><strong>Delivery address:</strong><br/>${escapeHtml(order.address)}, ${escapeHtml(order.city)}, ${escapeHtml(order.state)} - ${escapeHtml(order.pincode)}</p>
        <p style="margin:0 0 14px;font-family:Arial,sans-serif;font-size:13px;line-height:1.65;color:#4b5563;">Please keep <strong>${escapeHtml(formatInr(order.total))}</strong> ready in cash when your order arrives.</p>
        <p style="margin:0;padding-top:14px;border-top:1px solid #e8e0d0;font-family:Arial,sans-serif;font-size:12px;color:#6b7280;">Need help? Call or WhatsApp <a href="${escapeHtml(settings.phoneHref)}" style="color:#143d2e;font-weight:700;">${escapeHtml(settings.phoneDisplay)}</a>.<br/>${escapeHtml(settings.addressLines.join(", "))}</p>
      </div>
    </div>
  </div>`;
}

/**
 * Sends the admin order notification and a customer confirmation email.
 * Never throws — returns the resulting email status.
 */
export async function sendOrderEmails(
  order: OrderEmailData,
  settings: SiteIdentity,
): Promise<{ status: EmailStatus; error?: string }> {
  const config = readMailConfig();
  if (!config) return { status: "skipped" };

  const recipient = resolveRecipient(settings);
  if (!recipient) return { status: "skipped" };

  try {
    const transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth:
        config.user && config.pass
          ? { user: config.user, pass: config.pass }
          : undefined,
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 12000,
    });

    await transporter.sendMail({
      from: config.from,
      to: recipient,
      replyTo: {
        name: cleanSingleLine(order.name),
        address: order.email,
      },
      subject: `New COD order ${order.orderNumber} \u2014 ${cleanSingleLine(order.name)} \u00b7 ${formatInr(order.total)}`,
      text: buildOrderAdminText(order),
      html: buildOrderAdminHtml(order, settings),
    });

    try {
      await transporter.sendMail({
        from: config.from,
        to: order.email,
        subject: `Order confirmed \u00b7 ${order.orderNumber} \u00b7 ${settings.name}`,
        text: buildOrderCustomerText(order, settings),
        html: buildOrderCustomerHtml(order, settings),
      });
    } catch (customerError) {
      console.warn("[mail] Customer order confirmation failed:", customerError);
    }

    return { status: "sent" };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown email transport error.";
    console.error("[mail] Failed to send order notification:", message);
    return { status: "failed", error: message.slice(0, 500) };
  }
}
