# Amplitude: какие графики собрать (памятка для Томирис, 18.12.2026)

Проект **Skazka** на app.eu.amplitude.com. Все графики — кнопка **Create → Chart**, затем сохранить на одну доску (**Dashboard** «Сказка — главное»).
Выручка приходит в ₸ (Amplitude рисует значок $, но числа — тенге). Расходы на ИИ: свойство `cost_usd` в $ и `cost_kzt` в ₸ по курсу Нацбанка на тот день.

## 1. Воронка: от сайта до оплаты (Funnel Analysis)
Шаги: `Landing Section Viewed` → `Create Story Clicked` → `Story Form Started` → `Story Generated` → `Story Reader Opened` → `Paywall Opened` → `Payment Requested` → `Payment Confirmed`.
Разбить (**Breakdown**) по `goal`, потом по `theme`, по `age` — какие цели и темы лучше доходят до оплаты.

## 2. Где бросают анкету
Воронка: `Story Form Started` → `Story Form Step Completed` (step = 1) → (step = 2) → (step = 3) → `Story Generated`.
Отдельно: **Event Segmentation** по `Story Form Step Blocked`, разбивка по `field` — какое поле мамы пропускают чаще.

## 3. Что выбирают и что вписывают сами
- **Event Segmentation** `Story Generated`, разбивка по `goal`, `theme`, `style`, `hero`, `age`, `story_lang`.
- Своё: `Story Generated` где `theme` = `own`, разбивка по `own_theme`; где `hero` = `own` — по `hero_own`. Длинные тексты (`situation`, `child_world`) удобнее смотреть таблицей: **Event Segmentation → Breakdown: situation → Table view**, или выгрузить (Export CSV). Частые темы из «своего» — кандидаты в новые кнопки, редкие кнопки — кандидаты на удаление.

## 4. Как действует сказка (эффект)
- `Story Rated` — оценка сразу после чтения (1–5). Свойство `rating`, среднее: **Formula → PROPAVG**.
- `Story Effect Rated` — через 3+ дня: «стало легче / заметили изменения» (1–5) и комментарий `comment`. Разбить по `theme`, `goal`, `age`, `ai_model`, `style`.
- Сколько мам ответили: `Story Effect Asked` против `Story Effect Rated` и `Story Effect Skipped`.

## 5. Какая модель пишет лучше (A/B без затрат)
Все события сказки несут `ai_model`. Сравнить по моделям: `Story Rated` (средний rating), `Story Effect Rated`, доля `Story Reader Closed` с `finished` = true, `Story Redo Requested`, `Story Page Rewritten`, `Payment Confirmed`. Казахские сказки отдельно: фильтр `story_lang` = kk.

## 6. Удержание — возвращаются ли за второй сказкой (Retention Analysis)
Начальное событие `Story Generated`, возвратное — снова `Story Generated` (или `Payment Confirmed`). Неделя за неделей.

## 7. Когорты (Cohorts)
Например: «мамы с темой страхов, которые купили» — `Story Generated` (theme = …) и `Payment Confirmed`. Когорту можно подставить фильтром в любой график.

## 8. Деньги: выручка, расходы, маржа
- Выручка: **Revenue LTV** или Event Segmentation `Payment Confirmed` → **Sum of property `revenue`** (минус `Payment Refunded` и `Payment Cancelled`).
- Расходы: `AI Text Generated` + `AI Image Generated` + `AI Things Described` → **Sum of `cost_kzt`**. Разбить по `model`, `kind`, `style`, `quality`, `task`, `ok` (`ok` = false — деньги на сбои).
- На одну сказку: фильтр по `story_id` или **Formula**: сумма `cost_kzt` / число `Story Generated`.
- Бесплатные мамы: расходы у тех, кто не сделал `Payment Confirmed` (когорта).
