import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Admin from "@/models/Admin";
import { signAdminToken, getAuthCookieOptions } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: "Email and password are required" },
        { status: 400 }
      );
    }

    const defaultEmail = process.env.ADMIN_DEFAULT_EMAIL || "admin@counseldesk.in";
    const defaultPassword = process.env.ADMIN_DEFAULT_PASSWORD || "Admin@12345";

    let adminPayload = null;

    // Try MongoDB authentication if available
    const db = await connectToDatabase();
    if (db) {
      const existingAdmin = await Admin.findOne({ email: email.toLowerCase() });
      if (existingAdmin) {
        const isMatch = await existingAdmin.comparePassword(password);
        if (isMatch) {
          existingAdmin.lastLogin = new Date();
          await existingAdmin.save();
          adminPayload = {
            id: existingAdmin._id.toString(),
            email: existingAdmin.email,
            role: existingAdmin.role,
            name: existingAdmin.name,
          };
        }
      }
    }

    // Fallback/Default check if not found in database or database not connected yet
    if (!adminPayload) {
      if (email.toLowerCase() === defaultEmail.toLowerCase() && password === defaultPassword) {
        adminPayload = {
          id: "admin-default-001",
          email: defaultEmail,
          role: "superadmin" as const,
          name: "Principal Administrator",
        };
      }
    }

    if (!adminPayload) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password. Please verify your credentials." },
        { status: 401 }
      );
    }

    // Generate JWT token
    const token = signAdminToken(adminPayload);

    // Create response with secure HTTP-only cookie
    const response = NextResponse.json({
      success: true,
      message: "Admin authentication successful",
      admin: adminPayload,
      redirectUrl: "/login/admin",
    });

    const cookieOptions = getAuthCookieOptions();
    response.cookies.set(cookieOptions.name, token, cookieOptions);

    return response;
  } catch (error: any) {
    console.error("Login API Error:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Internal server error during authentication" },
      { status: 500 }
    );
  }
}
