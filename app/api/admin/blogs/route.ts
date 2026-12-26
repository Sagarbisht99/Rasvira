import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { createArticle, listAdminArticles } from "@/lib/admin-data";
import { apiErrorResponse, readJsonBody } from "@/lib/api-errors";


export async function GET() {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  try {
    const result = await listAdminArticles();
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
    const article = await createArticle(body);
    return NextResponse.json({ article }, { status: 201 });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
