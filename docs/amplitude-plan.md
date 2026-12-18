# План событий Amplitude — весь сайт

Статус: **одобрено Томирис 18.12.2026 («Да одобряю делай»), сделано в `index.html` (функция `amp()` рядом с `track()`)**. Проект Amplitude: Skazka, регион EU.
Подключение уже есть (`<head>` `index.html`): автосбор просмотров страниц, кликов (с текстом кнопок), источников (utm), записи экрана.
Загрузчик — только `cdn.eu.amplitude.com` (с `cdn.amplitude.com` европейский ключ даёт «Invalid Key» — из-за этого первые события не доходили).
Проверено в браузере с подменённым Amplitude: главная (экраны 1–9, имя, книга), «Создать сказку», анкета (шаги и «не пустило»). Остальное — после прохода Томирис.
Известное ограничение: если закрыть вкладку прямо в читалке, «Story Reader Closed» может не уйти.

## Что хотим понять

1. **Главная:** до какого экрана долистывают, какие экраны и какая из 9 кнопок «Создать сказку» приводят в анкету.
2. **Анкета:** на каком шаге уходят и что выбирают (возраст, цель, тема, герой, стиль).
3. **Сказка:** сколько сказок создаётся, сколько ошибок и отказов, утверждают ли героя, дочитывают ли.
4. **Оплата:** открыли оплату → заявка → «Оплатить в Kaspi» → «Я оплатила» → сказка открыта; какой тариф, промокоды.
5. **После оплаты:** проходят ли 3 шага (текст → герои → книга), скачивают ли PDF, заказывают ли переплёт, переделывают ли.
6. **Эффект сказок:** какие темы и сюжеты дочитывают, перечитывают, после каких возвращаются и покупают ещё.

## Кто считается

- Все посетители, кроме владелицы (`?me=1`) — как и в нашей статистике Supabase.
- **Человек в Amplitude** = браузер (тот же номер `skz-vid`, что в `skazka_events`, чтобы данные можно было сверить), а после входа — ещё и id аккаунта Supabase (`setUserId`, анонимный id без имени и почты).
- «Удалить все мои данные» → Amplitude забывает человека (`reset`).

## Чего НЕ отправляем

Фото, имя и фамилию мамы (оплата), адрес доставки, тексты «что случилось» / «мир ребёнка» / пожелания, тексты сказок.
Тексты сказок остаются в Supabase (`skazka_stories`): в событиях есть `story_id`, по нему сказку всегда можно найти.
Имя ребёнка отдельным свойством не шлём (оно может попасть в текст кнопки «Создать сказку для …» — Томирис разрешила).

## События

Свойства в скобках. Каждое событие — одно реальное действие, без повторов при перерисовке.

### Главная
| Событие | Когда | Свойства |
|---|---|---|
| Landing Section Viewed | экран главной впервые за визит виден на треть | section 1–9 |
| Landing Name Entered | ввели имя на 1-м экране (раз за визит) | gender |
| Landing Card Flipped | перевернули карточку «Узнаёте своего ребёнка?» (раз на карточку) | card 1–6 |
| Landing Door Opened | открыли дверь-цель сами | goal: cope / grow / mom |
| Landing Book Selected | выбрали другую сказку по обложке | book |
| Landing Book Finished | долистали книгу про Бубуку до конца | — |
| Create Story Clicked | нажали «Создать сказку» на главной | section 0–9 (0 — липкая кнопка), goal, has_name |
| Promo Code Saved | сохранили промокод на главной | promo_code |

### Анкета
| Событие | Когда | Свойства |
|---|---|---|
| Story Form Started | открылась анкета (уже есть) | source_section |
| Story Form Step Completed | «Далее» прошло проверку | step 1–4 и выбор шага: age, story_lang, version / hero, gender, has_photo, photo_ai, photo_save / goal, theme, own_theme, has_situation, has_world, things_count, things_ai / style |
| Story Form Step Blocked | «Далее» не пустило: не заполнено обязательное | step, field: name / gender / hero_own / own_theme |

### Создание сказки
| Событие | Когда | Свойства |
|---|---|---|
| Story Generation Failed | сказка не получилась | reason: unsafe_text / refused / limit / busy / register / error |
| Story Generated | сказка показана | story_id, demo (шаблон без ИИ), age, goal, theme, lang, version, style, hero, pages, plot (приключение+место+помощник) |
| Hero Approved | «Да, это мой герой» | story_id |
| Picture Redraw Requested | попросили перерисовать | story_id, picture: cover / page N, reasons |

### Чтение
| Событие | Когда | Свойства |
|---|---|---|
| Story Reader Opened | открыли читалку | story_id, paid, pages_available, times_opened (какой раз читают эту сказку в этом браузере) |
| Story Reader Closed | закрыли читалку | story_id, paid, max_page, pages_available, finished |

### Оплата
| Событие | Когда | Свойства |
|---|---|---|
| Paywall Opened | открыли окно оплаты | story_id, from: story / reader |
| Promo Code Checked | нажали «Применить» | promo_code, result, discount_pct |
| Payment Requested | заявка создана (код заказа выдан) | story_id, plan: one / set / hard, amount, promo_code |
| Kaspi Pay Clicked | нажали «Оплатить в Kaspi» | plan, amount |
| Payment Sent Clicked | нажали «Я оплатила» | plan, amount |
| Story Unlocked | сайт увидел, что сказка открыта | story_id, via: payment / credit / free_promo |

### После оплаты
| Событие | Когда | Свойства |
|---|---|---|
| Story Page Rewritten | ИИ переписал страницу | story_id, page, with_wish |
| Story Text Approved | «Текст нравится» | story_id |
| Story Cast Fix Requested | правка листа героев | story_id, sheet, reasons |
| Story Cast Approved | «Всё похоже — собрать книгу» | story_id |
| Story Book Completed | все страницы нарисованы (этап «готово») | story_id |
| Story Redo Requested | полная переделка | story_id, redo_n |
| PDF Downloaded | PDF скачан | story_id, format: print / a5 |
| Hard Cover Requested | заказ переплёта | amount |
| Delivery Address Saved | адрес доставки сохранён | — (сам адрес не шлём) |

### Прочее
| Событие | Когда | Свойства |
|---|---|---|
| Care Clicked | «Служба заботы» | screen |
| My Stories Opened | открыли «Мои сказки» | stories_count |
| My Story Opened / Deleted | открыли / удалили сказку из списка | story_id |
| Photos Deleted / All Data Deleted | удалили фото / все данные | — |
| Create Another Story Clicked | «Создать ещё сказку» | stories_left |

Всем событиям — общее свойство `ui_lang` (язык сайта). Источник (utm) Amplitude пишет сам.

## Эффект сказок — что получится сразу и что позже

- **Сразу:** по `Story Generated` + `Story Reader Opened/Closed` видно, какие темы, цели, возрасты и сюжеты дочитывают и перечитывают, и после каких сказок мама возвращается и покупает.
- **Позже (отдельное решение):** настоящий эффект — короткий вопрос маме через 3–7 дней («Стало ли легче с …?» да / немного / нет). Это новая функция сайта, в этот этап не входит.

## Проверка

Одна полная проверка: главная → «Создать сказку» → 4 шага анкеты → готовая сказка → читалка → окно оплаты (без оплаты).
Amplitude без входа подтверждает только «события пришли в проект»; что пришли именно эти события и с какими свойствами, видно в Amplitude → Skazka → Data → Sources → Ingestion Debugger.
Шаги после оплаты, переплёт и удаление данных в этой проверке не проходим — они остаются непроверенными до первой настоящей оплаты.
