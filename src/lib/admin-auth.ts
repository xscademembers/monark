import { cookies } from "next/headers";

const SESSION_COOKIE = "monark_admin_session";

export function verifyAdminCredentials(
  username: string,
  password: string
): boolean {
  const adminUsername = process.env.ADMIN_USERNAME;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminUsername || !adminPassword) {
    return false;
  }

  return username === adminUsername && password === adminPassword;
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const sessionSecret = process.env.ADMIN_SESSION_SECRET;
  if (!sessionSecret) {
    return false;
  }

  const cookieStore = await cookies();
  return cookieStore.get(SESSION_COOKIE)?.value === sessionSecret;
}

export function getSessionCookieOptions() {
  return {
    name: SESSION_COOKIE,
    value: process.env.ADMIN_SESSION_SECRET!,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  };
}

export function getSessionCookieName() {
  return SESSION_COOKIE;
}
