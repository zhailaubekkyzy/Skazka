# Картинки: стандарт похожести героя и «вещи ребёнка»

Черновик 16.12.2026, ещё не в коде. Промпты для ИИ пишем по-английски: так модели слушаются точнее. Пояснения для нас — по-русски.

## 1. Как добиться похожести: три шага

1. **Карта внешности (текст).** ChatGPT смотрит на фото и заполняет короткую анкету лица по-английски: форма лица, глаза, брови, нос, рот, волосы, кожа, особые приметы. Эта карта идёт в промпт **каждой** картинки. Тогда герой узнаваем, даже если художник не видит фото.
2. **Портрет-образец (картинка).** Nano Banana рисует героя по фото в выбранном стиле: в полный рост, на простом фоне. Это эталон.
3. **Страницы.** Flare (или Nano Banana) рисует обложку и страницы. Он получает портрет-образец, карту внешности и описание сцены. Фото ребёнка он не получает.

Обещать «точь-в-точь» нельзя. В интерфейсе пишем «похож на вашего ребёнка».

## 2. Промпт: карта внешности (ChatGPT смотрит на фото)

```
Look at the photo of a child. Describe ONLY stable visible features that let an illustrator draw this exact child recognisably in any art style. No guesses about ethnicity, health or personality. No names. Return JSON:
{"age_look":"e.g. about 6 years old",
 "face":"shape, cheeks, chin",
 "eyes":"shape, size, colour, spacing, eyelids",
 "brows":"shape, thickness, colour",
 "nose":"size and shape",
 "mouth":"shape, lips, smile, missing or gap teeth if visible",
 "hair":"colour, length, texture, parting, fringe, how it falls, hairline",
 "skin":"tone in plain colour words, e.g. warm light olive",
 "marks":"freckles, moles, dimples, glasses, birthmarks, ear shape if notable; or none",
 "build":"body proportions for the age",
 "signature":"the 3 features that make this child most recognisable"}
```

## 3. Промпт: портрет-образец по фото (Nano Banana)

```
Illustration style: {STYLE}.
Create a character reference of the child in the attached photo, redrawn fully in this style: full body, standing, three-quarter view, neutral soft background, even light, calm friendly expression.
LIKENESS IS THE TOP PRIORITY. Keep exactly: face shape, eye shape and spacing, eyebrow shape, nose, mouth, hairstyle silhouette, hair colour and texture, hairline, skin tone, and every distinctive mark ({marks}).
Style may simplify details, but never change these features or make the child look older, thinner or like a different child.
Likeness card: {card}.
Clothing: {clothes from the story or the photo}. No text, no logos, no frame.
```

## 4. Промпт: обложка и страницы (Flare или Nano Banana)

```
Illustration style: {STYLE}.
{SAFE}
Main character: the child in the attached reference illustration. Keep the same face, hairstyle, hair colour, skin tone, distinctive marks, body proportions and outfit on every page.
Likeness card: {card}. Signature features that must always be visible: {signature}.
{Things from the child's life on this page: look cards}
Scene: {art}
{STYLE_LIKENESS}
{STYLE_END}
```

## 5. Стандарт похожести для каждого стиля (STYLE_LIKENESS)

Что стиль может упростить, а что обязан сохранить.

| Стиль | Можно упростить | Обязательно сохранить |
|---|---|---|
| Казахский сказочный | Плоские формы, лицо проще | Силуэт и цвет причёски, форма глаз, тон кожи, приметы (родинка, веснушки, очки); вещи ребёнка — ярко, с орнаментом |
| 3D-мультфильм | Глаза крупнее (не больше чем в 1,3 раза), щёки круглее | Форма глаз и бровей, нос, линия роста волос и текстура (кудри, чёлка), точный тон кожи, ямочки, щербинка |
| Аниме | Глаза по-анимешному, черты тоньше | Стрижка (силуэт и пряди), цвет волос и глаз, форма лица, приметы |
| Акварель | Почти ничего: самый близкий к портрету стиль | Пропорции лица, черты, причёска, кожа: мягкий портрет |
| Пластилин и войлок | Лепные формы, крупные детали | Силуэт причёски, цвета, очки и приметы как лепные детали, пропорции тела |
| Раскраска | Только контуры | Силуэт причёски, форма лица и глаз, приметы линиями, узоры одежды и вещей контуром |
| Без лиц | Лица нет совсем | Узнаём по всему остальному: силуэт и цвет причёски, тон кожи, рост и сложение, одежда, вещи ребёнка (шарф, кот, игрушка). В этом стиле вещи — главный способ похожести |

Строки для промпта:

```
kazakh: Simplify into flat decorative shapes, but keep the hairstyle silhouette and colour, eye shape, skin tone and distinctive marks. Show the child's own things clearly, decorated with ornament.
cartoon3d: Eyes may be at most slightly larger than in reality; keep eye and eyebrow shape, nose, hairline, hair texture, exact skin tone, dimples and teeth gaps.
anime: Anime eyes are fine, but keep the exact haircut silhouette, hair and eye colour, face shape and distinctive marks.
watercolor: Keep a gentle portrait-level likeness: facial proportions, features, hairstyle and skin tone.
clay: Sculpt the likeness: hairstyle silhouette, colours, glasses and marks as sculpted details, body proportions.
coloring: Keep the hairstyle silhouette, face and eye shape and distinctive marks as clean lines; patterns of clothes and the child's things as outlines.
faceless: No facial features at all; make the child recognisable by hairstyle silhouette and colour, skin tone, height and build, clothes and the child's own things.
```

## 6. «Вещи моего ребёнка»: фото того, что есть только в его жизни

> **Сделано 16.12.2026 (v1):** шаг «О чём сказка», `api/things.js`, `describeThings()` и `thingsLine()` в `index.html`. Пока вещи попадают в картинки только через текстовое описание (`look`), фото вещи художнику не отправляется.

**Идея.** Кроме фото лица, мама может добавить до 4 фото: красный шарф, кот Барсик, комната, любимый зайчик, велосипед. ИИ сам вытаскивает детали и вплетает их в сюжет и картинки. Ребёнок узнаёт свою жизнь.

**В анкете** (шаг 3 или 5):
- «Добавьте до 4 фото того, что есть только у вашего ребёнка: игрушка, питомец, любимая вещь, комната».
- Под каждым фото — короткая подпись («кот Барсик», «шарф от бабушки»). По подписи ИИ узнаёт имя и смысл вещи.
- Та же галочка согласия, что для фото. Подсказка: «На фото комнаты не должно быть других людей, адреса и документов».

**Шаг 1. ChatGPT описывает каждое фото:**

```
Look at the photo of something from a child's life. The parent's caption: "{caption}".
Return JSON: {"kind":"pet|toy|clothing|place|object",
 "name":"name from the caption, in the story language, or empty",
 "look":"20-30 English words: colours, materials, patterns, size, distinctive details, so an illustrator can draw it recognisably",
 "story_hint":"one short idea how this thing could help or accompany the hero in a gentle fairy tale"}
If there is a person, a document, an address or anything unsafe in the photo, return {"skip":true}.
```

**Шаг 2. В промпт сказки** добавляем блок:

```
Things from the child's real life (use ALL of them, by these names, as meaningful parts of the plot: a companion, a magic helper, a place of safety; do not change what they are):
- {name}: {kind}, {look}. Idea: {story_hint}
```

ИИ отмечает в каждой странице поле `things`: какие вещи на ней видно.

**Шаг 3. В промпт картинки** для страницы, где есть вещь, добавляем её карточку («Also show: grey tabby cat Barsik with white paws and a green collar») и, если можно, само фото вещи как образец. Фото вещей отправлять художнику можно: это не лицо ребёнка.

Это не нарушает правило «не выдумывать питомцев и родственников»: их называет сама мама.

## 7. Что проверить на тесте (фото реального мальчика)

- Согласие родителя на это фото. После теста фото и картинки удаляем.
- Все 7 стилей: портрет-образец (Nano Banana по фото) → обложка и 1 страница (Flare по образцу).
- Для сравнения: те же стили, где Nano Banana рисует всё сам.
- Оценка: узнаёт ли мама ребёнка в каждом стиле (да / почти / нет).
- Стоимость: около $0,04 за портрет Nano Banana + Flare (цену уточнить по вашему аккаунту OpenAI).

## 8. Итоги теста на фото реального мальчика (16.12.2026)

Фото дала Томирис с согласия родителей. После теста фото и картинки удалены.

- **Портрет Nano Banana по фото** получился мало похожим: обычный «мультяшный мальчик». Пропали прищур при улыбке, ямочки, иногда большие уши.
- **Flare по портрету Nano Banana** перенял эту непохожесть.
- **Flare сразу по фото** дал самое сильное сходство во всех 7 стилях: улыбка, прищур, ямочки, уши, стрижка. Обложка и страница по портрету Flare держат того же мальчика.
- Минус Flare: в 3D-стиле лицо почти фотографическое, стиль слабее. Нужна строка «stylise the face fully in the style, not photo-realistic».
- **Вывод:** для похожести лучше схема «только Flare»: портрет по фото → обложка и страницы. Тогда фото уходит в OpenAI, а не в Google, и текст галочки согласия надо поменять. Nano Banana — запасной художник.

## 9. Ракурсы и эмоции (16.12.2026, то же фото, стиль 3D)

Схема: портрет по фото → 8 картинок по портрету (спереди, профиль, сверху, со спины, грусть, страх, удивление, смех). Сравнивали Flare и обычную gpt-image-2.

- Обе модели держат мальчика узнаваемым во всех ракурсах и эмоциях. Эмоции получаются хорошо.
- «Со спины» не получилось ни у одной: мальчик повёрнут лицом. Нужна формулировка жёстче («back to the viewer, face not visible»).
- У Flare лицо всё ещё почти фотографическое, строка «stylise the face fully» помогает слабо. gpt-image-2 стилизует лучше, мальчик выглядит немного младше.
- Вывод: gpt-image-2 — хороший вариант, если Flare нет на аккаунте Томирис.

## 10. Регламент волшебной картинки (с 16.12.2026)

Картинки — главное в продукте. Каждая страница должна выглядеть как разворот дорогой детской книги, а не как «просто сцена». Правила зашиты в код: художнику — `MAGIC` в `api/image.js`, арт-директору — `artPrompt()` в index.html.

**Каждая картинка (MAGIC, в конце каждого промпта страницы и обложки):**
1. Одна главная точка внимания — герой.
2. Глубина: передний план, середина, фон.
3. Тёплый источник света внутри сцены (фонарь, звёзды, луна, светлячки, окно, светящийся предмет) и мягкий контровой свет на героях.
4. Хотя бы одна маленькая волшебная деталь: искры, светящаяся пыльца, звёздочки, световые следы.
5. Богатые гармоничные цвета, тёплое против холодного.
6. Эмоция читается сразу — по лицу и по всей позе.
7. Никогда: тускло, серо, плоско, пусто. Без букв, брендов, чужих персонажей, ничего страшного.
Для раскраски — короткий вариант `MAGIC_LINE` (без цвета и света), листы героев — без MAGIC (простой светлый фон).

**Арт-директор (ИИ, после одобрения текста) для каждой страницы пишет `art` на 45–70 слов:**
- план: общий / средний / крупный — разные, хотя бы по одному каждого;
- ракурс: на уровне глаз; снизу — для смелых моментов; сверху — для уютных маленьких;
- точная эмоция и поза героя по тексту страницы;
- место, время суток, источник света;
- «цветовой сценарий» по сюжету: начало уютное и тёплое → трудность прохладнее и темнее, но не страшно → поворот золотой и сияющий → финал мягкий ночной синий с золотом;
- одна волшебная деталь;
- кто и что из «каста» на странице — каждый раз с той же внешностью;
- имена латиницей (чтобы художник не рисовал кириллицу).

**Листы героев (шаг 2 после оплаты):**
- «Герой»: 3 позы из ключевых моментов этой сказки с эмоцией и ракурсом (`heroSheet`), светлый фон, без сцены;
- «Вещи и друзья»: до 4 спутников и предметов, которые встречаются на 2+ страницах (`cast`), обязательно настоящие вещи ребёнка;
- страницы полной сборки рисуются с тремя образцами: обложка + лист героя + лист вещей. Если вещь на образцах разная — главный лист вещей.

**Качество:** до оплаты — `low` (быстро и дёшево), листы и страницы оплаченной сказки — `medium` (`OPENAI_IMAGE_QUALITY_PAID`; сервер сам проверяет в базе, что сказка оплачена). Проверено 16.12.2026: medium ≈ 30 с на картинку у gpt-image-2, 12 с у Flare. Тест (3D, девочка с зайцем и фонариком): лист героя, лист вещей и страница по ним — один и тот же герой, одни и те же вещи, тёплый свет и искры.


## Формат страниц (16.12.2026)

Обложка и страницы рисуются вертикально (1024x1536, у запасного художника 3:4), листы героев — широкие. Страница: герой и действие в верхних 60%, нижние 35% спокойные (земля, трава, пол, вода, небо) — там лежит текст на «бумаге». Обложка: верхняя пятая часть спокойная — там лента с названием.

## 11. Стиль «по-настоящему» (18.12.2026, жалоба Томирис: войлок вышел как 3D)

- **Образец стиля:** к обложке, листам героев и странице без образцов прикладывается `img/styles/{стиль}.jpg` первой картинкой со строкой `STYLE SAMPLE` («бери только технику, не героя и не сюжет»). Страницы с образцами (обложка + листы) его не получают: стиль уже несут они. Перерисовка — тоже без него. Не скачался — рисуем без него.
- **Своё волшебство:** общий `MAGIC` (глубина, контровой свет, светящаяся пыль) тянет в 3D, поэтому у `kz_felt`, `kz_mini`, `kz_oyu`, `kazakh`, `faceless` свой `MAGIC_STYLE` (свет из войлока и ниток, сусальное золото, золотые линии, плоские фигуры) с запретом 3D, объёмного света и размытия фона. 3D, аниме, пластилин, акварель — прежний `MAGIC`.
- Проверить на сайте: новая сказка в стиле «Войлок» (обложка) и сравнить с прежними.
