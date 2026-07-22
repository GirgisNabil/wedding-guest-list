-- ============================================================================
-- Wedding Guest List — Supabase schema
-- شغّل الكود ده كله في: Supabase Dashboard > SQL Editor > New query > Run
-- ============================================================================

-- 1) جدول المعازيم
create table if not exists public.guests (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  side         text not null default 'groom' check (side in ('groom', 'bride')),
  group_name   text,
  party_size   integer not null default 1 check (party_size >= 1),
  phone        text,
  rsvp_status  text not null default 'pending' check (rsvp_status in ('pending', 'yes', 'no')),
  notes        text,
  created_at   timestamptz not null default now()
);

-- فهرس بيسرّع الترتيب والتجميع
create index if not exists guests_side_group_idx on public.guests (side, group_name);
create index if not exists guests_created_at_idx on public.guests (created_at);

-- 2) تفعيل Row Level Security
alter table public.guests enable row level security;

-- 3) سياسة مفتوحة: أي حد معاه الـ anon key يقدر يقرا ويكتب.
--    (تطبيق خاص لشخصين — البساطة أهم من التحكم الصارم في الصلاحيات)
drop policy if exists "allow all with anon key" on public.guests;
create policy "allow all with anon key"
  on public.guests
  for all
  to anon, authenticated
  using (true)
  with check (true);

-- 4) تفعيل الـ Realtime على الجدول (عشان التزامن الفوري بين الموبايلين)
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
