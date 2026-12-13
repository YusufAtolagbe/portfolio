-- =====================================================================
-- Portfolio database setup. Paste this whole file into the Supabase
-- "SQL Editor" and press Run. It is safe to run more than once.
-- =====================================================================

-- 1. Two simple tables.
--    settings = one row with your name, tagline, contact links, CV link, etc.
--    items    = every project, job, skill group, certificate... (one row each)
create table if not exists public.settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  collection text not null,
  sort_order integer not null default 0,
  visible boolean not null default true,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists items_collection_order_idx on public.items (collection, sort_order);

-- 2. Security rules (Row Level Security).
--    The public can only READ. Only a signed-in user (you) can change anything.
alter table public.settings enable row level security;
alter table public.items enable row level security;

drop policy if exists "Public can read settings" on public.settings;
create policy "Public can read settings" on public.settings
  for select using (true);

drop policy if exists "Admin can change settings" on public.settings;
create policy "Admin can change settings" on public.settings
  for all to authenticated using (true) with check (true);

drop policy if exists "Public can read visible items" on public.items;
create policy "Public can read visible items" on public.items
  for select using (visible = true);

drop policy if exists "Admin can read all items" on public.items;
create policy "Admin can read all items" on public.items
  for select to authenticated using (true);

drop policy if exists "Admin can change items" on public.items;
create policy "Admin can change items" on public.items
  for all to authenticated using (true) with check (true);

-- 3. File storage bucket for images, videos and your CV.
--    Public means anyone can open a file if they have its link. Only you can upload or delete.
insert into storage.buckets (id, name, public, file_size_limit)
values ('media', 'media', true, 52428800)
on conflict (id) do update set public = true, file_size_limit = 52428800;

drop policy if exists "Admin can see media files" on storage.objects;
create policy "Admin can see media files" on storage.objects
  for select to authenticated using (bucket_id = 'media');

drop policy if exists "Admin can upload media" on storage.objects;
create policy "Admin can upload media" on storage.objects
  for insert to authenticated with check (bucket_id = 'media');

drop policy if exists "Admin can update media" on storage.objects;
create policy "Admin can update media" on storage.objects
  for update to authenticated using (bucket_id = 'media');

drop policy if exists "Admin can delete media" on storage.objects;
create policy "Admin can delete media" on storage.objects
  for delete to authenticated using (bucket_id = 'media');
