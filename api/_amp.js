// Общий модуль серверных функций (файл с «_» Vercel не считает отдельной функцией).
// Расходы на ИИ → Amplitude (проект Skazka, регион EU), план: docs/amplitude-costs-plan.md.
// Ключ — AMPLITUDE_API_KEY в Vercel (публичный ключ проекта, тот же, что в index.html). Нет ключа — ничего не шлём.
// Тексты сказок, анкеты и фото сюда НЕ передавать: только модель, токены, деньги и тип задачи.
const amplitude = require('@amplitude/analytics-node');

const KEY = process.env.AMPLITUDE_API_KEY || '';
if (KEY) amplitude.init(KEY, { serverZone: 'EU', flushQueueSize: 50, flushIntervalMillis: 60000 });

// Цены в $ за 1 млн токенов. Источники (18.12.2026): справочник Anthropic; страницы цен и моделей OpenAI
// (developers.openai.com/api/docs/pricing). Поменять без правки кода: AI_PRICES = JSON с теми же полями.
// in — вход, cin — вход из кэша, out — выход; у художников img — картинки на входе (образцы, фото).
const PRICES = Object.assign({
  'gpt-5.5': { in: 5, cin: 0.5, out: 30 },
  'gpt-5.4-mini': { in: 0.75, cin: 0.075, out: 4.5 },
  'claude-opus-5-5': { in: 4, cin: 0.2, out: 20 },
  'claude-opus-5': { in: 5, cin: 0.5, out: 25 },
  'claude-sonnet-5-5': { in: 2, cin: 0.1, out: 10 },
  'claude-sonnet-5': { in: 2, cin: 0.2, out: 10 },
  'claude-haiku-5-5': { in: 0.1, cin: 0.01, out: 0.5 },
  'gpt-image-2.6-flare': { in: 5, cin: 1.25, img: 8, out: 30 },
  'gpt-image-2': { in: 5, cin: 1.25, img: 8, out: 30 },
  'gemini-2.5-flash-image': { in: 0.3, img: 0.3, out: 30 },
}, (() => { try { return JSON.parse(process.env.AI_PRICES || '{}'); } catch (e) { return {}; } })());

// Стоимость в $ по токенам. u = {in, cached, img, out}. Неизвестная модель → undefined (токены всё равно уйдут).
function cost(model, u) {
  const p = PRICES[model] || PRICES[String(model || '').replace(/-(\d{8}|\d{4}-\d{2}-\d{2})$/, '')];
  if (!p || !u) return undefined;
  const cached = u.cached || 0, img = u.img || 0, text = Math.max(0, (u.in || 0) - cached - img);
  const usd = (text * p.in + cached * (p.cin ?? p.in) + img * (p.img ?? p.in) + (u.out || 0) * p.out) / 1e6;
  return Math.round(usd * 1e6) / 1e6;
}

// Официальный курс Нацбанка РК на сегодня (по времени Казахстана). Раз в сутки на экземпляр функции.
let rate = { day: '', v: undefined };
async function usdKzt() {
  const d = new Date(Date.now() + 5 * 3600e3), day = d.toISOString().slice(0, 10);
  if (rate.day === day) return rate.v;
  try {
    const f = day.split('-').reverse().join('.');
    const r = await fetch('https://nationalbank.kz/rss/get_rates.cfm?fdate=' + f, { signal: AbortSignal.timeout(2500) });
    const x = await r.text();
    const m = x.match(/<title>\s*USD\s*<\/title>\s*<description>\s*([\d.,]+)\s*<\/description>/i);
    const v = m ? parseFloat(m[1].replace(',', '.')) : NaN;
    if (v > 100 && v < 5000) rate = { day, v };
  } catch (e) { console.error('nbk rate', String(e).slice(0, 120)); }
  return rate.v; // не вышло — вчерашний курс этого экземпляра или пусто
}

// Кто это: id аккаунта Supabase из токена (подпись не проверяем — только для аналитики) и id браузера.
function who(req, vid) {
  let user_id;
  try {
    const h = String((req.headers && req.headers.authorization) || '');
    const p = h.startsWith('Bearer ') ? JSON.parse(Buffer.from(h.slice(7).split('.')[1], 'base64url').toString()) : null;
    if (p && p.sub && p.role === 'authenticated') user_id = String(p.sub);
  } catch (e) {}
  const device_id = vid && String(vid).length >= 5 && vid !== 'anon' ? String(vid) : undefined;
  return { user_id, device_id };
}

// Отправить событие. me = устройство Томирис → не шлём. Ждём отправки, чтобы функция не закрылась раньше.
// Ошибка Amplitude никогда не ломает сказку.
async function track(req, body, name, props) {
  try {
    if (!KEY || (body && body.me)) return;
    const id = who(req, body && body.vid);
    if (!id.user_id && !id.device_id) return;
    const p = Object.assign({}, props);
    if (p.cost_usd != null) {
      const k = await usdKzt();
      if (k) { p.usd_kzt = k; p.cost_kzt = Math.round(p.cost_usd * k * 100) / 100; }
    }
    for (const k in p) if (p[k] === undefined || p[k] === '') delete p[k];
    amplitude.track(name, p, id);
    await amplitude.flush().promise;
  } catch (e) { console.error('amplitude', String(e).slice(0, 160)); }
}

module.exports = { track, cost, usdKzt, PRICES };
