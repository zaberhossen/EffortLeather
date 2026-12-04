import crypto from "node:crypto";
import { createPublicClient } from "@/lib/supabase/public";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Product, ProductInput } from "@/lib/types";

export type { Product, ProductInput };

const TABLE = "products";
const COLUMNS = "id, tag, title, description, image";
const DEFAULT_IMAGE = "/images/effort_leather_logo.jpeg";

function unwrap(error: { message: string } | null, action: string): void {
  if (error) throw new Error(`Failed to ${action}: ${error.message}`);
}

/** Text fields: keep the existing value only when the caller omits the field. */
function patchText(
  patch: Partial<Product>,
  key: "tag" | "title" | "description",
  value: unknown
): void {
  if (value != null) patch[key] = String(value).trim();
}

export async function getProducts(): Promise<Product[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from(TABLE)
    .select(COLUMNS)
    .order("created_at", { ascending: true })
    .order("id", { ascending: true })
    .overrideTypes<Product[], { merge: false }>();

  unwrap(error, "load products");
  return data ?? [];
}

export async function getProductById(id: string): Promise<Product | null> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from(TABLE)
    .select(COLUMNS)
    .eq("id", id)
    .maybeSingle<Product>();

  unwrap(error, `load product ${id}`);
  return data ?? null;
}

/** Trimmed string for a loosely typed form/JSON value. */
function text(value: unknown): string {
  return value == null ? "" : String(value).trim();
}

export async function createProduct({
  tag,
  title,
  description,
  image,
}: ProductInput): Promise<Product> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from(TABLE)
    .insert({
      id: crypto.randomUUID(),
      tag: text(tag),
      title: text(title),
      description: text(description),
      image: image || DEFAULT_IMAGE,
    })
    .select(COLUMNS)
    .single<Product>();

  unwrap(error, "create product");
  if (!data) throw new Error("Failed to create product: no row returned");
  return data;
}

export async function updateProduct(
  id: string,
  { tag, title, description, image }: ProductInput
): Promise<Product | null> {
  const patch: Partial<Product> = {};
  patchText(patch, "tag", tag);
  patchText(patch, "title", title);
  patchText(patch, "description", description);
  // A blank image means "keep the current one", matching the old file-based behaviour.
  if (typeof image === "string" && image) patch.image = image;

  if (Object.keys(patch).length === 0) return getProductById(id);

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from(TABLE)
    .update(patch)
    .eq("id", id)
    .select(COLUMNS)
    .maybeSingle<Product>();

  unwrap(error, `update product ${id}`);
  return data ?? null;
}

/**
 * How many other products still point at this image. Used before deleting an
 * image from storage, so replacing one product's photo cannot break another
 * product that happens to share it.
 */
export async function countProductsUsingImage(
  image: string | null | undefined,
  exceptId?: string
): Promise<number> {
  if (!image) return 0;

  const supabase = createAdminClient();
  let query = supabase
    .from(TABLE)
    .select("id", { count: "exact", head: true })
    .eq("image", image);

  if (exceptId) query = query.neq("id", exceptId);

  const { count, error } = await query;
  unwrap(error, "count image usage");
  return count ?? 0;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from(TABLE)
    .delete()
    .eq("id", id)
    .select("id");

  unwrap(error, `delete product ${id}`);
  return (data ?? []).length > 0;
}
