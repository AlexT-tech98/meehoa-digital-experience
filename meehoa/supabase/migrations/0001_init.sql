-- Meehoa Digital Experience — core schema
-- Run via: supabase db push  (or paste into the Supabase SQL editor)

create extension if not exists "pgcrypto";

-- ─────────────────────────────────────────────────────────────
-- Taxonomy tables
-- ─────────────────────────────────────────────────────────────

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists occasions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists color_tones (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  hex text not null,
  created_at timestamptz not null default now()
);

-- ─────────────────────────────────────────────────────────────
-- Products
-- ─────────────────────────────────────────────────────────────

create type product_status as enum ('draft', 'published', 'archived');

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  price numeric(12, 0) not null check (price >= 0),
  cover_image text,
  gallery text[] not null default '{}',
  description text not null default '',
  flower_types text[] not null default '{}',
  status product_status not null default 'draft',
  featured boolean not null default false,
  sort_order int not null default 0,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists product_categories (
  product_id uuid references products(id) on delete cascade,
  category_id uuid references categories(id) on delete cascade,
  primary key (product_id, category_id)
);

create table if not exists product_occasions (
  product_id uuid references products(id) on delete cascade,
  occasion_id uuid references occasions(id) on delete cascade,
  primary key (product_id, occasion_id)
);

create table if not exists product_tones (
  product_id uuid references products(id) on delete cascade,
  tone_id uuid references color_tones(id) on delete cascade,
  primary key (product_id, tone_id)
);

create index if not exists idx_products_status on products(status);
create index if not exists idx_products_featured on products(featured);
create index if not exists idx_products_price on products(price);

-- Auto-update updated_at
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_products_updated_at on products;
create trigger trg_products_updated_at
  before update on products
  for each row execute function set_updated_at();

-- ─────────────────────────────────────────────────────────────
-- Catalog read view — pre-joins taxonomy as JSON + slug arrays so
-- the site can filter/sort in a single query (no N+1 on the grid).
-- ─────────────────────────────────────────────────────────────

create or replace view catalog_products as
select
  p.*,
  coalesce(
    (select jsonb_agg(jsonb_build_object('id', c.id, 'name', c.name, 'slug', c.slug, 'sort_order', c.sort_order))
     from product_categories pc join categories c on c.id = pc.category_id
     where pc.product_id = p.id), '[]'
  ) as categories,
  coalesce(
    (select jsonb_agg(jsonb_build_object('id', o.id, 'name', o.name, 'slug', o.slug))
     from product_occasions po join occasions o on o.id = po.occasion_id
     where po.product_id = p.id), '[]'
  ) as occasions,
  coalesce(
    (select jsonb_agg(jsonb_build_object('id', t.id, 'name', t.name, 'slug', t.slug, 'hex', t.hex))
     from product_tones pt join color_tones t on t.id = pt.tone_id
     where pt.product_id = p.id), '[]'
  ) as tones,
  coalesce(
    (select array_agg(c.slug) from product_categories pc join categories c on c.id = pc.category_id where pc.product_id = p.id), '{}'
  ) as category_slugs,
  coalesce(
    (select array_agg(o.slug) from product_occasions po join occasions o on o.id = po.occasion_id where po.product_id = p.id), '{}'
  ) as occasion_slugs,
  coalesce(
    (select array_agg(t.slug) from product_tones pt join color_tones t on t.id = pt.tone_id where pt.product_id = p.id), '{}'
  ) as tone_slugs
from products p;

-- ─────────────────────────────────────────────────────────────
-- Admin users, activity log, homepage builder, import center
-- ─────────────────────────────────────────────────────────────

create type admin_role as enum ('owner', 'editor');

create table if not exists admin_users (
  id uuid primary key references auth.users(id) on delete cascade,
  role admin_role not null default 'editor',
  full_name text,
  created_at timestamptz not null default now()
);

create table if not exists activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id),
  action text not null,        -- e.g. 'product.create', 'product.update', 'product.delete'
  entity text not null,        -- e.g. 'product'
  entity_id uuid,
  diff jsonb,
  created_at timestamptz not null default now()
);

create table if not exists homepage_sections (
  id uuid primary key default gen_random_uuid(),
  type text not null,          -- 'hero' | 'occasion_rail' | 'featured_products' | 'brand_statement' | ...
  config jsonb not null default '{}',
  sort_order int not null default 0,
  enabled boolean not null default true
);

create table if not exists site_settings (
  key text primary key,
  value jsonb not null
);

-- Import Center — architecture only, no worker implemented yet (v0.5)
create type import_source as enum ('instagram', 'google_drive', 'csv', 'excel');
create type import_status as enum ('pending', 'processing', 'completed', 'failed');

create table if not exists import_jobs (
  id uuid primary key default gen_random_uuid(),
  source import_source not null,
  status import_status not null default 'pending',
  payload jsonb not null default '{}',
  result jsonb,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

-- ─────────────────────────────────────────────────────────────
-- Row Level Security
-- ─────────────────────────────────────────────────────────────

alter table products enable row level security;
alter table categories enable row level security;
alter table occasions enable row level security;
alter table color_tones enable row level security;
alter table product_categories enable row level security;
alter table product_occasions enable row level security;
alter table product_tones enable row level security;
alter table admin_users enable row level security;
alter table activity_logs enable row level security;
alter table homepage_sections enable row level security;
alter table site_settings enable row level security;
alter table import_jobs enable row level security;

-- Public (anon) can read published catalog data only
create policy "public read published products" on products
  for select using (status = 'published');
create policy "public read categories" on categories for select using (true);
create policy "public read occasions" on occasions for select using (true);
create policy "public read tones" on color_tones for select using (true);
create policy "public read product_categories" on product_categories for select using (true);
create policy "public read product_occasions" on product_occasions for select using (true);
create policy "public read product_tones" on product_tones for select using (true);
create policy "public read homepage_sections" on homepage_sections for select using (enabled = true);
create policy "public read site_settings" on site_settings for select using (true);

-- Admins (any authenticated admin_users row) can read/write everything.
-- Writes are performed via server actions using the service-role key in v0.2+,
-- these policies cover direct-from-browser admin reads in the meantime.
create policy "admins read all products" on products
  for select using (exists (select 1 from admin_users where id = auth.uid()));
create policy "admins manage products" on products
  for all using (exists (select 1 from admin_users where id = auth.uid()))
  with check (exists (select 1 from admin_users where id = auth.uid()));

create policy "admins manage categories" on categories
  for all using (exists (select 1 from admin_users where id = auth.uid()))
  with check (exists (select 1 from admin_users where id = auth.uid()));
create policy "admins manage occasions" on occasions
  for all using (exists (select 1 from admin_users where id = auth.uid()))
  with check (exists (select 1 from admin_users where id = auth.uid()));
create policy "admins manage tones" on color_tones
  for all using (exists (select 1 from admin_users where id = auth.uid()))
  with check (exists (select 1 from admin_users where id = auth.uid()));

create policy "admins manage own row" on admin_users
  for select using (id = auth.uid());
create policy "admins read logs" on activity_logs
  for select using (exists (select 1 from admin_users where id = auth.uid()));
create policy "admins write logs" on activity_logs
  for insert with check (exists (select 1 from admin_users where id = auth.uid()));
create policy "admins manage homepage" on homepage_sections
  for all using (exists (select 1 from admin_users where id = auth.uid()))
  with check (exists (select 1 from admin_users where id = auth.uid()));
create policy "admins manage settings" on site_settings
  for all using (exists (select 1 from admin_users where id = auth.uid()))
  with check (exists (select 1 from admin_users where id = auth.uid()));
create policy "admins manage imports" on import_jobs
  for all using (exists (select 1 from admin_users where id = auth.uid()))
  with check (exists (select 1 from admin_users where id = auth.uid()));
