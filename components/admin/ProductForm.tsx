import Link from "next/link";
import SubmitButton from "./SubmitButton";
import type { Product } from "@/lib/types";

interface ProductFormProps {
  action: (formData: FormData) => Promise<void>;
  product?: Product;
  submitLabel: string;
  pendingLabel: string;
}

export default function ProductForm({
  action,
  product,
  submitLabel,
  pendingLabel,
}: ProductFormProps) {
  return (
    <form action={action} className="admin-card">
      {product?.image && (
        <div className="admin-current-image">
          <img src={product.image} alt={product.title} />
          <span className="hint">Current image</span>
        </div>
      )}

      <div className="admin-field">
        <label htmlFor="title">Product Title</label>
        <input
          type="text"
          id="title"
          name="title"
          required
          defaultValue={product?.title}
          placeholder="e.g. Cow Crust Upper Leather"
        />
      </div>

      <div className="admin-field">
        <label htmlFor="tag">Tag</label>
        <input
          type="text"
          id="tag"
          name="tag"
          defaultValue={product?.tag}
          placeholder="e.g. Crust, Finished, Nappa"
        />
      </div>

      <div className="admin-field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          defaultValue={product?.description}
          placeholder="Short description shown on the product card"
        />
      </div>

      <div className="admin-field">
        <label htmlFor="image">Upload Image</label>
        <input type="file" id="image" name="image" accept="image/jpeg,image/png,image/webp" />
        <p className="hint">
          JPEG, PNG, or WEBP. Uploaded to Supabase Storage. Leave empty to keep the current
          image.
        </p>
      </div>

      <div className="admin-field">
        <label htmlFor="imageUrl">Or Image URL</label>
        <input
          type="text"
          id="imageUrl"
          name="imageUrl"
          placeholder="https://…/storage/v1/object/public/product/05.jpeg"
        />
        <p className="hint">Used only if no file is uploaded above.</p>
      </div>

      <div className="admin-actions">
        <SubmitButton label={submitLabel} pendingLabel={pendingLabel} />
        <Link href="/admin" className="admin-btn secondary">
          Cancel
        </Link>
      </div>
    </form>
  );
}
