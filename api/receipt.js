// Vercel serverless function: проверка чека Kaspi (полуавтомат оплаты).
// Мама после оплаты загружает скриншот или PDF чека. ChatGPT читает: сумму, получателя, дату, номер чека.
// Если всё сходится — сказка открывается сразу (статус auto), Томирис утром сверяет с Kaspi Pay и может закрыть.
// Если не сходится или не прочиталось — заявка уходит на ручную проверку (wait).
// Сам чек нигде не сохраняется, в базу пишутся только прочитанные поля.
// Ключи: OPENAI_API_KEY; RECEIPT_SECRET (секрет сервера, в базе его хэш); KASPI_BIN — ИИН/БИН продавца из фискального
// чека Kaspi Pay; KASPI_RECIPIENT — имя магазина / ИП в чеке, можно несколько через запятую. Получатель подходит, если
// совпал ИИН/БИН или имя. Ничего не задано — получатель не сверяется.
const SB_URL = 'https://uiyfgfltxnbquhhnltzg.supabase.co';
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpeWZnZmx0eG5icXVoaG5sdHpnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0MTYzOTksImV4cCI6MjExMjk5MjM5OX0.SzMRdNPGbpYBbyHDhuVhZtokQd9o8DomHOgId9XFv90';
const MODEL = process.env.OPENAI_RECEIPT_MODEL || 'gpt-5.4-mini';
const RECIPIENT = process.env.KASPI_RECIPIENT || '';
const SELLER_ID = String(process.env.KASPI_BIN || '').replace(/\D/g, ''); // ИИН/БИН продавца из фискального чека Kaspi
const MAX_TRIES = 5;

const cut = (s, n) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
const KZ = { 'ә': 'а', 'ғ': 'г', 'қ': 'к', 'ң': 'н', 'ө': 'о', 'ұ': 'у', 'ү': 'у', 'һ': 'х', 'і': 'и' };
const norm = s => String(s || '').toLowerCase().replace(/[әғқңөұүһі]/g, c => KZ[c]).replace(/ё/g, 'е').replace(/[«»"'.,()\-–—]/g, ' ').replace(/\bип\b/g, ' ').replace(/\s+/g, ' ').trim();

async function rpc(name, args, auth) {
  const r = await fetch(SB_URL + '/rest/v1/rpc/' + name, {
    method: 'POST',
    headers: { apikey: SB_KEY, Authorization: auth || 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  if (r.status === 401 || r.status === 403) return { status: 'auth' };
  if (!r.ok) throw new Error('sb ' + name + ' ' + r.status);
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}

const PROMPT = `This is a payment receipt (screenshot or PDF) uploaded by a customer after paying in a bank app (usually Kaspi.kz, Kazakhstan).
Read it and return ONLY JSON:
{"is_receipt":bool (a bank payment receipt or payment confirmation screen),"success":bool (the payment is completed, not pending or failed),"amount":number (paid amount in tenge, integer, without commission),"when":"YYYY-MM-DD HH:MM" (date and time on the receipt, as shown, e.g. "Дата и время по Астане"),"number":string (receipt / check / transaction number, e.g. "№ чека", "" if none),"recipient":string (who received the money, exactly as shown; in Kaspi receipts it is the name written right under the amount without a label, e.g. "Аслан С."; in a Kaspi fiscal receipt ("Фискальный чек", "Оплата совершена") it is the shop name and the "ИП …" line right under the amount, give both, e.g. "Сайт мама, я в сказке! / ИП TUMAR ACADEMY"; "ФИО покупателя" is the payer, not the recipient; "Отправитель" is the payer, not the recipient),"seller_id":string (digits of "ИИН/БИН продавца" or "БИН/ИИН" of the seller if shown, "" if none),"payer":string (who paid, as shown; in Kaspi fiscal receipts it is "ФИО покупателя", "" if none),"message":string (comment or message to the recipient, "" if none)}`;

// Время в чеке Kaspi — по Казахстану (UTC+5).
function parseWhen(s) {
  const m = String(s || '').match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
  return m ? new Date(`${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:00+05:00`) : null;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!process.env.OPENAI_API_KEY || !process.env.RECEIPT_SECRET) return res.status(503).json({ error: 'nokey' });
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const auth = /^Bearer [\w.-]+$/.test(req.headers.authorization || '') ? req.headers.authorization : '';
  if (!auth) return res.status(401).json({ error: 'auth' });
  const f = b.file || {};
  const pdf = f.mime === 'application/pdf';
  if (!(pdf || /^image\/(jpeg|png|webp)$/.test(f.mime)) || typeof f.data !== 'string' || f.data.length > 4200000) return res.status(400).json({ error: 'bad' });

  let pay;
  try { pay = await rpc('skazka_pay_info', { p_id: Number(b.pay_id) }, auth); } catch (e) { console.error(e); return res.status(503).json({ error: 'busy' }); }
  if (!pay || pay.status === 'auth') return res.status(401).json({ error: 'auth' });
  if (!pay.id) return res.status(404).json({ error: 'nopay' });
  if (pay.status === 'auto' || pay.status === 'ok') return res.status(200).json({ status: 'auto' });
  if (pay.tries >= MAX_TRIES) return res.status(429).json({ error: 'tries' });

  // 1. Читаем чек.
  let r = {};
  try {
    const part = pdf
      ? { type: 'file', file: { filename: 'receipt.pdf', file_data: 'data:application/pdf;base64,' + f.data } }
      : { type: 'image_url', image_url: { url: `data:${f.mime};base64,${f.data}`, detail: 'high' } };
    let o;
    for (let i = 0; i < 2; i++) { // один повтор, если OpenAI занят
      o = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + process.env.OPENAI_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: MODEL, reasoning_effort: 'low', response_format: { type: 'json_object' }, messages: [{ role: 'user', content: [{ type: 'text', text: PROMPT }, part] }] }),
      });
      if (o.ok || (o.status < 500 && o.status !== 429)) break;
      await new Promise(ok => setTimeout(ok, 2000));
    }
    if (!o.ok) throw new Error('openai ' + o.status + ' ' + (await o.text()).slice(0, 200));
    r = JSON.parse((await o.json()).choices[0].message.content || '{}');
  } catch (e) { console.error(e); r = { read_error: true }; }

  // 2. Сверяем с заказом.
  const why = [];
  const amount = Math.round(Number(r.amount) || 0), when = parseWhen(r.when), now = Date.now();
  const created = new Date(pay.created_at).getTime();
  if (r.read_error) why.push('Чек не удалось прочитать.');
  else {
    if (!r.is_receipt) why.push('Это не похоже на чек.');
    if (!r.success) why.push('В чеке нет «успешно».');
    if (amount < pay.amount) why.push(`Сумма в чеке ${amount} ₸, нужно ${pay.amount} ₸.`);
    if (!when) why.push('Не видно дату и время.');
    else if (when.getTime() < created - 15 * 60e3 || when.getTime() > now + 10 * 60e3) why.push('Дата чека не совпадает с заказом.');
    const variants = RECIPIENT.split(',').map(norm).filter(Boolean);
    // Получатель: подходит, если совпал ИИН/БИН продавца или имя магазина. Ничего не задано — не сверяем.
    const binOk = SELLER_ID && String(r.seller_id || '').replace(/\D/g, '') === SELLER_ID;
    const nameOk = variants.some(v => norm(r.recipient).includes(v));
    if ((SELLER_ID || variants.length) && !binOk && !nameOk) why.push(`Получатель в чеке: «${cut(r.recipient, 60)}».`);
    if (!cut(r.number, 60)) why.push('Нет номера чека.');
  }
  const ok = why.length === 0;

  // 3. Записываем итог (только сервер знает секрет).
  let out;
  try {
    out = await rpc('skazka_pay_auto', {
      p_secret: process.env.RECEIPT_SECRET, p_id: pay.id, p_user: pay.user_id, p_ok: ok,
      p_no: cut(r.number, 60) || null, p_amount: amount || null, p_when: cut(r.when, 40) || null,
      p_payer: cut(r.payer, 80) || null, p_recipient: cut(r.recipient, 80) || null,
      p_note: ok ? (cut(r.message, 40) ? 'Комментарий: ' + cut(r.message, 40) : '') : why.join(' '),
    });
  } catch (e) { console.error(e); return res.status(503).json({ error: 'busy' }); }
  if (out.status === 'denied') { console.error('RECEIPT_SECRET does not match the database'); return res.status(503).json({ error: 'busy' }); }
  return res.status(200).json({ status: out.status, dup: !!out.dup });
};

module.exports.config = { maxDuration: 60 };
