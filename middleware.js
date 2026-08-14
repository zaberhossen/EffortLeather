import { NextResponse } from "next/server";
// Relative, not "@/..." — Vercel compiles middleware into a standalone Edge
// Function and that step does not resolve the jsconfig.json path alias.
import { updateSession } from "./lib/supabase/middleware";
import { isAllowedAdmin } from "./lib/admin-allowlist";

const LOGIN_PATH = "/admin/login";

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const { response, user } = await updateSession(request);
  const isAdmin = Boolean(user) && isAllowedAdmin(user.email);

  // Carry refreshed auth cookies onto a redirect so they are not dropped.
  const redirectTo = (path) => {
    const redirect = NextResponse.redirect(new URL(path, request.url));
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
    return redirect;
  };

  if (pathname === LOGIN_PATH) {
    return isAdmin ? redirectTo("/admin") : response;
  }

  // Fails closed: a missing session, or a signed-in user who is not on the
  // allowlist, both land back on the login page.
  return isAdmin ? response : redirectTo(LOGIN_PATH);
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
