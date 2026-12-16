// Vercel serverless function: пишет сказку через OpenAI (ChatGPT).
// Ключ: OPENAI_API_KEY в Vercel → Settings → Environment Variables (в код не класть).
// Модель можно сменить без правки кода: OPENAI_MODEL.
const SB_URL = 'https://bcaipxnztlusjpppkhpj.supabase.co';
// Публичный anon-ключ (тот же, что в index.html): может только вставлять события и звать разрешённые RPC.
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJjYWlweG56dGx1c2pwcHBraHBqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA4NDc1MDUsImV4cCI6MjEwNjQyMzUwNX0.EJGSqo3MPvurD-YUfluuffOsJTx2kGoFIwSx95XH56A';
const MODEL = process.env.OPENAI_MODEL || 'gpt-5.5';
const HEAD = 'You write one personalized bedtime fairy tale';
// Категории модерации, при которых сказку не пишем, а показываем телефоны помощи.
const STOP = ['self-harm', 'self-harm/intent', 'self-harm/instructions', 'sexual', 'sexual/minors', 'violence/graphic', 'harassment/threatening', 'hate/threatening'];

const crypto = require('crypto');

async function openai(path, body) {
  const r = await fetch('https://api.openai.com/v1/' + path, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + process.env.OPENAI_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error('openai ' + path + ' ' + r.status + ' ' + (await r.text()).slice(0, 300));
  return r.json();
}

// Лимит попыток. Считает Supabase (функция skazka_gen_allow), чтобы лимит работал на всех серверах Vercel.
async function allowed(vid, ip) {
  try {
    const r = await fetch(SB_URL + '/rest/v1/rpc/skazka_gen_allow', {
      method: 'POST',
      headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_visitor: vid, p_ip: ip }),
    });
    if (!r.ok) return true; // база недоступна: не блокируем маму из-за нашей ошибки
    return (await r.json()) !== false;
  } catch (e) {
    return true;
  }
}

function parseJSON(s) {
  const a = s.indexOf('{'), b = s.lastIndexOf('}');
  return JSON.parse(s.slice(a, b + 1));
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: 'nokey' });
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const prompt = String(body.prompt || '');
  const userText = String(body.userText || '').slice(0, 4000);
  const vid = String(body.vid || 'anon').slice(0, 64);
  // Принимаем только наш промпт сказки, чтобы функцию нельзя было использовать как бесплатный ChatGPT.
  if (!prompt.startsWith(HEAD) || prompt.length > 15000) return res.status(400).json({ error: 'bad' });

  const ipRaw = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  const ip = crypto.createHash('sha256').update(ipRaw + 'skazka').digest('hex').slice(0, 16); // сам IP не храним
  if (!(await allowed(vid, ip))) return res.status(429).json({ error: 'limit' });

  try {
    if (userText.trim()) {
      const m = await openai('moderations', { model: 'omni-moderation-latest', input: userText });
      const c = (m.results && m.results[0] && m.results[0].categories) || {};
      if (STOP.some(k => c[k])) return res.status(200).json({ refuse: true });
    }
    const isReasoning = /^(gpt-5|o\d)/.test(MODEL);
    const out = await openai('chat/completions', {
      model: MODEL,
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
      ...(isReasoning ? { reasoning_effort: 'low', max_completion_tokens: 12000 } : { max_tokens: 6000, temperature: 0.9 }),
    });
    const story = parseJSON(out.choices[0].message.content || '');
    return res.status(200).json(story);
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: 'gen' });
  }
};

module.exports.config = { maxDuration: 120 };
