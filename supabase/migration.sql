-- ============================================================================
-- Wedding Guest List — Supabase schema
-- Run all of this in: Supabase Dashboard > SQL Editor > New query > Run
-- ============================================================================

-- 1) Guests table
create table if not exists public.guests (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  side         text not null default 'groom' check (side in ('groom', 'bride')),
  group_name   text,
  party_size   integer not null default 1 check (party_size >= 1),
  created_at   timestamptz not null default now()
);

-- Indexes to speed up ordering and grouping
create index if not exists guests_side_group_idx on public.guests (side, group_name);
create index if not exists guests_created_at_idx on public.guests (created_at);

-- 2) Enable Row Level Security
alter table public.guests enable row level security;

-- 3) Permissive policy: anyone holding the anon key can read and write.
--    (Private 2-person app — simplicity over strict access control.)
drop policy if exists "allow all with anon key" on public.guests;
create policy "allow all with anon key"
  on public.guests
  for all
  to anon, authenticated
  using (true)
  with check (true);

-- 4) Enable Realtime on the table (for instant sync between both phones)
alter table public.guests replica identity full;

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'guests'
  ) then
    alter publication supabase_realtime add table public.guests;
  end if;
end
$$;

-- ============================================================================
-- 5) Shared app settings (key/value) — e.g. the headcount goal.
--    Stored in the DB so both people share the same value, synced in realtime.
-- ============================================================================
create table if not exists public.settings (
  key         text primary key,
  value       text,
  updated_at  timestamptz not null default now()
);

alter table public.settings enable row level security;

drop policy if exists "allow all with anon key" on public.settings;
create policy "allow all with anon key"
  on public.settings
  for all
  to anon, authenticated
  using (true)
  with check (true);

alter table public.settings replica identity full;

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'settings'
  ) then
    alter publication supabase_realtime add table public.settings;
  end if;
end
$$;

-- Seed a starting headcount goal (only if not already set).
-- Editing the goal in the app overrides this value.
insert into public.settings (key, value)
values ('headcount_goal', '350')
on conflict (key) do nothing;
