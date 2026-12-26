import { NextResponse, type NextRequest } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { apiErrorResponse } from "@/lib/api-errors";
import { UploadError, uploadImage } from "@/lib/imagekit";


export async function POST(request: NextRequest) {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") ?? "site");

    if (!(file instanceof File)) {
      throw new UploadError("Choose an image file to upload.");
    }

    const upload = await uploadImage(file, folder);
    return NextResponse.json({ upload }, { status: 201 });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
