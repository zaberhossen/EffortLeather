import type { Metadata } from "next";
import { loginAction } from "../actions";

export const metadata: Metadata = {
  title: "Admin Login | Effort Leather Company",
  robots: "noindex, nofollow",
};

const ERRORS: Record<string, string> = {
  invalid: "Incorrect email or password. Please try again.",
  forbidden: "That account is not authorised to manage this catalogue.",
  missing: "Enter both your email and password.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string | string[] }>;
}) {
  const { error: errorCode } = await searchParams;
  const error = typeof errorCode === "string" ? ERRORS[errorCode] : undefined;

  return (
    <div className="admin-login-wrap">
      <div className="admin-login-card">
        <h1>Admin Login</h1>
        <p className="sub">Sign in to manage the Effort Leather product catalog.</p>

        {error && <div className="admin-error">{error}</div>}

        <form action={loginAction}>
          <div className="admin-field">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              autoFocus
              autoComplete="username"
            />
          </div>
          <div className="admin-field">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              required
              autoComplete="current-password"
            />
          </div>
          <button type="submit" className="admin-btn" style={{ width: "100%" }}>
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}
