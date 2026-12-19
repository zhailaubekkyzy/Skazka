// Vercel serverless function: рисует картинку к сказке.
// Художники по очереди: ChatGPT (OPENAI_IMAGE_MODEL, по умолчанию gpt-image-2.6-flare, запасная gpt-image-2),
// если не вышло — Nano Banana (Google Gemini, GEMINI_IMAGE_MODEL). Ключи: OPENAI_API_KEY, GEMINI_API_KEY в Vercel (в код не класть).
// Качество ChatGPT: OPENAI_IMAGE_QUALITY (low / medium / high), по умолчанию low.
// Промпт собирается здесь, на сервере, из полей сказки — функцию нельзя использовать как бесплатный генератор картинок.
const crypto = require('crypto');
const AMP = require('./_amp'); // расходы на ИИ → Amplitude
const SB_URL = 'https://uiyfgfltxnbquhhnltzg.supabase.co';
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpeWZnZmx0eG5icXVoaG5sdHpnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0MTYzOTksImV4cCI6MjExMjk5MjM5OX0.SzMRdNPGbpYBbyHDhuVhZtokQd9o8DomHOgId9XFv90';
const MODEL = process.env.GEMINI_IMAGE_MODEL || 'gemini-2.5-flash-image';
const OAI_MAIN = process.env.OPENAI_IMAGE_MODEL || 'gpt-image-2.6-flare';
// Проверено 16.12.2026: Flare красивее и точнее по фото, но 3D, пластилин и аниме рисует как обычную живопись.
// gpt-image-2 держит эти три стиля по-настоящему. Остальные стили — Flare.
const STYLE_MODEL = { cartoon3d: 'gpt-image-2', clay: 'gpt-image-2', anime: 'gpt-image-2' };
const oaiModels = style => [...new Set([STYLE_MODEL[style] || OAI_MAIN, OAI_MAIN, 'gpt-image-2'])];
const OAI_QUALITY = process.env.OPENAI_IMAGE_QUALITY || 'low';
// Оплаченная сказка (проверяем в базе): листы героев и страницы полной сборки рисуем качественнее.
const OAI_QUALITY_PAID = process.env.OPENAI_IMAGE_QUALITY_PAID || 'medium';
// Обложку и до оплаты рисуем в среднем качестве: по ней мама решает, покупать ли, и с неё копируются страницы (решение Томирис 18.12.2026).
const OAI_QUALITY_COVER = process.env.OPENAI_IMAGE_QUALITY_COVER || 'medium';

// Стили словами, без брендов и студий (жёсткое правило проекта).
const STYLE = {
  kazakh: 'Kazakh folk fairy-tale book illustration: warm golden, terracotta, turquoise and deep blue palette; steppe, yurts, felt and Kazakh ornament motifs (koshkar-muiz) on clothes, carpets and yurts; flat decorative shapes with soft gradients and a gentle paper texture',
  kz_felt: 'Kazakh felt appliqué (syrmak, tekemet): the whole scene made of cut pieces of thick colourful wool felt sewn together, visible hand stitches and blanket-stitch edges, Kazakh ram-horn (koshkar-muiz) ornament appliqué on yurts and clothes, soft fuzzy wool texture, rich red, ochre, turquoise and cream felt',
  kz_mini: 'steppe miniature in the classical Eastern miniature tradition: fine detailed gouache with thin precise outlines, flat decorative perspective, lapis blue, turquoise, vermilion and shining gold leaf, tiny flowers, stylised swirling clouds, an ornate gold border with Kazakh ornament',
  kz_oyu: 'golden oyu ornament art: deep midnight-indigo background, figures and scenery drawn with elegant shining gold lines and gold ornamental fills in Kazakh ram-horn curls, accents of turquoise and coral, like precious gold embroidery on dark velvet, flat decorative and luxurious',
  cartoon3d: '3D animated feature-film render: soft rounded characters with big expressive eyes, smooth skin with gentle subsurface glow, volumetric warm light, soft depth of field, rich saturated colours, cinematic but cosy',
  anime: 'Japanese anime film illustration: clean confident line art, soft cel shading, luminous hand-painted backgrounds with detailed skies and clouds, expressive eyes, gentle pastel and twilight colours',
  watercolor: 'delicate watercolour picture-book illustration: loose soft washes, white paper showing through, visible paper texture, light pencil lines, soft edges, airy pastel colours',
  clay: 'handmade stop-motion look: characters sculpted from plasticine and felt with visible fingerprints and stitches, a miniature handmade set, soft warm studio light, shallow depth of field; the scene fills the whole picture, with no box, frame, table or room edges around it',
  coloring: 'black-and-white colouring page for children: clean bold black outlines only, pure white everywhere else, no colour at all, no grey, no shading, no gradients, no hatching, no border or frame; large simple closed shapes that are easy to colour in. Ignore any colours mentioned below',
  faceless: 'gentle minimalist picture-book illustration in the modest faceless tradition: every person and animal has a completely smooth blank face with no eyes, no eyebrows, no nose and no mouth; feelings are shown only through posture, gestures and colour; soft muted earthy colours, simple rounded shapes, light paper texture',
};
// Техника рисования — повторяем в конце промпта коротко и жёстко: без этого художник рисует все стили одинаковой «книжной живописью».
const TECH = {
  kazakh: 'flat decorative folk-art illustration with Kazakh ornament borders and patterns, flat colour shapes, not realistic, not a painting',
  kz_felt: 'a real handmade felt appliqué tapestry photographed flat: wool felt pieces, visible stitches, NOT a painting',
  kz_mini: 'a fine Eastern miniature painting with gold leaf and an ornamental gold border, flat perspective, NOT a realistic painting',
  kz_oyu: 'gold line and ornament art on deep indigo, like gold embroidery or jewellery, flat decorative, NOT a realistic painting',
  cartoon3d: 'a 3D computer-animated film render: smooth 3D-modelled characters and objects with soft studio lighting, NOT a drawing or painting',
  anime: 'Japanese anime cel animation frame: clean thin outlines, flat cel shading with hard-edged shadows, NOT a painting',
  watercolor: 'loose transparent watercolour on white paper with visible blooms and wet edges, lots of white paper, NOT oil or digital painting',
  clay: 'a photograph of a real handmade plasticine and felt miniature scene: visible clay texture and fingerprints, felt fabric, real shallow depth of field, NOT a drawing',
  coloring: 'black outline colouring page, no colour',
  faceless: 'soft minimalist flat picture-book illustration, blank faces',
};
// Последняя строка промпта: модель сильнее слушается того, что в конце.
const STYLE_END = {
  coloring: 'Final check: only black outlines on pure white. Every colour mentioned above (clothes, hair, sky) is drawn as an empty white area to be coloured in. No colour, no grey, no frame.',
  faceless: 'Final check: EVERY face in the picture, including grandparents, parents, other children and animals, is completely blank and smooth, with no eyes, no nose and no mouth. No frame or border.',
};
// Стандарт похожести для каждого стиля: что стиль может упростить, а что обязан сохранить (docs/image-prompts.md).
const LIKENESS = {
  kazakh: 'Simplify into flat decorative shapes, but keep the hairstyle silhouette and colour, eye shape, ears, skin tone and distinctive marks.',
  kz_felt: 'Simplify into felt shapes, but keep the hairstyle silhouette and colour, eye shape, ears, skin tone and distinctive marks.',
  kz_mini: 'Miniature-style faces are fine, but keep the hairstyle, eye shape, face shape, skin tone and distinctive marks.',
  kz_oyu: 'Simplify into gold line shapes, but keep the hairstyle silhouette, eye shape, face shape and distinctive marks.',
  cartoon3d: 'Eyes may be at most slightly larger than in reality; keep eye and eyebrow shape, nose, ears, hairline, hair texture, exact skin tone, dimples and teeth gaps.',
  anime: 'Anime eyes are fine, but keep the exact haircut silhouette, hair and eye colour, face shape, ears and distinctive marks.',
  watercolor: 'Keep a gentle portrait-level likeness: facial proportions, features, ears, hairstyle and skin tone.',
  clay: 'Sculpt the likeness: hairstyle silhouette, ears, dimples, glasses and marks as sculpted details, colours and body proportions.',
  coloring: 'Keep the hairstyle silhouette, face and eye shape, ears and distinctive marks as clean lines.',
  faceless: 'No facial features at all; make the child recognisable by hairstyle silhouette and colour, ears, skin tone, build and clothes.',
};
const STYLISE = 'Draw the face fully in the illustration style, not photo-realistic and without photo texture, while keeping every feature that makes the character recognisable.';
// Регламент волшебной картинки (docs/image-prompts.md): каждая картинка — как разворот дорогой книги, а не «просто сцена».
const MAGIC = 'Make it a magical, rich, glowing picture-book spread: one clear focal point on the main character; depth with a foreground, middle ground and background; a warm light source inside the scene (lanterns, starlight, the moon, fireflies, a glowing window or a softly glowing magic object) with soft rim light on the characters; at least one small magical detail (sparkles, floating glowing dust, tiny stars, light trails); rich harmonious colours with a warm-and-cool contrast; the emotion is readable at a glance from the face and the whole body pose; never dull, grey, flat or empty.';
// Для плоских и ручных стилей общий MAGIC тянет в 3D (объём, контровой свет, светящаяся пыль) — у них своё волшебство в их технике.
const MAGIC_CORE = 'Make it a magical, rich picture-book spread: one clear focal point on the main character; the emotion is readable at a glance from the whole body pose; never dull or empty. ';
const MAGIC_STYLE = {
  kz_felt: MAGIC_CORE + 'All magic is made of felt and thread: glows are layered yellow and cream felt circles with embroidered golden rays, stars are small felt stars and French-knot sparkles. Flat layered appliqué: no 3D render, no volumetric light, no depth of field, no glossy surfaces.',
  kz_mini: MAGIC_CORE + 'All magic is painted the miniature way: shining gold leaf, tiny gold stars, stylised swirling gold clouds, delicate patterned light rays. Flat decorative perspective: no 3D, no volumetric light, no depth of field.',
  kz_oyu: MAGIC_CORE + 'All magic is gold line work: glowing gold ornament curls, gold dotted sparkles and star outlines on the deep indigo. Flat decorative: no 3D, no volumetric light, no realistic shading.',
  kazakh: MAGIC_CORE + 'Magic as flat folk-art shapes: patterned stars, ornamental glowing circles, a warm golden moon. Flat colour shapes: no 3D, no volumetric light, no depth of field.',
  faceless: 'Make it a gentle, rich picture-book spread: one clear focal point on the main character; feelings shown through posture, gestures and colour; one small magical detail (soft stars, a gently glowing lantern) drawn flat and simple; muted earthy colours; no 3D, no volumetric light.',
};
const MAGIC_LINE = 'Make it a rich, detailed picture with one clear focal point, depth (foreground, middle ground, background) and at least one small magical detail (sparkles, tiny stars, glowing dust drawn as outlines); the emotion is readable at a glance from the face and pose.';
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
    if (im && im.data) {
      const u = d.usageMetadata || {};
      return { mime: im.mimeType || im.mime_type || 'image/png', data: im.data, usage: { in: u.promptTokenCount || 0, out: u.candidatesTokenCount || 1290 } };
    }
  }
  console.error('no image', JSON.stringify(d).slice(0, 400));
  return null;
}

// Одна попытка у ChatGPT. С фото или образцом — через edits (картинки идут как образцы), без них — generations.
async function openai(model, prompt, images, kind, quality) {
  const size = kind === 'sheet' ? '1536x1024' : '1024x1536'; // обложка и страницы — вертикально (картинка на весь лист), листы героев — широкие
  let r;
  if (images.length) {
    const fd = new FormData();
    fd.append('model', model); fd.append('prompt', prompt); fd.append('size', size); fd.append('quality', quality || OAI_QUALITY); fd.append('output_format', 'jpeg'); fd.append('output_compression', '85');
    images.forEach((im, i) => fd.append('image[]', new Blob([Buffer.from(im.data, 'base64')], { type: im.mime }), 'ref' + i + '.' + im.mime.split('/')[1]));
    r = await fetch('https://api.openai.com/v1/images/edits', { method: 'POST', headers: { Authorization: 'Bearer ' + process.env.OPENAI_API_KEY }, body: fd });
  } else {
    r = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + process.env.OPENAI_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, prompt, size, quality: quality || OAI_QUALITY, output_format: 'jpeg', output_compression: 85 }),
    });
  }
  if (!r.ok) throw new Error('openai ' + model + ' ' + r.status + ' ' + (await r.text()).slice(0, 300));
  const d = await r.json();
  const b64 = d.data && d.data[0] && d.data[0].b64_json;
  const u = d.usage || {}, det = u.input_tokens_details || {};
  return b64 ? { mime: 'image/jpeg', data: b64, usage: { in: u.input_tokens || 0, img: det.image_tokens || 0, out: u.output_tokens || 0 } } : null;
}

const okImg = x => x && /^image\/(jpeg|png|webp)$/.test(x.mime) && typeof x.data === 'string' && x.data.length < 1500000;

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!process.env.GEMINI_API_KEY && !process.env.OPENAI_API_KEY) return res.status(503).json({ error: 'nokey' });
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const kind = b.kind === 'cover' ? 'cover' : b.kind === 'sheet' ? 'sheet' : 'page';
  const sheet = b.sheet === 'things' ? 'things' : 'hero'; // лист героя (позы и эмоции) или лист вещей и спутников
  const castLine = sheet === 'hero' ? cut(b.cast, 600) : ''; // с 19.12.2026 один лист: к герою добавляются спутники и вещи
  const style = STYLE[b.style] ? b.style : 'cartoon3d';
  const vid = cut(b.vid || 'anon', 64);
  const photo = okImg(b.photo) ? b.photo : null; // фото ребёнка: только если мама поставила галочку
  // Образцы: обложка, лист героя, лист вещей (до 3). Старые клиенты шлют один ref.
  const refs = (Array.isArray(b.refs) ? b.refs : [b.ref]).filter(okImg).slice(0, 3);
  const ref = refs[0] || null;
  const prev = okImg(b.prev) ? b.prev : null; // перерисовка: прошлая версия этой картинки
  const fix = prev ? cut(b.fix, 600) : ''; // что мама просит поменять (причины + её слова)
  const scene = cut(b.art, 700);
  if (!scene) return res.status(400).json({ error: 'bad' });

  const ipRaw = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  const ip = crypto.createHash('sha256').update(ipRaw + 'skazka').digest('hex').slice(0, 16);
  const auth = /^Bearer [\w.-]+$/.test(req.headers.authorization || '') ? req.headers.authorization : '';
  // Оплачена ли сказка — спрашиваем базу от имени мамы (RLS: видна только своя сказка).
  const sid = /^[0-9a-f-]{36}$/i.test(String(b.sid || '')) ? b.sid : '';
  const paidP = sid && auth ? fetch(SB_URL + '/rest/v1/skazka_stories?select=paid&id=eq.' + sid, { headers: { apikey: SB_KEY, Authorization: auth } })
    .then(r => r.ok ? r.json() : []).then(a => !!(a[0] && a[0].paid)).catch(() => false) : Promise.resolve(false);
  let gate;
  try { gate = await rpc('skazka_gen_start', { p_visitor: vid, p_ip: ip, p_kind: 'img' }, auth); }
  catch (e) { console.error(e); return res.status(503).json({ error: 'busy' }); } // без базы картинки не рисуем: это деньги
  if (gate.status === 'auth') return res.status(401).json({ error: 'auth' });
  if (gate.status !== 'ok') return res.status(429).json({ error: gate.status });

  // Пробник с интригой: 2 бесплатные страницы — витрина, рисуются как обложка (show). Обложку у новых сказок рисуем после оплаты.
  const quality = (await paidP) ? OAI_QUALITY_PAID : kind === 'cover' || (kind === 'page' && b.show) ? OAI_QUALITY_COVER : OAI_QUALITY;
  const look = cut(b.heroLook, 300);
  const heroOwn = String(b.heroOwn || '').replace(/[\r\n"]/g, ' ').slice(0, 120).trim();
  const heroKind = { child: 'a child', toy: "a child's favourite toy (the child may appear beside it)", animal: 'a friendly animal character', own: heroOwn ? `a character described by the parent: ${heroOwn}` : 'a child' }[b.hero] || 'a child';
  const who = b.age === 'mom' ? 'an adult woman (a mother)' : heroKind + (b.gender === 'm' ? ', boy' : b.gender === 'f' ? ', girl' : '');
  let text = [
    `Illustration style: ${STYLE[style]}.`,
    SAFE,
    `Main character: ${who}${look ? '. Look: ' + look : ''}.`,
    kind === 'sheet' && sheet === 'hero'
      ? `This is a CHARACTER SHEET for the illustrator, not a story scene: the main character shown 3 times side by side, full body, the same design, face, hair and clothes each time, on a plain softly glowing light background with no scenery. Poses and emotions (from the story): ${scene}${castLine ? `. To the RIGHT of the three poses, on the same sheet, also draw each of these companions and important objects once, clearly separated, smaller than the character: ${castLine}` : ''}`
      : kind === 'sheet'
      ? `This is a PROPS AND COMPANIONS SHEET for the illustrator, not a story scene: draw each of these once, side by side, clearly separated, on a plain softly glowing light background with no scenery and without the main character: ${scene}`
      : kind === 'cover'
      ? `This is the book cover: the main character in the centre, large and close (about half of the picture height), inviting magical night-time atmosphere, leave the top fifth of the picture calm and simple (sky, soft light) because a title ribbon will be placed there (but do not write any title). Story: ${cut(b.title, 120)}. Scene: ${scene}`
      : `Scene: ${scene} The main character is clearly visible and recognisable. Vertical full-page composition: keep the main character, faces and the action in the upper 60% of the picture; the bottom 35% must be calm and simple (ground, grass, floor, water, sky or soft shadow) with no faces and no important details, because the page text will be placed there.`,
    photo ? 'Use the attached photo only as a likeness reference for the main character, redrawn fully in the illustration style. LIKENESS IS THE TOP PRIORITY: keep face shape, eye shape, eyebrows, nose, smile, ears, hairstyle, hair colour and skin tone, and every distinctive mark; never make the child look older, thinner or like a different child. Do not copy the photo background or clothing if the scene needs different ones.' : '',
    refs.length === 1 ? `The attached illustration from this same book (the cover or an earlier page) shows how the main character looks: keep the same character design, face, hair, clothing${style === 'coloring' ? '' : ' and colours'}, and the same art style. Do not copy its composition or background: draw the new scene.` : '',
    refs.length > 1 ? `The attached reference images are the book cover and character sheets: they show exactly how the main character, the companions and the important objects look. Keep every design, face, hair, clothing${style === 'coloring' ? '' : ' and colours'} exactly the same, and the same art style. If an object or companion looks different on different references, follow the props and companions sheet. Do not copy their composition or background: draw the new scene.` : '',
    photo || ref ? LIKENESS[style] : '',
    (photo || ref) && style !== 'coloring' && style !== 'faceless' ? STYLISE : '',
    kind === 'sheet' ? '' : style === 'coloring' ? MAGIC_LINE : MAGIC_STYLE[style] || MAGIC,
    fix ? `This is a redraw. The last attached image is the previous version of this picture: keep everything that is fine (same character, composition and style) and change only this: ${fix}` : '',
    `Rendering technique (most important, the whole picture must clearly look like this): ${TECH[style]}.`,
    STYLE_END[style] || '',
  ].filter(Boolean).join('\n');
  const parts = [{ text }];
  if (photo) parts.push({ inlineData: { mimeType: photo.mime, data: photo.data } });
  refs.forEach(x => parts.push({ inlineData: { mimeType: x.mime, data: x.data } }));
  if (fix) parts.push({ inlineData: { mimeType: prev.mime, data: prev.data } });
  const aspect = kind === 'sheet' ? '5:4' : '3:4';

  // Образец стиля (img/styles/{стиль}.jpg) — художник видит технику, а не только читает о ней. Только там, где стиль задаётся
  // впервые (обложка, листы, страница без образцов); дальше стиль несут обложка и листы. Не вышло скачать — рисуем без него.
  let sample = null;
  if (!fix && (kind !== 'page' || !refs.length)) {
    try {
      const host = String(req.headers['x-forwarded-host'] || req.headers.host || '');
      const r = /^[\w.-]+(:\d+)?$/.test(host) ? await fetch('https://' + host + '/img/styles/' + style + '.jpg', { signal: AbortSignal.timeout(3000) }) : null;
      if (r && r.ok) sample = { mime: 'image/jpeg', data: Buffer.from(await r.arrayBuffer()).toString('base64') };
    } catch (e) { console.error('style sample', String(e).slice(0, 120)); }
  }
  if (sample) {
    const line = 'STYLE SAMPLE: the FIRST attached image is only a sample of the art technique. Copy ONLY its technique, materials, texture and colour feeling. Do NOT copy its child, animals, objects, composition or scene; the main character must look as described here' + (photo || refs.length ? ' and in the other attached images.' : '.');
    text = text.replace('\nRendering technique', '\n' + line + '\nRendering technique');
    parts[0].text = text;
    parts.splice(1, 0, { inlineData: { mimeType: sample.mime, data: sample.data } });
  }
  const images = [sample, photo, ...refs, fix ? prev : null].filter(Boolean);
  const noPhotoText = text.split('\n').filter(l => !l.startsWith('Use the attached photo')).join('\n');
  let img = null, by = '', attempts = 0, usd = 0;
  const paid = (m, x) => { attempts++; if (x && x.usage) usd += AMP.cost(m, x.usage) || 0; return x; };
  // 1) ChatGPT: сначала основная модель, потом запасная; при отказе с фото — без фото.
  if (process.env.OPENAI_API_KEY) {
    for (const m of oaiModels(style)) {
      try { img = paid(m, await openai(m, text, images, kind, quality)); } catch (e) { attempts++; console.error(String(e)); }
      if (!img && photo) { try { img = paid(m, await openai(m, noPhotoText, images.filter(x => x !== photo), kind, quality)); } catch (e) { attempts++; console.error(String(e)); } }
      if (img) { by = m; break; }
    }
  }
  // 2) Запасной художник: Nano Banana.
  if (!img && process.env.GEMINI_API_KEY) {
    try {
      img = paid(MODEL, await gemini(parts, aspect));
      // Модель может отказаться работать с фото ребёнка: тогда рисуем по описанию, без фото.
      if (!img && photo) {
        const noPhoto = [{ text: noPhotoText }];
        refs.forEach(x => noPhoto.push({ inlineData: { mimeType: x.mime, data: x.data } }));
        if (fix) noPhoto.push({ inlineData: { mimeType: prev.mime, data: prev.data } });
        img = paid(MODEL, await gemini(noPhoto, aspect));
      }
      if (img) by = MODEL;
    } catch (e) { console.error(String(e)); }
  }
  // Одно событие на картинку: кто нарисовал, сколько попыток и сколько всё стоило (отказы OpenAI не оплачиваются).
  await AMP.track(req, b, 'AI Image Generated', {
    ok: !!img, model: by || undefined, provider: !by ? undefined : by === MODEL ? 'google' : 'openai',
    kind: kind === 'sheet' ? 'sheet_' + sheet : kind, style, quality: by && by !== MODEL ? quality : undefined, paid_story: (await paidP),
    with_photo: !!photo, refs: refs.length, redraw: !!fix, attempts,
    input_tokens: img && img.usage && img.usage.in, output_tokens: img && img.usage && img.usage.out,
    cost_usd: Math.round(usd * 1e6) / 1e6, story_id: sid || undefined,
  });
  if (!img) { await cancel(gate.token, auth); return res.status(502).json({ error: 'gen' }); }
  const { usage, ...pic } = img;
  return res.status(200).json({ ...pic, by });
};

module.exports.config = { maxDuration: 120 };
