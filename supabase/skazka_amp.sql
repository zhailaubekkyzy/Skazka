-- Выручка → Amplitude прямо из базы (решение Томирис 18.12.2026: из базы, потому что потом будет автоматическая оплата).
-- Когда у заказа в skazka_pay меняется статус, база сама шлёт событие в Amplitude (проект Skazka, регион EU):
--   стал оплаченным (ok / auto, в т.ч. промокод 100 % — выручка 0) → «Payment Confirmed», revenue = сумма в ₸;
--   оплату отменили (ok/auto → другой статус)                       → «Payment Cancelled», revenue = −сумма;
--   оформили возврат (refund)                                         → «Payment Refunded», revenue = −возврат.
-- user_id = id аккаунта Supabase (тот же, что сайт ставит в Amplitude), поэтому выручка видна у той же мамы.
-- Ключ Amplitude публичный (тот же, что в index.html): умеет только отправлять события.
-- Любая ошибка внутри глотается: аналитика никогда не ломает оплату. Запрос уходит после записи (pg_net, асинхронно).
create extension if not exists pg_net with schema extensions;

create or replace function skazka_amp_pay() returns trigger language plpgsql security definer set search_path = public, extensions as $$
declare
  k constant text := '615910c9e17e8010680113a2eafaf634';
  paid_new boolean := new.status in ('ok','auto');
  paid_old boolean := tg_op = 'UPDATE' and old.status in ('ok','auto');
  evs jsonb := '[]'::jsonb;
  base jsonb;
  ms bigint := (extract(epoch from now()) * 1000)::bigint;
begin
  begin
    base := jsonb_strip_nulls(jsonb_build_object(
      'plan', new.plan, 'amount', new.amount, 'currency', 'KZT', 'promo_code', new.promo,
      'story_id', new.story_id, 'status', new.status,
      'via', case when new.status = 'auto' then 'receipt' when new.amount = 0 then 'free_promo' else 'admin' end));
    if paid_new and not paid_old then
      evs := evs || jsonb_build_object('event_type', 'Payment Confirmed', 'revenue', new.amount, 'price', new.amount, 'quantity', 1,
        'productId', new.plan, 'revenueType', 'purchase', 'insert_id', 'skz-pay-' || new.id || '-ok', 'event_properties', base);
    elsif paid_old and not paid_new then
      evs := evs || jsonb_build_object('event_type', 'Payment Cancelled', 'revenue', -old.amount, 'price', -old.amount, 'quantity', 1,
        'productId', new.plan, 'revenueType', 'cancel', 'insert_id', 'skz-pay-' || new.id || '-cancel-' || ms, 'event_properties', base);
    end if;
    if coalesce(new.refund, 0) > 0 and (tg_op = 'INSERT' or old.refund is distinct from new.refund) then
      evs := evs || jsonb_build_object('event_type', 'Payment Refunded', 'revenue', -new.refund, 'price', -new.refund, 'quantity', 1,
        'productId', new.plan, 'revenueType', 'refund', 'insert_id', 'skz-pay-' || new.id || '-refund',
        'event_properties', base || jsonb_build_object('refund', new.refund));
    end if;
    if jsonb_array_length(evs) > 0 then
      select jsonb_agg(e || jsonb_build_object('user_id', new.user_id::text, 'time', ms)) into evs from jsonb_array_elements(evs) e;
      perform net.http_post(
        url := 'https://api.eu.amplitude.com/2/httpapi',
        body := jsonb_build_object('api_key', k, 'events', evs),
        headers := '{"Content-Type":"application/json"}'::jsonb);
    end if;
  exception when others then
    raise warning 'skazka_amp_pay: %', sqlerrm;
  end;
  return null;
end $$;
revoke all on function skazka_amp_pay() from public, anon, authenticated;

drop trigger if exists skazka_amp_pay on skazka_pay;
create trigger skazka_amp_pay after insert or update of status, refund on skazka_pay
  for each row execute function skazka_amp_pay();
