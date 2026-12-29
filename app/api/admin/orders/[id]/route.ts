import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { deleteOrder, updateOrderStatus } from "@/lib/admin-data";
import { apiErrorResponse, readJsonBody } from "@/lib/api-errors";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  try {
    const { id } = await context.params;
    const body = await readJsonBody(request);
    const status =
      typeof body === "object" && body !== null
        ? (body as { status?: unknown }).status
        : undefined;
    const order = await updateOrderStatus(id, status);
    return NextResponse.json({ order });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  try {
    const { id } = await context.params;
    const result = await deleteOrder(id);
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
