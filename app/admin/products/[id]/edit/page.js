import { notFound } from "next/navigation";
import AdminHeader from "@/components/admin/AdminHeader";
import ProductForm from "@/components/admin/ProductForm";
import { getProductById } from "@/lib/products";
import { requireAdmin } from "@/lib/auth";
import { updateProductAction } from "../../../actions";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Edit Product | Effort Leather Admin",
  robots: "noindex, nofollow",
};

export default async function EditProductPage({ params }) {
  await requireAdmin();
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) notFound();

  const updateWithId = updateProductAction.bind(null, product.id);

  return (
    <div className="admin">
      <AdminHeader />
      <main className="admin-main">
        <div className="admin-form-wrap">
          <h1>Edit Product</h1>
          <ProductForm
            action={updateWithId}
            product={product}
            submitLabel="Save Changes"
            pendingLabel="Saving…"
          />
        </div>
      </main>
    </div>
  );
}
