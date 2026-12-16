-- Применено в проект bcaipxnztlusjpppkhpj как миграция skazka_accounts (16.12.2026).
-- Аккаунты (Supabase Auth: сначала анонимный, потом email/SMS), сохранённые сказки, фото детей, лимит 6 сказок.

-- Сказки: каждый видит только свои.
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

-- Попытки генерации: считаем по аккаунту (или по браузеру, если аккаунта нет).
alter table skazka_gens add column if not exists user_id uuid;
alter table skazka_gens add column if not exists token uuid default gen_random_uuid();
create index if not exists skazka_gens_user on skazka_gens(user_id);
create index if not exists skazka_gens_visitor on skazka_gens(visitor);
drop function if exists skazka_gen_allow(text, text);

-- Сколько бесплатных сказок осталось.
create or replace function skazka_gen_left(p_visitor text) returns int
language sql security definer set search_path = public stable as $$
  select greatest(0, 6 - (select count(*) from skazka_gens
    where case when auth.uid() is not null then user_id = auth.uid() else user_id is null and visitor = p_visitor end))::int
$$;

-- Начать генерацию. Зовёт только сервер (api/story.js) с токеном пользователя.
-- status: ok | limit (6 всего) | register (нужна регистрация, пока выключено) | busy (лимит IP/сайта за сутки)
create or replace function skazka_gen_start(p_visitor text, p_ip text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  anon boolean := coalesce((auth.jwt()->>'is_anonymous')::boolean, true);
  require_register constant boolean := false; -- включить, когда подключим вход по email/SMS
  used int; tok uuid; since timestamptz := now() - interval '24 hours';
begin
  select count(*) into used from skazka_gens
    where case when uid is not null then user_id = uid else user_id is null and visitor = p_visitor end;
  if used >= 6 then return jsonb_build_object('status','limit','left',0); end if;
  if require_register and anon and used >= 1 then return jsonb_build_object('status','register','left',6-used); end if;
  if (select count(*) from skazka_gens where created_at > since) >= 300 then return jsonb_build_object('status','busy'); end if;
  if (select count(*) from skazka_gens where created_at > since and ip = p_ip) >= 15 then return jsonb_build_object('status','busy'); end if;
  insert into skazka_gens(visitor, ip, user_id) values (left(p_visitor,64), left(p_ip,32), uid) returning token into tok;
  return jsonb_build_object('status','ok','token',tok,'left',6-used-1);
end $$;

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

revoke all on function skazka_gen_left(text), skazka_gen_start(text,text), skazka_gen_cancel(uuid), skazka_delete_me() from public;
grant execute on function skazka_gen_left(text), skazka_gen_start(text,text), skazka_gen_cancel(uuid) to anon, authenticated;
grant execute on function skazka_delete_me() to authenticated;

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

-- Миграция skazka_gen_kind (16.12.2026): перегенерация одной страницы (kind='page') не тратит 6 попыток,
-- но ограничена 30 в сутки на аккаунт/браузер.
alter table skazka_gens add column if not exists kind text not null default 'story';
drop function if exists skazka_gen_start(text, text);
create or replace function skazka_gen_start(p_visitor text, p_ip text, p_kind text default 'story') returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  anon boolean := coalesce((auth.jwt()->>'is_anonymous')::boolean, true);
  require_register constant boolean := false; -- включить, когда подключим вход по email/SMS
  kind text := case when p_kind = 'page' then 'page' else 'story' end;
  used int; tok uuid; since timestamptz := now() - interval '24 hours';
begin
  if kind = 'page' then
    if (select count(*) from skazka_gens g where g.kind = 'page' and g.created_at > since
        and case when uid is not null then g.user_id = uid else g.user_id is null and g.visitor = p_visitor end) >= 30
      then return jsonb_build_object('status','busy'); end if;
    insert into skazka_gens(visitor, ip, user_id, kind) values (left(p_visitor,64), left(p_ip,32), uid, 'page') returning token into tok;
    return jsonb_build_object('status','ok','token',tok);
  end if;
  select count(*) into used from skazka_gens g where g.kind = 'story'
    and case when uid is not null then g.user_id = uid else g.user_id is null and g.visitor = p_visitor end;
  if used >= 6 then return jsonb_build_object('status','limit','left',0); end if;
  if require_register and anon and used >= 1 then return jsonb_build_object('status','register','left',6-used); end if;
  if (select count(*) from skazka_gens g where g.kind = 'story' and g.created_at > since) >= 300 then return jsonb_build_object('status','busy'); end if;
  if (select count(*) from skazka_gens g where g.kind = 'story' and g.created_at > since and g.ip = p_ip) >= 15 then return jsonb_build_object('status','busy'); end if;
  insert into skazka_gens(visitor, ip, user_id) values (left(p_visitor,64), left(p_ip,32), uid) returning token into tok;
  return jsonb_build_object('status','ok','token',tok,'left',6-used-1);
end $$;
create or replace function skazka_gen_left(p_visitor text) returns int
language sql security definer set search_path = public stable as $$
  select greatest(0, 6 - (select count(*) from skazka_gens g where g.kind = 'story' and
    case when auth.uid() is not null then g.user_id = auth.uid() else g.user_id is null and g.visitor = p_visitor end))::int
$$;
revoke all on function skazka_gen_start(text,text,text) from public;
grant execute on function skazka_gen_start(text,text,text) to anon, authenticated;

-- Миграция skazka_delete_me_no_anon (16.12.2026)
revoke execute on function skazka_delete_me() from anon;
