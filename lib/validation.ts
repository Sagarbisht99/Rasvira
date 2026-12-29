export const INDIAN_MOBILE_ERROR =
  "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.";

export const EMAIL_ERROR = "Enter a valid email address.";

export const DISPOSABLE_EMAIL_ERROR =
  "Please use a real email address. Temporary or disposable emails are not allowed.";

const INDIAN_MOBILE_PATTERN = /^[6-9]\d{9}$/;
const PHONE_INPUT_PATTERN = /^[+\d\s().-]+$/;

const EMAIL_LOCAL_PATTERN = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i;
const DOMAIN_LABEL_PATTERN = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
const TLD_PATTERN = /^[a-z]{2,24}$/i;

const DISPOSABLE_EMAIL_DOMAINS = new Set([
  "10minutemail.com",
  "1secmail.com",
  "1secmail.net",
  "1secmail.org",
  "33mail.com",
  "burnermail.io",
  "discard.email",
  "disposableemailaddresses.com",
  "dispostable.com",
  "emailondeck.com",
  "fakeinbox.com",
  "getairmail.com",
  "getnada.com",
  "grr.la",
  "guerrillamail.com",
  "guerrillamail.net",
  "guerrillamailblock.com",
  "mail-temp.com",
  "mailcatch.com",
  "maildrop.cc",
  "mailinator.com",
  "mailnesia.com",
  "mintemail.com",
  "mohmal.com",
  "mytemp.email",
  "nada.email",
  "pokemail.net",
  "sharklasers.com",
  "spam4.me",
  "spamgourmet.com",
  "temp-mail.org",
  "tempinbox.com",
  "tempmail.com",
  "tempr.email",
  "throwawaymail.com",
  "tmpmail.net",
  "tmpmail.org",
  "trash-mail.com",
  "trashmail.com",
  "trashmail.net",
  "yopmail.com",
]);

const PLACEHOLDER_EMAIL_DOMAINS = new Set([
  "example.com",
  "example.net",
  "example.org",
  "example.in",
  "test.com",
  "test.in",
  "test.org",
  "localhost",
  "domain.com",
  "yourdomain.com",
  "website.com",
]);

const PLACEHOLDER_EMAIL_LOCAL_PATTERN =
  /^(?:test|testing|tester|demo|sample|fake|dummy|abc|abcd|xyz|asdf|qwerty|user|username|noemail|temp|temporary|placeholder|name)[._-]?\d*$/i;

function isObviousFakeEmailLocal(local: string): boolean {
  const base = local.split("+")[0];
  if (PLACEHOLDER_EMAIL_LOCAL_PATTERN.test(base)) return true;
  // Repeated single character: aaaa, 111111, etc.
  if (/^(.)\1{3,}$/.test(base)) return true;
  // Repeated block: abcabcabc, 123123123, etc.
  if (base.length >= 6 && /^(.{1,5})\1{2,}$/.test(base)) return true;
  return false;
}

function isObviousFakeIndianMobile(tenDigits: string): boolean {
  // All same digits: 9999999999, 8888888888, etc.
  if (/^(\d)\1{9}$/.test(tenDigits)) return true;

  // Same 5-digit block repeated twice: 9876598765, 9123491234, etc.
  if (/^(\d{5})\1$/.test(tenDigits)) return true;

  // Alternating two digits: 9898989898, 9090909090, etc.
  if (/^(\d)(\d)\1\2\1\2\1\2\1\2$/.test(tenDigits)) return true;

  // Any single digit repeated 8 or more times.
  const counts = new Map<string, number>();
  for (const digit of tenDigits) {
    const next = (counts.get(digit) ?? 0) + 1;
    if (next >= 8) return true;
    counts.set(digit, next);
  }

  // Ascending/descending consecutive sequences: 9876543210, 6789012345, etc.
  const firstDiff =
    (Number(tenDigits[1]) - Number(tenDigits[0]) + 10) % 10;
  if (firstDiff === 1 || firstDiff === 9) {
    let sequential = true;
    for (let index = 0; index < tenDigits.length - 1; index += 1) {
      const diff =
        (Number(tenDigits[index + 1]) - Number(tenDigits[index]) + 10) % 10;
      if (diff !== firstDiff) {
        sequential = false;
        break;
      }
    }
    if (sequential) return true;
  }

  return false;
}

/**
 * Accepts common Indian mobile formats: 9876543210, 09876543210,
 * +91 98765 43210, +91-98765-43210. Returns the 10-digit number or null.
 */
export function normalizeIndianMobile(value: string): string | null {
  const raw = value.trim();
  if (!raw || !PHONE_INPUT_PATTERN.test(raw)) return null;

  const digits = raw.replace(/\D/g, "");
  let tenDigits = digits;

  if (digits.length === 12 && digits.startsWith("91")) {
    tenDigits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    tenDigits = digits.slice(1);
  }

  if (!INDIAN_MOBILE_PATTERN.test(tenDigits)) return null;
  if (isObviousFakeIndianMobile(tenDigits)) return null;
  return tenDigits;
}

export function formatIndianMobile(tenDigits: string): string {
  return `+91 ${tenDigits.slice(0, 5)} ${tenDigits.slice(5)}`;
}

export function getIndianMobileError(value: string): string | null {
  const raw = value.trim();
  if (!raw) return "Please enter your mobile number.";
  return normalizeIndianMobile(raw) ? null : INDIAN_MOBILE_ERROR;
}

export function isValidIndianMobile(value: string): boolean {
  return normalizeIndianMobile(value) !== null;
}

export function getEmailError(value: string): string | null {
  const email = value.trim().toLowerCase();
  if (!email) return "Please enter your email address.";
  if (email.length > 254 || /\s/.test(email)) return EMAIL_ERROR;

  const atIndex = email.indexOf("@");
  if (atIndex <= 0 || atIndex !== email.lastIndexOf("@")) return EMAIL_ERROR;

  const local = email.slice(0, atIndex);
  const domain = email.slice(atIndex + 1);

  if (local.length < 2 || local.length > 64) return EMAIL_ERROR;
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) {
    return EMAIL_ERROR;
  }
  if (!EMAIL_LOCAL_PATTERN.test(local)) return EMAIL_ERROR;
  if (isObviousFakeEmailLocal(local)) {
    return "Please use a real email address (test/placeholder emails are not allowed).";
  }

  if (!domain || domain.length > 253) return EMAIL_ERROR;
  const labels = domain.split(".");
  if (labels.length < 2) return EMAIL_ERROR;
  if (labels.some((label) => !DOMAIN_LABEL_PATTERN.test(label))) {
    return EMAIL_ERROR;
  }
  const tld = labels[labels.length - 1];
  if (!TLD_PATTERN.test(tld)) return EMAIL_ERROR;

  if (
    domain.endsWith(".example") ||
    domain.endsWith(".test") ||
    domain.endsWith(".invalid") ||
    domain.endsWith(".localhost")
  ) {
    return "Please use a real email address.";
  }

  if (PLACEHOLDER_EMAIL_DOMAINS.has(domain)) {
    return "Please use a real email address (example/test domains are not allowed).";
  }

  if (
    DISPOSABLE_EMAIL_DOMAINS.has(domain) ||
    labels.some((label, index) => {
      if (index === labels.length - 1) return false;
      const parentDomain = labels.slice(index).join(".");
      return DISPOSABLE_EMAIL_DOMAINS.has(parentDomain);
    })
  ) {
    return DISPOSABLE_EMAIL_ERROR;
  }

  return null;
}

export function isValidEmail(value: string): boolean {
  return getEmailError(value) === null;
}
