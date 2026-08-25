import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.JWT_SECRET || "counseldesk_default_secret_key_32_chars_long";
const COOKIE_NAME = "counseldesk_admin_token";

export interface AdminTokenPayload {
  id: string;
  email: string;
  role: "superadmin" | "admin";
  name: string;
}

/**
 * Signs a JWT token with the admin payload.
 */
export function signAdminToken(payload: AdminTokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: "7d",
  });
}

/**
 * Verifies a JWT token and returns the decoded admin payload.
 */
export function verifyAdminToken(token: string): AdminTokenPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as AdminTokenPayload;
    return decoded;
  } catch (error) {
    return null;
  }
}

/**
 * Reads the admin token from the current request cookies and verifies it.
 */
export async function getSessionAdmin(): Promise<AdminTokenPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  return verifyAdminToken(token);
}

/**
 * Helper to get the cookie options for setting the authentication cookie.
 */
export function getAuthCookieOptions() {
  return {
    name: COOKIE_NAME,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days in seconds
  };
}
