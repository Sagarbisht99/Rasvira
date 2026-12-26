import { NextResponse, type NextRequest } from "next/server";
import {
  createAdminSessionToken,
  isAdminAuthConfigured,
  setAdminSessionCookie,
  verifyAdminCredentials,
} from "@/lib/auth";


const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 12;

type AttemptStore = typeof globalThis & {
  __rasviraAdminLoginAttempts?: Map<string, number[]>;
};
const globalForAttempts = globalThis as AttemptStore;

function clientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "local";
}

function checkAttempts(ip: string): boolean {
  if (!globalForAttempts.__rasviraAdminLoginAttempts) {
    globalForAttempts.__rasviraAdminLoginAttempts = new Map();
  }
  const store = globalForAttempts.__rasviraAdminLoginAttempts;
  const now = Date.now();
  const recent = (store.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_ATTEMPTS) {
    store.set(ip, recent);
    return false;
  }
  recent.push(now);
  store.set(ip, recent);
  return true;
}

export async function POST(request: NextRequest) {
  const ip = clientIp(request);
  if (!checkAttempts(ip)) {
    return NextResponse.json(
      { error: "Too many sign-in attempts. Please wait 10 minutes and try again." },
      { status: 429 },
    );
  }

  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      {
        error:
          "Admin login is not configured yet. Add ADMIN_USERNAME and ADMIN_PASSWORD to your environment (.env.local) and restart the server.",
      },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { username, password } = (typeof body === "object" && body !== null
    ? body
    : {}) as { username?: unknown; password?: unknown };

  const result = verifyAdminCredentials(username, password);
  if (!result.ok) {
    if (result.reason === "not_configured") {
      return NextResponse.json(
        { error: "Admin login is not configured on this server." },
        { status: 503 },
      );
    }
    return NextResponse.json(
      { error: "Incorrect username or password. Please try again." },
      { status: 401 },
    );
  }

  try {
    const { token } = createAdminSessionToken(result.username);
    await setAdminSessionCookie(token);
    return NextResponse.json({ ok: true, username: result.username });
  } catch (error) {
    console.error("[admin/login] Could not create session:", error);
    return NextResponse.json(
      {
        error:
          "Could not start your session. Check ADMIN_SESSION_SECRET and try again.",
      },
      { status: 500 },
    );
  }
}
