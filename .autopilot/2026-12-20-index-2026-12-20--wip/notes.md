# Заметки

Положить сюда всё, что уже известно по теме и что спасёт время позже: вводные, лимиты, ограничения, наблюдения, чужие решения, заимствования, примеры.

Сначала — структура: «Что сделано», «Что известно», «Разведка и исследования».

Потом — находки разведчика под заголовками, которых он не знал: «Описание задачи», «Как решали похожее», «Где что похоже», «Что читать и смотреть».

---

## Что сделано

- Прогон `2026-12-13-index-2026-12-13--done` (финальный отчёт — `PROGRESS.md`): вход 46/46 + 163 R55-источника, `calc.js --write 2026-12-13` прошёл (глобальный ряд 08-30 → 12-13, 20 недель), страновой слой и `public-export` пересобраны, `node --test` = 1001/0, коммиты `fedf252` + `e659638`.
- Прогон `2026-11-22-index-2026-11-22--done` (тот же паттерн: вход → сиды → calc → сборка → пин → тумблеры → коммиты).

## Что известно

- Рабочие источники сети (проверено прогоном 2026-11-22 и позднейшими правками):
  - `https://www.bing.com/news/search?q=...&format=rss` — работает всегда (главная лента входа);
  - `https://www.theguardian.com/world/rss` — работает;
  - `https://rss.nytimes.com/services/xml/rss/nyt/World.xml` — работает;
  - `https://www.france24.com/ru/rss` — работает;
  - `https://www.crisisgroup.org/rss.xml` — работает;
  - `https://lenta.ru/rss/news` — работает;
  - `https://www.mk.ru/rss/news/` — работает;
  - `https://tass.com/rss/xml/news.xml` — работает;
  - `https://reliefweb.int/updates?format=rss` — работает;
  - `https://www.aljazeera.com/xml/rss/all.xml` — работает;
  - `https://news.google.com/rss` — не работает (сеть обрезает);
  - `https://www.dw.com/ru/rss` — DNS не резолвится в этой среде;
  - `https://apnews.com/...` — 403 (Cloudflare);
  - `https://www.reuters.com/...` — 401 (site-wide, известно);
  - `https://www.iaea.org/...`, `https://www.imf.org/...` — 403;
  - `https://www.pravda.com.ua/...`, `https://kyivindependent.com/...`, `https://mil.in.ua/...` — 000 (не резолвятся/обрезаны).
- Инфраструктурные гейты недели (из `calc/params.js`):
  - `criterionBasisFrom = '2026-12-13'` → у недели 2026-12-20 у КАЖДОГО covered-критерия обязателен `basis` (≥20 символов) и `basis_sources` (id из R55-источников);
  - `blindReasonFrom = '2026-10-25'` → `blindReasons` обязателен для слепых (при 46/46 — не понадобится);
  - `independenceGateFrom = '2026-10-11'` → ворота независимости (≥2 независимых канала/издания или ≥1 primary|OSINT на критерий); дубль одного издания/URL = ошибка независимости;
  - `countryLayerFrom = '2026-10-25'` → страновой слой пишется (требование R09i);
  - `flashDeltaFrom = '2026-10-25'` → flash-критерии считаются;
  - `taxonomyV2From = '2026-10-18'` → неделя 12-20 в таксономии v2: 12 регионов, `week.js` = 17 частей, сиды = `drivers.js` + 12 `region-*.js`.
- Паттерн входа недели (по 12-13): 46 критериев, каждый `{value, covered:true, basis, basis_sources[], sources:[{id, date}]}`, плюс топ-level `sources` (R55) и `blindReasons`/`rejected` при слепоте.
- Паттерн сидов (по `calc/input/drafts/seeds-2026-12-06.mjs`): генератор `data/<week>/drivers.js` (3 драйвера) + `region-*.js` (по 2 драйвера, 12 файлов v2), источники в сидах — verbatim-записи из `input.sources` по id.

## Разведка и исследования

### Описание задачи (бриф)

Собрать сигналы и рассчитать Индекс Кассандры за неделю 14.12–20.12.2026 (неделя `2026-12-20`): 46/46 покрытие критериев, 12/12 регионов без `background:true`, без слепых критериев и регионов, все гейты методологии пройдены, публикация как у предыдущих недель.

### Как решали похожее (прогон 12-13, HEAD `fedf252`)

Полный цикл уже отработан и описан в `PROGRESS.md`:
1. Сбор входа: `calc/input/2026-12-13.json` — 46 covered-критериев с `basis`/`basis_sources`, 163 R55-источника, без слепых.
2. Сиды: `data/2026-12-13/drivers.js` + 12 `region-*.js` (v2).
3. `node calc/prepare-week.js --write 2026-12-13` → `node calc/calc.js --write 2026-12-13`.
4. `node calc/public-export.js --write`.
5. Тесты-пины: `calc/live-check.js` (`EXPECTED_WEEK_COUNT`), `tests/live-check.test.js`, `tests/ledger.test.js` (baseline).
6. `node --test` → `node build.js` → коммиты (оркестратор).

### Где что похоже

- Вход-образец: `calc/input/2026-12-13.json` (46/46, 163 источника, `blindReasons: {}`).
- Сид-образец: `calc/input/drafts/seeds-2026-12-06.mjs` (генератор сидов v2).
- Реестр покрытия (вне рамок этого прогона, но образец): `docs/source-proposals/2026-12-06-regional-coverage.md`.
- Пины недели: `tests/data.test.js` (`CHAIN_GLOBAL_PIN` — обновить на 12-13→12-20), `tests/sensitivity.test.js` (sensitivity реальной недели), `tests/weeklists-agreement.test.js`, `tests/asset-rev.test.js`.

### Что читать и смотреть

- `AGENTS.md` → раздел «Обновление недели (ADR 0074)» — точный порядок шагов.
- `calc/params.js` — гейты и окна.
- `calc/calc.js` — `RECALC_WEEKS`, `collectSourceItems`, `validateInputSources` (R55), `ignoredRegionalAttribution`.
- `docs/architecture.md` — поток данных.
- `tests/data.test.js` — текущие пины (что менять при новой неделе).
