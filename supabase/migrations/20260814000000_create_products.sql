-- Products catalogue, migrated from data/products.json.
--
-- `id` stays text (not uuid) so the ids already in products.json ("1".."13")
-- carry over unchanged and existing /admin/products/<id>/edit links keep working.
-- New rows get a generated uuid, matching what crypto.randomUUID() produced before.
create table if not exists public.products (
  id text primary key default gen_random_uuid()::text,
  tag text not null default '',
  title text not null default '',
  description text not null default '',
  image text not null default '/images/effort_leather_logo.jpeg',
  created_at timestamptz not null default now()
);

-- The JSON file had an implicit display order (array order). created_at replaces
-- it: the seed spaces the existing rows out, and new products append at the end,
-- which is what products.push() used to do.
create index if not exists products_created_at_idx on public.products (created_at);

alter table public.products enable row level security;

-- The public site reads the catalogue with the publishable (anon) key.
drop policy if exists "Products are publicly readable" on public.products;
create policy "Products are publicly readable"
  on public.products
  for select
  to anon, authenticated
  using (true);

-- Deliberately no insert/update/delete policies. Admin writes go through the
-- secret key, which bypasses RLS, and are gated by the app's own admin session
-- (lib/auth.js). That keeps the publishable key read-only in the browser.
