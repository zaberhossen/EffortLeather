import "server-only";

import crypto from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";
import { countProductsUsingImage } from "@/lib/products";

export const PRODUCT_BUCKET = "product";

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export const ACCEPTED_MIME_TYPES = Object.keys(ALLOWED_TYPES).join(",");
export const IMAGE_TYPE_ERROR = "Only JPEG, PNG, or WEBP images are allowed";

const PUBLIC_PREFIX = `/storage/v1/object/public/${PRODUCT_BUCKET}/`;

export function publicUrlFor(objectName: string): string {
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}${PUBLIC_PREFIX}${objectName}`;
}

/**
 * Object name for a bucket URL, or null when the value points somewhere else
 * (a local /images/... path, or an external URL typed into the admin form).
 */
export function objectNameFromUrl(url: unknown): string | null {
  if (typeof url !== "string") return null;
  const index = url.indexOf(PUBLIC_PREFIX);
  if (index === -1) return null;

  const name = url.slice(index + PUBLIC_PREFIX.length).split(/[?#]/)[0];
  return name ? decodeURIComponent(name) : null;
}

/**
 * Upload a File from a form submission and return its public URL.
 * Returns null when no file was actually selected, so callers can fall back to
 * a pasted URL or the existing image.
 */
export async function uploadProductImage(
  file: FormDataEntryValue | null
): Promise<string | null> {
  if (!file || typeof file === "string" || file.size === 0) return null;

  const ext = ALLOWED_TYPES[file.type];
  if (!ext) throw new Error(IMAGE_TYPE_ERROR);

  const objectName = `${crypto.randomUUID()}.${ext}`;
  const supabase = createAdminClient();

  const { error } = await supabase.storage
    .from(PRODUCT_BUCKET)
    .upload(objectName, Buffer.from(await file.arrayBuffer()), {
      contentType: file.type,
      upsert: false,
    });

  if (error) throw new Error(`Image upload failed: ${error.message}`);

  return publicUrlFor(objectName);
}

/**
 * Remove an image from the bucket. No-op for images this app does not own
 * (local paths, external URLs). Never throws — losing a product because its
 * orphaned image could not be removed would be the worse outcome.
 */
export async function deleteProductImage(url: string): Promise<boolean> {
  const objectName = objectNameFromUrl(url);
  if (!objectName) return false;

  const supabase = createAdminClient();
  const { error } = await supabase.storage.from(PRODUCT_BUCKET).remove([objectName]);

  if (error) {
    console.error(`Could not delete image ${objectName}: ${error.message}`);
    return false;
  }

  return true;
}

/**
 * Delete an image only once nothing references it. `exceptId` is the product
 * being deleted or re-imaged, which should not count as a reference.
 */
export async function removeImageIfUnused(
  image: string,
  exceptId?: string
): Promise<boolean> {
  if (!objectNameFromUrl(image)) return false;
  if ((await countProductsUsingImage(image, exceptId)) > 0) return false;
  return deleteProductImage(image);
}
