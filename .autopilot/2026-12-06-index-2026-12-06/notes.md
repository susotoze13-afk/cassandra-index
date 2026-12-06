# Исследовательские заметки: неделя 2026-12-06

Собрано 2026-12-06 по коду/данным репозитория. Все пути — от корня.
Ничего в репозитории не менялось, кроме этого файла.

## 0. Окно, базовые числа и статус готовности

- Неделя: `2026-12-06` (воскресенье). Поле `week` входа = `2026-12-06`.
- Окно по ADR 0073 — 7 календарных дней W−6…W: **2026-11-30 … 2026-12-06**, `accessed_date` = `2026-12-06`. Год 2027 в брифе — опечатка, зафиксирована как R03 (`.autopilot/2026-12-06-index-2026-12-06--wip/manifest.md:9`).
- Текущая цепочка: `RECALC_WEEKS` = 14 недель 08-30…11-29 (`calc/calc.js:57`); `PREV_WEEK = '2026-08-23'` (`calc/calc.js:58`).
- `CI_WEEKS` = 18 недель 08-02…11-29, `CI_LATEST = "2026-11-29"`, `CI_ASSET_REV = "66c09452"` (`data/latest.js:3-5`).
- `EXPECTED_WEEK_COUNT = 18` (`calc/live-check.js:19`); комментарий на строке 17 говорит «17» — устарел, не источник истины.
- Методология 4.0 (`calc/params.js:22`), таксономия v2 (`PARAMS.taxonomyV2From = 2026-10-18`).
- Гейты (все действуют для 12-06): `independenceGateFrom = 2026-10-11`; `precursorFrom = countryLayerFrom = blindReasonFrom = 2026-10-25` (`calc/params.js`).
- **Статус готовности 2026-12-06 — ничего ещё нет:**
  - `calc/input/2026-12-06.json` — нет;
  - `calc/input/countries/2026-12-06.json` — нет (последний оверлей 11-29; всего 6: 10-25…11-29);
  - `data/2026-12-06/` — нет (ни сидов, ни частей);
  - `docs/articles/weekly/2026-12-06.md` — нет (статьи есть для 10-18…11-29, 7 шт.);
  - `docs/source-proposals/2026-12-06-regional-coverage.md` — нет (ADR 0076, пишется вручную);
  - записей в `RECALC_WEEKS`/`CI_WEEKS` — нет.
- Последняя посчитанная неделя — `2026-11-29`: индекс **64**, Δ **−2**, покрытие **46/46** (0 слепых, `blindReasons: {}`), 159 источников, 12/12 регионов `background:false`, страновой слой 34/152 (`calc/input/2026-11-29.json`, carried.md).
- На диске: `data/` — 18 недель; `data/public/weeks/` — 18 JSON; `data/public/digest/` — 14 выпусков 08-30…11-29 (только methodology 4.0) + `index.json`; `blog/` — index + 7 выпусков (10-18…11-29).

## 1. Полная процедура добавления новой недели

Порядок сверен с AGENTS.md («Публикация»/конвейер недели), `.github/workflows/weekly-calc.yml` и прошлыми прогонами. Пункты 1–3 — редакционная работа, CLI нет:

1. Собрать `calc/input/2026-12-06.json` — 46 критериев, R55-источники, `driverConfidence`, `blindReasons`, `rejected` по необходимости (эталон — §2).
2. Собрать оверлей `calc/input/countries/2026-12-06.json` (§5). **Обязателен**: без него падает `tests/region-country-consistency.test.js` (§4).
3. Создать сиды `data/2026-12-06/` — `global.js`, `trend.js`, `drivers.js`, 12 × `region-*.js` (§3). Обязательны ДО `--write`.
4. `node calc/prepare-week.js --write 2026-12-06` — добавляет дату в `RECALC_WEEKS` (`calc/prepare-week.js:23-34`) и `CI_WEEKS`/`CI_LATEST` (`:39-58`); идемпотентен. **Строго до `calc.js --write`**: `updateLatestRev` хеширует только недели из `CI_WEEKS`, иначе `tests/asset-rev.test.js` падает.
5. `node calc/calc.js 2026-12-06` — сухой прогон (только печать: validate, независимость, числа/регионы/страны, «с сигналами: 12», предупреждения).
6. `node calc/calc.js --write 2026-12-06` — запись; **сеть обязательна** (linkcheck-ворота). Цепочка от `PREV_WEEK` прогоняется в памяти, пишется только целевая неделя; после частей собирается `week.js`, при валидном оверлее — через `writeCountryLayer`; пересчитывается `CI_ASSET_REV`; append в `data/audit.jsonl` (запись `recalc`).
7. `node calc/public-export.js --write` — `data/public/**`, `changelog.html`, `data/analysis.js`.
8. `node calc/backtest.js --write` — **одним прогоном пишет три файла**: `data/public/validation.json`, `data/public/forecast-ledger.json` (через `writeLedger`) и `data/public/validation.html` (`calc/backtest.js:567-576`). Отдельный `node calc/ledger.js --write` после него избыточен (безвреден); сеть не нужна (фикстуры офлайн).
9. `node calc/digest-export.js --write` — `data/public/digest/*` + `digest.html`.
10. `node blog-build.js --write` — обязателен, если появилась `docs/articles/weekly/2026-12-06.md` (иначе `tests/blog.test.js:180-183` ловит рассинхрон blog/ ↔ md); без статьи пересобирает index/feed/sitemap/llms.
11. `node build.js` — обязателен после любой правки `js/**`; в этой сборке js/ не меняется, запуск безвреден.
12. Обновить пины по §4; `node --test` — зелёный (последний известный прогон — 982 pass / 0 fail, manifest R07i).
13. Коммит/пуш — только оркестратор (push в master = автодеплой).

Дополнительно (вручную, не CLI):
- реестр атрибуции недели `docs/source-proposals/2026-12-06-regional-coverage.md` (ADR 0076);
- статья недели: `docs/articles/weekly/2026-12-06.md` → `node article-build.js --write` → п. 10 (не обязательна; известный баг лексического ворот на выпуске 10-25 — §13);
- опциональная перепроверка ссылок: `node calc/check-sources.js 2026-12-06`;
- `.github/workflows/weekly-calc.yml` НЕ использовать (устаревший v1-gate сидов — §13).

## 2. Структура `calc/input/2026-12-06.json` (эталон 2026-11-29)

Top-level поля (проверено на `calc/input/2026-11-29.json`): `week`, `params` (= `"calc/params.js"`), `criteria`, `driverConfidence`, `blindReasons`, `sources`, `rejected`. `legacy_skeleton` — только у недель 08-30/09-06/09-13, здесь не нужен.

- `week`: `"2026-12-06"` — обязательно.
- `criteria`: ровно 46 ключей `D1.1`…`D9.7`; слепой — `null`, покрытый — объект. У 11-29 — 0 слепых (46/46), `blindReasons: {}`.
- Покрытый критерий: `value` 0..1 **или** `events` (веса `[0.2,0.5,1.0,2.0]`, ≤ `capCount*2 = 10`), `covered: true`, `sources[]` (≥1: `{url,date,cluster,type,state_affiliated}`), опционально `regions[]`, `intersection` (boolean), `quotes[]`. `covered:false` контракт не принимает — слепой только `null` (`js/data.js validate`).
- `driverConfidence`: `{D1…D9: {level: high|medium|low, reason?}}`; у Д9 `level ≠ high` (`calc/engine.js:993-995`).
- `blindReasons`: с `blindReasonFrom = 2026-10-25` обязателен для каждого `null`-критерия; проверка — warning (`calc/history-debt.js:179-197`), не ворота. При полном покрытии — пустой объект.
- `sources`: R55-массив (159 записей у 11-29; диапазон цепочки 24–159). Обязательны `id`, `title{ru,en}`, `domain`, `url`, `publication_date`, `accessed_date`, `source_type` ∈ primary|secondary|OSINT, `cluster_id` из whitelist, `state_affiliated` boolean (`calc/calc.js:113-141`); опционально `origin` ∈ collected-in-week|editorial-backfill, `author`, `archive_url`, `archive_date`, `confidence`, `notes`, `quotes`. Схема источника критерия отличается: там `cluster`/`type`, а не `cluster_id`/`source_type`.
- `rejected`: опциональный массив `{url,date,reason}`; `reason` ∈ duplicate|out-of-window|wrong-criterion|weak|unavailable — warning.
- Окно: `publication_date`/`date` источников — 2026-11-30…2026-12-06 (конвенция W−6…W проверена на 10-18/10-25/11-01).
- Каждый покрытый критерий проходит `validateSourceIndependence` (`calc/calc.js:151-171`): ≥2 кластера whitelist **или** ≥1 `primary|OSINT` — жёсткие ворота.

## 3. Сиды `data/2026-12-06/`

Обязательны ДО `calc.js --write` (иначе `validate` отклонит запись):

- `global.js` — минимум `published: "2026-12-06"`; числа перезапишет генератор (`calc/calc.js:421-445`). У 11-29 также `methodology: "4.0"`, `regions_taxonomy: "2.0"`, `through`.
- `trend.js` — ровно **12 точек** со сдвигом окна: у 11-29 окно 09-13…11-29, для 12-06 — **2026-09-20 … 2026-12-06**, последняя точка `{date:"2026-12-06", value:0}` (значение заменит расчёт). Иначе `trend: exactly 12 weekly points required` (`js/data.js:200-202`).
- `drivers.js` — ровно 3 драйвера: `observation{ru,en}`, `why{ru,en}`, `contribution`, `confidence`, `sources` 2..5 (`js/data.js:219-239`). Генератор **не пишет** этот файл — редакционный сид.
- 12 × `region-*.js` — по 2 драйвера и `confidence` в каждом; генератор переносит их verbatim, перезаписывая только числа (`calc/calc.js:451-460`).
- `regions.js`, `sources.js`, `week.js`, `countries.js` генератор пишет сам.

Готовые скрипты-образцы в `calc/input/drafts/`:
- `seeds-global-2026-11-29.mjs` — `global.js` + `trend.js` (12 точек);
- `seeds-2026-11-29.mjs` — `drivers.js` + 12 `region-*.js` (данные из входа по id; самопроверка полноты 12 id и 2..5 источников);
- вспомогательные той же недели: `build-input-2026-11-29.mjs`, `gen-countries-2026-11-29.mjs`, `fetch-2026-11-29.mjs`, `candidates-2026-11-29.{tsv,json}`.
Для 12-06 создать аналогичные `seeds-2026-12-06.mjs`/`seeds-global-2026-12-06.mjs`, заменив WEEK/тексты/даты. Источники сидов — **verbatim из входа по id**, иначе linkcheck проверит лишние URL и может отклонить запись.

## 4. Тесты-пины при добавлении недели

### Требуют правки (краснеют)
- `calc/live-check.js:19` — `EXPECTED_WEEK_COUNT = 18` → `19` (комментарий `:17` «17» уже устарел — по нему не править).
- `tests/live-check.test.js:60-61` — `EXPECTED_WEEK_COUNT`/`result.weeks.length` 18 → 19; `:62-66` — в литеральный список 18 недель добавить `'2026-12-06'`.
- `tests/ledger.test.js:290-295` — baseline сейчас **13** записей 09-06…11-29; после `backtest.js --write` (он пишет ledger) станет **14** и последняя `2026-12-06` → обновить `baseline.length` и `baseline.at(-1).week`; комментарий `:290-291` тоже поправить.
- `tests/region-country-consistency.test.js`:
  - `:24-25` — `WEEK = RECALC_WEEKS.at(-1)` = 2026-12-06; `readFileSync(calc/input/2026-12-06.json)` на top-level → **жёсткое падение без входа**;
  - `:39-40` — требует валидный оверлей `calc/input/countries/2026-12-06.json`;
  - `:99-108` — последняя неделя: `RU.background === false`, `russia-belarus.background === false`, `ru.signals <= region.signals`, `ru.signals >= 1`;
  - `:88-95` — equality-пин (индекс/дельта russia-belarus = RU) **закреплён на 2026-11-08 и не двигается**.

### Не трогать (проверено: для 12-06 не нужны)
- `tests/data.test.js:480-496` — `CHAIN_GLOBAL_PIN` = 11 строк 08-30…11-08, `length === 11`; **не продлевался** для недель 11-15/11-22/11-29 (git diff `5957ebd..HEAD` по `tests/` менял только live-check, ledger, region-country-consistency) — не продлевать и для 12-06.
- `tests/regional-deviation.test.js:18-22` — локальный `CHAIN` = 11 недель до 11-08; пины разброса/формы на 11-01 не трогаются.
- `tests/engine-attribution-parity.test.js:18-22` — тот же `CHAIN` до 11-08; не продлевать.
- Прибиты к старым неделям и не меняются: `tests/trend.test.js` (пин 11-01), `tests/regions.test.js`, `tests/precursor.test.js` (регресс 10-18), `tests/article.test.js` (10-18), `tests/indices-audit.test.js` («14» — страны аудита, не недели).

### Динамические — править не нужно, но требуют пересборки производных
- `tests/weeklists-agreement.test.js` — `RECALC ⊆ CI_WEEKS`, `CI_LATEST = последняя`, каталоги `data/*` = `CI_WEEKS` (обеспечивается п. 4 + п. 6).
- `tests/asset-rev.test.js:126` — `CI_ASSET_REV` = хеш всех `week.js` из `CI_WEEKS` (обеспечивается `writeWeek` → `updateLatestRev`).
- `tests/public-contract.test.js` — `LAST`/`PREV` динамические, `index.weeks.length === WEEKS.length` (`:623`); требует `data/public/weeks/2026-12-06.json` (пишет public-export) — шаблон `weeks/<YYYY-MM-DD>.json` в `docs/api.md` уже есть.
- `tests/validation-parity.test.js:42-50` — байт-паритет `validation.json`/`forecast-ledger.json`/`validation.html` с пересборкой → обязателен п. 8 (`backtest --write`).
- `tests/contribution-ui.test.js:174-180` — `data/analysis.js` обязан совпадать с `analysisBundle(dataset)` → обязателен п. 7 (public-export).
- `tests/digest.test.js:304-348` — паритет `digest.html` и `data/public/digest/*.json` от генератора → обязателен п. 9.
- `tests/blog.test.js:180-183` — `blog/*.html` ровно равны списку выпусков из `buildOutputs` (по md-черновикам) → обязателен п. 10; новая md без `blog-build` = красный.
- `tests/page-smoke.test.js:22,75-83`, `tests/latest-loader.test.js`, `tests/week-combined-parity.test.js`, `tests/seo-pages.test.js` — читают списки/диск, динамические.
- `tests/backtest.test.js:310-331` — фикстуры GPR на 7 периодов 08-30…10-11; добавление недели не ломает.
- `tests/public-countries.test.js`, `tests/countries-block.test.js`, `tests/country-layer.test.js`, `tests/country-layer-write.test.js` — синтетика/временное дерево.
- `tests/history-debt.test.js:36` — пинит `blindReasonFrom = 2026-10-25`; вход 12-06 обязан нести `blindReasons` (хотя бы `{}` при полном покрытии).

## 5. Страновой слой (ADR 0067/0068)

Формат `calc/input/countries/2026-12-06.json` (эталон 11-29 — оверлей несёт 40 критериев, добор GE/ID/CA/MD):

```json
{
  "week": "2026-12-06",
  "criteria": {
    "D1.4": {
      "countries": ["RU", "UA"],
      "basis": "непустое основание атрибуции (ADR 0075)",
      "sources": ["https://…"]
    }
  }
}
```

Правила `validateCountryOverlay` (`calc/country-layer.js:91-165`):
- `overlay.week` обязан совпасть с `input.week`;
- критерий известен и **покрыт** во входе (`covered === true`);
- `countries` — непустой массив ISO2 `/^[A-Z]{2}$/` без дублей, каждый ∈ union стран регионов таксономии (`countryIdsFor`);
- `basis` — непустая строка;
- каждый `sources[]` — URL из источников недели (критериальные + top-level).
Ошибка → `runWeek.countries = {errors}`, «оверлей стран отклонён», неделя пишется без `countries.js`, запись не блокируется (`calc/calc.js:831-842`) — **но падает `tests/region-country-consistency.test.js`**, поэтому для 12-06 оверлей обязателен и должен содержать валидную RU.

- `writeCountryLayer` (`calc/country-layer.js:349-357`) пишет `data/2026-12-06/countries.js` и пересобирает `week.js` из дисковых частей; `updateLatestRev` сам не вызывает — его вызывает `writeWeek` (`calc/calc.js:847`). Отдельная пересборка слоя вне `writeWeek` требует ручного `updateLatestRev(ROOT)` (CLI у `calc/asset-rev.js` нет), иначе падает `tests/asset-rev.test.js`.
- Строки: `total` = 152 (v2), `published` — не-фоновые; `prevIndex` наследуется страна → регион → prevGlobal (`calc/country-layer.js:284-331`). У 11-29: 34/152.
- Важно: атрибуция на **Д4 (D4.1–D4.6) в сигналы не входит** (`attributedSignals` исключает Д2/Д4) — для влияния на строки брать допустимые драйверы (Д1, Д3, Д5–Д8, D9.3).
- Инвариант ADR 0068: валидный оверлей **расширяет** региональные сигналы (`expandRegionAttribution` → `computeWeek(..., {regionCriteria})`) — регионы недели пересчитываются вместе со странами, это ожидаемо.
- Предупреждение ADR 0067 п. 8 (≥2 кластера на страну) — `countryAttributionWarnings`, печатается, не блокирует.
- Публичный файл `data/public/countries/2026-12-06.json` сгенерирует `public-export.js --write`; схема `countries.schema.json` и строка в `docs/api.md` уже есть.

## 6. Ворота записи для 2026-12-06

До расчёта (`loadInput`, `calc/calc.js:467-490`):
1. `validate(input, PARAMS, regionIdsFor(taxonomyForWeek('2026-12-06')))` — форма 46 критериев, whitelist 12 id v2, `driverConfidence`, Д9 ≠ high.
2. `validateInputSources(input.sources, PARAMS)` — R55-схема (`calc/calc.js:113-141`).
3. `validateSourceIndependence(input, PARAMS)` — ≥2 кластера или ≥1 `primary|OSINT` на каждый покрытый критерий (`calc/calc.js:151-171`); жёсткие ворота: ошибка → неделя не считается, диск не тронут.

В `writeWeek` (`calc/calc.js:705-879`), до записи:
1. `verifyQuotes` (`:789-795`) — только при наличии `quotes` у источников; корпус `calc/input/drafts/texts-2026-12-06/<id>.txt` (в `.gitignore`); без корпуса неделя с цитатой не пишется.
2. `collectSourceItems` + `checkSources` (`:799-804`) — linkcheck всех URL: `broken` (404/410/прочее) → отказ без записи; `blocked` (401/403/406/нет ответа) → предупреждение. Сеть обязательна.
3. `validateSnapshot(full)` — контракт `js/data.js` (`:145-300`): `published`, `through` = дата недели, `methodology` 4.0, `regions_taxonomy` 1.0|2.0, `global`, ровно 12 точек trend, ровно 3 глобальных драйвера, `sources`, опциональные `countries`/`coverageCriteria`/`precursor`.
4. Запись частей → `week.js` → `updateLatestRev` → `audit.jsonl`.

Warning (не ворота): `validateBlindReasons`, `validateRejected`, `countryAttributionWarnings`, «ядро источников N из 4+ доменов» (`PARAMS.coreSources`), `ignoredAttribution` (Д2/Д4/Д9-кроме-D9.3).
`taxonomyForWeek('2026-12-06') = '2.0'` → набор частей v2 = 17 (+ `countries` presence-gated = 18).
Печать `printWeek` (`calc/calc.js:885-960`): индекс/состояние/дельта, покрытие `N/46`, sensitivity, ядро источников, игнорируемая атрибуция, долг истории, `schemaWarnings`, «с сигналами: N», «страны: опубликовано M из N», trend.

## 7. Региональная атрибуция

- 12 id v2 (`js/data.js:19-23`): `russia-belarus`, `ukraine-moldova`, `baltic`, `balkans`, `eu-north-europe`, `south-caucasus`, `central-asia`, `east-asia`, `middle-east`, `north-america`, `south-asia`, `africa`.
- Допустимые драйверы Δ_region: Д1, Д3, Д5–Д8 и Д9 только D9.3; Д2/Д4 и D9.1–D9.7 (кроме D9.3) игнорируются и печатаются как `ignoredAttribution` (ADR 0022, `calc/engine.js:646-660`).
- Сигнал региона = покрытый критерий с непустым `regions[]`, содержащим id; `value: 0` считается, `intersection: true` — не считается (`calc/engine.js:611-624`). `signals = nReg` пишется в `regions.js`; в `region-*.js` поля нет (ADR 0069).
- Без сигналов: `background:true`, индекс = глобальный internal + clamp(prevRegion − prevGlobal, ±40) (`calc/engine.js:519-538`).
- Планка ADR 0076 (с 11-08): **ни одного слепого региона**, цель `signals ≥ 2`; реестр закрытия — `docs/source-proposals/2026-12-06-regional-coverage.md` (пишется вручную).
- Приём закрытия регионов (коммит 6ebd089): добавлять источники в уже покрытые критерии и расширять `regions[]`, **не меняя `value`/`events`** — глобальный индекс не меняется; после правки — `calc.js --write` + производные.
- Риск `tests/region-country-consistency`: equality-пин закреплён на 11-08; на 12-06 тест требует только вложенность сигналов (RU ≤ russia-belarus), но оба слоя обязаны публиковаться и быть не-фоновыми.

## 8. Покрытие и слепые критерии

- Последние три недели — **46/46**: 11-15 (после трёх доборов, итог 64/Δ−5), 11-22 (66/Δ+2), 11-29 (64/Δ−2, `blindReasons: {}`).
- История ниже: 10-18 = 34/46, 10-25 = 39/46, 11-01 = 35/46, 11-08 = 38/46 (8× `searched-none`).
- Формального целевого числа в коде/тестах нет; ориентир для 12-06 — не хуже последних (46/46), но под воротами независимости источников. Каждый слепой `null` обязан нести `blindReasons[id]` (ADR 0040); `rejected[]` — по необходимости.
- Все 12 регионов — `background:false`, `signals ≥ 2` (ADR 0076).

## 9. Что происходит после `calc.js --write`

- `writeWeek` пишет `global.js`, `regions.js`, `trend.js`, `sources.js` (из `input.sources`), `region-*.js` (числа из движка + narrative из сида verbatim), затем `week.js`: при валидном оверлее — сначала `countries.js` через `writeCountryLayer`, потом `week.js` из частей; иначе `renderWeekCombined(week, loadWeekParts(week))`.
- `updateLatestRev(ROOT)` пересчитывает `CI_ASSET_REV` (`calc/asset-rev.js`); `data/latest.js` руками не править (паритет пинит `tests/asset-rev.test.js`).
- `audit.jsonl` — append `recalc` (`version_before` из прежнего снапшота, `version_after` из `PARAMS.methodology`, `recalculation_method: "aggregateDrivers v4.0"`); `flash` — при срабатывании триггеров.
- `week.js` — производная, руками не править. Пересборка из частей: `node calc/migrate-week-combined.js 2026-12-06`, затем **вручную** `updateLatestRev(ROOT)` (CLI нет).
- Если правили только сиды после записи — `week.js` устарел: migrate + updateLatestRev; проще перезапустить `calc.js --write`.
- `article-build.js` — не часть конвейера; блог-тест требует паритет `blog/` ↔ md (`tests/blog.test.js:180-183`).
- `indices-audit-build.js --write` — не входит в конвейер недели.
- Опционально после публикации: `node calc/check-sources.js 2026-12-06`.

## 10. Части недели v2 (17 файлов)

`weekPartFiles('2.0')` (`calc/calc.js:286-292`) в порядке: `global`, `regions`, затем 12 `region-<id>` в порядке `regionIdsFor('2.0')` (russia-belarus, ukraine-moldova, baltic, balkans, eu-north-europe, south-caucasus, central-asia, east-asia, middle-east, north-america, south-asia, africa), затем `trend`, `drivers`, `sources` = 17; опционально + `countries` (presence-gated) = 18.
`loadWeekParts` (`calc/calc.js:399-414`) читает `global.js` первым, берёт `regions_taxonomy`, требует все части набора (отсутствие любой → `null`), `countries.js` подхватывает по наличию. `renderWeekCombined` переносит `signals` из `regions` в итоговые `region-*` (ADR 0069) и бросает явную ошибку при рассинхроне набора и версии.
До `--write` обязательны только сиды (§3); после — все 17 (+ `countries`) и `week.js`; байт-паритет частей ↔ `week.js` проверяет `tests/week-combined-parity.test.js`.

## 11. Изменено после сборки (18 коммитов 5957ebd..HEAD)

- `0ebee39` — предложение источников по 8 слепым критериям недели 11-08 (`data/discovery/`).
- `726df75` — блог: разбор недели 11-08.
- `3cba55b` — неделя 2026-11-15: вход, запись, производные (74 / Δ+5).
- `84ebed2` — блог: разбор недели 11-15.
- `69f49cb` — неделя 11-15: добор до 34/46, индекс 70.
- `52773e8` — блог и `indices-audit`: разборы 10-25/11-01 переизданы под 4.0.
- `e011918` — неделя 11-15: второй добор до 42/46.
- `83ee305` — неделя 11-15: третий добор до 46/46.
- `3564298` — новая неделя 2026-11-22 (66 / Δ+2).
- `2f0a310` — новая неделя 2026-11-29 (64 / Δ−2).
- `e5fe342` — неделя 11-29: добор странового слоя (GE, ID, CA, MD).
- `966a0f0`…`8d5d280` — 7 коммитов статьи Habr (Д5, четыре редакции, черновик, URL первоисточников).

Итог: в `data/` теперь 18 недель (08-02…11-29), цепочка 4.0 — 08-30…11-29.
Следующая неделя к расчёту — **2026-12-06** (окно 30.11…06.12).

## 12. Быстрый чек-лист для исполнителя

1. `calc/input/2026-12-06.json`: 46 ключей, окно 11-30…12-06, R55, `blindReasons` на все `null`, `driverConfidence` (Д9 не high), каждый покрытый критерий ≥2 кластеров или primary/OSINT.
2. `calc/input/countries/2026-12-06.json`: RU (и др.) на покрытых критериях допустимых драйверов, URL только из источников недели, непустые `basis`.
3. Сиды `data/2026-12-06/`: `global` (published 12-06), `trend` 12 точек 09-20…12-06, `drivers` ×3, 12 `region-*` по 2 драйвера; источники сидов — verbatim из входа по id (образцы `calc/input/drafts/seeds-2026-11-29.mjs` + `seeds-global-2026-11-29.mjs`).
4. `node calc/prepare-week.js --write 2026-12-06` — строго ДО calc.
5. `node calc/calc.js 2026-12-06` — сухой прогон: «с сигналами: 12», «страны: опубликовано M из N», предупреждения.
6. `node calc/calc.js --write 2026-12-06` (сеть).
7. `node calc/public-export.js --write` → `node calc/backtest.js --write` → `node calc/digest-export.js --write` → `node blog-build.js --write` → `node build.js`.
8. Пины §4: `calc/live-check.js` (19), `tests/live-check.test.js` (19 + список), `tests/ledger.test.js` (baseline 14, последняя 12-06); `region-country-consistency` править не нужно, но вход и оверлей обязательны.
9. `node --test` — зелёный (ориентир: 982 pass / 0 fail до правок).
10. Статья недели и `docs/source-proposals/2026-12-06-regional-coverage.md` — по возможности (вне ворот). Коммит/пуш — оркестратору.

## 13. Подводные камни, что не выяснено, риски

- `weekly-calc.yml`: ворот сидов зашит по v1 (`region-europe`) — для v2-недель автозапуск тихо пропустит расчёт; **не использовать**, считать вручную по §1 (накапливается: 11-15/11-22/11-29 считались вручную, workflow не чинился).
- Порядок `prepare-week --write` → `calc.js --write` жёсткий (иначе `tests/asset-rev.test.js`); пока каталог `data/2026-12-06` есть, а `CI_WEEKS` ещё нет, `tests/weeklists-agreement.test.js` красный — это норма до prepare-week.
- Нет CLI генератора сидов — только скрипт по образцу `seeds-2026-11-29.mjs`.
- Производные (`data/public/**`, `data/analysis.js`, `digest.html`, `validation.json`, `forecast-ledger.json`, `validation.html`, `changelog.html`, `blog/*`) руками не править — только CLI; иначе красные parity-тесты (§4).
- `backtest.js --write` уже пишет `forecast-ledger.json` — отдельный `ledger.js --write` после него избыточен (безвреден).
- Статья недели не обязательна; известный баг `article-build.js` — лексический ворот FORBIDDEN на `docs/articles/weekly/2026-10-25.md:24` («шаг к»); `blog-build.js` ворот не применяет.
- Форвардный якорь ADR 0049 (`calc/input/anchors/forward-2026-12-06.json`) — пишет редактор; расчёт от него не зависит (`loadAnchors` пропускает отсутствующие файлы).
- `tests/region-country-consistency.test.js` — реальный риск падения: без входа/оверлея падает сразу (top-level `readFileSync`); при атрибуции `russia-belarus` критериев вне оверлея RU — возможна потеря вложенности сигналов (equality закреплён на 11-08, на 12-06 — только `ru.signals <= region.signals`).
- Бриф «30.11.2027 по 06.12.2027» — опечатка года (manifest R03); окно — 2026-11-30…2026-12-06.
- Последний известный прогон тестов — 982 pass / 0 fail (manifest R07i); основные ожидаемые правки — `EXPECTED_WEEK_COUNT` и ledger baseline (§4).
- «Не доделано»/«Известные баги» из carried.md — по manifest («Вне рамок») в эту сборку не берутся; краткий ориентир: бамп `schema/v2`→v3 ручной (литерал в `public-export.js`); личный регион ↔ ранг бейджа места рассинхронны осознанно; латентно глобальная нога `delta` выбрасывает `intersection`, `stateOf(-1) = 'calm'` vs `status(-1) = null`; `stateOf` gapless полагается на восходящий порядок `PARAMS.states`.
- Дайджест-отправка (`calc/digest-send.js`) — вне рамок этой сборки (manifest «Вне рамок»).
- Коммит/пуш — только оркестратор; **push в master = автодеплой**.
