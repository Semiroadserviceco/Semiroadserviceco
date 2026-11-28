-- Semi Road Service: database for help requests (jobs) and invoices.
-- Paste this whole file into Supabase > SQL Editor > New query, then click Run.

create table if not exists public.jobs (
  id              bigint generated always as identity primary key,
  created_at      timestamptz not null default now(),
  status          text not null default 'new'
                  check (status in ('new', 'on_the_way', 'done', 'cancelled')),

  -- What the driver sends from the website form
  driver_name     text,
  driver_phone    text not null,
  company         text,
  unit_number     text,
  highway         text,
  location        text not null,          -- mile marker, exit or place
  problem         text,
  details         text,
  billing_email   text,                   -- where the invoice is sent
  po_number       text,

  -- Filled in by the owner when the job is finished
  invoice_number  text unique,
  invoice_lines   jsonb,                  -- [{description, qty, unit_price, taxable}]
  tax_rate        numeric(5,3) default 0, -- percent applied to taxable lines (parts)
  invoice_total   numeric(10,2),
  invoice_sent_at timestamptz,
  owner_notes     text
);

create index if not exists jobs_created_at_idx on public.jobs (created_at desc);

-- Invoice numbers like SRS-1001, SRS-1002, ...
create sequence if not exists public.invoice_seq start 1001;

create or replace function public.next_invoice_number()
returns text language sql security definer set search_path = public as $$
  select 'SRS-' || nextval('public.invoice_seq')::text;
$$;
revoke all on function public.next_invoice_number() from public, anon, authenticated;

-- Who counts as the owner (the only person who can see and change jobs).
create table if not exists public.owners (
  email text primary key
);
alter table public.owners enable row level security;  -- no policies: invisible from the browser

create or replace function public.is_owner()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.owners where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

-- Security: nobody can read or change jobs from the browser except the signed-in owner.
-- New requests are added only through the submit-request function (it uses the service key).
alter table public.jobs enable row level security;

drop policy if exists "owner can read jobs" on public.jobs;
create policy "owner can read jobs" on public.jobs
  for select to authenticated using (public.is_owner());

drop policy if exists "owner can update jobs" on public.jobs;
create policy "owner can update jobs" on public.jobs
  for update to authenticated using (public.is_owner()) with check (public.is_owner());

-- IMPORTANT: put the email you will sign in with here before you click Run.
insert into public.owners (email) values ('YOUR-EMAIL@example.com')
  on conflict do nothing;
