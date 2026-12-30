import "server-only";

import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { io } from "next/cache";
import { NextResponse } from "next/server";

export const ADMIN_COOKIE_NAME = "rasvira_admin_session";
export const ADMIN_SESSION_MAX_AGE = 60 * 60 * 2; // 2 hours

export type AdminSession = {
  username: string;
  expiresAt: number;
};

function getAdminCredentials(): { username: string; password: string } | null {
  const username = process.env.ADMIN_USERNAME?.trim();
  const password = process.env.ADMIN_PASSWORD;
  if (!username || !password) return null;
  return { username, password };
}

export function isAdminAuthConfigured(): boolean {
  return getAdminCredentials() !== null;
}

function getSessionSecret(): string | null {
  const explicit = process.env.ADMIN_SESSION_SECRET?.trim();
  if (explicit) return explicit;
  const credentials = getAdminCredentials();
  if (!credentials) return null;
  return createHash("sha256")
    .update(
      `rasvira-admin-session:${credentials.username}:${credentials.password}`,
    )
    .digest("hex");
}

function safeEqual(left: string, right: string): boolean {
  const leftDigest = createHash("sha256").update(left).digest();
  const rightDigest = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftDigest, rightDigest);
}

export type CredentialCheck =
  | { ok: true; username: string }
  | { ok: false; reason: "invalid" | "not_configured" };

export function verifyAdminCredentials(
  usernameInput: unknown,
  passwordInput: unknown,
): CredentialCheck {
  const credentials = getAdminCredentials();
  if (!credentials) return { ok: false, reason: "not_configured" };

  const username = typeof usernameInput === "string" ? usernameInput.trim() : "";
  const password = typeof passwordInput === "string" ? passwordInput : "";

  const usernameMatches = safeEqual(username, credentials.username);
  const passwordMatches = safeEqual(password, credentials.password);

  if (usernameMatches && passwordMatches) {
    return { ok: true, username: credentials.username };
  }
  return { ok: false, reason: "invalid" };
}

function signPayload(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function createAdminSessionToken(
  username: string,
  now = Date.now(),
): { token: string; expiresAt: number } {
  const secret = getSessionSecret();
  if (!secret) {
    throw new Error("Admin session secret is not configured.");
  }

  const issuedAt = Math.floor(now / 1000);
  const expiresAtSeconds = issuedAt + ADMIN_SESSION_MAX_AGE;
  const payload = Buffer.from(
    JSON.stringify({ sub: username, iat: issuedAt, exp: expiresAtSeconds }),
  ).toString("base64url");
  const signature = signPayload(payload, secret);
  return {
    token: `${payload}.${signature}`,
    expiresAt: expiresAtSeconds * 1000,
  };
}

export function verifyAdminSessionToken(
  token: string | undefined,
  now?: number,
): AdminSession | null {
  if (!token) return null;
  const currentTime = now ?? Date.now();
  const secret = getSessionSecret();
  const credentials = getAdminCredentials();
  if (!secret || !credentials) return null;

  const [payload, signature, ...rest] = token.split(".");
  if (!payload || !signature || rest.length > 0) return null;
  if (!safeEqual(signature, signPayload(payload, secret))) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as { sub?: unknown; exp?: unknown };
    if (
      typeof parsed.sub !== "string" ||
      typeof parsed.exp !== "number" ||
      !Number.isFinite(parsed.exp)
    ) {
      return null;
    }
    if (parsed.exp * 1000 <= currentTime) return null;
    if (!safeEqual(parsed.sub, credentials.username)) return null;
    return { username: parsed.sub, expiresAt: parsed.exp * 1000 };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  await io();
  const store = await cookies();
  return verifyAdminSessionToken(store.get(ADMIN_COOKIE_NAME)?.value);
}

export async function setAdminSessionCookie(token: string): Promise<void> {
  const store = await cookies();
  store.set({
    name: ADMIN_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ADMIN_SESSION_MAX_AGE,
    expires: new Date(Date.now() + ADMIN_SESSION_MAX_AGE * 1000),
  });
}

export async function clearAdminSessionCookie(): Promise<void> {
  const store = await cookies();
  store.set({
    name: ADMIN_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

/**
 * Guard for `/api/admin/*` route handlers. Returns a 401 response when the
 * caller does not have a valid admin session, otherwise `null`.
 */
export async function requireAdminApi(): Promise<NextResponse | null> {
  const session = await getAdminSession();
  if (session) return null;
  return NextResponse.json(
    { error: "Your admin session has expired. Please sign in again." },
    { status: 401 },
  );
}
