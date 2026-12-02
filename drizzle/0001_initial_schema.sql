-- STIC initial PostgreSQL schema for Supabase
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'editor' check (role in ('admin','editor')),
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.is_stic_admin_or_editor()
returns boolean language sql stable security definer set search_path=public as $$
  select exists(select 1 from public.profiles p where p.id=auth.uid() and p.is_active=true and p.role in ('admin','editor'));
$$;
create or replace function public.is_stic_admin()
returns boolean language sql stable security definer set search_path=public as $$
  select exists(select 1 from public.profiles p where p.id=auth.uid() and p.is_active=true and p.role='admin');
$$;

create table if not exists public.service_categories (id uuid primary key default gen_random_uuid(), slug text unique not null, created_at timestamptz not null default now());
create table if not exists public.services (id uuid primary key default gen_random_uuid(), category_id uuid references public.service_categories(id) on delete set null, status text not null default 'draft' check(status in ('draft','published','archived')), featured boolean not null default false, cover_image text, sort_order integer not null default 0, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.service_translations (id uuid primary key default gen_random_uuid(), service_id uuid not null references public.services(id) on delete cascade, locale text not null check(locale in ('es','en')), title text not null, slug text not null, description text not null default '', content text not null default '', meta_title text, meta_description text, unique(service_id,locale), unique(locale,slug));

create table if not exists public.product_categories (id uuid primary key default gen_random_uuid(), slug text unique not null, created_at timestamptz not null default now());
create table if not exists public.products (id uuid primary key default gen_random_uuid(), category_id uuid references public.product_categories(id) on delete set null, status text not null default 'draft' check(status in ('draft','published','archived')), featured boolean not null default false, cover_image text, material text, technical_data jsonb not null default '{}'::jsonb, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.product_translations (id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade, locale text not null check(locale in ('es','en')), title text not null, slug text not null, description text not null default '', content text not null default '', meta_title text, meta_description text, unique(product_id,locale), unique(locale,slug));
create table if not exists public.product_images (id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade, storage_path text not null, alt_text text, sort_order integer not null default 0, created_at timestamptz not null default now());

create table if not exists public.projects (id uuid primary key default gen_random_uuid(), status text not null default 'draft' check(status in ('draft','published','archived')), featured boolean not null default false, cover_image text, category text, completed_at date, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.project_translations (id uuid primary key default gen_random_uuid(), project_id uuid not null references public.projects(id) on delete cascade, locale text not null check(locale in ('es','en')), title text not null, slug text not null, description text not null default '', content text not null default '', meta_title text, meta_description text, unique(project_id,locale), unique(locale,slug));
create table if not exists public.project_images (id uuid primary key default gen_random_uuid(), project_id uuid not null references public.projects(id) on delete cascade, storage_path text not null, alt_text text, sort_order integer not null default 0, created_at timestamptz not null default now());

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(), name text not null, company text not null default '', email text not null, phone text not null, service text not null, message text not null,
  attachment_path text, status text not null default 'new' check(status in ('new','reviewing','contacted','quote_sent','closed','discarded')),
  source text not null default 'website', assigned_to uuid references public.profiles(id) on delete set null, attended_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.inquiry_notes (id uuid primary key default gen_random_uuid(), inquiry_id uuid not null references public.inquiries(id) on delete cascade, author_id uuid references public.profiles(id) on delete set null, note text not null, created_at timestamptz not null default now());
create table if not exists public.media (id uuid primary key default gen_random_uuid(), storage_path text not null, file_name text not null, mime_type text, alt_text text, category text, uploaded_by uuid references public.profiles(id) on delete set null, created_at timestamptz not null default now());
create table if not exists public.site_settings (key text primary key, value jsonb not null default '{}'::jsonb, updated_by uuid references public.profiles(id) on delete set null, updated_at timestamptz not null default now());
create table if not exists public.social_links (id uuid primary key default gen_random_uuid(), platform text not null, url text not null, is_active boolean not null default true, sort_order integer not null default 0, unique(platform));

create index if not exists idx_services_status on public.services(status);
create index if not exists idx_products_status on public.products(status);
create index if not exists idx_projects_status on public.projects(status);
create index if not exists idx_inquiries_status_created on public.inquiries(status,created_at desc);
create index if not exists idx_inquiries_email on public.inquiries(email);
create index if not exists idx_inquiry_notes_inquiry on public.inquiry_notes(inquiry_id,created_at desc);

-- Create a profile for each Auth user. New accounts remain inactive until an admin enables them.
create or replace function public.handle_new_auth_user()
returns trigger language plpgsql security definer set search_path=public as $$
begin
  insert into public.profiles(id,full_name,role,is_active) values(new.id,coalesce(new.raw_user_meta_data->>'full_name',''), 'editor', false) on conflict(id) do nothing;
  return new;
end; $$;
drop trigger if exists on_auth_user_created_stic on auth.users;
create trigger on_auth_user_created_stic after insert on auth.users for each row execute procedure public.handle_new_auth_user();

alter table public.profiles enable row level security;
alter table public.service_categories enable row level security;
alter table public.services enable row level security;
alter table public.service_translations enable row level security;
alter table public.product_categories enable row level security;
alter table public.products enable row level security;
alter table public.product_translations enable row level security;
alter table public.product_images enable row level security;
alter table public.projects enable row level security;
alter table public.project_translations enable row level security;
alter table public.project_images enable row level security;
alter table public.inquiries enable row level security;
alter table public.inquiry_notes enable row level security;
alter table public.media enable row level security;
alter table public.site_settings enable row level security;
alter table public.social_links enable row level security;

create policy "profile self read or admin" on public.profiles for select using (id=auth.uid() or public.is_stic_admin());
create policy "admin manages profiles" on public.profiles for all using (public.is_stic_admin()) with check (public.is_stic_admin());

do $$ declare t text; begin
  foreach t in array array['service_categories','services','service_translations','product_categories','products','product_translations','product_images','projects','project_translations','project_images','inquiries','inquiry_notes','media','site_settings','social_links'] loop
    execute format('create policy "staff read %1$s" on public.%1$I for select using (public.is_stic_admin_or_editor())',t);
    execute format('create policy "admin editor manage %1$s" on public.%1$I for all using (public.is_stic_admin_or_editor()) with check (public.is_stic_admin_or_editor())',t);
  end loop;
end $$;

-- Private storage bucket for commercial inquiry attachments.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('inquiry-files','inquiry-files',false,8388608,array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict(id) do nothing;
-- Public form uploads are performed server-side with the service role key; no anonymous Storage policy is created.

-- Published content is readable by website visitors. Drafts remain staff-only.
create policy "public reads published services" on public.services for select using (status='published');
create policy "public reads published service translations" on public.service_translations for select using (exists(select 1 from public.services s where s.id=service_id and s.status='published'));
create policy "public reads published products" on public.products for select using (status='published');
create policy "public reads published product translations" on public.product_translations for select using (exists(select 1 from public.products p where p.id=product_id and p.status='published'));
create policy "public reads published product images" on public.product_images for select using (exists(select 1 from public.products p where p.id=product_id and p.status='published'));
create policy "public reads published projects" on public.projects for select using (status='published');
create policy "public reads published project translations" on public.project_translations for select using (exists(select 1 from public.projects p where p.id=project_id and p.status='published'));
create policy "public reads published project images" on public.project_images for select using (exists(select 1 from public.projects p where p.id=project_id and p.status='published'));
