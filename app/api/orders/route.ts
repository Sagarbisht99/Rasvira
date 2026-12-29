import { NextResponse, type NextRequest } from "next/server";
import {
  createOrder,
  OrderServiceError,
  OrderValidationError,
} from "@/lib/orders";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_SUBMISSIONS = 20;

type RateStore = typeof globalThis & {
  __rasviraOrderSubmissions?: Map<string, number[]>;
};
const globalForRate = globalThis as RateStore;

function clientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "local";
}

function isRateLimited(ip: string): boolean {
  if (!globalForRate.__rasviraOrderSubmissions) {
    globalForRate.__rasviraOrderSubmissions = new Map();
  }
  const store = globalForRate.__rasviraOrderSubmissions;
  const now = Date.now();
  const recent = (store.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_SUBMISSIONS) {
    store.set(ip, recent);
    return true;
  }
  recent.push(now);
  store.set(ip, recent);
  return false;
}

export async function POST(request: NextRequest) {
  if (isRateLimited(clientIp(request))) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many order attempts in a short time. Please wait a few minutes or WhatsApp us directly.",
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  try {
    const result = await createOrder(body);
    return NextResponse.json(
      {
        ok: true,
        orderNumber: result.orderNumber,
        reference: result.reference,
        total: result.total,
        itemCount: result.itemCount,
        emailStatus: result.emailStatus,
        message:
          "Order confirmed. Our team will contact you to confirm delivery details.",
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof OrderValidationError) {
      return NextResponse.json(
        { ok: false, error: error.message, fieldErrors: error.fieldErrors },
        { status: 422 },
      );
    }
    if (error instanceof OrderServiceError) {
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: error.status },
      );
    }
    console.error("[api/orders] Unexpected error:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We couldn't place your order just now. Please try again, or WhatsApp us directly.",
      },
      { status: 500 },
    );
  }
}
