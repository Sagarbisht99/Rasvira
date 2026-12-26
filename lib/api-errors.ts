import "server-only";

import { NextResponse } from "next/server";
import { AdminDataError, isDuplicateKeyError } from "./admin-data";
import { EnquiryServiceError, EnquiryValidationError } from "./enquiries";
import { UploadError } from "./imagekit";

export function apiErrorResponse(error: unknown): NextResponse {
  if (error instanceof AdminDataError) {
    return NextResponse.json(
      {
        error: error.message,
        ...(error.fieldErrors ? { fieldErrors: error.fieldErrors } : {}),
      },
      { status: error.status },
    );
  }

  if (error instanceof UploadError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }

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

  if (isDuplicateKeyError(error)) {
    return NextResponse.json(
      { error: "That record already exists. Try a different slug." },
      { status: 409 },
    );
  }

  console.error("[api] Unhandled error:", error);
  return NextResponse.json(
    { error: "Something went wrong on our side. Please try again." },
    { status: 500 },
  );
}

export async function readJsonBody(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw new AdminDataError("Invalid JSON request body.", 400);
  }
}
