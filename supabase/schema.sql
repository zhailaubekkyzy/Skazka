-- Полная схема «Мама, я в сказке!» для отдельного проекта Supabase (Франкфурт, 16.12.2026).
-- Применено в новый проект как миграция skazka_schema. Старые файлы skazka_tracking.sql, skazka_gen_limit.sql,
-- skazka_accounts.sql — история для старого проекта bcaipxnztlusjpppkhpj (на паузе).

-- ===== Аналитика (anon может только вставлять) =====
create table if not exists skazka_events(
  id bigserial primary key, created_at timestamptz not null default now(),
  visitor text check (char_length(visitor) <= 64),
  event text not null check (event in ('visit','start','generated','read','unlock','pay','wait','picerr')), -- picerr: причина сбоя картинки в theme
  lang text check (char_length(lang) <= 8), age text check (char_length(age) <= 12), theme text check (char_length(theme) <= 32));
create table if not exists skazka_orders(
  id bigserial primary key, created_at timestamptz not null default now(),
  visitor text, name text, email text, phone text, details jsonb);
create table if not exists skazka_waitlist(
  id bigserial primary key, created_at timestamptz not null default now(),
  visitor text, email text, phone text, lang text);
alter table skazka_events enable row level security;
alter table skazka_orders enable row level security;
alter table skazka_waitlist enable row level security;
create policy skazka_events_insert on skazka_events for insert to anon, authenticated with check (true);
create policy skazka_orders_insert on skazka_orders for insert to anon, authenticated with check (true);
create policy skazka_waitlist_insert on skazka_waitlist for insert to anon, authenticated with check (true);

create or replace function skazka_stats() returns table(event text, people bigint, total bigint)
language sql security definer set search_path = public as $$
  select e.event, count(distinct e.visitor), count(*) from public.skazka_events e group by e.event
$$;
revoke all on function skazka_stats() from public;
grant execute on function skazka_stats() to anon, authenticated;

-- ===== Попытки генерации (доступ только через функции) =====
create table if not exists skazka_gens(
  id bigserial primary key, created_at timestamptz default now(),
  visitor text not null, ip text, user_id uuid, token uuid default gen_random_uuid(),
  kind text not null default 'story');
create index if not exists skazka_gens_time on skazka_gens(created_at);
create index if not exists skazka_gens_user on skazka_gens(user_id);
create index if not exists skazka_gens_visitor on skazka_gens(visitor);
alter table skazka_gens enable row level security;

-- ===== Аккаунты: сказки =====
create table if not exists skazka_stories(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  created_at timestamptz default now(),
  title text, form jsonb, story jsonb, photo_path text, paid boolean default false);
create index if not exists skazka_stories_user on skazka_stories(user_id, created_at desc);
alter table skazka_stories enable row level security;
create policy skazka_stories_own_select on skazka_stories for select to authenticated using (user_id = auth.uid());
create policy skazka_stories_own_insert on skazka_stories for insert to authenticated with check (user_id = auth.uid());
create policy skazka_stories_own_update on skazka_stories for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy skazka_stories_own_delete on skazka_stories for delete to authenticated using (user_id = auth.uid());

-- ===== Лимит 3 сказки =====
-- kind: story (3 всего) | page (30 в сутки) | img (60 всего на аккаунт + 40 за каждую оплаченную сказку, 80/сутки на IP, 250/сутки на сайт)
--       | look («Вещи моего ребёнка»: 20/сутки на аккаунт, 40/сутки на IP, 400/сутки на сайт)
create or replace function skazka_gen_start(p_visitor text, p_ip text, p_kind text default 'story') returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  anon boolean := coalesce((auth.jwt()->>'is_anonymous')::boolean, true);
  require_register constant boolean := false; -- включить, когда подключим вход по email/SMS
  kind text := case when p_kind in ('page','img','look') then p_kind else 'story' end;
  used int; tok uuid; since timestamptz := now() - interval '24 hours';
  lim int := 3 + skazka_bonus(uid); -- 3 бесплатные + 1 за каждую оплаченную + открытия коллекции (supabase/skazka_pay.sql)
begin
  if kind = 'img' then
    if (select count(*) from skazka_gens g where g.kind = 'img'
        and case when uid is not null then g.user_id = uid else g.user_id is null and g.visitor = p_visitor end) >= 60 + 40 * skazka_bonus(uid) -- +40 за каждую оплаченную сказку и открытие сборника
      then return jsonb_build_object('status','limit'); end if;
    if (select count(*) from skazka_gens g where g.kind = 'img' and g.created_at > since) >= 250 then return jsonb_build_object('status','busy'); end if;
    if (select count(*) from skazka_gens g where g.kind = 'img' and g.created_at > since and g.ip = p_ip) >= 80 then return jsonb_build_object('status','busy'); end if;
    insert into skazka_gens(visitor, ip, user_id, kind) values (left(p_visitor,64), left(p_ip,32), uid, 'img') returning token into tok;
    return jsonb_build_object('status','ok','token',tok);
  end if;
  if kind = 'look' then
    if (select count(*) from skazka_gens g where g.kind = 'look' and g.created_at > since
        and case when uid is not null then g.user_id = uid else g.user_id is null and g.visitor = p_visitor end) >= 20
      then return jsonb_build_object('status','limit'); end if;
    if (select count(*) from skazka_gens g where g.kind = 'look' and g.created_at > since) >= 400 then return jsonb_build_object('status','busy'); end if;
    if (select count(*) from skazka_gens g where g.kind = 'look' and g.created_at > since and g.ip = p_ip) >= 40 then return jsonb_build_object('status','busy'); end if;
    insert into skazka_gens(visitor, ip, user_id, kind) values (left(p_visitor,64), left(p_ip,32), uid, 'look') returning token into tok;
    return jsonb_build_object('status','ok','token',tok);
  end if;
  if kind = 'page' then
    if (select count(*) from skazka_gens g where g.kind = 'page' and g.created_at > since
        and case when uid is not null then g.user_id = uid else g.user_id is null and g.visitor = p_visitor end) >= 30
      then return jsonb_build_object('status','busy'); end if;
    insert into skazka_gens(visitor, ip, user_id, kind) values (left(p_visitor,64), left(p_ip,32), uid, 'page') returning token into tok;
    return jsonb_build_object('status','ok','token',tok);
  end if;
  select count(*) into used from skazka_gens g where g.kind = 'story'
    and case when uid is not null then g.user_id = uid else g.user_id is null and g.visitor = p_visitor end;
  if used >= lim then return jsonb_build_object('status','limit','left',0); end if;
  if require_register and anon and used >= 1 then return jsonb_build_object('status','register','left',lim-used); end if;
  if (select count(*) from skazka_gens g where g.kind = 'story' and g.created_at > since) >= 300 then return jsonb_build_object('status','busy'); end if;
  if (select count(*) from skazka_gens g where g.kind = 'story' and g.created_at > since and g.ip = p_ip) >= 15 then return jsonb_build_object('status','busy'); end if;
  insert into skazka_gens(visitor, ip, user_id) values (left(p_visitor,64), left(p_ip,32), uid) returning token into tok;
  return jsonb_build_object('status','ok','token',tok,'left',lim-used-1);
end $$;
create or replace function skazka_gen_left(p_visitor text) returns int
language sql security definer set search_path = public stable as $$
  select greatest(0, 3 + skazka_bonus(auth.uid()) - (select count(*) from skazka_gens g where g.kind = 'story' and
    case when auth.uid() is not null then g.user_id = auth.uid() else g.user_id is null and g.visitor = p_visitor end))::int
$$;
-- Вернуть попытку, если ИИ не смог написать сказку. Токен знает только сервер.
create or replace function skazka_gen_cancel(p_token uuid) returns void
language sql security definer set search_path = public as $$
  delete from skazka_gens where token = p_token and created_at > now() - interval '10 minutes'
$$;

-- Удалить свой аккаунт целиком (сказки удалятся каскадом; фото сайт удаляет перед этим).
create or replace function skazka_delete_me() returns void
language sql security definer set search_path = public, auth as $$
  delete from auth.users where id = auth.uid()
$$;


revoke all on function skazka_gen_left(text), skazka_gen_start(text,text,text), skazka_gen_cancel(uuid), skazka_delete_me() from public, anon, authenticated;
grant execute on function skazka_gen_left(text), skazka_gen_start(text,text,text), skazka_gen_cancel(uuid) to anon, authenticated;
grant execute on function skazka_delete_me() to authenticated;

-- ===== Фото детей =====
-- Фото детей: закрытая папка, путь {user_id}/..., видит только владелец.
insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
  values ('skazka-photos', 'skazka-photos', false, 5242880, array['image/jpeg','image/png','image/webp'])
  on conflict (id) do nothing;
create policy skazka_photos_own_select on storage.objects for select to authenticated
  using (bucket_id = 'skazka-photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy skazka_photos_own_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'skazka-photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy skazka_photos_own_update on storage.objects for update to authenticated
  using (bucket_id = 'skazka-photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy skazka_photos_own_delete on storage.objects for delete to authenticated
  using (bucket_id = 'skazka-photos' and (storage.foldername(name))[1] = auth.uid()::text);

