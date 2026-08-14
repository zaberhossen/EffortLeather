/**
 * Upload everything in public/images to the Supabase Storage `product` bucket.
 *
 *   node scripts/upload-images.mjs
 *
 * Idempotent — uploads with upsert, so re-running overwrites rather than
 * duplicating. Files keep their original names, so a product whose image is
 * "/images/12.jpeg" maps to the object "12.jpeg" in the bucket.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { loadEnv, requireEnv } from "./_env.mjs";

const BUCKET = "product";
const SOURCE_DIR = path.join(process.cwd(), "public", "images");

const CONTENT_TYPES = {
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

await loadEnv();
const [url, secretKey] = requireEnv("NEXT_PUBLIC_SUPABASE_URL", "SUPABASE_SECRET_KEY");

const supabase = createClient(url, secretKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const entries = await fs.readdir(SOURCE_DIR, { withFileTypes: true });
const files = entries
  .filter((entry) => entry.isFile() && CONTENT_TYPES[path.extname(entry.name).toLowerCase()])
  .map((entry) => entry.name)
  .sort();

if (files.length === 0) {
  console.error(`No images found in ${SOURCE_DIR}`);
  process.exit(1);
}

console.log(`Uploading ${files.length} images to bucket "${BUCKET}"…\n`);

let uploaded = 0;
const failures = [];

for (const name of files) {
  const body = await fs.readFile(path.join(SOURCE_DIR, name));
  const { error } = await supabase.storage.from(BUCKET).upload(name, body, {
    contentType: CONTENT_TYPES[path.extname(name).toLowerCase()],
    upsert: true,
  });

  if (error) {
    failures.push(`${name}: ${error.message}`);
    console.log(`  ✗ ${name} — ${error.message}`);
    continue;
  }

  uploaded += 1;
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(name);
  console.log(`  ✓ ${name} → ${data.publicUrl}`);
}

console.log(`\n${uploaded}/${files.length} uploaded.`);

if (failures.length) {
  console.error(`${failures.length} failed.`);
  process.exit(1);
}
