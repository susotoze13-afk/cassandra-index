# 02 — Расчёт недели, производные, пины и зелёный `node --test`

**Требования:** R04i, R05i, R02, R02.1, R06i, R07i, R07i.1, R09i.3, R08i
**Зависит от:** 01
**Зона:** `data/2026-12-06/` · `calc/calc.js` (список `RECALC_WEEKS`) · `data/latest.js` · `calc/live-check.js` · `data/public/` · `data/analysis.js` · `data/digest/` · `blog/` · `sitemap.xml` · `llms.txt` · `js/bundle.js`/`js/bundle-privacy.js` · `tests/live-check.test.js` · `tests/ledger.test.js` · `changelog.html` · `digest.html`
**Волна:** 2
**Ревью:** нет
**Модель:** обычная

## Что должно заработать

Неделя 2026-12-06 посчитана и записана штатным конвейером, все производные
пересобраны, пины под новую неделю обновлены, `node --test` зелёный. После этого
оркестратор коммитит результат (коммит и пуш — не твоя работа; пуш спрашивается
у пользователя отдельно).

Порядок операций обязателен и задан в `notes.md` §1/§12 — отклонение ломает
конкретные тесты (§4). Ворота: сеть для `calc.js --write` (linkcheck), при
`broken` — не «чинить ссылку молча», а вернуться с описанием.

## Из брифа, дословно

> «и расчет Индекса Кассандры»
> «за период с 30.11.2027 по 06.12.2027»

## Разделы спецификации

Истории 10–17; «Решения по реализации» — пункты про CLI-конвейер, запрет
`weekly-calc.yml`, отдельный `ledger.js` не запускать; `interfaces.md` — юниты
«Сиды недели», «Расчёт и запись», «Производные и проверка», раздел «Чего касаться
нельзя»; `notes.md` — §1, §3, §4, §6, §9, §10, §12, §13.

## Критерии приёмки

Все критерии сейчас **ложны** — недели в `data/` нет, списки её не знают.

- [ ] Сиды на месте до записи: `data/2026-12-06/global.js`, `trend.js` (ровно 12
      точек 2026-09-20…2026-12-06), `drivers.js` (3 драйвера), 12 × `region-*.js`
      (по 2 драйвера); источники сидов verbatim из входа по id
- [ ] `node calc/prepare-week.js --write 2026-12-06` выполнен **до** `calc.js --write`
- [ ] Сухой прогон `node calc/calc.js 2026-12-06` печатает индекс/дельту/состояние,
      «с сигналами: 12», «страны: опубликовано M из N» — без ошибок ворот
- [ ] `node calc/calc.js --write 2026-12-06` записал `data/2026-12-06/`: все 17
      частей v2 + `countries.js` + `week.js`, `CI_ASSET_REV` пересчитан,
      в `data/audit.jsonl` append `recalc`
- [ ] Производные пересобраны по порядку: `public-export --write` →
      `backtest --write` (validation + ledger + validation.html) →
      `digest-export --write` → `blog-build --write` → `node build.js`
- [ ] Пины обновлены: `EXPECTED_WEEK_COUNT = 19` в `calc/live-check.js` и
      `tests/live-check.test.js` (+ список недель с `'2026-12-06'`),
      `tests/ledger.test.js` baseline 14 записей с последней `2026-12-06`
- [ ] **Не тронуты** закреплённые пины: `CHAIN_GLOBAL_PIN` (`tests/data.test.js`),
      `tests/regional-deviation.test.js`, `tests/engine-attribution-parity.test.js`
- [ ] `node --test` — **0 fail**, счётчик тестов не ниже 982
- [ ] `tests/region-country-consistency.test.js` зелёный: оверлей применён,
      `ru.signals ≤ russia-belarus.signals`, оба слоя `background:false` (R09i.3)
- [ ] `.github/workflows/weekly-calc.yml` не запускался; `digest-send.js`,
      форвардный якорь, статья недели — не делались (вне рамок)
- [ ] Вне зоны таска не изменено; `git status --porcelain` — только файлы зоны
      (коммит делает оркестратор)
