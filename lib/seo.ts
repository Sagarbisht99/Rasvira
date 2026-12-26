export const SITE_URL = "https://rasviramasale.in";
export const SITE_NAME = "Rasvira";
export const SITE_LOCALE = "en_IN";

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalized, SITE_URL).toString();
}
