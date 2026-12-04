import "server-only";

import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { isAllowedAdmin } from "@/lib/admin-allowlist";

export { isAllowedAdmin };

/**
 * The signed-in Supabase user, but only when they are on the admin allowlist.
 * Returns null otherwise, so callers cannot accidentally treat any signed-in
 * user as an admin.
 */
export async function getAdminUser() {
  const supabase = await createClient();

  // getUser() revalidates the token with Supabase, unlike getSession(), which
  // trusts whatever is in the cookie.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !isAllowedAdmin(user.email)) return null;
  return user;
}

export async function isAuthenticated() {
  return (await getAdminUser()) !== null;
}

/**
 * Send anyone who is not an admin to the login page.
 *
 * Middleware already gates /admin/*, but this is the layer that actually
 * protects the data: server actions are their own entry points, and a future
 * change to the middleware matcher should not silently expose a page.
 */
export async function requireAdmin() {
  const user = await getAdminUser();
  if (!user) redirect("/admin/login");
  return user;
}
