import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import {
  deleteProduct,
  getAdminProduct,
  updateProduct,
} from "@/lib/admin-data";
import { apiErrorResponse, readJsonBody } from "@/lib/api-errors";


type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  try {
    const { id } = await context.params;
    const result = await getAdminProduct(id);
    return NextResponse.json(result, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function PUT(request: Request, context: RouteContext) {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  try {
    const { id } = await context.params;
    const body = await readJsonBody(request);
    const product = await updateProduct(id, body);
    return NextResponse.json({ product });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  try {
    const { id } = await context.params;
    const result = await deleteProduct(id);
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
