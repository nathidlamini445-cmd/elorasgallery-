-- The Gallery — Supabase schema
-- Run this in the Supabase SQL Editor (Dashboard → SQL → New query)

-- Photos metadata
create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null unique,
  caption text not null default '',
  sort_order integer not null default 0,
  width integer,
  height integer,
  created_at timestamptz not null default now()
);

create index if not exists photos_sort_order_idx on public.photos (sort_order asc, created_at desc);

alter table public.photos enable row level security;

-- Public can view the exhibit
create policy "Public can read photos"
  on public.photos for select
  to anon, authenticated
  using (true);

-- Only authenticated admin can manage photos
create policy "Authenticated can insert photos"
  on public.photos for insert
  to authenticated
  with check (true);

create policy "Authenticated can update photos"
  on public.photos for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated can delete photos"
  on public.photos for delete
  to authenticated
  using (true);

-- Storage bucket for exhibit images
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'gallery',
  'gallery',
  true,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Public read access to gallery images
create policy "Public can view gallery images"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'gallery');

-- Authenticated upload (INSERT + SELECT + UPDATE needed for upserts)
create policy "Authenticated can upload gallery images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'gallery');

create policy "Authenticated can update gallery images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'gallery')
  with check (bucket_id = 'gallery');

create policy "Authenticated can delete gallery images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'gallery');

-- Live gallery updates when admin hangs or removes a piece
do $$
begin
  alter publication supabase_realtime add table public.photos;
exception
  when duplicate_object then null;
end $$;
