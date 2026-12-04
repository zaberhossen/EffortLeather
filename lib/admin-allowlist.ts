/**
 * Which Supabase Auth users may reach /admin.
 *
 * Kept free of `server-only` and of any Node built-ins on purpose: middleware
 * runs on the Edge runtime and imports this too.
 */
export function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isAllowedAdmin(email: string | null | undefined): boolean {
  if (!email) return false;
  return adminEmails().includes(email.toLowerCase());
}
