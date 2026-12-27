import "server-only";

import nodemailer from "nodemailer";
import type { EmailStatus, EnquiryRecord } from "./db";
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
