/**
 * Repoint product.image from local /images/... paths at Supabase Storage URLs.
 *
 *   node scripts/migrate-image-urls.mjs [--dry]
 *
 * Idempotent: rows already pointing at the bucket are left alone. Files that
 * stay in public/ (site chrome and the CSS background) are deliberately skipped.
 */
import { createClient } from "@supabase/supabase-js";
import { loadEnv, requireEnv } from "./_env.mjs";

const BUCKET = "product";
const LOCAL_PREFIX = "/images/";

// These are site chrome, not product photos — they stay on disk.
const KEEP_LOCAL = new Set([
  "effort_leather_logo.jpeg",
  "profile_image.jpeg",
  "17.jpeg",
]);

const dryRun = process.argv.includes("--dry");

await loadEnv();
const [url, secretKey] = requireEnv("NEXT_PUBLIC_SUPABASE_URL", "SUPABASE_SECRET_KEY");

const supabase = createClient(url, secretKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const { data: products, error } = await supabase
  .from("products")
  .select("id, title, image")
  .order("created_at");

if (error) {
  console.error(`Could not read products: ${error.message}`);
  process.exit(1);
}

// Only rewrite to objects that actually exist in the bucket.
const { data: objects, error: listError } = await supabase.storage
  .from(BUCKET)
  .list("", { limit: 1000 });

if (listError) {
  console.error(`Could not list bucket "${BUCKET}": ${listError.message}`);
  process.exit(1);
}

const inBucket = new Set(objects.map((object) => object.name));

const updates = [];
const skipped = [];

for (const product of products) {
  if (!product.image?.startsWith(LOCAL_PREFIX)) {
    skipped.push(`${product.id}: already migrated or external — ${product.image}`);
    continue;
  }

  const name = product.image.slice(LOCAL_PREFIX.length);

  if (KEEP_LOCAL.has(name)) {
    skipped.push(`${product.id}: intentionally kept local — ${name}`);
    continue;
  }

  if (!inBucket.has(name)) {
    skipped.push(`${product.id}: NOT IN BUCKET, left untouched — ${name}`);
    continue;
  }

  updates.push({
    id: product.id,
    title: product.title,
    from: product.image,
    to: `${url}/storage/v1/object/public/${BUCKET}/${name}`,
  });
}

for (const line of skipped) console.log(`  · ${line}`);

if (updates.length === 0) {
  console.log("\nNothing to migrate.");
  process.exit(0);
}

console.log();
for (const update of updates) {
  console.log(`  ${dryRun ? "would update" : "updating"} ${update.id} (${update.title})`);
  console.log(`    ${update.from} → ${update.to}`);
}

if (dryRun) {
  console.log(`\nDry run — ${updates.length} row(s) would change.`);
  process.exit(0);
}

let changed = 0;
for (const update of updates) {
  const { error: updateError } = await supabase
    .from("products")
    .update({ image: update.to })
    .eq("id", update.id);

  if (updateError) {
    console.error(`  ✗ ${update.id}: ${updateError.message}`);
    continue;
  }
  changed += 1;
}

console.log(`\n${changed}/${updates.length} rows repointed at the bucket.`);
