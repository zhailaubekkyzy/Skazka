// Vercel serverless function: «Вещи моего ребёнка».
// Мама добавляет до 4 фото (игрушка, питомец, вещь, комната) с подписью. ChatGPT смотрит на фото
// и возвращает короткие карточки: что это, как выглядит (для художника) и идея, как вплести в сказку.
// Фото нигде не сохраняются. Ключ: OPENAI_API_KEY. Модель: OPENAI_LOOK_MODEL (по умолчанию gpt-5.4-mini).
const crypto = require('crypto');
const AMP = require('./_amp'); // расходы на ИИ → Amplitude
const SB_URL = 'https://uiyfgfltxnbquhhnltzg.supabase.co';
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpeWZnZmx0eG5icXVoaG5sdHpnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0MTYzOTksImV4cCI6MjExMjk5MjM5OX0.SzMRdNPGbpYBbyHDhuVhZtokQd9o8DomHOgId9XFv90';
const MODEL = process.env.OPENAI_LOOK_MODEL || 'gpt-5.4-mini';
const LANG = { ru: 'Russian', kk: 'Kazakh', en: 'English', kkru: 'Kazakh' };

const cut = (s, n) => String(s || '').replace(/\s+/g, ' ').trim().slice(0, n);
const okImg = x => x && /^image\/(jpeg|png|webp)$/.test(x.mime) && typeof x.data === 'string' && x.data.length < 1500000;

async function rpc(name, args, auth) {
  const r = await fetch(SB_URL + '/rest/v1/rpc/' + name, {
    method: 'POST',
    headers: { apikey: SB_KEY, Authorization: auth || 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  if (r.status === 401 || r.status === 403) return { status: 'auth' };
  if (!r.ok) throw new Error('sb ' + r.status);
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}
async function cancel(token, auth) {
  if (!token) return;
  try { await rpc('skazka_gen_cancel', { p_token: token }, auth); } catch (e) { console.error(e); }
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: 'nokey' });
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const items = (Array.isArray(b.items) ? b.items : []).slice(0, 4).filter(x => okImg(x));
  if (!items.length) return res.status(400).json({ error: 'bad' });
  const lang = LANG[b.lang] || 'Russian';

  const ipRaw = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  const ip = crypto.createHash('sha256').update(ipRaw + 'skazka').digest('hex').slice(0, 16);
  const auth = /^Bearer [\w.-]+$/.test(req.headers.authorization || '') ? req.headers.authorization : '';
  let gate;
  try { gate = await rpc('skazka_gen_start', { p_visitor: cut(b.vid || 'anon', 64), p_ip: ip, p_kind: 'look' }, auth); }
  catch (e) { console.error(e); return res.status(503).json({ error: 'busy' }); }
  if (gate.status === 'auth') return res.status(401).json({ error: 'auth' });
  if (gate.status !== 'ok') return res.status(429).json({ error: gate.status });

  const text = `You see ${items.length} photo(s) of things from a child's real life, sent by the parent for a personalised bedtime fairy tale. Photo captions from the parent, in order:
${items.map((x, i) => `${i + 1}. "${cut(x.caption, 80)}"`).join('\n')}
For EACH photo, in the same order, return an object:
{"kind":"pet|toy|clothing|place|object","name":"short name in ${lang}, taken from the caption if it has a name, otherwise a simple word like 'зайчик'","look":"20-30 English words about the thing itself (not its pose, the background or the moment): colours, materials, patterns, size and distinctive details, so an illustrator can draw it recognisably","hint":"one short English idea how this thing could gently help or accompany the hero in a bedtime fairy tale"}
If a photo shows a person's face, a document, an address, a screen with personal data, or anything violent or unsafe, return {"skip":true} for that photo instead.
Return ONLY JSON: {"items":[...]}`;
  const content = [{ type: 'text', text }, ...items.map(x => ({ type: 'image_url', image_url: { url: `data:${x.mime};base64,${x.data}`, detail: 'low' } }))];

  try {
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + process.env.OPENAI_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: MODEL, reasoning_effort: 'low', response_format: { type: 'json_object' }, messages: [{ role: 'user', content }] }),
    });
    if (!r.ok) throw new Error('openai ' + r.status + ' ' + (await r.text()).slice(0, 300));
    const d = await r.json();
    const u = d.usage || {}, usage = { in: u.prompt_tokens || 0, cached: (u.prompt_tokens_details && u.prompt_tokens_details.cached_tokens) || 0, out: u.completion_tokens || 0 };
    await AMP.track(req, b, 'AI Things Described', { model: d.model || MODEL, provider: 'openai', photos: items.length, input_tokens: usage.in, output_tokens: usage.out, cost_usd: AMP.cost(d.model || MODEL, usage) });
    const out = JSON.parse(d.choices[0].message.content || '{}');
    const list = (Array.isArray(out.items) ? out.items : []).slice(0, items.length).map(x => x && !x.skip ? {
      kind: ['pet', 'toy', 'clothing', 'place', 'object'].includes(x.kind) ? x.kind : 'object',
      name: cut(x.name, 40), look: cut(x.look, 260).replace(/\.+$/, ''), hint: cut(x.hint, 200),
    } : { skip: true });
    return res.status(200).json({ items: list });
  } catch (e) {
    console.error(e);
    await cancel(gate.token, auth);
    return res.status(502).json({ error: 'gen' });
  }
};

module.exports.config = { maxDuration: 60 };
