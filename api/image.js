// Vercel serverless function: рисует картинку к сказке через Nano Banana (Google Gemini, модель картинок).
// Ключ: GEMINI_API_KEY в Vercel → Settings → Environment Variables (в код не класть).
// Модель можно сменить без правки кода: GEMINI_IMAGE_MODEL.
// Промпт собирается здесь, на сервере, из полей сказки — функцию нельзя использовать как бесплатный генератор картинок.
const crypto = require('crypto');
const SB_URL = 'https://uiyfgfltxnbquhhnltzg.supabase.co';
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpeWZnZmx0eG5icXVoaG5sdHpnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0MTYzOTksImV4cCI6MjExMjk5MjM5OX0.SzMRdNPGbpYBbyHDhuVhZtokQd9o8DomHOgId9XFv90';
const MODEL = process.env.GEMINI_IMAGE_MODEL || 'gemini-2.5-flash-image';

// Стили словами, без брендов и студий (жёсткое правило проекта).
const STYLE = {
  kazakh: 'Kazakh folk fairy-tale illustration: warm golden and terracotta palette, steppe, yurts, felt and ornament motifs (koshkar-muiz), flat decorative shapes with soft gradients',
  cartoon3d: 'soft 3D animated-film look: rounded friendly shapes, big expressive eyes, gentle global illumination, warm saturated colours',
  anime: 'Japanese anime illustration: clean line art, soft cel shading, bright pastel sky, expressive eyes',
  watercolor: 'delicate watercolour picture-book illustration: soft washes, visible paper texture, light pencil lines, airy pastel colours',
  clay: 'handmade clay and felt diorama: plasticine characters, felt textures, miniature set, soft studio light',
  coloring: 'black-and-white colouring-book line art: clean bold outlines, no shading, no grey, pure white background, large areas to colour',
  faceless: 'gentle minimalist picture-book illustration where characters have no facial features (blank faces), soft muted colours, simple shapes',
};
const SAFE = 'A warm, calm, safe bedtime picture-book illustration for young children. No text, letters, words, numbers, logos, watermarks, signatures or speech bubbles. No famous or copyrighted characters. Nothing scary, violent or sad.';

const cut = (s, n) => String(s || '').replace(/\s+/g, ' ').trim().slice(0, n);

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

// Одна попытка у Gemini. Возвращает {mime, data} или null, если картинки нет (например, модель отказалась).
async function gemini(parts, aspect) {
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + MODEL + ':generateContent', {
    method: 'POST',
    headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts }],
      generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: aspect } },
    }),
  });
  if (!r.ok) throw new Error('gemini ' + r.status + ' ' + (await r.text()).slice(0, 300));
  const d = await r.json();
  for (const c of d.candidates || []) for (const p of (c.content && c.content.parts) || []) {
    const im = p.inlineData || p.inline_data;
    if (im && im.data) return { mime: im.mimeType || im.mime_type || 'image/png', data: im.data };
  }
  console.error('no image', JSON.stringify(d).slice(0, 400));
  return null;
}

const okImg = x => x && /^image\/(jpeg|png|webp)$/.test(x.mime) && typeof x.data === 'string' && x.data.length < 1500000;

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!process.env.GEMINI_API_KEY) return res.status(503).json({ error: 'nokey' });
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const kind = b.kind === 'cover' ? 'cover' : 'page';
  const style = STYLE[b.style] ? b.style : 'cartoon3d';
  const vid = cut(b.vid || 'anon', 64);
  const photo = okImg(b.photo) ? b.photo : null; // фото ребёнка: только если мама поставила галочку
  const ref = okImg(b.ref) ? b.ref : null; // обложка как образец героя
  const scene = cut(b.art, 400);
  if (!scene) return res.status(400).json({ error: 'bad' });

  const ipRaw = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  const ip = crypto.createHash('sha256').update(ipRaw + 'skazka').digest('hex').slice(0, 16);
  const auth = /^Bearer [\w.-]+$/.test(req.headers.authorization || '') ? req.headers.authorization : '';
  let gate;
  try { gate = await rpc('skazka_gen_start', { p_visitor: vid, p_ip: ip, p_kind: 'img' }, auth); }
  catch (e) { console.error(e); return res.status(503).json({ error: 'busy' }); } // без базы картинки не рисуем: это деньги
  if (gate.status === 'auth') return res.status(401).json({ error: 'auth' });
  if (gate.status !== 'ok') return res.status(429).json({ error: gate.status });

  const look = cut(b.heroLook, 300);
  const heroKind = { child: 'a child', toy: "a child's favourite toy (the child may appear beside it)", animal: 'a friendly animal character' }[b.hero] || 'a child';
  const who = b.age === 'mom' ? 'an adult woman (a mother)' : heroKind + (b.gender === 'm' ? ', boy' : b.gender === 'f' ? ', girl' : '');
  const text = [
    `Illustration style: ${STYLE[style]}.`,
    SAFE,
    `Main character: ${who}${look ? '. Look: ' + look : ''}.`,
    kind === 'cover'
      ? `This is the book cover: the main character in the centre, inviting magical night-time atmosphere, leave calm empty space at the top for a title (but do not write any title). Story: ${cut(b.title, 120)}. Scene: ${scene}`
      : `Scene: ${scene}`,
    photo ? 'Use the attached photo only as a likeness reference for the main character (face, hair, skin tone), redrawn fully in the illustration style. Do not copy the photo background or clothing if the scene needs different ones.' : '',
    ref ? 'The attached cover illustration shows how the main character looks: keep the same character design, face, hair, clothing and colours, and the same art style.' : '',
  ].filter(Boolean).join('\n');
  const parts = [{ text }];
  if (photo) parts.push({ inlineData: { mimeType: photo.mime, data: photo.data } });
  if (ref) parts.push({ inlineData: { mimeType: ref.mime, data: ref.data } });
  const aspect = kind === 'cover' ? '3:4' : '5:4';

  try {
    let img = await gemini(parts, aspect);
    // Модель может отказаться работать с фото ребёнка: тогда рисуем по описанию, без фото.
    if (!img && photo) {
      const noPhoto = [{ text: text.split('\n').filter(l => !l.startsWith('Use the attached photo')).join('\n') }];
      if (ref) noPhoto.push({ inlineData: { mimeType: ref.mime, data: ref.data } });
      img = await gemini(noPhoto, aspect);
    }
    if (!img) { await cancel(gate.token, auth); return res.status(422).json({ error: 'noimage' }); }
    return res.status(200).json(img);
  } catch (e) {
    console.error(e);
    await cancel(gate.token, auth);
    return res.status(502).json({ error: 'gen' });
  }
};

module.exports.config = { maxDuration: 120 };
