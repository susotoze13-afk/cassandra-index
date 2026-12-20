# Notes: разведка кодовой базы под задачу «hero-media» (2026-12-20)

Репозиторий: `C:\Users\1\Projects\Cassandra Index`. Ниже — только факты по коду на HEAD `0df05b8`
(рабочее дерево: `.autopilot/` изменён параллельно, `index.html`/`css/`/`js/`/`.github/` чистые).
Номера строк — по текущим файлам. Тесты в ходе разведки не запускались.

## 0. Самое важное

- Каталогов `media/`, `assets/`, `img/` в корне **нет**. Единственный публичный медиа-файл — `icon.svg` (favicon).
  В `index.html`/`css/styles.css`/`js/**` нет ни одного `<video>`, `<img>`, `<source>` или упоминания `media/`.
- Исходники для задачи лежат вне репозитория и существуют:
  `C:\Users\1\oc-temp\opencode\ui-research-cassandra\velsvisual-output\variant-A-final-motion.mp4` (3 165 292 байт)
  и `...\variant-A-final.png` (1 685 352 байт). В проекте папки `velsvisual-output` нет.
- Сайт — статика без зависимостей: `index.html` грузит `css/styles.css`, `data/latest.js`, `data/analysis.js`,
  `data/regions/reference.js` и собранный `js/bundle.js` (classic script). ES-модули `js/**` в браузер не идут —
  их собирает `node build.js`; после ЛЮБОЙ правки `js/**` обязателен `node build.js` (бандлы и хэш в `index.html` коммитятся).
- Текущая последняя неделя — `2026-12-20` (`CI_LATEST` в `data/latest.js`), глобальный индекс в `data/2026-12-20/global.js`:
  `index: 65`, `delta: 9`. В `data/latest.js` уже 21 неделя в `CI_WEEKS`, `CI_ASSET_REV = "d689b35c"`.
- CSP `index.html` не содержит `media-src`, поэтому для `<video>` действует `default-src 'self'` → видео и постер
  с того же origin (`media/...`) разрешены без правки CSP. Любая правка строки CSP потребует правки `tests/csp.test.js`.
- `tests/` — 91 файл `*.test.js` (в AGENTS.md устаревшее «89»). Тесты — `node:test` + `node:assert/strict`, без DOM-фреймворков.

## 1. index.html (242 строки; в рабочем дереве CRLF, в индексе git — LF)

### 1.1. `<head>` (строки 3–33)
- `14`: meta-CSP целиком:
  `default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self'; font-src 'self'; connect-src 'self' https://formsubmit.co https://cloudflareinsights.com; form-action 'self' https://formsubmit.co; base-uri 'self'; object-src 'none'`
  - `img-src 'self'` — постер `media/variant-A-final.png` разрешён (относительный URL = same-origin).
  - `media-src` не задан → fallback на `default-src 'self'`: `<video>`/`<source src="media/...">` разрешены, а `data:`/`blob:` — нет.
  - `style-src 'self' 'unsafe-inline'` — из-за временного inline `<style>` в head (см. ниже) и инлайн-стилей рендера.
  - `object-src 'none'`, `base-uri 'self'`.
  - Комментарий `7–13` объясняет, почему CSP через meta (GitHub Pages) и почему разрешён cloudflareinsights.
- `15–16`: `<title>` и `<meta name="description">` (перезаписываются из i18n в `js/app.js:60-62`).
- `17`: `<link rel="icon" type="image/svg+xml" href="icon.svg">`.
- `18`: `<link rel="stylesheet" href="css/styles.css">` — единственный внешний стиль.
- `19–32`: **временный inline `<style>`** только для `@media (max-width: 640px)`:
  `.hero { padding: 24px 0 24px; }`, `.hero h1 { font-size: clamp(30px, 8vw, 40px); margin-bottom: 12px; line-height: 1.12; }`,
  `.hero .subtitle`, `.hero .meta`, `.hero-numbers { gap: 14px; }`, `.global-index, .region-card { padding: 20px 20px; }`,
  `.global-index .big { font-size: 72px; }`, `.region-city { font-size: 22px; }`.
  Комментарий `19–20`: «Мигрировать в css/styles.css при ближайшей правке стилей». Тесты этот блок не пинят,
  но `style-src 'unsafe-inline'` в CSP и `tests/csp.test.js` завязаны на него (см. §5).

### 1.2. Hero — `<section id="overview" class="hero" aria-labelledby="hero-title">`, строки 58–124
| Строка | Элемент / атрибуты |
|---|---|
| 58 | `<section id="overview" class="hero" aria-labelledby="hero-title">` |
| 59 | `<h1 id="hero-title" data-i18n="hero.title">` |
| 60 | `<p class="subtitle" data-i18n="hero.subtitle">` |
| 62–65 | `<div class="meta">` → `[data-role="meta-published"]` (63), `[data-role="meta-through"]` (64) |
| 68 | `<p class="history-banner" data-role="history-banner" hidden></p>` (наполняет `states.js`) |
| 70–107 | `<div class="hero-numbers">` — grid из двух колонок |
| 71–81 | `<div class="global-index">`: `.index-overline` (`hero.index.label`), `.big[data-role="global-index"]` (стартовое «61»), `.index-caption` (`hero.index.of`), `.status-line` → `.status[data-role="global-status"]`, `.delta.delta--rise[data-role="global-delta"]` → `[data-role="global-delta-value"]` + `hero.week.change`, `<p class="preliminary-note" data-role="preliminary-note" hidden>` (80) |
| 83–106 | `<div class="region-cell" data-role="region-cell">` |
| 84–100 | `<div class="region-card" data-role="region-card" hidden>`: `.region-overline` (`region.yours`); `.region-line` → `.region-city[data-role="region-city"]` (`region.empty`), `.region-name[data-role="region-name-wrap"]` + `[data-role="region-name"]`, `button.link-btn[data-role="region-change"]` (`region.change`, `aria-expanded="false"`, `aria-controls="region-picker"`); `.region-stats[data-role="region-stats"]` (hidden) → `[data-role="region-index"]`, `hero.index.of`, `[data-role="region-status"]`, `.delta[data-role="region-delta"]` → `[data-role="region-delta-value"]`; `p.region-unavailable[data-role="region-unavailable"]` (98, hidden); `p.region-note[data-role="region-note"]` (`region.note`, hidden) |
| 102–105 | Нейтральное состояние (с `fedf252`): `button.cta-btn[data-role="region-cta"]` (`region.cta`, `aria-expanded="false"`, `aria-controls="region-picker"`), `p.region-empty-hint[data-role="region-empty-hint"]` (`region.empty.hint`) — видны по умолчанию, пока JS не выберет регион |
| 111–114 | `<div class="hero-actions">`: `button.share-btn[data-role="share-btn"]` (`share.button`), `a.hero-howto-link[href="how-to-read.html"]` (`hero.howto`) |
| 115–118 | `<div class="hero-legal">`: `p.hero-date-disclaimer` (`hero.legal.disclaimer`), `p.hero-disclaimer` (`disclaimer.full`) |
| 120 | `<div id="region-picker" data-role="region-picker" hidden></div>` — хост пикера (наполняет `hero.js:buildPanel`) |
| 123 | `<p class="sr-only" data-role="a11y-live" aria-live="polite"></p>` |

- **Hero заканчивается на `124` (`</section>`)**. Следующая секция — `<section id="precursor" class="section precursor-section" ... hidden>` (130–133),
  затем `<section class="section trust-section">` (137–140), `#contribution` (146–149), `<div data-role="critical-panel" hidden>` (152),
  `#regions` (155), `#trend` (160), `#drivers` (165), `#methodology` (170), `#feedback` (185); `</main>` на 189.
  Порядок «`id="overview"` → `data-section="precursor"` → `class="section trust-section"`» пинит `tests/precursor-ui.test.js:150-161`.
- В hero **нет** `[data-section]` — его корень `#overview` (так и записано в `docs/architecture.md:194`).
- Соседние комментарии в разметке: `55–57` (RU-разметка hero в HTML, fallback-снапшот 2026-08-23), `109–110` (дисклеймер §17, «Поделиться»).

### 1.3. Скрипты (строки 226–240)
```
228: <script src="data/latest.js"></script>
232: <script src="data/analysis.js"></script>
236: <script src="data/regions/reference.js"></script>
239: <script src="js/bundle.js?v=769c2f3c50" defer></script>
```
- `data/latest.js` через `document.write` грузит `data/<week>/week.js` для всех `CI_WEEKS` (см. `data/latest.js:11-18`).
- `data/analysis.js` — зеркало `CI_ANALYSIS` для секции `contribution`; должен идти до `js/bundle.js` (`tests/contribution-ui.test.js:149-151`).
- `js/bundle.js?v=<sha256(bundle)[0:10]>` — хэш подставляет `node build.js` (`build.js:243-262`); пинит `tests/bundle-stamp.test.js`.
- `js/bundle-privacy.js` в `index.html` не подключается (только `privacy.html`).
- `data/geo/*` статически не подключаются (`tests/geo.test.js:394-398`), инжектятся лениво из `js/geo.js`.

## 2. css/styles.css (65 753 байт, LF, без BOM)

### 2.1. Токены `:root` (строки 3–36)
- Поверхности: `--bg: #0A0E12`, `--surface: #121820`, `--surface-2: #1A2028`, `--border: #232B36`, `--border-soft: #1A2028`.
- Текст: `--text: #E6EDF3`, `--text-secondary: #8B949E`, `--text-muted: #6B7280` (внимание: `--text-muted` на `--bg` ниже 4.5:1 — это пинит `tests/seo-pages.test.js:213`, для нового текста использовать `--text-secondary`/`--text`), `--text-on-accent: #0A0E12`.
- Акцент: `--accent: #58A6FF`, `--accent-soft: rgba(88,166,255,.14)`, `--accent-line: rgba(88,166,255,.45)`.
- Состояния: `--state-calm: #3FB950`, `--state-tense: #A8B06B`, `--state-danger: #D29922`, `--state-very: #D17F52`, `--state-critical: #F85149`, `--state-extreme: #A83A3A`.
- Оверлеи: `--overlay-header: rgba(10,14,18,.85)`, `--overlay-backdrop: rgba(10,14,18,.85)`; `--focus: #58A6FF`.
- Новых цветов/токенов под медиа не заводить без нужды; «стеклянность» в проекте делается `--surface` + `--border` (+ `backdrop-filter` только у `.site-header`, строки 101–102).

### 2.2. Базовые правила
- `38–42` `box-sizing: border-box`; `44–46` `html { scroll-behavior: smooth; }`; `48–57` `body` (фон `--bg`, текст `--text`, `overflow-x: hidden`, системный шрифт); `59–64` `h1, h2`; `66–73` ссылки `--accent`.
- `75–80` `:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; border-radius: 2px; }`.
- `82–88` `button, a, .link-btn { min-height: 44px; min-width: 44px; }` — глобальные touch-цели.
- `90–93` `[hidden] { display: none !important; }`.
- `170–174` `main { max-width: 1120px; margin: 0 auto; padding: 24px 20px 64px; }`.
- Секции: `580–594` `.section { content-visibility: auto; contain-intrinsic-size: auto 480px; padding: 40px 0; border-top: 1px solid var(--border-soft); }`, `.section h2 { font-size: clamp(24px, 3vw, 32px); }`, `.section-body { color: var(--text-secondary); }`.

### 2.3. Правила hero (точные)
| Строки | Селектор | Содержимое |
|---|---|---|
| 176–179 | `.hero` | `padding: 32px 0 40px;` |
| 181–184 | `.hero h1` | `font-size: clamp(32px, 5vw, 58px); max-width: 900px;` |
| 186–190 | `.subtitle` | `color: var(--text-secondary); max-width: 720px; margin: 0 0 16px;` |
| 192–204 | `.meta`, `.meta strong` | flex, gap 20px, `--text-muted`, 14px, `margin-bottom: 24px` |
| 206–211 | `.hero-numbers` | `display: grid; grid-template-columns: minmax(0, auto) minmax(260px, 1fr); gap: 24px; align-items: stretch;` |
| 213–218 | `.global-index` | `background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 24px 28px;` |
| 220–225 | `.big` | `font-size: clamp(64px, 10vw, 96px); font-weight: 700; line-height: 1; letter-spacing: -.03em;` |
| 227–239 | `.index-caption`, `.index-overline` | muted; overline 12px uppercase `.08em` |
| 241–251 | `.status-line`, `.status` | flex baseline, gap 12px, wrap; status 600 |
| 253–263 | `.hero-howto-link` | inline-flex, `--accent`, 14px, underline, `min-height: 44px`; hover `--accent-line` |
| 266–278 | `.delta--rise/fall/same` | `--state-very` / `--state-calm` / `--text-secondary` |
| 280–288 | `.region-card` | `background: var(--surface); border: 1px solid var(--border); border-left: 4px solid var(--region-tone, var(--state-very)); border-radius: 12px; padding: 20px 24px; min-width: 260px;` |
| 290–294 | `@media (max-width: 680px)` | `.hero-numbers { grid-template-columns: 1fr; }` |
| 296–340 | `.region-overline`, `.region-line`, `.region-city` (20px/600), `.region-name`, `.link-btn`, `.region-stats`, `.region-index` (28px/700) | |
| 343–353 | `.sr-only` | стандартный visually-hidden |
| 355–363 | `.region-note, .region-unavailable, .region-empty-hint` | 13px, `--text-muted`/`--text-secondary`, `max-width: 420px` |
| 365–374 | `.region-cell`, `.region-cell .region-card` | flex column, gap 10px, `min-width: 0`; карточка `flex: 1 1 auto` |
| 378–381 | `.region-background` | `--text-muted`, 13px |
| 385–413 | `.region-signals-low` + `@media (max-width: 480px)` | вторичный тон, `tabular-nums`; на ≤480 `flex-basis:100%; order:3` |
| 420–437 | `.cta-btn`, `.cta-btn:hover` | `justify-self: start; align-self: center; background: var(--accent); color: var(--text-on-accent); border: none; border-radius: 8px; padding: 12px 20px; font-weight: 600;` hover `--accent-line` (комментарий 421–422: иначе растягивается на всю ячейку) |
| 440–450 | `.region-picker`, `.picker` | `.region-picker { margin-top: 16px; }`; `.picker` — surface, border, radius 12, padding 16, max-width 640 |
| 1928–1974 | `.hero-actions`, `.hero-legal`, `.hero-disclaimer`, `.hero-date-disclaimer`, `.share-btn` | `.hero-actions { display:flex; align-items:center; gap:12px; flex-wrap:wrap; margin-top:18px; }`; `.hero-legal { margin-top:14px; max-width:720px; }`; `.hero-disclaimer` 12px muted; `.hero-date-disclaimer` 14px secondary; `.share-btn` прозрачная кнопка с рамкой `--accent`, radius 8, hover `--accent-soft` |
| 998–1003, 1006–1014 | `.preliminary-note`, `.history-banner` | `.preliminary-note`: 13px, `--state-danger` (цвет предупреждения, не для медиа); `.history-banner`: рамка `--state-danger`, radius 10px, `--text-secondary`, max-width 720px |

### 2.4. Брейкпоинты и медиа-запросы
- `290` `@media (max-width: 680px)` — `.hero-numbers` в одну колонку.
- `393`, `402` `@media (max-width: 480px)` — `region-signals-low`, `region-row-head`/`region-background`.
- `1187` `@media (max-width: 640px)` — `.region-row--pinned { order: -1; }`.
- `1360` `@media (max-width: 480px)` — `.trend-chart` горизонтальный скролл, `svg { min-width: 560px; }`.
- `1602–1608` `@media (prefers-reduced-motion: reduce) { .trend-sheet { transition: none; } }`.
- `1610–1657` `@media (max-width: 640px)` — шапка/`.nav-toggle`/`.js-nav .site-nav`/`main { padding: 0 16px 48px; }`.
- `1659–1671` **глобальный** `@media (prefers-reduced-motion: reduce)`: `html { scroll-behavior: auto; }` и `*, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }`. Важно: это **не останавливает `<video>`** — для видео нужен отдельный CSS-запрос (например, `display: none`/скрытие) и/или JS-логика.
- `1912`, `2326`, `2840`, `3135` — прочие `max-width: 480px` (method-criteria, footer и т.д.); `1187` см. выше.
- В `index.html:21-32` — отдельный `max-width: 640px` для hero (временный, см. §1.1).
- Итого сетка hero: desktop 2 колонки (`auto` + `minmax(260px,1fr)`), ≤680 — одна колонка; `main` max 1120px; мобильный `main` padding 16px.

### 2.5. Радиусы, тени, примеры карточек
- Радиусы: `12px` — карточки/секции (`.global-index`, `.region-card`, `.picker`, `.region-row`, `.precursor-row`, `.contribution-*` и др.); `8px` — кнопки/инпуты (`.cta-btn`, `.share-btn`, `.nav-toggle`, `.picker-input`); `999px` — чипы/бейджи/`.trust-row`; `6px` — nav-ссылки/пункты списка.
- Тени: всего две — `1493` `box-shadow: 0 -8px 24px rgba(0,0,0,0.35)` (bottom sheet) и `2441` `box-shadow: 0 8px 24px rgba(0,0,0,.45)` (toast). У карточек теней нет — только `border`.
- Анимации: `@keyframes` в файле нет; `transition: transform .15s ease` (695, 829, 1243), `transition: r .15s ease` (1391); `backdrop-filter: blur(8px)` только у `.site-header` (101–102).
- Образцы «карточка в секции»: `.precursor-row` (2499–2511: border `--border-soft`, radius 12, `--surface`, `--text-secondary`), `.trust-row` (2535–2550: pill, border `--border`), `.region-card` (281), `.global-index` (213).
- Секции с собственным комментарием-заголовком `/* ---------- ... ---------- */`; `tests/precursor-ui.test.js:183-186` режет CSS от `.precursor-section {` до следующего `\n/* ----------` — новые hero-правила туда (между 2486 и следующим заголовком) не вставлять.## 3. JS-архитектура

### 3.1. `js/app.js` (196 строк) — точка входа
- Импорты `4–10`: `data.js`, `region.js`, `analytics.js`, `{ t }` из `i18n.js`, `{ renderAll, applyI18n }` из `render.js`, `{ applyDemo, initDemo }` из `demo.js`, `{ resolveLang, parseWeekParam, createToast }` из `ui.js`.
- `resolveWeek()` (14–21) — `?week=` из `location.search`; `buildState()` (34–55) собирает `appState`:
  `{ lang, region, detected, week, snapshot, dataState, unavailable, errors }`; `snapshot = data.week(weekKey ?? undefined)`.
- `renderApp(state)` (57–66): ставит `document.documentElement.lang`, `document.title` (`app.title`), meta description (`app.description`),
  вызывает `applyI18n(document, state.lang)` и `renderAll(state)`.
- `announce()` (69–72) пишет в `[data-role="a11y-live"]`.
- `initNavToggle()` (108–129): `[data-role="nav-toggle"]`, `#site-nav`, класс `js-nav` на `<html>`, `is-open`, закрытие по Escape/клику.
- `init()` (131–188): `initNavToggle()`, слушатели `ci:demo`, `ci:regionchange` (выбор региона → `region.choose` → `renderApp` → `announce('a11y.region.changed')`), `ci:consent`, `ci:weekchange`, `popstate`; `analytics.maybeInit()`; `renderApp(state)`; `document.dispatchEvent(new CustomEvent('ci:ready'))`.
- Автозапуск `190–196`: при `document.readyState === 'loading'` — на `DOMContentLoaded`, иначе сразу `init()`.
- События на `document`: `ci:ready`, `ci:datastate`, `ci:regionchange`, `ci:consent`, `ci:demo`, `ci:weekchange` (последние два — из app.js).
- **Важно для медиа:** `renderAll` вызывается при каждом `ci:regionchange`, `ci:consent`, `ci:demo`, `ci:weekchange`, `popstate` — `hero.render` выполняется многократно. Инициализацию видео нужно делать один раз (по образцу `root.dataset.heroBound` в `hero.js:409-413`) или идемпотентно, чтобы не перезапускать воспроизведение.

### 3.2. `js/render.js` (84 строки)
- `SECTIONS` (18–30): `hero, precursor, trust, contribution, regions, trend, drivers, states, history, methodology, feedback` (порядок = порядок рендера; пин `tests/precursor-ui.test.js:163-173` — `precursor` строго между `hero` и `trust`).
- `registerSection(name, renderFn)` (47–51), `renderSection` (55–60), `renderAll` (62–68) — проходит по `SECTIONS`, зовёт `fn(appState)`.
- `applyI18n(root, lang)` (72–84): `[data-i18n]` → `textContent = t(lang, key)`, `[data-i18n-aria]` → `aria-label`, `[data-i18n-placeholder]` → `placeholder`.
- Все секции импортируются сверху (`6–16`) как `{ render as xxxRender }`; новый раздел в `SECTIONS` НЕ нужен — медиа-блок встраивается в существующую секцию `hero`.

### 3.3. `js/sections/hero.js` (508 строк) — экспорты и рендер
- Импорты `5–11`: `{ t, date }` из `i18n.js`, `risk.js`, `region.js`, `analytics.js`, `{ loadGeo }` из `geo.js`, `{ createToast, deltaClass }` из `ui.js`, `{ visibleSnapshotOf, needsPreliminaryNote }` из `states.js`.
- **Чистые экспорты** (их импортирует `tests/hero.test.js` — не удалять/не ломать сигнатуры):
  - `formatDelta(n)` (15–20): `+6` / `-3` / `0`, не-число → `'0'`.
  - `deltaArrow(n)` (22–27): `↑` / `↓` / `→`.
  - `isBackgroundRegion(rdata)` (32–34): `rdata?.background === true` (импортируется также `regions.js`).
  - `displayedPlace(reg, chosen, lang)` (40–43): выбранный город/столица, иначе `reg.city[lang]`.
  - `refineRegionFromCoords(lat, lon)` (65–72) + `COORD_BOXES` (50–63) — 12 bounding-box таксономии v2.
- Состояние модуля `74–82`: `chosenPlace`, `panel`, `panelOpen`, `activeOption`, `current`, `lastTrigger`, `catalog`, `geoRequested`.
- Внутренние: `setDelta` (84), `regionBackgroundNote` (95), `setStatus` (109), `buildPanel` (117–197, использует `host.innerHTML = ...` на 119 — легаси-исключение, новый код так не писать), `listItems` (199), `paintActive` (203), `renderChips` (211–227; `host.innerHTML = ''` на 213), `ensureCatalog` (231), `renderList` (245–310; `list.innerHTML = ''` на 260), `pick` (312), `openPanel` (321), `closePanel` (338), `setTriggersExpanded` (346), `syncPanel` (352), `maybeShowConsentToast` (365–397; toast добавляется в `#overview`), `render(appState)` (401–508).
- Что делает `render(appState)` (401–508):
  - `document.querySelector('#overview')`; guard `if (!root) return;`; `current = appState`.
  - Первая привязка (409–413): `root.dataset.heroBound = '1'`, вешает click на `[data-role="region-change"]` и `[data-role="region-cta"]` → `openPanel(current, e.currentTarget)`.
  - `snapshot = visibleSnapshotOf(appState)` (видимый валидный снапшот для чисел hero), `viewed = appState.snapshot` (просматриваемая неделя для качества).
  - Глобальный индекс (421–434): `[data-role="global-index"]` = `String(g.index)`, статус через `risk.status(index)` → `t(lang, 'status.' + id)` (нижний регистр — `statusLower.*` для региона), дельта через `setDelta` (`[data-role="global-delta"]`, внутри `[data-role$="-delta-value"]`); при отсутствии `g` — «—», `state.unavailable`, дельта скрыта.
  - `[data-role="preliminary-note"]` (435–442): `needsPreliminaryNote(viewed)` → `hero.preliminary`.
  - Даты (444–445): `[data-role="meta-published"]` = `date(lang, snapshot.published)`, `[data-role="meta-through"]` = `date(lang, snapshot.through)`.
  - Регион (447–498): `regId = appState.region`; `weekSet = region.regionForTaxonomy(viewed?.regions_taxonomy)`; `inWeek = !!regId && weekSet.some(r => r.id === regId)`.
    - Нет региона/вне сетки: `region-card.hidden = true`, `region-cta.hidden = false`, `region-empty-hint.hidden = false`.
    - Есть: `region-card.hidden = false`, `region-cta.hidden = true`, `region-empty-hint.hidden = true`; `[data-role="region-city"]` = `displayedPlace(...)`, `[data-role="region-name"]` = `reg.name[lang]`; `rdata = snapshot?.regions?.[regId]` → `[data-role="region-index"]` = `String(rdata.index)`, статус (`statusLower.*`), дельта или пометка `region.background` (`isBackgroundRegion`), `card.style.setProperty('--region-tone', 'var(' + risk.tone(risk.status(rdata.index)) + ')')`; если `rdata` нет — `region.unavailable`, тон `--text-muted`; `[data-role="region-note"].hidden = !chosenPlace`.
  - `syncPanel` при открытой панели (500), `maybeShowConsentToast` (501), `analytics.maybeShowBanner({ lang, regionAnswered })` (504–507).
- Медиа-логику удобно вынести в новый модуль (например, `js/sections/hero-media.js` или `js/hero-media.js`) с чистыми швами (например, `mediaPolicy({ reducedMotion, saveData }) → { autoplay, showVideo, ... }` или `initHeroMedia(root, env)` с инъекцией `matchMedia`), а из `hero.render`/`app.init` её только вызывать. Тогда тесты смогут проверять решение без DOM, как принято в проекте.

### 3.4. `js/ui.js` (77 строк)
- `el(tag, className, text)` (11–16) — `document.createElement` + `className` + `textContent`; `deltaClass(change)` (26–28); `resolveLang()` (31–33) — всегда `'ru'`; `parseWeekParam(search)` (37–41); `createToast({ text, actions, dismiss })` (47–77) — `role="status"`, `aria-live="polite"`, кнопки `.toast-btn`, `.toast-close`. Экспорт `el` удобно использовать для сборки медиа-блока.

### 3.5. `js/i18n.js` (536 строк)
- `export const DICTS = { ru: { ... } }` (4–393): один язык, ~390 ключей «`'ключ': 'строка'`»; `LANGS = ['ru']` (395); `LOCALES = { ru: 'ru-RU' }` (397).
- `t(lang, key, vars)` (490–494): fallback на `DICTS.ru`, неизвестный ключ возвращает сам ключ; поддерживает `{var}`, `{n, plural, one{…} few{…} many{…} other{…}}`, `{x, select, …}` (ICU-подмножество, `402–488`).
- `plural(lang, n, forms)` (498–502), `axisDate(lang, iso)` (506–514), `date(lang, iso, short = false)` (518–536).
- Куда добавлять ключи: внутрь объекта `ru` в `DICTS`, логично рядом с `hero.*` (`21–30`) — например, `hero.media.*` (если понадобится `alt`/подпись для fallback/скрытого текста). Все строки — только из словаря; `data-i18n` в разметке применяется `applyI18n`.
- Тексты hero в словаре: `hero.title` (21), `hero.index.label` (22), `hero.subtitle` (23), `hero.howto` (24), `hero.legal.disclaimer` (25), `hero.preliminary` (26), `meta.published` (27), `meta.through` (28), `hero.index.of` (29), `hero.week.change` (30); `region.yours` (43), `region.change` (44), `region.unavailable` (45), `region.background` (46), `region.empty` (53), `region.empty.hint` (54), `region.note` (55), `region.cta` (56), `region.panel.*` (57–65); `disclaimer.full` (189); `share.button` (206); `app.title` (6), `app.description` (7).
- Внимание: `tests/lexicon.test.js` сканирует **все** строки `DICTS.ru` на запрещённую лексику («вероятность», «шанс», «на пороге», «на грани», «осталось», «до войны», «шаг к», метафоры часов и EN-аналоги) — новые ключи должны быть чистыми. Ключи `region.*`/`history.*`/`footer.*` дополнительно проверяются на R04-лексику («коллективный Запад», «зарубежье», «союзник»).

### 3.6. `build.js` (262 строки, CommonJS) — сборка бандлов
- `BUNDLES` (19–22):
  - `['js/bundle.js', ['js/app.js', 'js/share.js']]` → `js/bundle.js` (для `index.html`);
  - `['js/bundle-privacy.js', ['js/i18n.js', 'js/ui.js']]` → `js/bundle-privacy.js` (для `privacy.html`).
- `parseModule` (50–90): строчный парсер. Поддерживает только:
  - `import ... from './x.js';` на одной строке (named, `* as`, default); side-effect `import './x.js'` — ошибка;
  - `export (async function|function|class|const|let|var) name` (один декларатор в строке; `export const A = 1, B = 2` — ошибка);
  - `export { a, b as c };` (список).
  - Не поддерживаются: `export default`, реэкспорт `export { x } from ...`, многострочные import.
- `resolveSpec` (93–99), `validateImports` (140–166) — проверяет, что импортируемые имена реально экспортируются; `topoSort` (169–186) — DFS post-order, цикл → ошибка.
- `buildBundle` (188–233): оборачивает каждый модуль в фабрику, `__ci_require`, в конце `window.CI = {}` и `window.CI[<путь модуля>] = exports`; пишет `js/bundle*.js`.
- `STAMPED` (243–246) и цикл `248–262`: считает `sha256(bundle).slice(0,10)` и заменяет в `index.html` `src="js/bundle.js?v=..."` (и в `privacy.html` для `bundle-privacy.js`). Если HTML нет (тест `build.test.js` гоняет во временном каталоге) — штамп пропускается.
- **Чтобы добавить новый модуль в бандл:** ничего в `build.js`/`index.html` менять не нужно, если модуль импортируется из существующего графа (`hero.js` → новый модуль, или `app.js` → …). `node build.js` сам включит его в `js/bundle.js` и обновит `?v=` в `index.html`. Менять `BUNDLES` нужно только для нового отдельного входного бандла (не требуется).
- `js/bundle*.js` руками не править; тесты идут против исходников `js/**`.

## 4. Конвенции (AGENTS.md, docs/architecture.md:215-228)

- Ноль зависимостей: только stdlib Node/браузер, никаких npm/CDN. Всё ESM, кроме CommonJS `build.js`.
- **DOM только через `document.createElement` + `textContent`**, никакого `innerHTML` со строками (в `hero.js:buildPanel` есть легаси-`innerHTML`, но новые модули обязаны быть без него; `tests/feedback.test.js:166-168`, `tests/precursor-ui.test.js:189-192` прямо проверяют отсутствие `innerHTML` в модулях секций).
- **Все пользовательские строки — только через `js/i18n.js`**: в статической разметке `data-i18n` / `data-i18n-aria` / `data-i18n-placeholder` (+ дефолтный RU-текст в HTML), в JS — `t(lang, key)`. Сайт одноязычный (RU), `resolveLang()` всегда `'ru'`.
- **Цвета — только CSS-токены** из `:root` (`css/styles.css`); тон статуса — `risk.tone` (`--state-*`). Новые hex-цвета в правилах не заводить.
- **a11y:** видимый фокус `2px solid #58A6FF` (`--focus`) с offset 2–3px; контраст текста ≥ 4.5:1 (для мелких подписей — `--text-secondary`, не `--text-muted`); touch-цели ≥ 44px; reflow 320px без горизонтального скролла; `prefers-reduced-motion`; значения не только цветом; `aria-live` — `[data-role="a11y-live"]`.
- **Лексика:** запрещены слова из Avoid-списка PRD §11.5 («вероятность», «шанс», «на пороге/на грани», «осталось», «до войны», «шаг к», метафоры часов) — сканируется `tests/lexicon.test.js` по словарю и статическим страницам.
- **После ЛЮБОЙ правки `js/**` — `node build.js`**; бандлы (`js/bundle.js`, `js/bundle-privacy.js`) и `?v=`-хэш в `index.html` коммитятся. Тесты — против исходников.
- Тесты: `node --test` из корня **без аргументов** (форма `node --test tests/` падает на Windows/Node 24); один файл — `node --test tests/<имя>.test.js`. Фреймворков нет, только `node:test` + `node:assert/strict`.
- DOM-тесты без jsdom: поддельный `document` через `globalThis.document = fakeDocument()` с `try/finally` (образцы: `tests/analytics.test.js:52-65`, `tests/drivers.test.js:157-195`); модули должны проверять `typeof document === 'undefined'` и не обращаться к `document`/`window` на верхнем уровне (иначе импорт в Node упадёт).
- Не трогать: `cassandra-index-prototype.html`, `PRD_Casandra_Index.md`, `METHODOLOGY.md`, чужие файлы `.autopilot/`. Коммит/пуш — только оркестратор; исполнители не коммитят.
- `data/public/*`, `data/analysis.js`, `data/latest.js`, `changelog.html`, `digest.html`, `week.js` — производные, руками не правятся.## 5. Тесты, которые могут затронуть правку (`tests/`, 91 файл)

### 5.1. Читающие `index.html` / CSP / структуру страницы
- **`tests/csp.test.js`** — `metaCsp(file)` вытаскивает `<meta http-equiv="Content-Security-Policy" content="...">` и сравнивает **строку целиком** (`assert.equal`):
  - `20–30` — точная CSP `index.html` (см. §1.1); `29` — нет `'unsafe-eval'`. Любое добавление директивы (`media-src`, `worker-src` и т.п.) или перестановка — **упадёт**; менять только осознанно вместе с тестом (комментарий `1–5`: «Любое изменение политики — осознанная правка этого теста»).
  - `32–41` — точная CSP `privacy.html`; `43–59` — CSP страниц `blog/*.html`; `61–71` — CSP `articles.html`.
  - Вывод: CSP для `index.html` **менять не нужно** — `default-src 'self'` уже покрывает `media-src`, `img-src 'self'` — постер.
- **`tests/page-structure.test.js`** (37 строк) — читает `index.html` с диска:
  - `13–17`: в `index.html` НЕ должно быть `id="sources"`, `href="#sources"`, `data-section="history"`.
  - `24–29`: есть `href="blog/"`, `data-i18n="nav.blog"`, `data-i18n="footer.blog"`, `href="blog/" data-i18n="nav.blog"`.
  - `31–37`: `articles.html` — алиас-редирект (`http-equiv="refresh"`, canonical на `https://cassindex.ru/blog/`, нет `data-role="article"`).
- **`tests/seo-pages.test.js`** (14 936 байт) — читает `index.html` и `css/styles.css`:
  - `105–117`: в `index.html` ≥ 2 ссылки `href="how-to-read.html"`, есть `data-i18n="nav.howto"`, `data-i18n="footer.howto"`, ссылки `changelog.html`, `digest.html`, `data/public/index.json`, `compare.html`.
  - `34–53` — `tokenColor(css, name)`: ищет `--<name>: #RRGGBB` в `css/styles.css`; используется для `--bg`, `--surface`, `--text-secondary`, `--text-muted`.
  - `195–214`: `.doc-meta` и `.doc-figure-note` должны использовать `--text-secondary` и давать контраст ≥ 4.5:1 на `--bg` и `--surface`; `--text-muted` обязан оставаться < 4.5:1 на `--bg` (не «улучшать» токен).
  - `216–224`: `css/styles.css` — UTF-8 без `\uFFFD`, без `???`, **без `\r` (LF)**, должен содержать комментарий «Справочные страницы». Правки CSS делать с LF и без битой кириллицы.
  - `69–103`: требования к 6 SEO-страницам (не `index.html`): ровно один `<h1>`, нет `<img>`, нет инлайновых `style=`, нет `<script>`, `STATIC_CSP` и т.д. Медиа-блок в них не добавляется.
- **`tests/privacy.test.js`** — `9`, `29–36`: `index.html` обязан содержать `data-role="share-btn"`, `data-i18n="disclaimer.full"`, `data-i18n="footer.ip"`, `privacy.html`, `data/regions/reference.js`. `20–22`: `t('ru','disclaimer.full')` дословно равен тексту §17; `24–27`: `footer.ip` дословно. Тексты не менять.
- **`tests/precursor-ui.test.js`** — `150–161`: в `index.html` позиции `id="overview"` < `data-section="precursor"` < `class="section trust-section"`; есть `precursor-section`, `data-i18n="method.scale.intro"`. `163–173`: `SECTIONS` в `js/render.js` — `precursor` строго между `hero` и `trust`. `175–187`: CSS-правила `.precursor-section/.precursor-row/.precursor-value/.precursor-note`, колонка, `max-width: 100%`, в блоке от `.precursor-section {` до следующего `/* ----------` нет `--state-*`. `189–197`: в `js/sections/precursor.js` нет `innerHTML`.
- **`tests/contribution-ui.test.js`** — `27–28` читает `index.html` и `css/styles.css`; `145–154`: есть `data-section="contribution"`, `data-i18n="contribution.title"`, `src="data/analysis.js"`, причём `data/analysis.js` в HTML раньше `js/bundle.js`; в CSS есть `.contribution-section` и `.contribution-section[hidden]`. `156–172`: ключи `contribution.*` непустые. `174–180`: паритет `data/analysis.js` с генератором.
- **`tests/geo.test.js:394-398`**: `index.html` не должен статически подключать `data/geo/*` (регулярка `/data\/geo\//` по HTML).
- **`tests/page-smoke.test.js`** — `index.html` не читает: гоняет снапшоты недель через `validate`/`rankedRegions` (`expectedRows` 6/12). Правка hero его не задевает (если не трогать `js/data.js`/`js/sections/regions.js`).

### 5.2. Тесты hero, i18n, бандлов
- **`tests/hero.test.js`** (76 строк) — импортирует из `../js/sections/hero.js` ровно `formatDelta, deltaArrow, refineRegionFromCoords, isBackgroundRegion, displayedPlace` и пинит их поведение (`8–31`, `36–49` — 12 столиц, `54–63` — `displayedPlace`, `65–76`). Экспорты не переименовывать/не удалять; новые экспорты добавлять можно. DOM-тестов hero сейчас нет.
- **`tests/i18n.test.js`** — `t('ru','hero.title') === 'Индекс риска глобального военного конфликта'` (6), `hero.index.label === 'Мировой индекс'` (7), `nav.overview === 'Обзор'` (8); интерполяция, ICU plural/select, `date()` (94–99). Новые ключи добавлять можно, существующие значения не менять.
- **`tests/lexicon.test.js`** — `110–118`: все значения `DICTS.ru` против `FORBIDDEN` (`16–41`: вероятность, шанс, процент риска, обратный отсчёт, на пороге, на грани, осталось, до войны, шаг к, probability, chance, countdown, … метафоры часов); `155–162`: ключи `region.*`/`history.*`/`footer.*` против R04 (`53–57`: коллективный Запад, зарубежье, союзник); `165–167`: `hero.legal.disclaimer` дословно; `170–176`: `hero.title` без `?` и запрещённой лексики. Сканируются также тексты снапшотов демо-недель и 6 SEO-страниц.
- **`tests/bundle-stamp.test.js`** — `17–31`: `index.html` содержит `src="js/bundle.js?v=<sha256(bundle)[0:10]>"` и ровно одно вхождение `src="js/bundle.js?v=`; `privacy.html` — то же для `bundle-privacy.js`. После `node build.js` хэш обновится сам; руками `?v=` не править.
- **`tests/build.test.js`** — `44–74`: side-effect import, `export const A = 1, B = 2`, default-импорт без default-экспорта должны ронять `node build.js`; `77–93`: реальные исходники `js/` собираются во временном каталоге, оба бандла создаются. Значит, новый модуль не должен использовать неподдерживаемые формы (см. §3.6).
- **`tests/acceptance-source-selection.test.js:81-90`** — проверяет, что в `js/bundle.js` и `js/bundle-privacy.js` попали ключи `method.sources.1`, `method.gaps.5`, `quality.modal.sensitive` (косвенно: бандлы должны быть пересобраны).
- **`tests/regions.test.js:184-202`** — ключи `region.signals.low`, `method.regional.lowSignals`; CSS `.region-signals-low` использует `var(--text-secondary|muted)`.
- **`tests/share-bind.test.js`** — `index.html` не читает, поддельная кнопка `[data-role="share-btn"]`; если кнопка «Поделиться» остаётся на месте — всё ок.

### 5.3. Тесты деплоя / `deploy.yml`
- **`tests/site-pages.test.js`** (189 строк) — главный пин выката:
  - `24–44` `stageCommands(yml)`: берёт срез от `Stage site files` до `Upload Pages artifact`, склеивает строки с `\` на конце, пропускает пустые и `#`-комментарии.
  - `46–56` `stagedRootFiles(commands)`: для каждой команды, начинающейся с `cp `, берёт токены без `-*`, цель — последний токен; если цель `_site/`, все предыдущие токены добавляются в `staged`.
  - `61–67`: множество `*.html` из `staged` обязано **совпадать** с корневыми `*.html` (кроме `cassandra-index-prototype.html`, `NOT_PUBLISHED` на 12). Новых html не добавляем — тест не тронут.
  - `69–77`: `staged.has('robots.txt')`, `staged.has('sitemap.xml')`; `joined` (все команды через `\n`) матчится регексами:
    - `/cp -r css js data _site\//` — **строку `cp -r css js data _site/` нельзя менять/дополнять** (иначе между `data` и `_site/` окажется `media` и регекс не сматчится);
    - `/rm -f _site\/data\/audit\.jsonl/`; `/echo cassindex\.ru > _site\/CNAME/`.
  - `79–84`: все `uses:` в `deploy.yml` закреплены полным 40-hex SHA.
  - `86–141`: `sitemap.xml` = ровно опубликованные страницы (корневые + `blog/` + выпуски блога); `articles.html` в карту не входит.
  - `143–151`: каждая страница кроме `index.html` ссылается на `index.html`.
  - `154–166`: `data/public/index.json`, `changelog.json`, `digest/index.json` существуют; `commands.some(c => /^cp -r .*data _site\//.test(c))` — **снова требует `data _site/` подряд**; `rm`-команды не должны упоминать `_site/data/public`.
  - `168–182`: `weekly-digest.yml` — `actions: write`, `gh workflow run deploy.yml` после `sent.json`, `GH_TOKEN`.
  - `184–189`: `robots.txt`, `sitemap.xml`, `tests/site-pages.test.js` — LF (без `\r`).
  - **Вывод для `media/`:** добавлять отдельной строкой `cp -r media _site/` (после `cp -r blog _site/`), тогда `stagedRootFiles` добавит `media` (не `.html` — проверка 61–67 не ломается), а регексы `data _site/` остаются целы. Альтернатива — отдельный `cp -r media ...` любой формы, но целиться в `_site/` и не ломать `cp -r css js data _site/`.
- **`tests/indices-audit.test.js:422-425`** — проверяет, что `indices-audit.html` есть в срезе шага «Stage site files» (просто `stage.includes(OUTPUT)`); не мешает.
- Других тестов, читающих `deploy.yml`, нет (`grep` по `tests/` — только `site-pages.test.js` и `indices-audit.test.js`).
- Косвенно: **`tests/asset-rev.test.js`** — паритет `CI_ASSET_REV` в `data/latest.js` с хешем всех `week.js`; **`tests/latest-loader.test.js`** — `latest.js` грузит только `week.js`. Медиа-правка их не задевает, если не трогать `data/`.

### 5.4. Чего в тестах НЕТ (что стоит покрыть новыми)
- Нет тестов на `.hero-media`, `<video>`, постер, `prefers-reduced-motion` для видео, наличие `media/` и его копирование в `_site`.
- Разумный набор новых проверок (отдельный файл, например `tests/hero-media.test.js`, стиль `node:test`):
  1. файлы `media/variant-A-final-motion.mp4` и `media/variant-A-final.png` существуют и непустые (mp4 — сигнатура `ftyp` в первых байтах);
  2. `index.html`: внутри `#overview` (до `</section>` на 124) есть `.hero-media`/`<video>` с `muted`, `loop`, `playsinline`, `poster="media/variant-A-final.png"`, `preload="none"`, `aria-hidden="true"`, `tabindex="-1"`, без `controls`; `<source src="media/variant-A-final-motion.mp4" type="video/mp4">`; `autoplay` — либо статически, либо включается JS (см. manifest R06i);
  3. `css/styles.css`: есть правила `.hero-media` (адаптивность, `max-width: 100%`, `aspect-ratio: 16 / 9` или аналог) и `@media (prefers-reduced-motion: reduce)` для видео; нет сырых hex-цветов (по возможности);
  4. `js/**`: pure-функция политики воспроизведения (reduce → не играть/показать постер; иначе — play), без `innerHTML` в новом модуле;
  5. `.github/workflows/deploy.yml`: в шаге «Stage site files» есть `cp -r media _site/` (и/или `media` в cp-команде с целью `_site/`);
  6. i18n-ключи (если добавлены) непустые, `DICTS.ru` без запрещённой лексики (это уже ловит `lexicon.test.js`);
  7. `js/bundle.js` содержит новый модуль/строки (после `node build.js`).

## 6. `.github/workflows/deploy.yml` (54 строки)

Шаг «Stage site files» целиком (строки 32–45):
```yaml
      - name: Stage site files
        run: |
          mkdir -p _site
          # Белый список корня: страница, которая сюда не добавлена, не публикуется.
          # Прототип (cassandra-index-prototype.html) — read-only, наружу не идёт.
          cp index.html privacy.html about.html how-to-read.html changelog.html digest.html \
             articles.html compare.html compare-war-monitor.html compare-acled.html \
             compare-crisiswatch.html validation.html indices-audit.html icon.svg robots.txt sitemap.xml llms.txt _site/
          cp -r css js data _site/
          cp -r blog _site/
          # Внутренний журнал аудита не публикуется — раскрывал бы governance-след
          # (docs/security-review.md, F-02).
          rm -f _site/data/audit.jsonl
          echo cassindex.ru > _site/CNAME
```
- `32–45` — шаг; `37–39` — белый список корневых файлов (одна `cp`-команда с `\`-переносами); `40` — `cp -r css js data _site/`; `41` — `cp -r blog _site/`; `44` — удаление `_site/data/audit.jsonl`; `45` — `CNAME`.
- Как добавляются новые папки: отдельной строкой `cp -r <dir> _site/` (образец — `blog`). **Рекомендация:** добавить `cp -r media _site/` строкой после `41`, а строку `40` оставить дословно `cp -r css js data _site/` — иначе падают регексы `tests/site-pages.test.js:74` и `:159`.
- Триггеры: push в `master` и `workflow_dispatch` (`3–8`); permissions `contents: read`, `pages: write`, `id-token: write` (`10–13`); concurrency `pages` (`15–17`); `environment: github-pages` (`22–24`).
- Actions закреплены полным SHA (`30`, `48`, `54`) — не трогать без причины (тест `site-pages.test.js:79-84`).
- Связанные workflow: `weekly-calc.yml` делает `node --test` (100) → `node build.js` (104) → `git add -A`/commit/push → `gh workflow run deploy.yml` (136); `weekly-digest.yml` — `gh workflow run deploy.yml --ref master` (246). Отдельного шага сборки бандлов в `deploy.yml` нет — бандлы коммитятся в репозиторий.
- AGENTS.md «Публикация» описывает whitelist без `media/` (устареет после правки — при желании обновить строку, но это не тест).## 7. Данные, `data-role` и i18n hero

### 7.1. Откуда hero берёт числа
- `appState.snapshot` — снапшот просматриваемой недели (`data.week(weekKey)`), `appState.snapshot.date` — дата недели; `data/latest.js` → `CI_LATEST = "2026-12-20"`, `CI_WEEKS` — 21 неделя (08-02…12-20).
- `visibleSnapshotOf(appState)` (из `js/sections/states.js`) — если просматриваемая неделя `insufficient`/невалидна, hero показывает числа последнего валидного снапшота + баннер `[data-role="history-banner"]`.
- Глобал: `snapshot.global = { index, delta }` (у 2026-12-20: `65`, `+9`). Регион: `snapshot.regions[regId] = { index, delta, background, signals }`; набор регионов — `region.regionForTaxonomy(snapshot.regions_taxonomy)` (v1 — 6, v2 — 12; `js/region.js`), `region.get(id)` → `{ id, name: {ru,en}, city: {ru,en} }`.
- Статус: `risk.status(index)` → id (`calm/tense/danger/very/critical/extreme`), `risk.tone(status)` → CSS-переменная `--state-*`; подписи — `t('ru','status.'+id)` и `t('ru','statusLower.'+id)`.
- Даты: `published`, `through` (ISO `YYYY-MM-DD`) → `date('ru', iso)` = «20 декабря 2026».
- Формат дельты: `deltaArrow(delta) + ' ' + formatDelta(delta)` (например `↑ +9`), классы `delta--rise/fall/same` через `deltaClass`.
- **В hero живые данные, а в макете A зашиты числа 65 / «Амстердам · Европа» 74** — это иллюстративный макет; на сайте он не заменяет живые `[data-role="global-index"]`/`region-*`. Стоит сохранить это разделение (медиа — декоративный фон/блок, числа — только живые).

### 7.2. `data-role` hero (полный список)
`meta-published`, `meta-through`, `history-banner`, `global-index`, `global-status`, `global-delta`, `global-delta-value`, `preliminary-note`, `region-cell`, `region-card`, `region-city`, `region-name-wrap`, `region-name`, `region-change`, `region-stats`, `region-index`, `region-status`, `region-delta`, `region-delta-value`, `region-unavailable`, `region-note`, `region-cta`, `region-empty-hint`, `share-btn`, `region-picker`, `a11y-live`; плюс создаваемый в JS `region-background` (`hero.js:100`).
Новых `data-role` для медиа в коде пока нет; если вводить — по той же kebab-case конвенции (например, `data-role="hero-video"`), и это не конфликтует с `setDelta` (`[data-role$="-delta-value"]`).

### 7.3. i18n-ключи hero (есть сейчас)
`hero.title` (i18n.js:21), `hero.index.label` (22), `hero.subtitle` (23), `hero.howto` (24), `hero.legal.disclaimer` (25), `hero.preliminary` (26), `meta.published` (27), `meta.through` (28), `hero.index.of` (29), `hero.week.change` (30); `region.yours` (43), `region.change` (44), `region.unavailable` (45), `region.background` (46), `region.empty` (53), `region.empty.hint` (54), `region.note` (55), `region.cta` (56), `region.panel.*` (57–65), `region.toast.*` (191–195); `disclaimer.full` (189); `share.button` (206); `a11y.region.changed` (66); `status.*` (31–36), `statusLower.*` (37–42).
Добавлять новые ключи (если нужны, например `hero.media.label` или подпись для fallback) — в объект `DICTS.ru` в `js/i18n.js`, рядом с `hero.*` (строки 21–30). Правила: только RU, без запрещённой лексики (`lexicon.test.js`), `t()` поддерживает `{var}` и plural.

### 7.4. Тесты i18n
- `tests/i18n.test.js` — значения `hero.title`, `hero.index.label`, `nav.overview`; интерполяция; ICU plural/select; `date()`.
- `tests/lexicon.test.js` — весь словарь на запрещённую лексику + R04 для `region.*/history.*/footer.*` + дословные `hero.legal.disclaimer`, `hero.title` без `?`.
- `tests/privacy.test.js:20-27` — дословные `disclaimer.full` и `footer.ip`.
- `tests/precursor-ui.test.js:134-148` — `method.scale.*`/`precursor.*` без «вероятность»/«перцентиль».
- `tests/regions.test.js:184-202` — `region.signals.low`, `method.regional.lowSignals`.
- `tests/contribution-ui.test.js:156-172` — ключи `contribution.*`.
- Отдельного «полного списка ключей» нет; неизвестный ключ `t()` возвращает как есть, поэтому новый ключ легко забыть — тест на использование стоит добавить.

## 8. Что менялось после последней сборки и как hero выглядит сейчас

### 8.1. Коммиты (новые сверху, `git log --oneline`)
- `0df05b8` fix(trend): добавить неделю 2026-12-20 в тренд и публичный слой — `calc/calc.js`, `data/2026-12-20/{global,trend,week}.js`, `data/audit.jsonl`, `data/latest.js` (`CI_ASSET_REV` → `d689b35c`), `data/public/{index,latest}.json`, `data/public/trend.svg`, `data/public/weeks/2026-12-20.json`.
- `f54894f` content(2026-12-20): weekly blog review published; `11f3945` fix(2026-12-20): update week criteria signals; `9b69263` task(03): public layer/derived/test pins; `f1f8ed9` task(02): calculate and write week; `f4daaeb` task(01): bootstrap week 2026-12-20 input/seeds/lists/country overlay — всё про данные недели 2026-12-20 и блог, `index.html`/`css`/`js/sections/hero.js` не трогали.
- `b4b03c0` Autopilot: план сборки.
- **`fedf252`** UI: мобильная навигация, нейтральный hero без региона, адаптивный тренд (2026-12-13) — 10 файлов: `css/styles.css (+124/−…)`, `index.html`, `js/app.js`, `js/bundle-privacy.js`, `js/bundle.js`, `js/i18n.js`, `js/sections/hero.js`, `js/sections/trend.js`, `privacy.html`, `tests/trend.test.js`; `node --test`: 1001 pass. Суть:
  - шапка: `nav-toggle` (`[data-role="nav-toggle"]`, `aria-expanded`, `aria-controls="site-nav"`), сворачивание только при классе `.js-nav` на `<html>` (без JS — строка ссылок), закрытие по клику/Escape; skip-link `<a class="skip-link" href="#main">`; `main tabindex="-1"`;
  - hero: «Поделиться» и «Как читать индекс» вынесены в `.hero-actions`; нейтральное состояние вместо демо-«Амстердам»: `.region-card` скрыта (`hidden`), видны `.cta-btn[data-role="region-cta"]` и `.region-empty-hint`; `.region-cell` держит их во второй колонке сетки; статическая разметка без демо-чисел (глобал 61 и т.п. — fallback до JS);
  - футер: 3 группы ссылок + «Наверх»; тренд: прореживание подписей оси, на ≤480px горизонтальный скролл (`min-width: 560px`); i18n: `nav.menu`, `skip.toContent`, `hero.howto`, `region.empty(.hint)`, `footer.group.*`, `backToTop`;
  - `tests/trend.test.js` — пин прореживания подписей; `js/sections/hero.js` +3 строки (`emptyHint`).
- **`4cdda65`** Исправлен перенос порогов в блоке «Что бы изменило оценку» — `index.html` (2 строки, правка переноса в статическом тексте/разметке секции `contribution`), `js/sections/contribution.js`, `js/bundle.js`. Hero не затронут.
- Коммиты недели 2026-12-13 (`220ef85`, `92d1ed9`) и блог (`4474377` и др.) — данные/блог/тренд; `tests/trend.test.js` менялся только в `fedf252`.

### 8.2. Как hero и стили выглядят сейчас (по коду)
- Секция `#overview.hero` (`index.html:58-124`) на всю ширину `main` (max-width 1120px, padding 24px 20px 64px); без карточки-обёртки и без фона — прямо на `--bg` (`#0A0E12`).
- Сверху вниз: `h1#hero-title` (`clamp(32px, 5vw, 58px)`, max-width 900px) → `.subtitle` (16px, `--text-secondary`, max-width 720px) → `.meta` (две даты, 14px, muted, flex wrap) → `[data-role="history-banner"]` (скрыт) → `.hero-numbers` (grid `minmax(0, auto) minmax(260px, 1fr)`, gap 24px, ≤680px — одна колонка):
  - слева `.global-index` — карточка `--surface` с рамкой `--border`, radius 12px, padding 24px 28px: overline «Мировой индекс», крупное число `.big` (`clamp(64px,10vw,96px)`, 700), подпись «из 100», строка статуса + дельта, скрытая заметка о предварительной оценке;
  - справа `.region-cell` (flex column, gap 10px): скрытая `.region-card` (surface, рамка, левая цветная полоса 4px `--region-tone`, radius 12, padding 20px 24px) ИЛИ видимая `.cta-btn` (accent-фон, radius 8px, `justify-self:start; align-self:center`) + `.region-empty-hint` (13px, `--text-secondary`) — по умолчанию (без выбранного региона) виден именно CTA с подсказкой; после выбора — карточка региона;
  - затем `.hero-actions` (flex wrap, gap 12px, margin-top 18px): кнопка «Поделиться» (прозрачная, рамка `--accent`, radius 8px) + ссылка «Как читать индекс» (`--accent`, 14px, underline, min-height 44px);
  - `.hero-legal` (margin-top 14px, max-width 720px): «Оценка состояния, а не прогноз даты.» (14px, `--text-secondary`) и дисклеймер §17 (12px, `--text-muted`);
  - `#region-picker` (скрыт до клика) и `[data-role="a11y-live"]` (sr-only).
- Мобильный вид (≤640px): временный inline `<style>` в `index.html:21-32`: `.hero` padding 24px 0, `h1` `clamp(30px, 8vw, 40px)`, `.global-index, .region-card` padding 20px 20px, `.global-index .big` 72px, `.region-city` 22px; `main` padding 0 16px 48px (CSS `1654-1656`); `.hero-numbers` в одну колонку уже с ≤680px.
- Тосты согласия на регион/аналитику добавляются внутрь `#overview` (`hero.js:369-396`, `analytics.js:111-135`) — при вставке медиа-блока в `#overview` они окажутся в конце секции (это ок).
- Визуально «стеклянных» карточек и волн, как в макете A, в текущем CSS нет: сайт плоский, тёмный, с рамками `--border`; `.hero-media` станет первым медиа-элементом на странице.## 9. Команды проверки

| Что | Команда | Примечание |
|---|---|---|
| Все тесты | `node --test` (из корня, **без аргументов**) | `node --test tests/` падает на Windows/Node 24 (AGENTS.md) |
| Один файл | `node --test tests/hero.test.js` (и т.п.) | |
| Сборка бандлов | `node build.js` | обязательна после любой правки `js/**`; обновляет `js/bundle.js`, `js/bundle-privacy.js` и `?v=` в `index.html`/`privacy.html` |
| Проверка хэша | `node --test tests/bundle-stamp.test.js` | после `node build.js` |
| Сборка в CI | `.github/workflows/weekly-calc.yml:100` `node --test`, `:104` `node build.js` | бандлы коммитятся в репозиторий |
| Локальный просмотр | открыть `index.html` (работает с `file://`) или статический сервер | относительные пути `media/...` работают в обоих случаях |

В ходе этой разведки тесты и `node build.js` **не запускались** (по условию задачи).

## 10. Медиа, изображения, CSP и деплой

- В корне нет `media/`, `assets/`, `img/`; `icon.svg` — единственный графический файл, попадающий в `_site` (корневой `cp`). `docs/articles/img/*.png` — черновики статей, не публикуются. В `data/` изображений нет (тренд — SVG-строка в `data/public/trend.svg`, генерируется).
- В `index.html` нет `<img>`/`<video>`/`<source>`; единственные медиа-упоминания в проекте — `icon.svg` (favicon, логотип в JSON-LD блога) и `js/share.js` (рисует карточку 1200×630 на `<canvas>`, без внешних картинок).
- `.gitignore` не игнорирует `media/` (ничего добавлять не нужно). `.gitattributes`: `* text=auto eol=lf` + `*.zip binary`, `*.png binary`, `*.jpg`, `*.jpeg`, `*.gif`, `*.ico`, `*.woff*`, `*.pdf binary`. **`*.mp4` в списке binary нет** — при желании добавить `*.mp4 binary` (git обычно сам определяет бинарь по NUL-байтам, но явная строка надёжнее; тесты `.gitattributes` не читают). PNG уже покрыт `*.png binary`.
- `.gitattributes` требует LF для текстовых файлов; `index.html` в рабочем дереве сейчас с CRLF (`git ls-files --eol`: `i/lf w/crlf`), git нормализует при коммите — при правке `index.html` редактор может показать весь файл изменённым, лучше сохранять LF или проверить `git diff --stat`.
- CSP и медиа: `default-src 'self'` (строка 14 `index.html`) — это fallback для `media-src`; `img-src 'self'` — для постера. Значит:
  - `media/variant-A-final-motion.mp4`, `media/variant-A-final.png` — разрешены;
  - внешние URL, `data:`-URI, `blob:`-URL для видео/картинок — **запрещены**; не пытаться подставлять data-URI постер;
  - менять CSP не требуется; если всё же добавлять `media-src 'self'` — обновить точную строку в `tests/csp.test.js:22-28`.
- Деплой: `media/` попадёт в `_site` только после добавления в `cp`-строку шага «Stage site files» (`deploy.yml:32-45`, см. §6). Локально `index.html` с `media/...` работает и без этого — «ловушка белого списка» из AGENTS.md.
- Размеры исходников: mp4 ~3,17 МБ (1080p, 5 с, без звука), png ~1,69 МБ (2560×1440) — для статики GitHub Pages приемлемо; `preload="none"` + постер снижают стартовую нагрузку. Стоит проверить, что mp4 отдаётся с корректным `Content-Type` (GitHub Pages отдаёт `video/mp4` по расширению).

## 11. Практические выводы и подводные камни для исполнителей

1. **Куда вставлять разметку.** Внутри `<section id="overview" ...>` (`index.html:58-124`), не ломая порядок/наличие пинимых элементов (`hero-title`, `hero-numbers`, `region-cell`, `hero-actions`, `hero-legal`, `region-picker`, `a11y-live`). Например, `.hero-media` после `.hero-numbers` (перед `.hero-actions`) или после `h1`/`.subtitle` — на усмотрение UI-фазы; главное, чтобы `id="overview"` оставался раньше `data-section="precursor"` и `class="section trust-section"` (`tests/precursor-ui.test.js:150-161`). Новых `id="sources"`, `href="#sources"`, `data-section="history"` не добавлять (`tests/page-structure.test.js`).
2. **Прогрессивное улучшение.** По манифесту (R06i) без JS должен быть виден постер: статический `<video muted loop playsinline poster="media/variant-A-final.png" preload="none" aria-hidden="true" tabindex="-1">` с `<source src="media/variant-A-final-motion.mp4" type="video/mp4">` (без `controls`, без `autoplay` в HTML — автозапуск включает JS-модуль; либо `autoplay` статически + JS снимает/останавливает при reduced-motion — выбрать и зафиксировать тестом). `aria-hidden="true"` и `tabindex="-1"` — видео декоративное; `alt`-текст для видео не нужен, для fallback-картинки (если будет `<img>`) — либо `alt=""` (декоративная), либо ключ i18n.
3. **JS-модуль.** Новый файл (например `js/sections/hero-media.js`) импортировать из `js/sections/hero.js` (или `js/app.js`); `node build.js` включит его в `js/bundle.js` автоматически. Ограничения парсера `build.js`: однострочные `import ... from './...js';`, `export function|const` с одним декларатором, без `export default` и side-effect импортов. Модуль не должен трогать `document`/`window` на верхнем уровне (иначе `node --test` упадёт при импорте) — только внутри функций с guard `typeof document === 'undefined'`.
4. **Однократная инициализация и reduced-motion.** `hero.render()` вызывается на каждый `renderAll` (смена региона, согласие, демо, неделя). Инициализацию видео делать по флагу (как `root.dataset.heroBound`) или идемпотентно. Слушать `matchMedia('(prefers-reduced-motion: reduce)')` (проверять `typeof window.matchMedia === 'function'` — образец `js/sections/trend.js:153-154`), при `matches` — `video.pause()`, не вызывать `play()`, можно скрыть `<video>` (тогда виден постер-фон контейнера или `<img>`); при смене на `no-preference` — разрешить `play()` (возвращать `catch` от `play()`, т.к. промис может отклониться). Чистую функцию решения (`autoplayAllowed({ reducedMotion })` / `mediaPlan(...)`) вынести и покрыть тестом.
5. **CSS.** Правила `.hero-media` — в `css/styles.css` рядом с hero-правилами (после `.region-card`/`.cta-btn`, до `@media (max-width: 680px)` или отдельным блоком с комментарием `/* ---------- Hero media ---------- */`), не внутри precursor-скоупа (2486+). Обязательно: `width: 100%`, `max-width: 100%`, `height: auto`, `display: block`, `aspect-ratio: 16 / 9`, `object-fit: cover` для видео/постера, `border-radius: 12px` (конвенция карточек), `border: 1px solid var(--border)`/`background: var(--surface)` (без новых hex-цветов), `overflow: hidden`, адаптив на 320px без горизонтального скролла. `prefers-reduced-motion`: скрыть видео (`display: none`) или `visibility`, оставив постер (фон контейнера / `<img>`). Помнить, что глобальный блок `1659–1671` гасит только `animation`/`transition`, но не видео. Не вставлять правила между `.precursor-section {` и следующим `/* ----------` (`tests/precursor-ui.test.js`). Файл — LF, UTF-8, без битой кириллицы (`tests/seo-pages.test.js:216-224`).
6. **CSP** не трогать (см. §10); `style-src 'unsafe-inline'` уже разрешён, но инлайн-стили в разметку не добавлять (статическая разметка страницы чистая; инлайновый `<style>` в head — временный легаси).
7. **i18n.** Если нужны подписи/`alt`/текст для `noscript`/скрытого описания — только ключи в `DICTS.ru` (`js/i18n.js`) без запрещённой лексики; в HTML — `data-i18n`, в JS — `t(lang, key)`. Не менять `hero.title`, `hero.legal.disclaimer`, `disclaimer.full`, `footer.ip` (дословные пины).
8. **Деплой.** В `.github/workflows/deploy.yml` добавить `cp -r media _site/` отдельной строкой после `cp -r blog _site/` (строку `40` `cp -r css js data _site/` не менять — регексы `tests/site-pages.test.js:74,159`). Шаг названия/отступы YAML сохранять (тест ищет `Stage site files` и `Upload Pages artifact`).
9. **Сборка и проверка.** После правок `js/**` — `node build.js` (обновит `js/bundle.js` и `?v=` в `index.html`, иначе упадёт `tests/bundle-stamp.test.js`); затем `node --test` из корня. Не коммитить и не пушить (только оркестратор). Не трогать `cassandra-index-prototype.html`, `PRD_Casandra_Index.md`, `METHODOLOGY.md`, производные `data/**`, чужие файлы `.autopilot/`.
10. **Новые тесты** (см. §5.4) — отдельный файл в `tests/`, `node:test`, без DOM-библиотек; для DOM-логики — поддельный `document`/`matchMedia` с восстановлением глобалов в `finally`.
11. **Мелочь:** в `AGENTS.md` раздел «Публикация» перечисляет whitelist без `media/` и «89 тестов» — устаревшие числа, не источник истины; истина — `deploy.yml` и `tests/`.