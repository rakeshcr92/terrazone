-- Leads captured by the public landing page's "get started" form.
-- Required by src/lib/submit-lead.ts; the form errors until this is applied.

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text not null default '',
  role text not null default '',
  message text not null default '',
  source text not null default 'website-cta',
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);

alter table public.leads enable row level security;

-- The landing page is public and unauthenticated, so anon may INSERT only.
-- No select/update/delete policy exists, so leads are not readable from the
-- client with the anon key -- read them from the dashboard or a service-role
-- context.
drop policy if exists "anon can submit leads" on public.leads;
create policy "anon can submit leads"
  on public.leads
  for insert
  to anon, authenticated
  with check (true);
