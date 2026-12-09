-- One row per view of a private proposal or audit page (RAVEN brief, 5.1).
--
-- Written only by the website's /api/proposal-view route, with the service
-- role; read by RAVEN over its own database connection. Nothing in a row
-- identifies a person: no IP address, no user agent, no cookie, no
-- identifier. The privacy policy (content/legal.ts) says exactly this.
--
-- RLS is on with no policies, so the Data API's browser roles can neither
-- read nor write. The website's service role may insert and nothing else.

create table public.document_views (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('proposal', 'audit')),
  slug text not null check (length(slug) between 1 and 200),
  viewed_at timestamptz not null default now(),
  country_code text check (country_code ~ '^[A-Z]{2}$'),
  device text not null check (device in ('Phone', 'Tablet', 'Desktop'))
);

create index document_views_kind_slug_viewed_at_idx
  on public.document_views (kind, slug, viewed_at desc);

alter table public.document_views enable row level security;

-- Supabase grants every new public table to its API roles. Take that back,
-- then give the service role insert only. Guarded, so the same file also runs
-- on a database without Supabase's roles (RAVEN's development copy).
do $$
begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    revoke all on public.document_views from anon;
  end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    revoke all on public.document_views from authenticated;
  end if;
  if exists (select 1 from pg_roles where rolname = 'service_role') then
    revoke all on public.document_views from service_role;
    grant insert on public.document_views to service_role;
  end if;
end
$$;
