import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { createCategory, listAdminCategories } from "@/lib/admin-data";
import { apiErrorResponse, readJsonBody } from "@/lib/api-errors";


export async function GET() {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  try {
    const result = await listAdminCategories();
    return NextResponse.json(result, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function POST(request: Request) {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  try {
    const body = await readJsonBody(request);
    const category = await createCategory(body);
    return NextResponse.json({ category }, { status: 201 });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
