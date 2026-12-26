import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getAdminSettings, updateSettings } from "@/lib/admin-data";
import { apiErrorResponse, readJsonBody } from "@/lib/api-errors";


export async function GET() {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  try {
    const result = await getAdminSettings();
    return NextResponse.json(result, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function PUT(request: Request) {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  try {
    const body = await readJsonBody(request);
    const settings = await updateSettings(body);
    return NextResponse.json({ settings });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
