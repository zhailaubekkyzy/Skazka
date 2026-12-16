-- Оплата через Kaspi вручную (полуавтомат), 16.12.2026. Применено миграцией skazka_pay.
-- Мама жмёт «Перейти к оплате» → заявка с кодом; платит в Kaspi; жмёт «Я оплатила» → статус wait.
-- Томирис на странице /admin.html видит заявки и одной кнопкой открывает сказку (или коллекцию из 7).
-- Флаг «оплачено» сам браузер больше менять не может: только эти функции.

create extension if not exists pgcrypto with schema extensions;

create table if not exists skazka_pay(
  id bigserial primary key,
  created_at timestamptz not null default now(),
  user_id uuid not null references auth.users on delete cascade,
  story_id uuid references skazka_stories on delete set null,
  code text not null,                 -- 4 цифры: мама пишет его в комментарии к переводу
  plan text not null check (plan in ('one','set')),
  amount int not null,
  name text, phone text, title text, child text,
  status text not null default 'new' check (status in ('new','wait','ok','no')),
  paid_at timestamptz, decided_at timestamptz);
create index if not exists skazka_pay_status on skazka_pay(status, created_at desc);
create index if not exists skazka_pay_user on skazka_pay(user_id);
alter table skazka_pay enable row level security; -- доступ только через функции

-- Коллекция из 7: сказка, за которую платили, + 6 «открытий» на будущие сказки.
create table if not exists skazka_credits(user_id uuid primary key references auth.users on delete cascade, n int not null default 0);
alter table skazka_credits enable row level security;

-- Пароль Томирис для /admin.html: хранится только его хэш. Первый пароль задаётся на самой странице.
create table if not exists skazka_admin(id int primary key default 1 check (id = 1), hash text not null, created_at timestamptz default now());
alter table skazka_admin enable row level security;

-- Защита флага «оплачено»: менять можно только из функций ниже (они ставят skazka.admin = 1).
create or replace function skazka_paid_guard() returns trigger language plpgsql set search_path = public as $$
begin
  if coalesce(current_setting('skazka.admin', true), '') <> '1' then
    if tg_op = 'INSERT' then new.paid := false; else new.paid := old.paid; end if;
  end if;
  return new;
end $$;
drop trigger if exists skazka_paid_guard on skazka_stories;
create trigger skazka_paid_guard before insert or update on skazka_stories for each row execute function skazka_paid_guard();

-- Бонус к 3 бесплатным сказкам: +1 за каждую оплаченную сказку и + оставшиеся открытия коллекции.
create or replace function skazka_bonus(p_uid uuid) returns int language sql stable security definer set search_path = public as $$
  select case when p_uid is null then 0 else
    (select count(*) from skazka_stories s where s.user_id = p_uid and s.paid)::int
    + coalesce((select n from skazka_credits c where c.user_id = p_uid), 0) end
$$;

-- ===== Мама =====
create or replace function skazka_pay_request(p_story uuid, p_plan text, p_name text, p_phone text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); s skazka_stories; r skazka_pay; amt int;
begin
  if uid is null then return jsonb_build_object('status','auth'); end if;
  select * into s from skazka_stories where id = p_story and user_id = uid;
  if not found then return jsonb_build_object('status','nostory'); end if;
  if s.paid then return jsonb_build_object('status','ok'); end if;
  if p_plan not in ('one','set') then return jsonb_build_object('status','bad'); end if;
  amt := case when p_plan = 'set' then 9990 else 1990 end;
  select * into r from skazka_pay where story_id = p_story and status in ('new','wait') order by id desc limit 1;
  if found then
    update skazka_pay set plan = p_plan, amount = amt, name = left(p_name,80), phone = left(p_phone,32) where id = r.id returning * into r;
  else
    if (select count(*) from skazka_pay where user_id = uid and created_at > now() - interval '24 hours') >= 20 then
      return jsonb_build_object('status','busy'); end if;
    insert into skazka_pay(user_id, story_id, code, plan, amount, name, phone, title, child)
      values (uid, p_story, lpad((floor(random()*9000)+1000)::int::text, 4, '0'), p_plan, amt, left(p_name,80), left(p_phone,32),
              left(s.title,120), left(s.form->>'name',60))
      returning * into r;
  end if;
  return jsonb_build_object('status', r.status, 'id', r.id, 'code', r.code, 'amount', r.amount, 'plan', r.plan);
end $$;

create or replace function skazka_pay_sent(p_id bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  update skazka_pay set status = 'wait', paid_at = now() where id = p_id and user_id = auth.uid() and status in ('new','wait');
  return skazka_pay_status((select story_id from skazka_pay where id = p_id and user_id = auth.uid()));
end $$;

-- Состояние оплаты сказки + сколько открытий коллекции осталось.
create or replace function skazka_pay_status(p_story uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'paid', coalesce((select paid from skazka_stories where id = p_story and user_id = auth.uid()), false),
    'credits', coalesce((select n from skazka_credits where user_id = auth.uid()), 0),
    'pay', (select jsonb_build_object('id', id, 'status', status, 'code', code, 'amount', amount, 'plan', plan)
            from skazka_pay where story_id = p_story and user_id = auth.uid() order by id desc limit 1))
$$;

-- Открыть сказку за одно из открытий коллекции.
create or replace function skazka_use_credit(p_story uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if not exists (select 1 from skazka_stories where id = p_story and user_id = uid and not paid) then return skazka_pay_status(p_story); end if;
  update skazka_credits set n = n - 1 where user_id = uid and n > 0;
  if not found then return skazka_pay_status(p_story); end if;
  perform set_config('skazka.admin', '1', true);
  update skazka_stories set paid = true where id = p_story;
  return skazka_pay_status(p_story);
end $$;

-- ===== Томирис (/admin.html) =====
create or replace function skazka_admin_ok(p_key text) returns boolean
language plpgsql security definer set search_path = public, extensions as $$
begin
  if exists (select 1 from skazka_admin where hash = crypt(coalesce(p_key,''), hash)) then return true; end if;
  perform pg_sleep(1); -- подбор пароля медленный
  return false;
end $$;

-- Первый пароль: работает, только пока пароля ещё нет.
create or replace function skazka_admin_setup(p_key text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
begin
  if exists (select 1 from skazka_admin) then return jsonb_build_object('status','exists'); end if;
  if char_length(coalesce(p_key,'')) < 10 then return jsonb_build_object('status','short'); end if;
  insert into skazka_admin(hash) values (crypt(p_key, gen_salt('bf')));
  return jsonb_build_object('status','ok');
end $$;

create or replace function skazka_admin_has() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from skazka_admin) $$;

create or replace function skazka_admin_list(p_key text) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not skazka_admin_ok(p_key) then return jsonb_build_object('status','denied'); end if;
  return jsonb_build_object('status','ok','items', coalesce((select jsonb_agg(x order by x.ord, x.id desc) from (
    select p.id, p.created_at, p.paid_at, p.decided_at, p.code, p.plan, p.amount, p.name, p.phone, p.title, p.child, p.status,
      case p.status when 'wait' then 0 when 'new' then 1 else 2 end ord
    from skazka_pay p where p.status in ('new','wait') or p.decided_at > now() - interval '30 days'
    order by p.id desc limit 300) x), '[]'::jsonb));
end $$;

-- ok=true: оплата пришла → открываем сказку (и +6 открытий для коллекции). ok=false: оплаты нет.
create or replace function skazka_admin_decide(p_key text, p_id bigint, p_ok boolean) returns jsonb
language plpgsql security definer set search_path = public as $$
declare r skazka_pay;
begin
  if not skazka_admin_ok(p_key) then return jsonb_build_object('status','denied'); end if;
  select * into r from skazka_pay where id = p_id;
  if not found then return jsonb_build_object('status','nopay'); end if;
  if p_ok and r.status <> 'ok' then
    perform set_config('skazka.admin', '1', true);
    update skazka_stories set paid = true where id = r.story_id;
    if r.plan = 'set' then
      insert into skazka_credits(user_id, n) values (r.user_id, 6) on conflict (user_id) do update set n = skazka_credits.n + 6;
    end if;
  elsif not p_ok and r.status = 'ok' then
    -- передумали: закрываем сказку обратно и забираем открытия коллекции
    perform set_config('skazka.admin', '1', true);
    update skazka_stories set paid = false where id = r.story_id;
    if r.plan = 'set' then update skazka_credits set n = greatest(0, n - 6) where user_id = r.user_id; end if;
  end if;
  update skazka_pay set status = case when p_ok then 'ok' else 'no' end, decided_at = now() where id = p_id;
  return jsonb_build_object('status','ok');
end $$;

revoke all on function skazka_paid_guard(), skazka_bonus(uuid), skazka_pay_request(uuid,text,text,text), skazka_pay_sent(bigint),
  skazka_pay_status(uuid), skazka_use_credit(uuid), skazka_admin_ok(text), skazka_admin_setup(text), skazka_admin_has(),
  skazka_admin_list(text), skazka_admin_decide(text,bigint,boolean) from public, anon, authenticated;
grant execute on function skazka_pay_request(uuid,text,text,text), skazka_pay_sent(bigint), skazka_pay_status(uuid), skazka_use_credit(uuid) to authenticated;
grant execute on function skazka_admin_setup(text), skazka_admin_has(), skazka_admin_list(text), skazka_admin_decide(text,bigint,boolean) to anon, authenticated;

-- ===== Проверка чека (api/receipt.js), миграция skazka_pay_receipt, 16.12.2026 =====
-- Статус auto: чек прочитан и сошёлся (сумма, получатель, время, номер) → сказка открыта сразу, Томирис сверяет с Kaspi и может закрыть.
-- Один чек — один заказ (уникальный номер). Сам чек не хранится, только прочитанные поля.
-- skazka_pay_auto зовёт только сервер: он знает RECEIPT_SECRET (в Vercel), в таблице skazka_server — только хэш.
-- Полный текст функций — в миграции skazka_pay_receipt (list_migrations в Supabase); здесь кратко, что добавлено:
--   alter table skazka_pay: статус 'auto', поля receipt_no, r_amount, r_when, r_payer, r_recipient, r_note, tries
--   unique index skazka_pay_receipt_uniq (receipt_no) where status in ('auto','ok')
--   skazka_server(hash), skazka_server_ok(secret), skazka_pay_info(id) — для мамы, skazka_pay_auto(secret, …) — для сервера
--   skazka_admin_decide/list и skazka_pay_status обновлены под 'auto'.

-- ===== Промокоды (16.12.2026, миграция skazka_promo) =====
-- Только для тарифа «1 сказка» (1 990 ₸); сборник без скидок. Полный текст — в миграции skazka_promo.
--   table skazka_promo(code pk, label, percent 1..100, max_uses, expires_at, active, created_at), RLS без доступа снаружи
--   alter table skazka_pay add column promo text
--   skazka_promo_eval(code, uid) — внутренняя: status ok|empty|bad|expired|full|used, цена round(1990*(100-%)/100) до 10 ₸
--     использования = заявки со статусом auto|ok; один аккаунт — один раз
--   skazka_promo_check(code) — для мамы (authenticated)
--   skazka_pay_request(story, plan, name, phone, p_promo default null) — для 'one' с промокодом ставит цену и promo;
--     ошибка промокода → {status:'promo', promo:<причина>}; цена 0 (100%) → сразу status ok и paid=true
--   skazka_admin_promo_list/save/toggle(p_key, …) — админка; skazka_admin_list отдаёт promo

-- ===== WhatsApp вместо чека + твёрдый переплёт (16.12.2026, миграции skazka_wa_hard, skazka_settings_8to7, skazka_pay_status_hard) =====
--   table skazka_settings(key, value): wa_one, wa_set (номера WhatsApp, только цифры), hard_early on|off; RLS без доступа снаружи
--   alter table skazka_pay add column hard boolean default false
--   skazka_hard_price() = 9990 (ранняя цена; до миграции skazka_hard_price_9990 было 9999) или 19990
--   skazka_shop() — для сайта (anon): wa_one, wa_set, hard, hard_full, hard_early
--   skazka_admin_settings(p_key), skazka_admin_settings_save(p_key, wa_one, wa_set, hard_early) — «8 7xx…» превращается в «7 7xx…»
--   skazka_pay_request(story, plan, name, phone default '', promo default null, hard default false): переплёт только к 'set', +цена переплёта
--   skazka_pay_status и skazka_admin_list отдают hard

-- ===== Переплёт отдельным заказом (16.12.2026, миграция skazka_hard_order) =====
--   plan допускает 'hard'; skazka_has_set(uid) — купил ли сборник (ok/auto)
--   skazka_hard_request(story, name) — заявка на переплёт (только с купленным сборником), цена skazka_hard_price()
--   skazka_pay_status: + set, + hard (последняя заявка на переплёт); pay — без 'hard'
--   skazka_admin_decide: заявка 'hard' не меняет сказку и сборник; skazka_pay_request не берёт заявки 'hard'

-- 16.12.2026: skazka_pay_request больше не прибавляет переплёт к сборнику (p_hard игнорируется): переплёт — только отдельный заказ skazka_hard_request.

-- ===== Переделка, возврат, адрес переплёта, ссылки Kaspi (16.12.2026, миграции skazka_redo_refund_address_links, skazka_admin_refund_fix, skazka_events_redo) =====
--   skazka_gens.story_id; kind 'redo'; skazka_redo_start(story, visitor, ip) — только оплаченная сказка, 3 на сказку; skazka_redo_left(story)
--   skazka_gen_start: лимит картинок + 20 за каждую переделку аккаунта
--   skazka_pay: refund int, refund_at, address jsonb; skazka_has_set не считает сборник с возвратом
--   skazka_admin_refund(key, id) — сборник: (min(6, открытия) − 2) × 1990 ₸, открытия обнуляются
--   skazka_hard_address(id, addr) — мама: who, phone, city, street, note
--   skazka_pay_status: + redo, hard.address; skazka_admin_list: + refund, refund_at, address, credits (для сборника)
--   skazka_settings: link_one, link_set, wa_care, links_at; skazka_shop отдаёт их; skazka_admin_links_save(key, link_one, link_set, wa_care)

-- ===== Уникальные коды заказов (16.12.2026, миграция skazka_pay_unique_codes) =====
--   skazka_pay_code(plan) → СК-/СБ-/ПР- + 6 цифр, цифры не повторяются никогда; unique index skazka_pay_code_uniq(code)
--   skazka_pay_request: тот же тариф и открытый заказ — тот же код, другой тариф — новый код; возвращает name, at
--   skazka_hard_request: код ПР-…; возвращает name, at
--   skazka_pay_status: pay/hard + name, at
--   skazka_admin_list: + prev {n, last} — сколько раз этот аккаунт или то же имя уже оплачивали раньше
--   миграция skazka_pay_code_order_number: последняя цифра кода = номер покупки человека (skazka_buyer_n(uid, name, except)), skazka_pay_code(plan, n)
