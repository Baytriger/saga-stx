-- SAGA waitlist schema
-- Run this in the Supabase SQL editor (or via `supabase db push`).

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  role text,
  created_at timestamptz not null default now(),
  constraint waitlist_email_unique unique (email)
);

create index if not exists waitlist_created_at_idx on public.waitlist (created_at desc);

-- Row Level Security: locked down entirely. The Next.js API route writes
-- using the SERVICE ROLE key from the server, which bypasses RLS, so no
-- public insert/select policy is needed or created. This means the table
-- cannot be read or written directly from the browser under any anon key.
alter table public.waitlist enable row level security;

-- (Optional, commented out) if you ever want anon-key inserts directly
-- from the browser instead of going through the API route, uncomment:
--
-- create policy "Allow anon insert" on public.waitlist
--   for insert
--   to anon
--   with check (true);
