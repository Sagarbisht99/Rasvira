import { NextResponse } from "next/server";
import { getAdminSession, isAdminAuthConfigured } from "@/lib/auth";


export async function GET() {
  const session = await getAdminSession();
  return NextResponse.json(
    {
      authenticated: Boolean(session),
      username: session?.username ?? null,
      configured: isAdminAuthConfigured(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
