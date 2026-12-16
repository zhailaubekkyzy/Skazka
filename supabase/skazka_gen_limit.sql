-- Применено в проект bcaipxnztlusjpppkhpj как миграция skazka_gen_limit (16.12.2026).
-- 16.12.2026: функция skazka_gen_allow заменена на skazka_gen_start (см. skazka_accounts.sql), таблица skazka_gens осталась.
-- Лимит бесплатных генераций сказки. Зовёт серверная функция api/story.js.
-- Сам IP не хранится, только его хэш.
-- Лимиты в сутки: 6 на посетителя (браузер), 15 на один IP (общий Wi-Fi), 300 на весь сайт.
create table if not exists skazka_gens(
  id bigserial primary key, created_at timestamptz default now(),
  visitor text not null, ip text);
create index if not exists skazka_gens_time on skazka_gens(created_at);
alter table skazka_gens enable row level security; -- политик нет: напрямую никто не читает и не пишет

create or replace function skazka_gen_allow(p_visitor text, p_ip text) returns boolean
language plpgsql security definer set search_path = public as $$
declare since timestamptz := now() - interval '24 hours';
begin
  if (select count(*) from skazka_gens where created_at > since) >= 300 then return false; end if;
  if (select count(*) from skazka_gens where created_at > since and visitor = p_visitor) >= 6 then return false; end if;
  if (select count(*) from skazka_gens where created_at > since and ip = p_ip) >= 15 then return false; end if;
  insert into skazka_gens(visitor, ip) values (left(p_visitor, 64), left(p_ip, 32));
  return true;
end $$;
revoke all on function skazka_gen_allow(text, text) from public;
grant execute on function skazka_gen_allow(text, text) to anon;
