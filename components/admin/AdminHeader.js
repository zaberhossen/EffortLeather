import Link from "next/link";
import { logoutAction } from "@/app/admin/actions";

export default function AdminHeader() {
  return (
    <header className="admin-header">
      <div className="container">
        <Link href="/admin" className="brand-name">
          Effort Leather Admin
        </Link>
        <nav>
          <a href="/" target="_blank" rel="noopener noreferrer">
            View Site
          </a>
          <form action={logoutAction}>
            <button type="submit" className="admin-link-btn" style={{ color: "var(--tan-light)" }}>
              Logout
            </button>
          </form>
        </nav>
      </div>
    </header>
  );
}
