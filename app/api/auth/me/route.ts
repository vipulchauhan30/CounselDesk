import { NextResponse } from "next/server";
import { getSessionAdmin } from "@/lib/auth";

export async function GET() {
  const admin = await getSessionAdmin();

  if (!admin) {
    return NextResponse.json(
      { success: false, message: "Unauthorized or session expired" },
      { status: 401 }
    );
  }

  return NextResponse.json({
    success: true,
    admin,
  });
}
