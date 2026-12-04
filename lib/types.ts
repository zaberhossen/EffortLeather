/** A row of the Supabase `products` table, as selected by lib/products.ts. */
export interface Product {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
}

/** Fields an admin can set. Values come from forms or JSON, so they are loose. */
export interface ProductInput {
  tag?: unknown;
  title?: unknown;
  description?: unknown;
  image?: string | null;
}
