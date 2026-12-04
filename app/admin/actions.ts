"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isAllowedAdmin, requireAdmin } from "@/lib/auth";
import { createProduct, updateProduct, deleteProduct, getProductById } from "@/lib/products";
import { uploadProductImage, removeImageIfUnused } from "@/lib/storage";

const DEFAULT_IMAGE = "/images/effort_leather_logo.jpeg";

async function resolveImage(formData: FormData): Promise<string | null> {
  const uploaded = await uploadProductImage(formData.get("image"));
  if (uploaded) return uploaded;

  const imageUrl = formData.get("imageUrl");
  if (typeof imageUrl === "string" && imageUrl.trim()) return imageUrl.trim();

  return null;
}

export async function loginAction(formData: FormData): Promise<void> {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");

  if (!email || !password) redirect("/admin/login?error=missing");

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) redirect("/admin/login?error=invalid");

  // Authenticate first, then authorise — this way a wrong password and a
  // non-admin account are indistinguishable from outside.
  if (!isAllowedAdmin(data.user?.email)) {
    await supabase.auth.signOut();
    redirect("/admin/login?error=forbidden");
  }

  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function createProductAction(formData: FormData): Promise<void> {
  await requireAdmin();

  const image = (await resolveImage(formData)) || DEFAULT_IMAGE;

  await createProduct({
    tag: formData.get("tag"),
    title: formData.get("title"),
    description: formData.get("description"),
    image,
  });

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function updateProductAction(id: string, formData: FormData): Promise<void> {
  await requireAdmin();

  const existing = await getProductById(id);
  const image = await resolveImage(formData);

  await updateProduct(id, {
    tag: formData.get("tag"),
    title: formData.get("title"),
    description: formData.get("description"),
    image: image || undefined,
  });

  // The old image is only orphaned once the row points somewhere else.
  if (image && existing?.image && existing.image !== image) {
    await removeImageIfUnused(existing.image, id);
  }

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function deleteProductAction(id: string): Promise<void> {
  await requireAdmin();

  const existing = await getProductById(id);
  const deleted = await deleteProduct(id);

  if (deleted && existing?.image) {
    await removeImageIfUnused(existing.image, id);
  }

  revalidatePath("/");
  revalidatePath("/admin");
}
