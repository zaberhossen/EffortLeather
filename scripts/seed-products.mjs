/**
 * One-time migration: copy data/products.json into the Supabase `products` table.
 *
 *   node scripts/seed-products.mjs
 *
 * Idempotent — it upserts by id, so re-running will not duplicate rows. It never
 * deletes anything, so products added in the admin UI are left alone.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { loadEnv, requireEnv } from "./_env.mjs";

const ROOT = process.cwd();

await loadEnv();
const [url, secretKey] = requireEnv("NEXT_PUBLIC_SUPABASE_URL", "SUPABASE_SECRET_KEY");

const products = JSON.parse(
  await fs.readFile(path.join(ROOT, "data", "products.json"), "utf-8")
);

// The JSON array order is the display order. Space the rows out on created_at so
// `order by created_at` reproduces it, and new products sort after these.
const BASE = Date.parse("2026-01-01T00:00:00Z");
const rows = products.map((product, index) => ({
  id: product.id,
  tag: product.tag ?? "",
  title: product.title ?? "",
  description: product.description ?? "",
  image: product.image || "/images/effort_leather_logo.jpeg",
  created_at: new Date(BASE + index * 60_000).toISOString(),
}));

const supabase = createClient(url, secretKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const { data, error } = await supabase
  .from("products")
  .upsert(rows, { onConflict: "id" })
  .select("id");

if (error) {
  console.error(`Seed failed: ${error.message}`);
  process.exit(1);
}

console.log(`Seeded ${data.length} of ${rows.length} products into Supabase.`);
