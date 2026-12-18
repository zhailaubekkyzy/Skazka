// Vercel serverless function: пишет сказку.
// С 18.12.2026 (решение Томирис) — сравнение моделей: если в Vercel есть ANTHROPIC_API_KEY, сказку пишет
// случайно одна из STORY_MODELS (по умолчанию Claude Opus 5.5, Claude Sonnet 5.5 и прежняя GPT-5.5 для сравнения),
// а переписывание страницы и план художника — PAGE_MODEL (по умолчанию Claude Sonnet 5.5).
// Без ключа Anthropic или если Claude не справился — пишет OpenAI, как раньше (OPENAI_API_KEY, OPENAI_MODEL).
// Какая модель написала — поле _model в ответе: сайт кладёт его в сказку и в Amplitude.
// Ключи кладёт Томирис в Vercel → Settings → Environment Variables (в код не класть).
const SB_URL = 'https://uiyfgfltxnbquhhnltzg.supabase.co';
// Публичный anon-ключ (тот же, что в index.html): может только вставлять события и звать разрешённые RPC.
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpeWZnZmx0eG5icXVoaG5sdHpnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0MTYzOTksImV4cCI6MjExMjk5MjM5OX0.SzMRdNPGbpYBbyHDhuVhZtokQd9o8DomHOgId9XFv90';
const MODEL = process.env.OPENAI_MODEL || 'gpt-5.5';
const HEAD = 'You write one personalized bedtime fairy tale';
const HEAD_PAGE = 'Rewrite page '; // перегенерация одной страницы (после оплаты): не тратит 3 попытки
const HEAD_ART = 'Plan the illustrations for a personalized bedtime fairy tale'; // после одобрения текста: картинки и листы героев (лимит как у страницы)
// Категории модерации, при которых сказку не пишем, а показываем телефоны помощи.
const STOP = ['self-harm', 'self-harm/intent', 'self-harm/instructions', 'sexual', 'sexual/minors', 'violence/graphic', 'harassment/threatening', 'hate/threatening'];

const crypto = require('crypto');
const Anthropic = require('@anthropic-ai/sdk').default;
const AMP = require('./_amp'); // расходы на ИИ → Amplitude

const HAS_CLAUDE = !!process.env.ANTHROPIC_API_KEY;
const list = v => String(v || '').split(',').map(x => x.trim()).filter(Boolean);
const STORY_MODELS = HAS_CLAUDE ? list(process.env.STORY_MODELS || 'claude-opus-5-5,claude-sonnet-5-5,' + MODEL) : [MODEL];
const PAGE_MODEL = HAS_CLAUDE ? process.env.PAGE_MODEL || 'claude-sonnet-5-5' : MODEL;
const claude = HAS_CLAUDE ? new Anthropic() : null;

// Claude: один JSON-объект в ответ. При отказе по правилам безопасности сервер Anthropic сам пробует
// запасную модель (fallbacks), а если и она отказала — кидаем ошибку, и сказку допишет OpenAI.
async function askClaude(model, prompt, maxTokens) {
  const r = await claude.beta.messages.create({
    model,
    max_tokens: maxTokens,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: process.env.STORY_EFFORT || 'low' },
    system: 'Reply with exactly one JSON object and nothing else: no markdown, no code fences, no comments.',
    messages: [{ role: 'user', content: prompt }],
  });
  const u = r.usage || {}, cr = u.cache_read_input_tokens || 0;
  const usage = { in: (u.input_tokens || 0) + cr + (u.cache_creation_input_tokens || 0), cached: cr, out: u.output_tokens || 0 };
  const fail = m => { const e = new Error(m); e.usage = usage; e.model = r.model || model; throw e; };
  if (r.stop_reason === 'refusal') fail('claude refusal ' + ((r.stop_details && r.stop_details.category) || ''));
  if (r.stop_reason === 'max_tokens') fail('claude max_tokens');
  const text = r.content.filter(b => b.type === 'text').map(b => b.text).join('');
  try { return { data: parseJSON(text), model: r.model || model, usage }; } catch (e) { fail('claude bad json'); }
}

async function askOpenAI(prompt, maxTokens) {
  const isReasoning = /^(gpt-5|o\d)/.test(MODEL);
  const out = await openai('chat/completions', {
    model: MODEL,
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
    ...(isReasoning ? { reasoning_effort: 'low', max_completion_tokens: maxTokens } : { max_tokens: 6000, temperature: 0.9 }),
  });
  const u = out.usage || {};
  const usage = { in: u.prompt_tokens || 0, cached: (u.prompt_tokens_details && u.prompt_tokens_details.cached_tokens) || 0, out: u.completion_tokens || 0 };
  return { data: parseJSON(out.choices[0].message.content || ''), model: MODEL, usage };
}

// Событие расходов: модель, токены, $ и ₸. Текст сказки не отправляем.
function spent(ctx, model, usage, ok, extra) {
  return AMP.track(ctx.req, ctx.body, 'AI Text Generated', Object.assign({
    task: ctx.task, model, provider: /^claude/.test(model) ? 'anthropic' : 'openai', ok,
    input_tokens: usage && usage.in, cached_tokens: usage && usage.cached, output_tokens: usage && usage.out,
    cost_usd: usage ? AMP.cost(model, usage) : undefined, story_id: ctx.sid,
  }, extra || {}));
}

// Пишет выбранная модель; если это Claude и он сломался или отказал — та же задача уходит в OpenAI.
async function write(model, prompt, maxTokens, ctx) {
  let from;
  if (model.startsWith('claude') && claude) {
    try { const w = await askClaude(model, prompt, Math.max(maxTokens, 16000)); await spent(ctx, w.model, w.usage, true); return w; }
    catch (e) {
      console.error('claude failed, fallback to openai', String(e).slice(0, 200));
      await spent(ctx, e.model || model, e.usage, false, { error: String(e.message || e).slice(0, 60) });
      from = model;
    }
  }
  try { const w = await askOpenAI(prompt, maxTokens); await spent(ctx, w.model, w.usage, true, { fallback_from: from }); return w; }
  catch (e) { await spent(ctx, MODEL, null, false, { error: String(e.message || e).slice(0, 60), fallback_from: from }); throw e; }
}

async function openai(path, body) {
  const r = await fetch('https://api.openai.com/v1/' + path, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + process.env.OPENAI_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error('openai ' + path + ' ' + r.status + ' ' + (await r.text()).slice(0, 300));
  return r.json();
}

// Лимит попыток считает Supabase: 3 сказки на аккаунт (или браузер), плюс лимит на IP и на сайт за сутки.
// Зовём с токеном пользователя (если он вошёл), чтобы база знала, чей это аккаунт.
async function rpc(name, args, auth) {
  const r = await fetch(SB_URL + '/rest/v1/rpc/' + name, {
    method: 'POST',
    headers: { apikey: SB_KEY, Authorization: auth || 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  if (r.status === 401 || r.status === 403) return { status: 'auth' }; // токен истёк: сайт обновит его и повторит
  if (!r.ok) throw new Error('sb ' + r.status);
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}

async function cancel(token, auth) {
  if (!token) return;
  try { await rpc('skazka_gen_cancel', { p_token: token }, auth); } catch (e) { console.error(e); }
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
  const kind = prompt.startsWith(HEAD) ? 'story' : (prompt.startsWith(HEAD_PAGE) && prompt.includes('personalized bedtime fairy tale')) || prompt.startsWith(HEAD_ART) ? 'page' : '';
  if (!kind || prompt.length > 15000) return res.status(400).json({ error: 'bad' });

  const ipRaw = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  const ip = crypto.createHash('sha256').update(ipRaw + 'skazka').digest('hex').slice(0, 16); // сам IP не храним
  const auth = /^Bearer [\w.-]+$/.test(req.headers.authorization || '') ? req.headers.authorization : '';

  // Полная переделка оплаченной сказки (redo = id сказки): 3 раза на сказку, бесплатные сказки не тратит.
  const redo = kind === 'story' && /^[0-9a-f-]{36}$/i.test(String(body.redo || '')) ? String(body.redo) : '';
  if (body.redo && !redo) return res.status(400).json({ error: 'bad' });
  if (redo && !auth) return res.status(401).json({ error: 'auth' });

  let gate;
  try {
    gate = redo
      ? await rpc('skazka_redo_start', { p_story: redo, p_visitor: vid, p_ip: ip }, auth)
      : await rpc('skazka_gen_start', { p_visitor: vid, p_ip: ip, p_kind: kind }, auth);
  } catch (e) {
    console.error(e);
    if (redo) return res.status(502).json({ error: 'gen' }); // переделку без проверки базы не даём
    gate = { status: 'ok', left: null }; // база недоступна: не блокируем маму из-за нашей ошибки
  }
  if (gate.status === 'auth') return res.status(401).json({ error: 'auth' });
  if (gate.status !== 'ok') return res.status(429).json({ error: gate.status, left: gate.left ?? 0 });

  try {
    if (userText.trim()) {
      // Если проверка OpenAI сама сломалась (5xx, таймаут), сказку не ломаем: остаются наш фильтр BAD и отказ модели {"refuse":true}.
      let m = {};
      try { m = await openai('moderations', { model: 'omni-moderation-latest', input: userText }); }
      catch (e) { console.error('moderation skipped', String(e).slice(0, 120)); }
      const c = (m.results && m.results[0] && m.results[0].categories) || {};
      if (STOP.some(k => c[k])) {
        await cancel(gate.token, auth);
        return res.status(200).json({ refuse: true });
      }
    }
    const maxTokens = kind === 'page' ? (prompt.startsWith(HEAD_ART) ? 8000 : 3000) : 12000;
    const pick = kind === 'page' ? PAGE_MODEL : STORY_MODELS[Math.floor(Math.random() * STORY_MODELS.length)];
    const task = kind === 'story' ? (redo ? 'redo' : 'story') : prompt.startsWith(HEAD_ART) ? 'art_plan' : 'page';
    const sid = /^[0-9a-f-]{36}$/i.test(String(body.sid || '')) ? String(body.sid) : redo || undefined;
    const w = await write(pick, prompt, maxTokens, { req, body, task, sid });
    const story = w.data;
    story._model = w.model;
    if (kind === 'page') return res.status(200).json(story);
    const refund = story.refuse || !Array.isArray(story.pages) || !story.pages.length; // отказ или брак не считаем
    if (refund) await cancel(gate.token, auth);
    if (redo) story._redo = gate.left == null ? null : gate.left + (refund ? 1 : 0);
    else story._left = gate.left == null ? null : gate.left + (refund ? 1 : 0);
    return res.status(200).json(story);
  } catch (e) {
    console.error(e);
    await cancel(gate.token, auth); // ИИ сломался: попытку возвращаем
    return res.status(502).json({ error: 'gen' });
  }
};

module.exports.config = { maxDuration: 120 };
