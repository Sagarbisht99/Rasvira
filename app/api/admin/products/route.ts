import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { createProduct, listAdminProducts } from "@/lib/admin-data";
import { apiErrorResponse, readJsonBody } from "@/lib/api-errors";


export async function GET() {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  try {
    const result = await listAdminProducts();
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
    const product = await createProduct(body);
    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
