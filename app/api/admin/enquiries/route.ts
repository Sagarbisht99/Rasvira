import { NextResponse, type NextRequest } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { listAdminEnquiries } from "@/lib/admin-data";
import { apiErrorResponse } from "@/lib/api-errors";


export async function GET(request: NextRequest) {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  try {
    const status = request.nextUrl.searchParams.get("status") ?? undefined;
    const result = await listAdminEnquiries({ status });
    return NextResponse.json(result, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
