-- Goo — schema, RLS and storage.  Run in Supabase → SQL Editor (or `supabase db push`).

create extension if not exists "pgcrypto";

-- ───────── profiles & roles ─────────
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'user' check (role in ('user','admin')),
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.email));
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- ───────── units ─────────
create table if not exists public.units (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_en text not null,
  title_ar text not null,
  description_en text not null default '',
  description_ar text not null default '',
  city_en text not null default '',
  city_ar text not null default '',
  district_en text not null default '',
  district_ar text not null default '',
  price_daily numeric(12,2) not null default 0,
  price_weekly numeric(12,2) not null default 0,
  price_monthly numeric(12,2) not null default 0,
  currency text not null default 'EGP',
  bedrooms int not null default 1,
  bathrooms int not null default 1,
  guests int not null default 2,
  area_sqm int not null default 60,
  floor int,
  amenities text[] not null default '{}',
  images text[] not null default '{}',
  is_featured boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- ───────── bookings ─────────
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid not null references public.units(id) on delete cascade,
  name text not null,
  phone text not null,
  email text,
  check_in date not null,
  check_out date not null,
  guests int not null default 1,
  period_type text not null default 'daily' check (period_type in ('daily','weekly','monthly')),
  total numeric(12,2) not null default 0,
  status text not null default 'pending' check (status in ('pending','confirmed','cancelled')),
  notes text,
  created_at timestamptz not null default now(),
  check (check_out > check_in)
);

-- ───────── inquiries ─────────
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- ───────── testimonials & faqs ─────────
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role_en text not null default '',
  role_ar text not null default '',
  text_en text not null,
  text_ar text not null,
  rating int not null default 5 check (rating between 1 and 5),
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  q_en text not null,
  q_ar text not null,
  a_en text not null,
  a_ar text not null,
  sort int not null default 0
);

-- ───────── RLS ─────────
alter table public.profiles enable row level security;
alter table public.units enable row level security;
alter table public.bookings enable row level security;
alter table public.inquiries enable row level security;
alter table public.testimonials enable row level security;
alter table public.faqs enable row level security;

create policy "profiles: read own or admin" on public.profiles for select
  using (id = auth.uid() or public.is_admin());
create policy "profiles: admin manage" on public.profiles for all
  using (public.is_admin()) with check (public.is_admin());

create policy "units: public read published" on public.units for select
  using (is_published or public.is_admin());
create policy "units: admin write" on public.units for all
  using (public.is_admin()) with check (public.is_admin());

create policy "bookings: anyone can request" on public.bookings for insert
  with check (status = 'pending');
create policy "bookings: admin all" on public.bookings for all
  using (public.is_admin()) with check (public.is_admin());

create policy "inquiries: anyone can send" on public.inquiries for insert
  with check (is_read = false);
create policy "inquiries: admin all" on public.inquiries for all
  using (public.is_admin()) with check (public.is_admin());

create policy "testimonials: public read" on public.testimonials for select
  using (is_published or public.is_admin());
create policy "testimonials: admin write" on public.testimonials for all
  using (public.is_admin()) with check (public.is_admin());

create policy "faqs: public read" on public.faqs for select using (true);
create policy "faqs: admin write" on public.faqs for all
  using (public.is_admin()) with check (public.is_admin());

-- Public can see which dates are taken without exposing guest data.
create or replace function public.unit_busy_ranges(p_unit uuid)
returns table (check_in date, check_out date)
language sql stable security definer set search_path = public as $$
  select b.check_in, b.check_out from public.bookings b
  where b.unit_id = p_unit and b.status = 'confirmed' and b.check_out >= current_date;
$$;
grant execute on function public.unit_busy_ranges(uuid) to anon, authenticated;

-- ───────── storage ─────────
insert into storage.buckets (id, name, public)
values ('unit-images', 'unit-images', true)
on conflict (id) do nothing;

create policy "unit-images: public read" on storage.objects for select
  using (bucket_id = 'unit-images');
create policy "unit-images: admin insert" on storage.objects for insert
  with check (bucket_id = 'unit-images' and public.is_admin());
create policy "unit-images: admin update" on storage.objects for update
  using (bucket_id = 'unit-images' and public.is_admin());
create policy "unit-images: admin delete" on storage.objects for delete
  using (bucket_id = 'unit-images' and public.is_admin());

-- ───────── make yourself admin (after signing up once) ─────────
-- update public.profiles set role = 'admin' where id = (select id from auth.users where email = 'YOU@EXAMPLE.COM');
