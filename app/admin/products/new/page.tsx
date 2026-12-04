import type { Metadata } from "next";
import AdminHeader from "@/components/admin/AdminHeader";
import ProductForm from "@/components/admin/ProductForm";
import { requireAdmin } from "@/lib/auth";
import { createProductAction } from "../../actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Add Product | Effort Leather Admin",
  robots: "noindex, nofollow",
};

export default async function NewProductPage() {
  await requireAdmin();

  return (
    <div className="admin">
      <AdminHeader />
      <main className="admin-main">
        <div className="admin-form-wrap">
          <h1>Add Product</h1>
          <ProductForm
            action={createProductAction}
            submitLabel="Create Product"
            pendingLabel="Creating…"
          />
        </div>
      </main>
    </div>
  );
}
