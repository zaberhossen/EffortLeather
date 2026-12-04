import type { Metadata } from "next";
import Link from "next/link";
import { getProducts } from "@/lib/products";
import { requireAdmin } from "@/lib/auth";
import { deleteProductAction } from "./actions";
import AdminHeader from "@/components/admin/AdminHeader";
import DeleteButton from "@/components/admin/DeleteButton";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin · Products | Effort Leather Company",
  robots: "noindex, nofollow",
};

export default async function AdminDashboard() {
  await requireAdmin();
  const products = await getProducts();

  return (
    <div className="admin">
      <AdminHeader />

      <main className="admin-main">
        <div className="admin-toolbar">
          <h1 style={{ marginBottom: 0 }}>Products ({products.length})</h1>
          <Link href="/admin/products/new" className="admin-btn">
            + Add Product
          </Link>
        </div>

        <div className="admin-table-wrap">
          {products.length === 0 ? (
            <div className="admin-empty">No products yet. Add your first one.</div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Title</th>
                  <th>Tag</th>
                  <th>Description</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td data-label="Image">
                      <img className="admin-thumb" src={p.image} alt={p.title} />
                    </td>
                    <td data-label="Title">{p.title}</td>
                    <td data-label="Tag">{p.tag}</td>
                    <td data-label="Description">
                      {p.description.length > 80
                        ? p.description.slice(0, 80) + "…"
                        : p.description}
                    </td>
                    <td data-label="Actions">
                      <div className="admin-row-actions">
                        <Link href={`/admin/products/${p.id}/edit`} className="admin-link-btn">
                          Edit
                        </Link>
                        <DeleteButton id={p.id} title={p.title} action={deleteProductAction} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}
