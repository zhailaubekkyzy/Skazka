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
  kazakh: 'Kazakh folk fairy-tale book illustration: warm golden, terracotta, turquoise and deep blue palette; steppe, yurts, felt and Kazakh ornament motifs (koshkar-muiz) on clothes, carpets and yurts; flat decorative shapes with soft gradients and a gentle paper texture',
  cartoon3d: '3D animated feature-film render: soft rounded characters with big expressive eyes, smooth skin with gentle subsurface glow, volumetric warm light, soft depth of field, rich saturated colours, cinematic but cosy',
  anime: 'Japanese anime film illustration: clean confident line art, soft cel shading, luminous hand-painted backgrounds with detailed skies and clouds, expressive eyes, gentle pastel and twilight colours',
  watercolor: 'delicate watercolour picture-book illustration: loose soft washes, white paper showing through, visible paper texture, light pencil lines, soft edges, airy pastel colours',
  clay: 'handmade stop-motion look: characters sculpted from plasticine and felt with visible fingerprints and stitches, a miniature handmade set, soft warm studio light, shallow depth of field; the scene fills the whole picture, with no box, frame, table or room edges around it',
  coloring: 'black-and-white colouring page for children: clean bold black outlines only, pure white everywhere else, no colour at all, no grey, no shading, no gradients, no hatching, no border or frame; large simple closed shapes that are easy to colour in. Ignore any colours mentioned below',
  faceless: 'gentle minimalist picture-book illustration in the modest faceless tradition: every person and animal has a completely smooth blank face with no eyes, no eyebrows, no nose and no mouth; feelings are shown only through posture, gestures and colour; soft muted earthy colours, simple rounded shapes, light paper texture',
};
// Последняя строка промпта: модель сильнее слушается того, что в конце.
const STYLE_END = {
  coloring: 'Final check: only black outlines on pure white. Every colour mentioned above (clothes, hair, sky) is drawn as an empty white area to be coloured in. No colour, no grey, no frame.',
  faceless: 'Final check: EVERY face in the picture, including grandparents, parents, other children and animals, is completely blank and smooth, with no eyes, no nose and no mouth. No frame or border.',
};
const SAFE = 'A warm, calm, safe bedtime picture-book illustration for young children. The picture fills the whole image edge to edge, with no frame, border or margins. No text, letters, words, numbers, logos, watermarks, signatures or speech bubbles. No famous or copyrighted characters. Nothing scary, violent or sad.';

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
      ? `This is the book cover: the main character in the centre, large and close (about half of the picture height), inviting magical night-time atmosphere, leave calm empty space at the top for a title (but do not write any title). Story: ${cut(b.title, 120)}. Scene: ${scene}`
      : `Scene: ${scene} The main character is clearly visible and recognisable.`,
    photo ? 'Use the attached photo only as a likeness reference for the main character (face, hair, skin tone), redrawn fully in the illustration style. Do not copy the photo background or clothing if the scene needs different ones.' : '',
    ref ? `The attached cover illustration shows how the main character looks: keep the same character design, face, hair, clothing${style === 'coloring' ? '' : ' and colours'}, and the same art style. Do not copy its composition or background: draw the new scene.` : '',
    STYLE_END[style] || '',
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
