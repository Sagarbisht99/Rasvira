import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getAdminStats } from "@/lib/admin-data";
import { apiErrorResponse } from "@/lib/api-errors";


export async function GET() {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  try {
    const stats = await getAdminStats();
    return NextResponse.json(stats, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
