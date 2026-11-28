-- Run this once in Supabase Dashboard > SQL Editor.

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  price numeric(10, 2),
  category text not null,
  image_url text,
  is_featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.occasions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  sort_order integer not null default 0
);

create table if not exists public.occasion_products (
  id uuid primary key default gen_random_uuid(),
  occasion_id uuid not null references public.occasions(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  sort_order integer not null default 0,
  unique (occasion_id, product_id)
);

alter table public.products enable row level security;
alter table public.occasions enable row level security;
alter table public.occasion_products enable row level security;

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
  on public.products for select to anon, authenticated using (true);

drop policy if exists "Public can read occasions" on public.occasions;
create policy "Public can read occasions"
  on public.occasions for select to anon, authenticated using (true);

drop policy if exists "Public can read occasion products" on public.occasion_products;
create policy "Public can read occasion products"
  on public.occasion_products for select to anon, authenticated using (true);

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do update set public = excluded.public;

drop policy if exists "Public can view product images" on storage.objects;
create policy "Public can view product images"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'product-images');

-- This grants the customer site read-only access. Give write access to the
-- admin portal separately; never put the service-role key in this frontend.
