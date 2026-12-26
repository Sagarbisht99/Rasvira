import { NextResponse, type NextRequest } from "next/server";
import {
  createEnquiry,
  EnquiryServiceError,
  EnquiryValidationError,
} from "@/lib/enquiries";


const WINDOW_MS = 10 * 60 * 1000;
const MAX_SUBMISSIONS = 20;

type RateStore = typeof globalThis & {
  __rasviraEnquirySubmissions?: Map<string, number[]>;
};
const globalForRate = globalThis as RateStore;

function clientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "local";
}

function isRateLimited(ip: string): boolean {
  if (!globalForRate.__rasviraEnquirySubmissions) {
    globalForRate.__rasviraEnquirySubmissions = new Map();
  }
  const store = globalForRate.__rasviraEnquirySubmissions;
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
          "Too many enquiries in a short time. Please wait a few minutes or WhatsApp us directly.",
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
    const result = await createEnquiry(body);
    return NextResponse.json(
      {
        ok: true,
        reference: result.reference,
        emailStatus: result.emailStatus,
        message:
          "Thank you — your enquiry has been received. Our wholesale desk will reply within one working day.",
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof EnquiryValidationError) {
      return NextResponse.json(
        { ok: false, error: error.message, fieldErrors: error.fieldErrors },
        { status: 422 },
      );
    }
    if (error instanceof EnquiryServiceError) {
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: error.status },
      );
    }
    console.error("[api/enquiries] Unexpected error:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We couldn't send your enquiry just now. Please try again, or WhatsApp us directly.",
      },
      { status: 500 },
    );
  }
}
