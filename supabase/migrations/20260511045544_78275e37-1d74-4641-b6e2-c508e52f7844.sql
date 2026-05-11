create table if not exists public.sitemap_url_snapshots (
  id uuid primary key default gen_random_uuid(),
  sitemap_name text not null,
  url text not null,
  first_seen_at timestamptz not null default now(),
  last_pinged_at timestamptz,
  ping_status text,
  unique (sitemap_name, url)
);
create index if not exists idx_sitemap_url_snapshots_name on public.sitemap_url_snapshots(sitemap_name);
create index if not exists idx_sitemap_url_snapshots_pinged on public.sitemap_url_snapshots(last_pinged_at);
alter table public.sitemap_url_snapshots enable row level security;
drop policy if exists "Admins read sitemap snapshots" on public.sitemap_url_snapshots;
create policy "Admins read sitemap snapshots"
  on public.sitemap_url_snapshots for select
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

create table if not exists public.sitemap_refresh_runs (
  id uuid primary key default gen_random_uuid(),
  ran_at timestamptz not null default now(),
  total_urls int not null default 0,
  new_urls int not null default 0,
  pinged_indexnow int not null default 0,
  google_sitemap_status int,
  details jsonb
);
alter table public.sitemap_refresh_runs enable row level security;
drop policy if exists "Admins read sitemap runs" on public.sitemap_refresh_runs;
create policy "Admins read sitemap runs"
  on public.sitemap_refresh_runs for select
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));