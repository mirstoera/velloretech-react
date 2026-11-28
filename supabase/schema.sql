-- VELLORETECH Enquiries Schema for Supabase (Free Plan)
-- Run this once in your Supabase Dashboard -> SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  ticket_id text not null,
  full_name text not null,
  business_name text not null,
  email text not null,
  phone text not null,
  city text not null default '-',
  service_interested text not null,
  consultation_mode text not null default 'Home page form',
  timeline text not null default 'This Month (Within 30 Days)',
  project_description text not null,
  source_page text not null default 'home',
  status text not null default 'new',
  created_at timestamptz not null default now(),

  constraint enquiries_full_name_len check (char_length(trim(full_name)) >= 2),
  constraint enquiries_business_name_len check (char_length(trim(business_name)) >= 2),
  constraint enquiries_email_format check (position('@' in trim(email)) > 1),
  constraint enquiries_phone_len check (char_length(trim(phone)) between 8 and 20),
  constraint enquiries_service_len check (char_length(trim(service_interested)) >= 1),
  constraint enquiries_desc_len check (char_length(trim(project_description)) >= 8)
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_ticket_id_idx on public.enquiries (ticket_id);

-- Lock down table with Row Level Security so public static-site visitors
-- can submit new enquiries (INSERT) but cannot read/modify/delete others' leads.
alter table public.enquiries enable row level security;

grant usage on schema public to anon, authenticated;
grant insert on table public.enquiries to anon, authenticated;

drop policy if exists "Allow public enquiry submissions" on public.enquiries;
create policy "Allow public enquiry submissions"
  on public.enquiries
  for insert
  to anon, authenticated
  with check (
    status = 'new'
    and source_page in ('home', 'enquiry-page')
  );
