-- Supabase Postgres Durable Lead Queue Schema with Row Level Security (RLS)
-- Deploy this table before connecting SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.

create table if not exists public.lead_submissions (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  idempotency_key text unique,
  routing_queue text not null check (
    routing_queue in (
      'EMERGENCY_DISPATCH',
      'SEAI_RETROFIT_DESK',
      'SOLAR_HYBRID_DESK',
      'GENERAL_ENGINEERING'
    )
  ),
  priority text not null check (priority in ('urgent', 'high', 'standard')),
  full_name text not null,
  email text not null,
  phone text not null,
  eircode text not null,
  county text,
  service_type text not null,
  property_type text,
  current_fuel text,
  estimated_kw numeric(4,1),
  project_notes text,
  gdpr_consent boolean not null default false,
  marketing_opt_in boolean not null default false,
  consent_timestamp timestamptz not null default now(),
  crm_sync_status text not null default 'queued',
  created_at timestamptz not null default now()
);

alter table public.lead_submissions enable row level security;

-- Deny all direct anon/authenticated reads or writes; server API uses service_role key only.
drop policy if exists "deny_public_access" on public.lead_submissions;
create policy "deny_public_access"
  on public.lead_submissions
  for all
  to anon, authenticated
  using (false)
  with check (false);
