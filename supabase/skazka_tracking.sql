-- Применено в проект bcaipxnztlusjpppkhpj как миграция skazka_tracking (14.12.2026).
-- Здесь для справки; повторно не запускать.
create table if not exists skazka_events(
  id bigserial primary key, created_at timestamptz default now(),
  visitor text not null, event text not null check (event in ('visit','start','generated','read','unlock','pay','wait')),
  lang text, age text, theme text);
create table if not exists skazka_orders(
  id bigserial primary key, created_at timestamptz default now(),
  visitor text, name text, email text, phone text, details jsonb);
create table if not exists skazka_waitlist(
  id bigserial primary key, created_at timestamptz default now(),
  visitor text, email text, phone text, lang text);
alter table skazka_events enable row level security;
alter table skazka_orders enable row level security;
alter table skazka_waitlist enable row level security;
-- anon: только вставка
-- create policy ... for insert to anon with check (true);  (на каждую таблицу)
-- Статистика без доступа к строкам:
-- create function skazka_stats() returns table(event text, people bigint, total bigint)
--   language sql security definer as $$ select event, count(distinct visitor), count(*) from skazka_events group by event $$;
-- grant execute on function skazka_stats() to anon;
