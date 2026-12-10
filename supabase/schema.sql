-- Run this once in the Supabase SQL editor (Dashboard > SQL Editor > New query).

-- 1. Site content: one row (id = 1) with every editable text and price.
create table if not exists public.content (
  id int primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- 2. Gallery photos.
create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  url text not null,
  category text not null default 'Hall',
  caption text default '',
  created_at timestamptz not null default now()
);

-- 3. Booked dates. A date missing from this table is free.
create table if not exists public.bookings (
  date date primary key,
  status text not null default 'booked',
  created_at timestamptz not null default now()
);

-- 4. Enquiries from the website form.
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  occasion text default '',
  date date,
  guests text default '',
  message text default '',
  created_at timestamptz not null default now()
);

-- Row level security -------------------------------------------------------
alter table public.content enable row level security;
alter table public.gallery enable row level security;
alter table public.bookings enable row level security;
alter table public.enquiries enable row level security;

-- Everyone can read the public site data.
create policy "public reads content" on public.content for select using (true);
create policy "public reads gallery" on public.gallery for select using (true);
create policy "public reads bookings" on public.bookings for select using (true);

-- Only a signed-in owner (admin) can change anything.
create policy "admin writes content" on public.content for all to authenticated using (true) with check (true);
create policy "admin writes gallery" on public.gallery for all to authenticated using (true) with check (true);
create policy "admin writes bookings" on public.bookings for all to authenticated using (true) with check (true);

-- The form may insert an enquiry, but only the owner can read or delete them.
create policy "anyone sends enquiry" on public.enquiries for insert to anon, authenticated with check (true);
create policy "admin reads enquiries" on public.enquiries for select to authenticated using (true);
create policy "admin deletes enquiries" on public.enquiries for delete to authenticated using (true);

-- Storage bucket for gallery photos ----------------------------------------
insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict (id) do nothing;

create policy "public reads gallery files" on storage.objects
  for select using (bucket_id = 'gallery');
create policy "admin uploads gallery files" on storage.objects
  for insert to authenticated with check (bucket_id = 'gallery');
create policy "admin deletes gallery files" on storage.objects
  for delete to authenticated using (bucket_id = 'gallery');

-- Start with the default content row (the site also falls back to its own
-- default text when this row is missing).
insert into public.content (id, data) values (1, '{}'::jsonb)
on conflict (id) do nothing;
