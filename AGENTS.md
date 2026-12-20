<!-- autopilot:start -->
# Cassandra Index

Публичный еженедельный сервис: уровень и направление риска глобального конфликта
по открытым данным. Две половины репо: сайт (статика, `index.html` + `js/` + `data/`)
и расчётный пайплайн (`calc/`: входные сигналы → детерминированный движок → снапшоты
в `data/`). Не предсказывает дату войны и не является вероятностью войны.
Текущая методология — **4.0** (46 критериев, включая рыночный стресс-критерий D4.6
драйвера Д4); недели 08-02…08-23 — непересчитываемая демо-история методологии 1.0.
4.0 (ADR 0069) — региональное отклонение §7 по драйверам
(`Δ_region = 100·Σ_d w_d·shrink_d·(s_d^reg − s_d^glob)/Σ_d w_d`, допустимые
Д1/Д3/Д5–Д8 и Д9 только D9.3, знаменатель 0.765 из `PARAMS.weights`, эпсилон
ADR 0065 на обеих ногах, `shrink_d = n_cov_region/n_cov_global`), снятие
объёмного сжатия `n0`/`m`, дробная точность регионов и стран (одна десятичная;
глобальный — целый), поле `signals` у региона, сортировка секции регионов
по индексу, `PUBLIC_SCHEMA_VERSION = 2` (`data/public/schema/v2/`), пересчёт
исторической цепочки с неизменными глобальными числами; сейчас цепочка 4.0 —
15 недель (08-30…12-06), последняя — 12-06 (index 61, Δ−3, покрытие 44/46,
12/12 регионов, страны 31/152).
Регионы — таксономия **v2** (12 id, `CURRENT_TAXONOMY`, граница `TAXONOMY_V2_FROM`
= `2026-10-18`, forward-only); недели ≤ 10-11 — v1 (6 id), `2026-10-18` — первая
неделя v2 (12 регионов, `week.js` из 17 частей). Версия таксономии
версионируется отдельно от methodology.
Публичный слой **Precursor Risk** — `precursor {value, signalingSubgroups}` (доля скора Д9,
в индекс не входит, forward-only, ADR 0047); шкала объявлена порядковой (ADR 0048);
форвардный якорь — ожидание редактора до записи недели (ADR 0049). **Страновой слой** —
опциональная часть `countries.js` (`countries {total, published, rows}` по ISO2, RU/UA
с 2026-10-25, гейт `PARAMS.countryLayerFrom`, ADR 0067): считается той же формулой §7
что и регионы, атрибуция — редакционный оверлей `calc/input/countries/<неделя>.json`
(основание + url источников недели), prevIndex страны наследуется: страна → регион →
prevGlobal; публичный файл `data/public/countries/<неделя>.json` (схема
`countries.schema.json`); сайт читает блок швом `countryRows`/`buildCountryRows`
(секция регионов). На неделях с валидным оверлеем действует инвариант **«регион ⊇
страна»** (ADR 0068): атрибуция регионов расширяется регионами атрибутированных стран
(`expandRegionAttribution` → `computeWeek(..., {regionCriteria})`), поэтому сигнал
страны всегда виден её региону; независимость атрибуции (≥2 кластера, ADR 0067 п. 8) —
предупреждение `countryAttributionWarnings`. История не бэкфиллится. Планка покрытия
(с 11-08, ADR 0076) — ни одного слепого региона, цель — 2 сигнала у региона; окно
недели — 7 календарных дней W−6…W (ADR 0073). Поток данных и
границы модулей — `docs/architecture.md`.
Стек: чистый HTML/CSS/JS, ноль зависимостей; Node ≥ 18; всё — ESM, кроме CommonJS `build.js`.

## Команды

| Что | Команда |
|---|---|
| Тесты (все) | `node --test` — из корня, без аргументов (форма `node --test tests/` падает на Windows/Node 24) |
| Один тест-файл | `node --test tests/<имя>.test.js` |
| Сборка бандла | `node build.js` — обязателен после ЛЮБОЙ правки `js/**`; бандлы коммитятся |
| Расчёт недели | `node calc/calc.js 2026-12-06` — печать одной недели без сети и записи; `node calc/calc.js --write [неделя …]` — запись в `data/` (без недели — вся цепочка 08-30 → … → 12-06, 15 недель); после частей пишет и производный `week.js` |
| Подготовка списков недель | `node calc/prepare-week.js --write <неделя>` — дописывает неделю в `RECALC_WEEKS` (calc/calc.js) и `CI_WEEKS`/`CI_LATEST` (data/latest.js), идемпотентно; **строго до `calc.js --write`** — `updateLatestRev` хеширует только недели из `CI_WEEKS`, иначе `CI_ASSET_REV` уедет и `tests/asset-rev.test.js` упадёт |
| Миграция week.js | `node calc/migrate-week-combined.js [недели…]` — идемпотентная перегенерация `data/<week>/week.js` от дисковых частей; без аргументов — все CI_WEEKS; пишет файлы; сам `CI_ASSET_REV` НЕ пересчитывает — после ручной миграции дозвать `updateLatestRev(ROOT)` (calc/asset-rev.js), иначе падает `tests/asset-rev.test.js` |
| Калибровка k | `node calc/calibrate.js` — сетка k, выбор, verify-якоря, чувствительность ±20 % |
| Форвардный якорь | `node --test tests/forward-anchors.test.js` — схема `calc/input/anchors/forward-<неделя>.json`; CLI нет, файл пишет редактор (ADR 0049) |
| Проверка ссылок источников | `node calc/check-sources.js [недели…]` — перепроверка ссылок опубликованных снапшотов; без аргументов — все недели `data/`. Код выхода 1 при битых; 401/403/406/нет-ответа = заблокирована, не битая |
| Долг истории источников | `node calc/backfill-report.js [--window N] [--weeks a,b]` — сводка «долг истории» + чек-лист дозабора (критерий × неделя × причина), ADR 0040. Только чтение и печать: источники не собирает, файлы не пишет |
| Публичный слой данных | `node calc/public-export.js` — печать; `--write` — пишет `data/public/{index,latest,changelog}.json`, `cassandra-index.csv`, `trend.svg`, `regions.json`, `criteria.json`, `methodology.json`, `weeks/<неделя>.json`, `countries/<неделя>.json`, `schema/v2/*.json` (12 схем, включая `changelog`, `digest`, `validation`, `forecast-ledger`, `countries`) и `changelog.html`; `--root <dir>` — другой корень |
| Внешняя сверка и прогнозы | `node calc/backtest.js [--write]` — сверка ряда с GPR/ACLED/CrisisWatch → `data/public/validation.json` + `validation.html` (ADR 0063; саму страницу собирает `calc/validation-page.js`: число недель/диапазон/методология берутся из `validation.json`, а не из литералов, пин — `tests/validation-page.test.js`); `node calc/ledger.js [--write]` — реестр прогнозов → `data/public/forecast-ledger.json` (ADR 0064); без `--write` — печать |
| Архив дайджеста | `node calc/digest-export.js [--week <дата>]` — печать; `--write` — `data/public/digest/<неделя>.json` + `index.json` + `digest.html` |
| Блог: статическая сборка | `node blog-build.js` — печать; `--write` — `blog/index.html`, `blog/<неделя>.html`, `blog/feed.xml`, `sitemap.xml`, `llms.txt` (ADR 0061; вход — `docs/articles/weekly/*.md` + `data/<неделя>/week.js`) |
| Статья недели (рубрика) | `node article-build.js [--write]` — конвертер ADR 0037: `docs/articles/weekly/<неделя>.md` → `data/<неделя>/article.js` (сид, вне week.js) + `data/articles.js`; без `--write` — печать и валидация (идемпотентно); парсеры чисел принимают индексы/дельты регионов ровно с одной десятичной (`NUM = '\d+(?:\.\d)?'` в article-build.js, 64.44 отклоняется; `js/article.js` хелпер `oneDecimal`, эпсилон 1e-9 — ADR 0069/0070, точность enforced) |
| Страница аудита индексов | `node indices-audit-build.js` — печать сводки; `--write` — `indices-audit.html` из `docs/articles/indices-audit-app-source.md`; числа (69/120, медиана, «6 из 12», баллы, ±5 п.п.) считаются из матрицы источника; паритет пинит `tests/indices-audit.test.js` |
| Дайджест вручную | `node calc/digest-send.js` — dry-run (печать письма); `--send` — доставка; `--reserve --week <дата> --run-id <id>` — захват канала до отправки (идемпотентность ретраев); `--preview` — черновик в чат редактора (`TELEGRAM_EDITOR_CHAT_ID`), `sent.json` не трогает |
| Пересборка справочника geo | `node data/geo/generate.js [--zip <p> \| --cities-json <p>] [--country-info <p>] [--ru-labels <p>] [--out <dir>]` — пишет `data/geo/cities.js` + `countries.js`; `--zip` берёт дамп GeoNames (сеть только здесь), `--cities-json` — экспорт-зеркало opendatasoft, когда download.geonames.org недоступен; без них берёт дамп из системного temp |
| Еженедельный автозапуск | GitHub Actions `.github/workflows/weekly-calc.yml`: cron вс 08:00 МСК + `workflow_dispatch [week]`; при готовых входе и сидах сам добивает `RECALC_WEEKS`/`latest.js`, считает, пересобирает публичный слой и дайджест (`public-export.js --write`, `digest-export.js --write`), тестирует, собирает, коммитит в master и запускает `deploy.yml`; иначе тихий skip |
| Автозапуск дайджеста | `.github/workflows/weekly-digest.yml`: cron пн 06:00 UTC + `workflow_dispatch [week]`; job `prepare` пишет выпуск/архив и шлёт `--preview` в чат редактора, job `publish` висит на environment `digest-approval` (required reviewer) и только после одобрения делает `--reserve`, коммит `sent.json`, затем `--send`; без секретов — тихий skip |
| Сайт | открыть `index.html` в браузере (работает с `file://`, подключены бандлы; медиа hero — `velsvisual-output/` рядом с `index.html`) или любой статический сервер; зависимости не нужны (Node ≥ 18, npm-пакеты не ставятся) |

`node calc/calc.js --write` требует сети: перед записью собранный снапшот гоняется
через linkcheck (ворота R03) — хотя бы один битый URL → запись отклонена, диск не тронут.
Сайт с `file://` кладёт из `data/latest.js` 15 снапшотов (по одному `document.write`
на `week.js`); рендер проверяется headless Chrome (`--headless=new --dump-dom`).

## Правовая рамка, цитирование и границы репозитория

Лицензии разделены по типу материала — одной «лицензии репозитория» здесь нет:

| Что | Файл | Условия |
|---|---|---|
| Код (`calc/`, `js/`, `tools/`, `build.js`, `.github/`, HTML-разметка, CSS) | `LICENSE` | Apache License 2.0 |
| Данные (`data/**`: снапшоты недель, публичный слой, таксономия, справочники) | `LICENSE-DATA` | CC BY 4.0 |
| Документы и тексты (`docs/**`, корневые `*.md`, текст статических страниц) | `LICENSE-DOCS` | CC BY 4.0 |
| Название «Cassandra Index», логотип `icon.svg`, домен `cassindex.ru` | `TRADEMARK.md` | лицензиями не передаются |
| Чужие материалы: GeoNames (CC BY 4.0), тексты издателей и цитаты, Cloudflare Web Analytics, FormSubmit, сторонний `package/package.json` (GSD Core, MIT) | `NOTICE` | свои условия, не лицензии проекта |

- **Атрибуция данных и текстов** обязательна: «Cassandra Index — https://cassindex.ru, лицензия CC BY 4.0», ссылка на canonical legalcode, отметка изменений. Форк называется иначе и указывает происхождение формулой «based on Cassandra Index».
- **Версия** — `VERSION`: одна строка semver, единственный источник; дублируется `version:` в `CITATION.cff`, паритет пинит `tests/citation.test.js`. Версия методологии (`PARAMS.methodology`) — не версия проекта.
- **Цитирование** — «Cassandra Index, версия, дата, URL»: версия из `VERSION`, дата релиза или дата цитируемой недели, URL https://cassindex.ru. Машинная форма — `CITATION.cff`, текстовый раздел — `how-to-read.html` (`#cite-title`).
- **Официальный источник один — cassindex.ru; форки неофициальны.** Фраза из `README.md` дословна, её пинит `tests/governance.test.js`.
- **Вклад** — под Developer Certificate of Origin 1.1: `git commit -s`, CLA нет. Каждый коммит PR подписан; проверка `tools/check-dco.js` через `.github/workflows/dco.yml` (merge-коммит нарушением не считается).
- **Уязвимости** — приватно на контакт из `SECURITY.md` (публичный issue не подходит); область, окна ответа и запрещённые действия — там же.
- **Граница репозитория**: здесь **публичное ядро** целиком; **коммерческий модуль** — отдельный приватный репозиторий, закрытое зависит от открытого, не наоборот (ADR 0057, `docs/repo-boundaries.md`). Каталогов `commercial/`, `private/`, `enterprise/` не заводить — приватность в git не выражается папкой. Термины — в `CONTEXT.md`.
- **Юридическое замечание**: правообладатель в `LICENSE` — `Mikhail Zasidkevich`, автор в
  `CITATION.cff`/`.zenodo.json` — тот же; контакт безопасности — `Zasik2008@yandex.ru`.
- **DOI**: архив Zenodo — концепт-DOI `10.5281/zenodo.23458010` (всегда последняя версия;
  версия 1.0.0 — `…58011`); DOI лежит в `CITATION.cff` (`doi`), README (бейдж) и
  `how-to-read.html`, паритет пинит `tests/citation.test.js`. GitHub-Zenodo-интеграция
  включена: пуш git-тега сам пишет архив в Zenodo под этим концепт-DOI.

**Новые корневые файлы** (не искать заново): `LICENSE`, `LICENSE-DATA`, `LICENSE-DOCS`, `NOTICE`, `TRADEMARK.md`, `VERSION`, `CITATION.cff`, `.zenodo.json`, `README.md`, `CONTRIBUTING.md`, `SECURITY.md`. Рядом: `tools/check-dco.js`, `.github/workflows/dco.yml`, `docs/repo-boundaries.md`, `docs/adr/0057-repository-boundary-public-core.md`, тесты-пины `tests/licensing.test.js`, `tests/citation.test.js`, `tests/dco.test.js`.

## Публикация

- Выкат — GitHub Actions `.github/workflows/deploy.yml` на push в `master`; публикуется
  только то, что перечислено в `cp`-строках шага «Stage site files» (сейчас: `index.html`,
  `privacy.html`, `how-to-read.html`, `changelog.html`, `digest.html`, `articles.html`
  (алиас → `blog/`), `compare*.html`, `icon.svg`, `robots.txt`, `sitemap.xml`, `llms.txt`,
  `css/`, `js/`, `data/`, `blog/`, `velsvisual-output/`) — остальное наружу не уходит.
  `velsvisual-output/` копируется отдельной строкой `cp -r velsvisual-output _site/` после
  `cp -r blog _site/`; строку `cp -r css js data _site/` не менять — её пинят регексы
  `tests/site-pages.test.js`.
- Пуш в master = автоматический выкат; коммитить только готовое к публикации, коммит и пуш — только за оркестратором (агенты-исполнители НЕ коммитят — был инцидент).
- Автопуш по расписанию — `.github/workflows/weekly-calc.yml` (cron вс 08:00 МСК + `workflow_dispatch`): ЕДИНСТВЕННОЕ исключение правила выше — коммитит от `github-actions[bot]` и пушит в master только при готовом входе и сидах, после зелёных `node --test`; деплой запускается явно (`gh workflow run deploy.yml`, т.к. push от `GITHUB_TOKEN` не триггерит другие workflow). Подготовка входа и сидов остаётся ручной (§10.1); ворот на «не публиковать» нет — если вход/сиды не готовы, неделя тихо пропускается.
- Еженедельный дайджест — `.github/workflows/weekly-digest.yml` (cron пн 06:00 UTC): job `prepare` собирает выпуск, коммитит архив и шлёт превью в `TELEGRAM_EDITOR_CHAT_ID`; job `publish` объявлен с `environment: digest-approval` и ждёт одобрения required reviewer, только после этого резервирует каналы и отправляет. Резерв до запроса и повторная отправка не меняются. Настройка environment — в репозитории (Settings → Environments), не в файле; reviewer — `susotoze13-afk`, `prevent_self_review` выключен (редактор может одобрить и свой dispatch).
- Обновление недели (ADR 0074): фрагменты коллекционеров
  `calc/input/drafts/<дата>/part-*.json` → слияние в `calc/input/<дата>.json` (один
  проход) → оверлей `calc/input/countries/<дата>.json` → сиды `data/<дата>/`
  (`drivers.js` + `region-*.js`, образец — `calc/input/drafts/seeds-2026-11-01.mjs`) →
  `node calc/prepare-week.js --write <дата>` (строго до расчёта) →
  `node calc/calc.js --write <дата>` → `calc/public-export.js --write` →
  `calc/backtest.js --write` → `calc/ledger.js --write` → `calc/digest-export.js --write`
  → `blog-build.js --write` → `node build.js` → пины (`tests/data.test.js`,
  `EXPECTED_WEEK_COUNT` в `calc/live-check.js`) → `node --test` зелёный → commit
  (push — оркестратору).
- URL: `https://cassindex.ru` (кастомный домен, зарегистрирован на Beget; DNS: 4 A-записи GitHub Pages на apex + CNAME `www` → `susotoze13-afk.github.io`). Репозиторий `susotoze13-afk/cassandra-index`, public. Старый адрес `https://susotoze13-afk.github.io/cassandra-index/` продолжает работать (GitHub редиректит на кастомный домен).

## Структура

```
index.html                главная страница; hero — нативная разметка с живыми данными
                          (h1#hero-title, .subtitle, .meta, .hero-numbers: .global-index со
                          шкалой .hero-scale + .region-card/CTA) на фоне размытого видео
                          .hero-bg (video[data-role="hero-video"] + img.hero-bg__poster,
                          без читаемого текста и меню); .hero-actions (share-btn, how-to-read)
                          и .hero-legal (дисклеймер); #region-picker — в секции #regions;
                          блок «История и источники» скрыт (секция #sources и ссылка
                          навигации удалены — пинит tests/page-structure.test.js)
privacy.html              политика приватности
how-to-read.html          «как читать индекс» (статика, без JS; tests/seo-pages.test.js)
compare.html              хаб сравнений; compare-war-monitor/acled/crisiswatch.html —
                          сравнения с внешними проектами; articles.html — алиас-редирект в blog/
changelog.html            ГЕНЕРИРУЕТСЯ calc/public-export.js --write
digest.html               ГЕНЕРИРУЕТСЯ calc/digest-export.js --write
blog/                     ГЕНЕРИРУЕТСЯ blog-build.js --write (ADR 0061): index.html (архив),
                          <неделя>.html (статический выпуск), feed.xml (RSS)
robots.txt                статика SEO; в deploy-whitelist
sitemap.xml               ГЕНЕРИРУЕТСЯ blog-build.js --write (корень + blog/ + выпуски)
llms.txt                  ГЕНЕРИРУЕТСЯ blog-build.js --write (GEO-индекс для LLM-поиска)
icon.svg                  favicon
velsvisual-output/        медиа hero: variant-A-final-motion.mp4 (1920×990, 5 с, без звука, H.264;
                          верхняя полоса с шапкой макета = дублем меню обрезана, 90 px) и
                          variant-A-final.png (постер 2560×1320, обрезка 120 px); имена не менять;
                          в _site/ — строкой cp -r velsvisual-output _site/
css/styles.css            все токены палитры и стили; блок /* ---------- Hero media ---------- */
                          (.hero-bg с mask-image + размытые .hero-bg__video/__poster,
                          стеклянные .hero .global-index/.hero .region-card, .hero-scale,
                          prefers-reduced-motion: видео скрыто, постер показан)
js/                       сайт: app (оркестрация), data (контракт снапшотов), i18n, risk,
                          region (две таксономии v1/v2 + поиск), render, sections/* (10
                          зарегистрированных секций, на странице видимых 9 — history скрыта;
                          precursor — слой Д9, ADR 0047; trust — витрина доверия, ADR 0033),
                          geo (ленивый справочник городов/стран), share, demo, ui, criteria,
                          analytics (Cloudflare Web Analytics, beacon после согласия),
                          sections/feedback (форма обратной связи), sections/hero-media
                          (политика видео hero — не секция, импортируется sections/hero.js;
                          heroMediaAllowed/initHeroMedia)
js/geo.js                 ленивая загрузка data/geo/* (ADR 0029): loadGeo(inject?) →
                          {cities,countries} (инжект <script>, кэш в памяти), resolveRegion
                          (ISO2/имя → region_v2/region_v1), resetGeoCache; поиск — единый
                          вход region.search(q, catalog)
js/region.js              REGIONS_V1 (6, легаси) / REGIONS_V2 (12, текущая, ADR 0028),
                          REGIONS = V2, regionForTaxonomy(v), detect (tz-префиксы, первый
                          матч), current/choose/isCurrent/get, consent, representative,
                          search(q, catalog?) — префиксный матч ru/en, .broad:boolean
calc/engine.js            ядро формул: скор драйвера (§4.2), короборация Д9 (§4.3),
                          глобальная агрегация §5 (шаги 1–8), инерция и Structural
                          Break Override (§5.4), региональная модель §7 (ADR 0069):
                          attributedSignals (Δ_region по драйверам, shrink_d,
                          знаменатель 0.765, эпсилон на обеих ногах, clamp ±40) +
                          attributedIndex, round1, gapless stateOf (ADR 0071), общее ядро
                          маппинга buildDriversCore, validate входов, константы
                          CRITERIA (46, D4.6 — ordinal-шкала 0/0.33/0.67/1)
calc/params.js            PARAMS — единственный источник чисел (k = 1.95,
                          methodology = '4.0'; n0 удалён — ADR 0069)
calc/week-step.js         чистый шаг недели: computeWeek (вход → buildDrivers →
                          aggregateDrivers с ctx → regionalSignals → classifyPublication),
                          taxonomyForWeek, loadSnapshotPart (vm), nextChainState;
                          calc.js реэкспортирует швы, CLI и ворота остаются в calc.js
calc/precursor.js         precursorOf(drivers) → {value:int 0..100, signalingSubgroups}
                          | null — слой Д9 без ограничителя §4.3.5, в индекс не входит
                          (ADR 0047); тесты tests/precursor.test.js
calc/forward-anchors.js   CLUSTERS (id js/risk.js + unknown) и
                          validateForwardAnchor(obj) → errors[] — схема форвардного
                          ожидания, без диска и сети (ADR 0049);
                          тесты tests/forward-anchors.test.js
calc/calc.js              CLI прогона недели; ворота ссылок и контракта перед --write;
                          validateInputSources (R55); ignoredRegionalAttribution (R01.2);
                          precursorOf → поле precursor; шов рендера снапшотов
                          renderGlobal/renderRegionFile
calc/linkcheck.js         чистый модуль проверки URL: classify(status) → ok|blocked|broken,
                          checkUrl (ретраи на 429/406/5xx, таймаут 10 c, браузерные
                          заголовки), checkSources (последовательный обход)
calc/check-sources.js     CLI перепроверки ссылок всех/перечисленных недель поверх calc.js
calc/live-check.js        CLI сверки живого сайта: тянет data/latest.js + week.js,
                          исполняет в vm, гоняет контракт js/data.js, проверяет цитаты
                          09-20/09-27; --base (дефолт https://cassindex.ru), код 1 при
                          расхождениях; тесты tests/live-check.test.js (без сети)
calc/quotes.js            цитаты источника: QUOTE_MAX_LEN/QUOTES_PER_SOURCE_MAX,
                          validateQuotes (форма: {criterion, text}, criterion из 46),
                          verifyQuotes (дословность по корпусу texts-<неделя>/<id>.txt
                          нормализацией calc/classify.js; id вне ^[A-Za-z0-9_-]+$
                          отклоняется до чтения корпуса) — ворота в writeWeek;
                          тесты tests/quotes.test.js
calc/sensitivity.js       sensitivityScore — leave-one-domain/leave-one-cluster метрика
                          (R02): max|ΔI| в п.п., поле sensitivity quality-блока снапшота
calc/country-layer.js     страновой слой (ADR 0067): `loadCountryOverlay` (оверлей
                          `calc/input/countries/<неделя>.json` → объект|null),
                          `validateCountryOverlay` (неделя/критерий/ISO2-whitelist
                          версии/дедупликация/url из источников недели → errors[]),
                          `mergeCountryAttribution` (копия criteria + `countries[]`),
                          `countrySignals`/`countryIndex` (обёртки
                          `attributedSignals(..., 'countries')`/`attributedIndex`),
                          `buildCountryRows` (`{total, published, rows}`, prevIndex:
                          страна → регион → prevGlobal; имена из `data/geo/countries.js`,
                          vm-чтение с кэшем), `renderCountryPart`, `writeCountryLayer`
                          (запись `countries.js` + пересборка `week.js` через
                          `loadWeekParts`/`renderWeekCombined`), `countryIdsFor`/
                          `regionOfCountry`; чистые швы без диска/сети — тестируются
calc/classify.js          чистый конвертер «черновик Jev v2 → штатный вход»
                          (docs/jev-classification.md §6.1, ADR 0018 доп.): ворота
                          правил 9–10, без сети и без вызова Jev; в CI не встроен;
                          тесты tests/classify.test.js
calc/calibrate.js         калибровка k на якорях: buildDrivers, runAnchor, evaluateGrid, selectK, sensitivity
calc/prepare-week.js      механика новой недели для weekly-calc: чистые швы addRecalcWeek/
                          addLatestWeek (запись RECALC_WEEKS, CI_WEEKS/CI_LATEST) и read-
                          швы readRecalcWeeks/readLatestWeeks (парсинг списков для тестов —
                          тесты недель-списков не дублируют regex: tests/weeklists-agreement.test.js)
                          + CLI [--write] <неделя>; запускается ДО calc.js --write (ревизия
                          в updateLatestRev считается по CI_WEEKS); тесты tests/prepare-week.test.js
calc/audit.js             append в data/audit.jsonl (recalc/flash, R35–R37/R16–R19)
calc/history-debt.js      долг истории источников (ADR 0040), чистый модуль: weekDebt/
                          debtReport/debtLine (критерий-недели с причиной not-collected),
                          backfillTasks (окно PARAMS.backfillWindow от недели первого
                          покрытия по PARAMS.backfillCriteria), validateRejected и
                          validateBlindReasons (warning, не ворота), enum-ы
                          BLIND_REASONS/ORIGINS/REJECT_REASONS;
                          тесты tests/history-debt.test.js
calc/backfill-report.js   CLI долга истории: сводка + чек-лист дозабора
                          [--window N] [--weeks a,b]; только чтение и печать
                          (источники собирает человек, governance §10.1);
                          тесты tests/backfill-report.test.js
calc/migrate-week-combined.js  идемпотентная разовая миграция: `data/<week>/week.js`
                          из дисковых частей той же функцией, что и calc.js --write
                          (renderWeekCombined + loadWeekParts из calc.js)
calc/public-export.js     публичный слой (PUBLIC_SCHEMA_VERSION = 2): datasetOf/
                          buildDataset/toCsv/toTrendSvg (polyline-сегменты по
                          methodology, точка без версии — «без версии»)/
                          renderChangelogPage/waterfallReasonFor (причина null-водопада,
                          печать «водопад: нет (<причина>)»)/writePublicData/
                          loadSnapshotFromDisk/loadAnalysisFromDisk;
                          вход — week.js-путь + validate из js/data.js; сайта не знает
calc/contributions.js     модельная развёртка (ADR 0062): criteriaShares/topCriteria/
                          driverBreakdown (contribution_pp, Σ = index), buildWaterfall
                          (steps + residual_pp = published delta), whatWouldChange
                          (контрфактика criterion-zeroed), analyseWeek; чистая, без диска
calc/public-contract.js   машинный контракт (ADR 0062): regionsDoc/criteriaDoc/
                          methodologyDoc/weekDoc и 12 JSON Schema draft 2020-12
                          (schemaDocs, SCHEMA_NAMES); каталог data/public/schema/v2/;
                          чистые сборщики, reference.json/ VERSION — на импорте
calc/changelog-entries.js курируемый CHANGELOG, KINDS, validateChangelog, sortedDesc
calc/backtest.js          внешняя сверка (ADR 0063): comparatorOf (note несёт и
                          insufficient-предложение, и пометку неполного месяца —
                          incompleteMonths: as_of раньше конца месяца), MAX_DISCREPANCIES
                          (число записей расхождений; пин связывает docs/api.md с кодом);
                          тесты tests/backtest.test.js
calc/ledger.js            реестр прогнозов (ADR 0064): buildLedger/writeLedger — чистые
                          швы {rootDir, weeks, loadSnapshot, anchorsDir, gitProbe},
                          дефолт anchorsDir считается от rootDir; тесты tests/ledger.test.js
calc/digest.js            текст выпуска: buildDigest(snapshot, {site, prev, chartUrl}) →
                          subject/text/html/telegram/meta; DIGEST_ITEMS = 5, DIGEST_REGIONS = 3
calc/digest-page.js       digest.html: renderDigestPage(issues), архив 12 ссылок
calc/digest-export.js     data/public/digest/<неделя>.json + index.json + digest.html
                          (merge с диском); по умолчанию только недели PARAMS.methodology
calc/digest-send.js       доставка (SENT_SCHEMA_VERSION = 2): sendTelegram/sendEmail
                          (fetchImpl — шов), sendPreview (черновик в чат редактора
                          до одобрения; sent.json не трогает), deliver,
                          reserveSent/readSent/writeSent, runDigestSend; секреты редиктятся
calc/input/<неделя>.json  входные сигналы недели: 46 критериев D1..D9 ({value, covered,
                          sources}; слепой критерий — null), R55-источники
                          (top-level, 24–159 запись/неделя), driverConfidence; покрытие
                          27–46/46; критерий может нести опциональную региональную
                          атрибуцию `regions: string[]` (§4.1.9). Поля ADR 0040:
                          `blindReasons{id: not-collected|searched-none|gate-failed}`
                          (обязательны с PARAMS.blindReasonFrom), `rejected[]`
                          (url+date+reason отбракованных), `legacy_skeleton: true` у
                          ранних недель-скелетов 08-30/09-06/09-13; у источника —
                          `origin: collected-in-week|editorial-backfill`
calc/input/drafts/        фрагменты сбора недели `<дата>/part-*.json` (ADR 0074: форма
                          {week, criteria, sources, blindReasons, driverConfidence,
                          rejected?}; входом не являются, сливаются одним проходом
                          в `calc/input/<дата>.json`), образец сидов
                          `seeds-2026-11-01.mjs`; пилот Jev: черновики
                          `<неделя>.llm-draft.json` (schema_version 2, append-only),
                          корпус текстов `texts-<неделя>/<source_id>.txt` (в `.gitignore`,
                          предоставляет человек), сырой вход пилота
                          `pilot-llm-<неделя>.json`
calc/input/anchors/       10 модельных якорных профилей §9 (rollingOrigin select/verify),
                          D4.6 добавлен к каждому как ordinal {value, covered, sources};
                          рядом — форвардные `forward-<неделя>.json` (ADR 0049; ни одного
                          пока нет, `loadAnchors` пропускает файлы без `input.anchor`)
data/regions/             source of truth таксономии: reference.json (ISO 3166-2,
                          adminCenter, taxonomies{'1.0','2.0'}, taxonomy_version '2.0')
                          + зеркало reference.js (window.CI_REGION_REF)
data/geo/                 статический справочник (ADR 0029): generate.js (генератор/CLI,
                          сеть только здесь), cities.js (window.CI_GEO_CITIES, pop ≥ 50k +
                          столицы PPLC суверенных стран + 12 админцентров, ~12 414 городов),
                          countries.js (window.CI_GEO_COUNTRIES, 252 ISO2, у каждой записи
                          capital {ru,en}|null — столица для блока регионального индекса); дамп GeoNames
                          (*.zip/*.txt) в .gitignore — коммитятся только генератор и вывод
data/<YYYY-MM-DD>/        19 недель: 08-02…08-23 — непересчитываемая демо-история
                          (methodology "1.0", целые числа), 08-30…12-06 — пересчитанные
                          published (methodology "4.0", ADR 0069; цепочка 15 недель,
                          index 51/42/43/56/47/46/56/64/68/72/69/64/66/64/61, delta
                          −10/−9/+1/+13/−9/−1/+10/+8/+4/+4/−3/−5/+2/−2/−3; q=1 у 08-30…09-20
                          и 10-18…12-06, 0.9071 у 09-27, 0.9293 у 10-04, 0.8622 у
                          10-11; precursor есть у недель ≥ гейта 10-25: 39/48/50/54/25/46/38):
                          global/regions/region-*/trend/drivers/sources (.js в window.CI_DATA)
                          + week.js (комбинированный снапшот недели из частей своей версии
                          таксономии: v1 = 11, v2 = 17 — единственный файл, который грузит
                          сайт; производная, руками не править); опциональная часть
                          `countries.js` (блок `s.countries`, ADR 0067) — presence-gated:
                          есть только у недель ≥ `PARAMS.countryLayerFrom` с валидным
                          оверлеем (10-25…12-06; у 12-06 published 31 из 152,
                          у 11-08 RU 69.1/Δ−3.3 и UA 67.8/Δ−4.6);
                          global.js несёт `regions_taxonomy` ('1.0'/'2.0'), по нему читаются части;
                          поля `coverageCriteria` и `precursor` — forward-only: на диске
                          `coverageCriteria` есть у всех 15 пересчитанных недель,
                          `precursor` — только у недель ≥ 10-25 (39/48/50/54/25/46/38),
                          раньше гейта поля нет (не бэкфиллится, ADR 0047);
                          запись региона несёт background (true = слепой регион) и signals
                          (число сигналов; у слепого 0; демо-недели поля не несут;
                          в v1-неделях слепых 2/3/3/2/2/0/1 из 6, africa покрыт во всех
                          7 v1-неделях, south-asia — в 08-30/09-06/09-27/10-04; в v2-неделях
                          10-18…12-06 покрыты все 12 регионов (ADR 0038/0076), у 12-06
                          signals 2…15;
                          индексы/дельты регионов — одна десятичная, ADR 0069)
data/latest.js            CI_WEEKS + CI_LATEST + CI_ASSET_REV (8 hex — хеш содержимого
                          всех week.js, cache-buster `?v=`: Pages отдаёт статику с
                          max-age=600; пересобирается записью недели, calc/asset-rev.js)
                          + document.write-загрузка ТОЛЬКО week.js
                          (по одному запросу на неделю вместо 11–17 частей; 19 недель)
data/analysis.js          ГЕНЕРИРУЕТСЯ public-export.js --write (ADR 0062): зеркало
                          развёртки для сайта, window.CI_ANALYSIS {weeks{<дата>:
                          {driver_breakdown, waterfall, what_would_change}}};
                          classic script (file://), секция contribution его читает
data/public/              производные (`public-export.js --write`; `validation.json` —
                          `backtest.js --write`, `forecast-ledger.json` — `ledger.js --write`):
                          index.json (все недели), latest.json, changelog.json, validation.json,
                          forecast-ledger.json, cassandra-index.csv, trend.svg; справочники
                          regions.json / criteria.json / methodology.json,
                          weeks/<неделя>.json (конверт одной недели),
                          countries/<неделя>.json (страновой слой неделей ≥ гейта, ADR 0067),
                          12 схем schema/v2/*.json (ADR 0062/0063/0064/0067;
                          PUBLIC_SCHEMA_VERSION = 2 — ADR 0069, каталог v1 удалён);
                          digest/ — <неделя>.json + index.json
                          (digest-export.js --write)
data/digest/sent.json     реестр доставки v2: {weeks[], channels{неделя:[канал]},
                          pending{неделя:{канал:runId}}}; появляется после первой отправки
data/audit.jsonl          журнал аудита пересчётов и flash-срабатываний
docs/adr/                 зафиксированные архитектурные решения (нумерация 0001–0077;
                          0028 — таксономия регионов v2; 0029 — справочник городов/стран
                          GeoNames; 0030/0031 — обработка RU-имён городов/стран в справочнике;
                          0032 — версия таксономии недели выводится из её даты, forward-only),
                          0033 — витрина доверия (секция trust) и поле coverageCriteria
                          (фаза 1) + секция ступеней levels (фаза 2, тексты автора),
                          два параллельных ряда + новые прогонов recalc-3months-publish,
                          source-selection-hardening 0019/0020, region-delta-market-criterion
                          0021 (рыночный критерий D4.6 → методология 3.0 — РЕАЛИЗОВАНО
                          прогоном regional-index-sources), 0022 (трактовки regionalSignals)
                          и 0018-jev-source-classification (доп. 2026-10-11: шов
                          calc/classify.js, схема черновика v2; 0037 — еженедельная
                          аналитическая рубрика; 0038 — дельта региона без истории
                          считается от прошлого глобального фона; полное региональное
                          покрытие недели 10-18; 0040 — история источников: причина
                          слепоты (blindReasons), реестр отбраковки (rejected[]),
                          происхождение записи (origin) и окно дозабора N = 4; база
                          данных не подключается — хранения достаточно; 0041 — цитаты
                          полем `quotes` в записи источника; 0042 — ворота дословности
                          на записи, а не на чтении; 0043 — `events[]` только у счётных
                          критериев якорей; 0044 — побочные `coverageCriteria` у 09-20
                          и 09-27 приняты; 0045 — раскрытие масштаба и детализация покрытия;
                          0046 — поле `intersection` во входе (чужой прогон: критерий
                          покрыт, но не входит в скор); 0047 — слой Precursor Risk (Д9)
                          отдельным полем, в индекс не входит; 0048 — шкала порядковая,
                          нормировка не меняется; 0049 — форвардные якоря и заморозка
                          параметров до 8 точек; 0050–0052 — публичные данные как
                          производная проекция, версия публичной схемы, статические
                          SEO-страницы; 0053–0055 — доставка письма HTTP-эндпоинтом,
                          реестр «неделя+канал» с резервом, подписка через форму;
                          0062 — публичный API-контракт и числовая развёртка «почему
                          индекс такой»: driver_breakdown/waterfall/what_would_change,
                          справочники, понедельные файлы, JSON Schema; веса и пороги
                          раскрыты для API, UI-граница ADR 0045 сохранена; 0063 — внешняя
                          сверка ряда с GPR/ACLED/CrisisWatch (`validation.json`,
                          `validation.html`); 0064 — реестр прогнозов из форвардных якорей
                          (`forecast-ledger.json`); 0065 — региональные гипотетики §7:
                          порог покрытия (эпсилон, forward-only с недели 10-25));
                          0066 — трактовка `verified:null` в forecast-ledger: pending +
                          actualIndex null = неделя не опубликована, иначе git-история
                          недели недоступна (ADR 0064 доп., без нового поля);
                          0067 — страновой слой: формула §7
                          размерностно-нейтральна (`attributedSignals`/`attributedIndex`),
                          оверлей `calc/input/countries/<неделя>.json`, гейт
                          `countryLayerFrom`, наследование prevIndex (страна → регион →
                          prevGlobal), presence-gated часть `countries.js`, публичный файл
                          `data/public/countries/<неделя>.json` вместо нового поля,
                          бэкфилл запрещён; 0068 — инвариант «регион ⊇ страна»
                          (атрибуция региона расширяется регионами его стран);
                          **0069 — реализовано (методология 4.0)**: региональное
                          отклонение §7 по драйверам (Σ w_d·shrink_d·(s_d^reg − s_d^glob)
                          / Σ w_d, константный знаменатель 0.765, эпсилон ADR 0065
                          на обеих ногах), снятие объёмного сжатия `n0`, дробная
                          точность (1 знак) у регионов и стран + `PUBLIC_SCHEMA_VERSION`
                          2 (`schema/v2/`), поле `signals` у региона, сортировка секции
                          регионов по индексу; цепочка 08-30…11-01 (10 недель)
                          пересчитана, глобальный ряд не изменился (сейчас цепочка
                          4.0 длиннее — 08-30…12-06, 15 недель); таблица прототипа
                          в ADR — эскиз, фактическое распределение 11-01 — 71.3…72.9
                          (статус ADR — реализовано); 0070 — переиздание недели обновляет структурированный
                          выпуск (`article-build.js`/`js/article.js` принимают дробные
                          числа; статья 10-18 переиздана под 4.0, выпуски 10-25/11-01
                          остались 3.0); 0071 — состояние региона по верхней границе
                          интервала (gapless `stateOf`: `index <= s.max`); 0072 —
                          региональное отклонение остаётся внутренней величиной:
                          `deltaRegion` не публикуется наружу (сторож
                          `tests/regional-deviation.test.js` сканирует
                          `.json/.csv/.svg` в `data/public/`); 0073 — окно недели =
                          7 календарных дней W−6…W (прежнее «W−7…W» в документации —
                          ошибочная формулировка, окна не переписываются); 0074 — вход
                          недели собирается фрагментами и сливается одним проходом;
                          0075 — основание атрибуции читается из источника, иначе
                          атрибуции нет; 0076 — слепых регионов нет (планка), цель —
                          2 сигнала, реестр `docs/source-proposals/<неделя>-regional-coverage.md`;
                          0077 — собранная история не бэкфиллится
docs/api.md               публичный контракт всего `data/public/**` (ADR 0062–0064):
                          эндпоинты, поля, версии, лицензия, примеры, смысл residual_pp;
                          каждый публичный JSON обязан иметь строку здесь и схему
docs/architecture.md      поток данных расчёта и сайта, границы модулей, конвенции;
                          источник для агента, впервые открывшего репозиторий
docs/jev-classification.md  логика классификации источников Jev-ом по критериям
                          D1…D9 (текст документа ещё говорит «45» — под 46 и 4.0 не
                          обновлён):
                          роли (Jev → редактор → код), правила (окно, цитата,
                          events[], дедупликация, Д9-кластеры, carryover Д2),
                          ворота без поблажек, механический шов §6.1, статус пилота
                          (версия 0.2, форвардный; критерии ±2 / ≥50 % — §7)
docs/llm-pilot-journal.md аудиторский след пилота машинной разметки (ретро-прогоны
                          09-27/09-20, критерии успеха, решение о форвард-пилоте)
docs/calibration-journal.md  аудиторский след калибровки k (2026-09-21; доп. 2026-10-11 —
                          ввод D4.6, methodology 3.0, k = 1.95 подтверждён; 2026-10-18 —
                          «Интервальность шкалы» (10 якорей, ADR 0048) и «Форвардный
                          журнал» (ADR 0049, таблица пуста); прогон 4 (2026-11-04) —
                          методология 4.0, ADR 0069: параметры не калибровались,
                          пересчёт 10 недель, факт 11-01 = 71.3…72.9)
docs/metrics-journal.md   аудиторский след продуктовых метрик ADR 0033 (доля share-переходов,
                          брендовые запросы, регулярность визита): baseline-таблица (заполняет
                          владелец вручную из Cloudflare Web Analytics) + правила ведения
                          (срез раз в неделю, дельта от baseline, окно 12 недель)
docs/articles/            черновики статей для внешних площадок и пакеты публикаций:
                          habr-idea-d.md (источник + рабочие заметки) → habr-post-final.md
                          (тело без заметок, doc-ссылки на GitHub) + habr-publish-package.md
                          (поля редактора Habr, карта картинок, чек-лист); то же для vc-*
                          и pikabu-*; скриншоты — docs/articles/img/. Сама публикация — вручную (внешнее действие)
docs/preproduction-decisions.md  сверху только нерешённые вопросы (P2 O1–O9),
                          всё решённое — в архиве «Решено» (v1.2); O7–O9 — отложенные
                          тикеты ADR 0033 (инфошум/действия → 3.1, RSS, форвард-пилот Jev)
tests/*.test.js           92 файла, node --test (1016 passed)
build.js                  CommonJS-сборщик ESM js/** → classic scripts js/bundle*.js
design/cassandra-index.pen макет pen.dev (текстовый JSON), читается tests/pen.test.js
```

## Ключевые файлы

- `calc/engine.js` — чистые функции методологии: `driverScore`, `d8Strength`, `aggregateD9`,
  `aggregateDrivers` (→ `{index, state, delta, internal, q, parts, structuralBreak}`),
  `applyInertia`, `detectStructuralBreak`, `detectFlashTriggers`, `regionalIndex`, `stateOf`
  (gapless: `index <= s.max` — дробный индекс не проваливается в null, ADR 0071),
  `round1`, константы `CRITERIA` (46, D4.6 — Д4/esc/ordinal), `D9_SUBGROUPS` (8), `validate(input) -> errors[]`. Плюс
  `buildDriversCore(criteriaIn, confidenceLevels, params)` — общее ядро маппинга критериев →
  драйверы (делегируют calibrate.js и calc.js) и `regionalSignals(criteria, regionIds, params)`
  — агрегация региональной атрибуции критериев (`regions: string[]` из набора версии,
  whitelist — третий аргумент `validate(input, params, regionIds)`; дефолт — текущая
  двенадцатка) в
  сигналы региона для regionalIndex (ветка nReg>0); трактовки §7 — docs/adr/0022,
  `PARAMS.regionEstructDefault = 0.5` (открытый плейсхолдер, ADR 0069). Округление только
  на выходе (глобал — целый `roundHalfUp`, регион/страна — `round1`); внутренние float
  текут в инерцию следующей недели.
  Страновой слой (ADR 0067) — размерностно-нейтральное ядро: `attributedSignals
  (criteria, ids, params, week, attr = 'regions'|'countries')` (бывшая regionalSignals)
  и `attributedIndex(global, unit, params)` (бывшая regionalIndex, формула §7 целиком);
  `regionalSignals`/`regionalIndex` — тонкие обёртки; `attributedSignals` отдаёт
  `deltaRegion` (мера §7 по ADR 0069), `attributedIndex` — `{index, delta, state,
  internal, background, mirrored}`. Пин: на неделях до 4.0 выходы регионов были
  байт-в-байт прежними; 4.0 меняет региональный слой целенаправленно (ADR 0069).
- `calc/country-layer.js` — владелец странового слоя (ADR 0067): `loadCountryOverlay
  (week)` → объект|null, `validateCountryOverlay(overlay, weekInput, ref)` → errors[]
  (неделя совпадает; критерий известен и covered; дедуп id внутри `countries[]`;
  ISO2 ∈ whitelist версии — union стран регионов таксономии из `data/regions/reference.json`;
  `basis` непустая; каждый `sources[]` — url из источников недели),
  `mergeCountryAttribution(weekInput, overlay)` → копия criteria с `countries[]`
  (вход не мутируется), `expandRegionAttribution(criteria, ref, taxonomy)` → копия
  criteria с расширенными `regions[]` (инвариант «регион ⊇ страна», ADR 0068; вход не
  мутируется), `loadValidatedCountryOverlay(week, weekInput)` → `{overlay, ref}` |
  `{errors}` | null (один раз прочитанный/валидированный оверлей — общий для регионов
  и строк стран), `countrySignals`/`countryIndex` (обёртки attributed* с
  attr='countries'), `buildCountryRows(week, globalOut, weekInput, overlay, prevSnapshot,
  ref, params)` → `{total, published, rows}` (строка: `{index, delta, background, region,
  signals, name:{ru,en}}`; имена — единый источник `data/geo/countries.js`, vm-чтение
  с кэшем; prevIndex страны: страна → регион → prevGlobal),
  `countryIdsFor(taxonomy, ref)`/`regionOfCountry(iso, taxonomy, ref)`,
  `countryAttributionWarnings(overlay, weekInput)` → строки предупреждений о записях
  с < 2 кластерами источников на страну (ADR 0067 п. 8; предупреждение, не ворота),
  `renderCountryPart(week, rows)` → текст части, `writeCountryLayer(week, rows, root)`
  — запись `countries.js` + пересборка `week.js` через `loadWeekParts`/`renderWeekCombined`
  (глобальные/региональные части не трогает; частей нет → throw).
  Диск — только в loadCountryOverlay/writeCountryLayer, остальное чисто.
- `calc/params.js` — `PARAMS` + `list()` (глубокая копия). Все числа здесь; engine
  только подставляет их как дефолты. k = 1.95 — калиброван на якорях (журнал);
  `PARAMS.methodology = '4.0'` — единственный источник версии перевыпуска
  (renderGlobal берёт её отсюда; `published` — защищённое поле из прежнего снапшота).
  ADR 0069: `n0` удалён (поля нет), веса/`regionClamp`/`gamma`/`kappa`/
  `regionShockDelta`/`regionEstructDefault` не менялись.
  ADR 0040: `blindReasonFrom` (`2026-10-25` — с этой недели причина слепоты
  обязательна), `backfillWindow` (4) и `backfillCriteria` (39 id: esc ∪
  Д1/Д3/Д5/Д6/Д7) — процедура дозабора при смене методологии; паритет списка
  с правилом пинит `tests/history-debt.test.js`.
  ADR 0065: `regionHypothesisThreshold` (1e-9) — в региональном отклонении §7
  драйвер покрыт при ≥1 покрытом критерии, и `regionHypothesisFrom`
  (`2026-08-30` — первая пересчитанная неделя цепочки; история 08-30…12-06
  пересчитана, демо-недели 1.0 не трогались); читает
  `engine.regionalHypothesisParams`, эпсилон применяется к обеим ногам Δ_region. ADR 0047: `precursorFrom` (`2026-10-25`) —
  гейт записи слоя Д9 в снапшот; пересчёт истории слой не бэкфиллит.
  ADR 0067: `countryLayerFrom` (`2026-10-25`) — гейт странового слоя: часть
  `countries.js` пишется только для недель ≥ даты И при валидном оверлее
  `calc/input/countries/<неделя>.json`; недели раньше — поведение прежнее.
- `calc/calibrate.js` — калибровка k на якорях: `buildDrivers(input, params)` — тонкая
  обёртка над общим ядром `engine.buildDriversCore` (используют и calibrate, и calc.js;
  маппинг в calibrate.js не дублируется). `loadAnchors(dir)` пропускает `*.json` без
  объекта `input.anchor` — поэтому форвардные файлы в том же каталоге не ломают грид.
- `calc/week-step.js` — шаг недели цепочки: `computeWeek(input, state, params)` →
  `{week, drivers, ctx, global, classification, regions, sbLeft, sbReason}`;
  `taxonomyForWeek`, `loadSnapshotPart` (vm, без DOM), `classifyPublication`,
  `nextChainState`. calc.js реэкспортирует эти швы (тесты импортируют из calc.js).
- `calc/prepare-week.js` — списки недель для автопубликации: `addRecalcWeek`/
  `addLatestWeek` (RECALC_WEEKS, CI_WEEKS/CI_LATEST), read-швы `readRecalcWeeks`/
  `readLatestWeeks` и CLI `node calc/prepare-week.js [--write] <неделя>`. Работает
  ДО `calc.js --write`: ревизия в `updateLatestRev` считается только по неделям из
  `CI_WEEKS`.
- `calc/precursor.js` — `precursorOf(drivers)` → `{value, signalingSubgroups}|null`:
  берёт драйвер Д9, `value = clamp(Math.round(score*100), 0, 100)`; ограничитель §4.3.5
  не применяется, `U`/`q`/инерция не трогаются. `runWeek` кладёт результат рядом с
  `sensitivity`; `writeWeek` — в `meta` и `full`; `renderGlobal` пишет `s.precursor`
  только при заданном поле.
- `calc/forward-anchors.js` — `CLUSTERS` (id `SCALE` из js/risk.js + `unknown`; паритет
  пинит тест) и `validateForwardAnchor(obj) → errors[]` (week — календарная дата,
  expectedCluster из CLUSTERS, rationale/author непустые, committedAt — ISO,
  sources[{url}]); диска и сети нет; `unknown` — законная запись, причина в `rationale`.
- `calc/linkcheck.js` — чистый модуль: `classify` (2xx/3xx → ok; 401/403/406/null → blocked;
  404/410/прочее → broken), `checkUrl` (fetchImpl прокидывается снаружи — шов тестов,
  ретраи 2 попытки с паузой 1 c, AbortController на 10 c, браузерный User-Agent),
  `checkSources(items: {url, where})` → `{checked, ok, broken, blocked}`; ворота падают
  только по broken, blocked — предупреждение. Проверка последовательная — не долбить сайты.
- `calc/calc.js` — цепочка RECALC_WEEKS = ['2026-08-30','2026-09-06','2026-09-13','2026-09-20','2026-09-27','2026-10-04','2026-10-11','2026-10-18','2026-10-25','2026-11-01','2026-11-08','2026-11-15','2026-11-22','2026-11-29','2026-12-06'] (15 недель), старт
  от опубликованного PREV_WEEK = '2026-08-23'; набор регионов недели — по версии:
  `taxonomyForWeek(week)` ('2.0' от `PARAMS.taxonomyV2From`, иначе '1.0'), whitelist входа
  `regionIdsFor(taxonomyForWeek(week))`; runWeek зовёт `computeWeek` из week-step.js
  (маппинг → драйверы → агрегация → регионы → классификация) и добавляет
  `sensitivity`, `precursor`, `intersections`, `debt`; региональные сигналы:
  `regionalSignals(input.criteria, regionIds, PARAMS)` → регион с сигналами считается
  по ним (nReg>0, background:false), без — слепой веткой (background:true); переиспользуемые швы: `loadSnapshotPart`
  (чтение .js-снапшотов через vm, без DOM), `collectSourceItems` (дедуп URL из top-level
  sources/drivers/regions), `classifyPublication` (R11–R15), `nextChainState`,
  `validateInputSources` (строгая схема R55, cluster_id по whitelist PARAMS.clusters),
  `ignoredRegionalAttribution` (R01.2 — сортированные id Д2/Д4/Д9-кроме-D9.3 с непустой
  `regions[]`; поле `ignoredAttribution` в выводе runWeek, предупреждение об игноре ADR 0022),
  история источников (ADR 0040): `runWeek` кладёт в результат `debt: weekDebt(week, input)`
  и `schemaWarnings` (`validateBlindReasons` + `validateRejected`), `printWeek` печатает
  строку «долг истории: N критерий-недель …» и эти предупреждения — всё warning, запись
  не блокируется;
  `renderGlobal` (through = дата недели — конвенция таска 05, тест tests/through.test.js;
  пишет `s.regions_taxonomy` недели и, при заданном `meta.coverageCriteria`,
  `s.coverageCriteria = {covered, total}` — покрытие критериев недели R05/R06, ADR 0033;
  `writeWeek` кладёт его в meta из `res.coverage.criteria/totalCriteria`),
  `renderRegions`/`renderRegionFile` (числа пересчёта + флаг background + drivers/confidence из прежнего файла);
  комбинированный снапшот: `weekPartFiles(taxonomy)` (v1 = 11 / v2 = 17 частей,
  `regions` до `region-*`), `WEEK_PART_FILES = weekPartFiles('1.0')` (обратная совместимость),
  `loadWeekParts(week)` — сначала `global.js`, из него `regions_taxonomy` → части своего
  набора (vm), `loadWeekParts` подхватывает опциональную часть `countries.js` по
  наличию (presence-gated, только v2 сверх полного набора, ADR 0067);
  `renderWeekCombined(week, parts)` (чистый шов — единый IIFE
  в `window.CI_DATA.snapshots[week]`; версия из `regions_taxonomy`, рассинхрон набора и
  версии → явная ошибка, не даунгрейд; после сборки переносит `signals` из части
  `regions` в записи итоговых `region-*` — сами части поля не несут, ADR 0069;
  демо-недели 1.0 без `signals` не трогаются), `countryLayerForWeek(week, input, g, prevWeek)`
  → null | {errors} | {rows} — шов решения «считать ли страновой слой недели»;
  writeWeek — `--write` пишет week.js после частей
  (для недель ≥ `PARAMS.countryLayerFrom` с валидным оверлеем
  `writeCountryLayer(week, res.countries.rows)`
  дописывает `countries.js` и пересобирает `week.js`, иначе «оверлей отклонён: …»;
  `runWeek` печатает «страны: опубликовано M из N (ISO, …)»)
- `calc/check-sources.js` — CLI поверх `loadSnapshotPart`/`collectSourceItems`/`checkSources`;
  построчный отчёт ок/БИТАЯ/ЗАБЛОКИРОВАНА по каждому URL, итог, код 1 при битых.
- `calc/quotes.js` — цитаты источников (ADR 0041/0042): `validateQuotes(sources, criteriaIds)`
  (форма `{criterion, text}`, criterion из 46, лимит 1200 символов и 12 цитат на источник),
  `verifyQuotes(sources, corpusDir, opts)` (дословность через `quoteFound` из classify.js;
  ошибки называют id источника и критерий). Ворота — в `writeWeek` до linkcheck: неделя
  с непроверяемой цитатой не пишется; `--write` читает корпус `calc/input/drafts/texts-<неделя>/`
  (в `.gitignore`), поэтому чтение недели без корпуса работает. Поле опциональное:
  в `data/` оно есть у 09-20 (8 источников) и 09-27 (6 источников, 7 цитат).
- `calc/live-check.js` — сверка живого сайта: `checkSite({base, fetchImpl})` → отчёт,
  `node calc/live-check.js [--base …]` (19 недель, контракт, цитаты 09-20/09-27, exit 1 при
  расхождениях); скачанный JS исполняется в `vm` — доверять только своему домену (report).
- `calc/sensitivity.js` — `sensitivityScore(input, ctx, params)` → число|null: пересчёт
  `aggregateDrivers` при исключении каждого домена и каждого кластера источников,
  `max|ΔI|` по internal (одно десятичное); `SENSITIVITY_THRESHOLD = PARAMS.sensitivityThreshold`.
- `calc/source-discovery.js` — инструмент витрины кандидатов (editorial-source-discovery): поиск/предложение источников по слепым критериям недели, ворота URL и независимости кластеров; формирует непубликуемое предложение `data/discovery/<неделя>.json`, не меняет `calc/input/<неделя>.json` и не вызывает пересчёта. Реестр атрибуции недели (ADR 0076) — `docs/source-proposals/<неделя>-regional-coverage.md`, пишется вручную.
- `calc/classify.js` — чистый конвертер «черновик Jev v2 → штатный вход»
  (docs/jev-classification.md §6.1, ADR 0018 доп. 2026-10-11): шов `normalizeText`
  (пробелы/дефисы/кавычки → канон), `quoteFound` (дословность цитаты — ворот
  правила 9), `validateDraft` (схема v2: kind-дисциплина, дубль пары
  (criterion,source), cluster из whitelist, events из {0.2,0.5,1.0,2.0}),
  `reviewQueue` (неразрешённые review.flag/carryover — ворот правила 10),
  `toInput(draft, r55Sources, corpusDir) → {input, report, errors}` (input:null
  при любых ошибках; merge по критерию: events concat, value = max; not_found →
  criteria[id]=null; events[] не сворачивается в value — нормирует движок;
  источники критерия — из R55-записей, date = event_date || publication_date),
  `loadDraft` + CLI `node calc/classify.js <draft> [--corpus <dir>] [--sources
  <r55.json>] [--out <path>]` (корпус — `<corpusDir>/<source_id>.txt`, дефолт
  `calc/input/drafts/texts-<week>/`; R55 — из `calc/input/<week>.json`; exit 0/1).
  Jev (внешний MCP) не вызывается, сети нет, в CI не встроен; штатные ворота
  публикации (linkcheck/validate/validateInputSources) не повторяются — сырой
  вход проходит их в calc.js как любой ручной.
- `js/data.js` — контракт снапшотов: таксономии регионов `REGION_TAXONOMIES{'1.0','2.0'}`,
  `regionIdsFor(taxonomy='1.0')` (неизвестная/отсутствующая версия → v1), `CURRENT_TAXONOMY
  = '2.0'`, `TAXONOMY_V2_FROM = '2026-10-18'`, `REGION_IDS` = текущая двенадцатка (движок
  берёт как дефолт); `validate` (published/through/methodology, dataState из DATA_STATES,
  global:null только при insufficient/unavailable, regions — ровно `regionIdsFor(snapshot.
  regions_taxonomy ?? '1.0')` и строка версии обязана быть '1.0'|'2.0',
  опциональный `regions.<id>.background: boolean` — absent=false, true = слепой
  регион (индекс отражает глобальный фон), trend ровно 12 точек (value:null только с
  methodology), ровно 3 драйвера,
  источники по isSource), `validateQuality` (q/nullWeight/confidence/coverage/preview/
  recalc, опциональные `coverageCriteria: {covered:int≥0, total:int>0, covered≤total}`
  (покрытых критериев из 46, ADR 0033) и `precursor: {value:int 0..100,
  signalingSubgroups:int 0..8}` (ADR 0047; отсутствие валидно, битая форма — ошибка);
  опциональный блок `countries` (ADR 0067) валидирует `validateCountries(snapshot)`
  → {ok, errors}: `rows` — объект `/^[A-Z]{2}$/`, `index 0..100`, `delta` число,
  `background` boolean, `region` — id региона версии, `signals` int ≥ 0, `name {ru,en}`,
  `published ≤ total`; отсутствие блока валидно (все недели до гейта);
  старые недели без обоих полей валидны, неделя
  insufficient обязана нести полный пакет непубликации); `PRECURSOR_SUBGROUPS = 8` —
  единственный источник числа подгрупп для сайта (паритет с `engine.D9_SUBGROUPS`
  пинит tests/precursor-ui.test.js);
  `week/latest/listWeeks`; битый снапшот → `unavailable` + событие.
- `js/region.js` — реестр двух таксономий: `REGIONS_V1` (6 легаси-регионов) и `REGIONS_V2`
  (12 текущих), `REGIONS = REGIONS_V2`, `regionForTaxonomy(version)` ('2.0' → V2, иначе V1);
  `detect(tz)` (IANA-префиксы, первый матч, порядок массива важен), `current/choose/isCurrent`
  (значение вне V2 игнорируется — 'europe' при выборе забывается, не ре-бакетится),
  `get(id)` ищет в обоих наборах, `consent` (opt-in, denied 30 дней), `representative`
  (лестница уверенности); `search(q, catalog?)` — единый вход поиска (без каталога —
  встроенный `CITIES`, с каталогом — префиксный матч ru/en по городам/странам/регионам,
  >20 совпадений → топ-20 + `.broad:boolean`, `geoSearch` не существует).
- `js/geo.js` — ленивый справочник (ADR 0029): `loadGeo(inject?)` → Promise `{cities,
  countries}`, инжектит `data/geo/cities.js`+`countries.js` `<script>`-тегами (шов `inject`
  для тестов), кэш в памяти; `resolveRegion(countryOrCity, catalog)` (ISO2/имя/объект-город
  → `{country, region_v2, region_v1, name}|null`, страна вне разбиения → region_*:null);
  `resetGeoCache()`. Поиск здесь не дублируется — `region.search(q, catalog)`.
- `data/geo/generate.js` — генератор справочника (ADR 0029, сеть только здесь): CLI
  `node data/geo/generate.js [--zip <p> | --cities-json <p>] [--country-info <p>]
  [--ru-labels <p>] [--out <dir>]` (`--zip` и `--cities-json` взаимоисключающи;
  `--cities-json` — экспорт-зеркало opendatasoft, когда download.geonames.org
  недоступен, записи конвертируются в TSV-разметку дампа швом `citiesJsonToLines`;
  `--ru-labels` — JSON {geonameid: RU-имя} из Wikidata, шов `ruLabelsToMap`);
  экспорт-швы
  `unzipFirstEntry`, `pickRuAlternate`, `parseCityLine`, `parseCountryInfo`, `buildRegionMaps`,
  `buildOutput`, `COUNTRY_RU` (курируемая ISO2→RU), `SOVEREIGN_ISO` (195 суверенных),
  `CAPITAL_OVERRIDES` (4 фактические столицы без суверенной PPLC: HK/MO/TW/EH;
  для IL/PS capital = null — город-столица политический выбор, UI показывает страну);
  столица = feature code PPLC суверенной страны (`capital` записи страны в
  `countries.js`, RU-имя тем же приоритетом, что у города); фильтр pop ≥ 50k. RU-имя города:
  `ref.adminRu` (админцентры) → `ref.ruLabels` (Wikidata) → `pickRuAlternate`
  (кириллический кандидат с минимальным Левенштейном между его транслитерацией
  и asciiname — иначе попадают исторические/меньшинственные имена вроде
  «Молотов»/«Виль Сибиркар»). Пишет `cities.js`
  (~12 414) и `countries.js` (252 ISO2). Дамп GeoNames в .gitignore.
- `js/sections/regions.js` (секция «Что это значит для моего региона?») — `rankedRegions
  (snapshot)` берёт набор `region.regionForTaxonomy(snapshot.regions_taxonomy)` (6/12 строк),
  сортировка по индексу; `render` пиннит личный регион классом `.region-row--pinned`, слепой
  регион — пометкой `region.background` вместо Δ. Страновой под-блок «По странам»
  (ADR 0067): чистый шов `countryRows(snapshot)` → `[{iso, index, delta, background,
  region, name}]` | null (null без блока); строка — имя страны, индекс, Δ (для
  background — пометка `country.background`), сортировка по |Δ|, ключи i18n `country.*`.
  Выбор региона (перенесён из hero 2026-12-20): `personalChooseView(state)` →
  `{mode:'card'|'cta', id, reg, data}`; над списком — `.region-choose` (CTA
  `[data-role="region-cta"]` или карточка личного региона `[data-role="region-change"]`),
  хост пикера `#region-picker[data-role="region-picker"]` — в секции `#regions` вне
  `[data-section]` (переживает перерендер списка); чипы/поиск (`region.search` + ленивый
  `loadGeo`)/геолокация/«запомнить»/consent-toast (`region.consent`), выбор шлёт
  `ci:regionchange` (app.js: `region.choose`, `renderApp`, announce). Выбранное место
  (город/столица) — `js/place.js` (`getChosenPlace`/`setChosenPlace`), общий для regions и hero.
- `js/sections/hero.js` — чистые швы `isBackgroundRegion(rdata)` (true только при
  `background === true`) — импортируется в js/sections/regions.js, `refineRegionFromCoords
  (lat,lon)` (грубые bounding-box → v2-id, порядок боксов = приоритет, вне — null),
  `formatDelta`, `deltaArrow`, `displayedPlace` (тесты tests/hero.test.js); плюс `render`:
  живые данные недели (глобальный индекс, статус, дельта, даты, шкала `.hero-scale`,
  карточка региона или CTA, preliminary-note, history-banner), `initHeroMedia(root)` и
  `maybeShowBanner({ lang, regionAnswered: region.consent.status().status !== null })`.
  Кнопки региона в hero (`region-cta`/`region-change`) скроллят к `#regions` и открывают
  пикер её кнопкой. Дублирующего текста/меню из видео в hero нет — видео только размытый фон.
- `js/place.js` — сессионное выбранное место (`getChosenPlace`/`setChosenPlace`), общее
  для regions (пикер) и hero (`displayedPlace`), без DOM.
- `js/sections/hero-media.js` — политика фонового видео hero: `heroMediaAllowed(reducedMotion)`
  → boolean (false только при `reducedMotion === true`), `initHeroMedia(root)` → void
  (идемпотентна по `root.dataset.heroMediaBound`, ищет `[data-role="hero-video"]`, слушает
  `matchMedia('(prefers-reduced-motion: reduce)')`, при разрешении `video.play().catch(() => {})`,
  иначе `video.pause()`; guard на отсутствие document/window, без innerHTML). Стили — блок
  `/* ---------- Hero media ---------- */` в `css/styles.css`: `.hero-bg` (absolute, 100vw,
  mask-image), `.hero-bg__video`/`.hero-bg__poster` (размытие `blur(46px)`, opacity .6),
  стеклянные `.hero .global-index`/`.hero .region-card`, `.hero-scale`; при reduce видео
  скрыто и показан постер. Тесты: `tests/hero-media.test.js`.
- `js/criteria.js` — статический `CRITERIA_LIST` (46 критериев: id, драйвер, RU/EN название
  и описание; порядок = Object.keys(engine.CRITERIA), паритет пинит tests/methodology-criteria.test.js).
- `js/sections/history.js` — модуль скрытой секции «История и источники»: регистрация 'history'
  в js/render.js сохранена, но хоста `[data-section="history"]` в index.html нет — render()
  при пустом DOM обновляет только футер «Следующая публикация» (`[data-role="footer-next"]`,
  §9 R62.1). Чистые швы: `nextPublication`, `publicationLabel`, `methodologyNote`,
  `regionalGridNote(lang, viewed, current)` ('' при совпадении версий таксономии, иначе
  заметка с датой `TAXONOMY_V2_FROM`), `DEMO_REVIEWS`, `reviewFor`. В футере — строка
  атрибуции GeoNames (`footer.geo`, «© GeoNames, CC BY 4.0», ADR 0029). Тесты модуля
  (tests/history.test.js) сохранены.
- `js/sections/precursor.js` — секция «Косвенные предвестники (Д9)» (ADR 0047): чистый
  шов `precursorFacts(snapshot)` → `{value, signaling, total}|null` (null без `global`,
  без поля, при битой форме или `dataState !== 'published'`), `showsNoSignals(facts)` —
  пометка «сигналов нет» только при `value === 0 && signaling === 0`;
  `PRECURSOR_SUBGROUPS` реэкспортируется из js/data.js. `render` пишет в хост
  `[data-section="precursor"]`, скрывает секцию `.precursor-section` при null; тексты —
  `precursor.*`, абзац про шкалу — `method.scale.*`. Стили `.precursor-*` — без `--state-*`.
  Тесты: tests/precursor-ui.test.js.
- `js/sections/trust.js` — секция «Витрина доверия» (ADR 0033, регистрируется в
  js/render.js как 'trust' под precursor; хост `<div class="section-body"
  data-section="trust">` в `<section class="section trust-section">`): компактная
  строка-факт «46 критериев · N источников · M независимых кластеров · S слепой регион ·
  методология X.Y», клик раскрывает детали (распределение по кластерам, доля
  `state_affiliated`, «не покрыто N критериев», строка чувствительности). Чистый шов
  `trustFacts(snapshot)` → объект|null (null без снапшота/глобального индекса); критерии —
  из статического js/criteria.js, источники/кластеры/слепые регионы (`background === true`
  по набору `regionForTaxonomy`) /методология/`coverageCriteria`/`sensitivity` — из
  снапшота; `factsLine(lang, facts)` (5 фактов, порядок ADR), `showSensitivity(s)` и
  константа `TRUST_SENSITIVITY_THRESHOLD = 5` (= `PARAMS.sensitivityThreshold`, сайт calc/
  не читает). Ключи i18n `trust.*` (в т.ч. `trust.cluster.A-mainstream`…`F-financial`).
  Стили — `.trust-section`/`.trust-row`/`.trust-details-*` в css/styles.css. Тесты:
  tests/trust.test.js.
- `js/sections/contribution.js` — секция «Почему индекс изменился» (ADR 0062,
  регистрируется в js/render.js как 'contribution' после trust): водопад
  «прошлая неделя → вклады девяти драйверов → эта неделя» + остаток механики,
  раскрывающаяся таблица «Из чего сложился индекс» (вклад в п.п., top-3 критерия
  с названиями) и блок «Что бы изменило оценку» (пороги состояний, до трёх
  критериев). Источник — `window.CI_ANALYSIS` из `data/analysis.js` (сайт не
  грузит `data/public/*`). Чистые швы: `analysisFor(store, week)`,
  `waterfallRows`, `levelRows`, `whatRows`, `barWidth`, `formatPp`, `driverLabel`;
  нет записи недели — секция скрыта, а не нули. Ключи i18n `contribution.*`,
  стили `.contribution-*`. Тесты: tests/contribution-ui.test.js.
- `js/sections/methodology.js` — секция «Методология»: статический контент из i18n + полный
  список 46 критериев; шов `criteriaModel(lang) → [{driver, title, items}]` (9 групп),
  рендер `<details>/<summary>`, ключи i18n `method.criteria.*`.
- `js/sections/feedback.js` — секция «Обратная связь» (10-я, зарегистрирована в js/render.js):
  форма шлёт POST JSON на FormSubmit (`formsubmit.co/ajax/Zasik2008@yandex.ru` — внешний
  сервис, бэкенда у сайта нет). Антиспам чистыми швами: `honeypotCheck` (3 скрытых поля),
  `timingCheck`/`timingToken` (мин. 2 c + подпись по соли модуля), `rateLimit` (бэкофф
  30→120→300 c, состояние в памяти модуля), `originAllowed` (whitelist доменов, null для
  file://). Все ловушки дают боту фейковый «Отправлено» без fetch. Константы модуля:
  FEEDBACK_TOPICS, MIN/MAX_MESSAGE (5/4000), TIMING_MIN_MS, RATE_LIMIT_STEPS_MS,
  HONEYPOT_FIELDS, ENDPOINT, ALLOWED_ORIGINS. Тесты: tests/feedback.test.js (17).
- `build.js` — свой мини-бандлер: топосорт, namespace `window.CI`, входы js/app.js+js/share.js
  и js/i18n.js+js/ui.js; неподдержанные формы import/export — ошибка сборки.
- `calc/public-export.js` — публичный слой теперь несёт лицензионный конверт CC BY 4.0
  (объект `LICENSE`: name/url/attribution/note) в `data/public/*`; с ADR 0062 там же
  справочники, понедельные файлы и JSON Schema, а `buildDataset` принимает третий шов
  `analyzeWeek(week, snapshot, prevSnapshot, prevWeek)` для развёртки драйверов.
- `calc/contributions.js` + `calc/public-contract.js` — API-контракт: `contribution_pp`
  (Σ = index), top-3 критерия драйвера, водопад с `residual_pp`, контрфактика
  `criterion-zeroed`; схемы не дублируют неделю (`index`/`latest` ссылаются на
  `week.schema.json#/$defs/week`).
- `tools/check-dco.js` — проверка подписи коммитов DCO: `node tools/check-dco.js <base> <head>`;
  ворота `.github/workflows/dco.yml`.
- `tests/licensing.test.js` / `tests/citation.test.js` / `tests/dco.test.js` / `tests/governance.test.js`
  — пины правовой рамки (лицензии по типу материала, версия/цитирование, DCO, граница репозитория).

## Архитектура

Полный разбор потока данных и границ модулей — `docs/architecture.md`; здесь — короткие
правила, которые нельзя нарушать.

- Поток данных расчёта: `calc/input/<week>.json` → `validate` + `validateInputSources`
  (входы цепочки несут sources, R55) → `buildDrivers` → `aggregateDrivers` (ctx: prevInternal/
  prevPublished/structuralBreak) → классификация публикации → ворота ссылок
  (collectSourceItems + linkcheck, раньше контрактной самопроверки) → `validate` из
  js/data.js → запись числовых файлов `data/<week>/` (global/regions/region-*/trend;
  sources.js — из входа, иначе прежние сохраняются) и производного комбинированного
  week.js поверх них (renderWeekCombined от частей набора недели — v1 = 11 / v2 = 17;
  сайт грузит только его); для недель ≥ `PARAMS.countryLayerFrom` с валидным оверлеем
  `calc/input/countries/<неделя>.json` дописывается опциональная часть `countries.js`
  и `week.js` пересобирается (`writeCountryLayer`, ADR 0067) — без оверлея неделя
  пишется прежним набором; записи регионов несут флаг background
  (regions.js + region-*.js); published — защищённое поле из прежнего снапшота,
  methodology — из `PARAMS.methodology` (4.0), through = дата самой недели (окно W−6…W
  включительно, ADR 0073); точка тренда недели несёт `{date, value, methodology}` — своя неделя берёт
  версию записываемого снапшота (PARAMS), более ранние — из их `global.js` на диске;
  глобальный drivers.js генератор не трогает (редакционный сид); после записи —
  append в data/audit.jsonl (recalc: `version_before` из снапшота, `version_after` из
  PARAMS, `recalculation_method: \`aggregateDrivers v${PARAMS.methodology}\`` — с 4.0
  это 'aggregateDrivers v4.0'; flash).
- Поток слоя precursor: вход недели → `buildDrivers` (драйвер Д9: `score`,
  `signalingSubgroups`) → `precursorOf(drivers)` → `runWeek.precursor` → `writeWeek`
  (`meta` и `full`) → `renderGlobal` условно пишет `s.precursor` в `global.js` →
  `week.js` несёт поле verbatim (части конкатенируются) → `precursorFacts(snapshot)`
  в js/sections/precursor.js. В индекс не входит; null/отсутствие → блок скрыт, не «0 %».
- Форвардные якоря: `calc/input/anchors/forward-<неделя>.json` (пишет редактор до
  `--write`) → `validateForwardAnchor` → таблица `docs/calibration-journal.md`
  (`observedCluster` — по опубликованному индексу); `loadAnchors` их не читает
  (нет `input.anchor`), порядок «файл раньше записи» проверяется по git log.
- Поток данных сайта: `data/latest.js` синхронно кладёт снапшоты в `window.CI_DATA`
  (document.write ТОЛЬКО комбинированных `data/<week>/week.js` — 15 запросов вместо
  189 частей (11 v1-недель × 11 + 4 v2-недели × 17); измеренный эффект локально: 127→17 запросов, DCL ~5 с → ~0,14 с;
  fetch на file:// невозможен, поэтому document.write) → `js/app.js` init → `render.renderAll`
  по 10 зарегистрированным секциям (на странице видимых 9: «История и источники»
  скрыта — её render при отсутствии хоста обновляет только футер «Следующая
  публикация»; `states` пишет в `[data-role="critical-panel"]`, `precursor` — в
  `[data-section="precursor"]` и прячет `.precursor-section` без поля). Секции
  регионов/hero выбирают набор по `regions_taxonomy` недели
  (`regionForTaxonomy`), `js/geo.js` грузится лениво при первом открытии пикера
  (`data/geo/*.js` не в бандле и не в index.html). Сайт не знает про calc/ — читает только data/.
- События document: `ci:ready`, `ci:datastate`, `ci:regionchange`, `ci:demo`.
- Шов для тестов — чистые функции: `calc/engine.js`, `calc/linkcheck.js` (поддельный
  fetchImpl, без сети), `calc/precursor.js` (`precursorOf`), `calc/forward-anchors.js`
  (`validateForwardAnchor`), `validateInputSources`/`collectSourceItems`/`classifyPublication`/
  `nextChainState`/`renderGlobal`/`renderRegionFile`/`renderWeekCombined`/`loadWeekParts`/
  `weekPartFiles`/`taxonomyForWeek` (calc.js реэкспортирует швы week-step.js; синтетические
  данные) + чистые модули сайта (i18n, risk, region — `regionForTaxonomy`/`search` с
  инъекцией каталога, data — `regionIdsFor`/`validate`, geo — `resolveRegion`/`loadGeo`
  с инъекцией, sections/trust — `trustFacts`/`factsLine`/`showSensitivity`,
  sections/precursor — `precursorFacts`/`showsNoSignals`).
  CLI — тонкая обвязка.
- Схема источника R55 (во всех 15 неделях входов 08-30…12-06, включая региональные drivers): id,
  title{ru,en}, domain, url, publication_date, accessed_date, source_type
  (primary|secondary|OSINT), cluster_id (whitelist из PARAMS.clusters),
  state_affiliated:boolean + опциональные author/archive_url/archive_date/confidence/
  notes, quotes ([{criterion, text}] — цитаты, ADR 0041; дословность проверяется
  на записи, ADR 0042). data.js принимает и легаси-схему (скалярная date) для
  обратной совместимости. У критерия входа — опциональный `intersection: boolean`
  (ADR 0046): `true` = критерий покрыт, но исключён из числителя/знаменателя скора;
  `runWeek` печатает `intersections`, снапшот не меняется.
- Каноническая классификация доменов (зафиксирована при правке метаданных
  2026-10-05): aa.com.tr (Anadolu), dw.com (Deutsche Welle), aljazeera.com —
  всегда `B-state-media` + `state_affiliated: true` (гос/госфинансируемые СМИ
  по определению кластера в provenance-матрице). Разнобой во входах и
  опубликованных сидах (включая региональные region-*.js недель 08-30 и 10-04)
  исправлен; записи аудита recalc-0026…0030. Демо-недели v1.0 (08-02…08-23)
  непересчитываемые и несут старые значения — это зафиксированный архив.
  Сиды region-*.js штатным пересчётом не перезаписываются (renderRegionFile
  переносит их verbatim) — ручная правка их требует записи в audit.jsonl.

## Соглашения кода

- Ноль зависимостей: только stdlib Node / браузер; любой импорт npm/CDN — ошибка. Всё ESM.
- Вся пользовательская строка — только через словарь `js/i18n.js` (data-i18n,
  data-i18n-aria, data-i18n-placeholder; плюрализация RU; даты через Intl). Сайт
  одноязычный RU: DICTS только ru, `resolveLang()` в js/ui.js всегда 'ru',
  переключателя языка нет (EN-словарь и lang-UI удалены).
- DOM только через `document.createElement` + `textContent` — никакого innerHTML со строками.
- Цвета — только CSS-токены из `css/styles.css`; тон статуса — `risk.tone` (--state-*).
- a11y: видимый фокус 2px #58A6FF, контраст ≥4.5:1, touch ≥44px, reflow 320px,
  prefers-reduced-motion, значения не цветом, aria-live — `[data-role="a11y-live"]`.
- Лексика: нет слов из Avoid-списка PRD §11.5, фраз «на пороге/на грани» и метафоры часов.
- Не трогать: `cassandra-index-prototype.html` (read-only), `PRD_Casandra_Index.md`,
  `METHODOLOGY.md`, `.autopilot/`.

## Окружение

Ядро репозитория (сайт + расчёт) конфигов не требует; переменные окружения нужны только
доставке дайджеста — их имена и смысл в `.env.example` (значения — в секретах GitHub,
в репозиторий не попадают):
`TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` — бот и чат Bot API (канал telegram);
`TELEGRAM_EDITOR_CHAT_ID` — личный чат редактора для превью до одобрения (не канал);
`DIGEST_EMAIL_ENDPOINT` — HTTP-эндпоинт провайдера, принимающий POST JSON (канал email);
`DIGEST_EMAIL_TOKEN` — Bearer-токен этого эндпоинта; `DIGEST_EMAIL_FROM` — адрес
отправителя; `DIGEST_EMAIL_TO` — получатели (строка через запятую допустима).
Необязательные, читаются кодом, но в `.env.example` отсутствуют: `DIGEST_SITE` (базовый
URL в тексте выпуска), `DIGEST_CHART_URL` (ссылка на картинку графика) и
`DIGEST_APPROVAL_URL` (ссылка «где одобрить» в превью редактора).
Для проверки ссылок нужна сеть (без неё проверки массово уходят в blocked — ворота
это не блокирует, но отчёт раздувает). Доступ к сети в этой среде — только через
оболочку (`curl.exe`, `node` fetch); инструменты WebSearch/WebFetch ходят через мёртвый
прокси и результата не дают.

## Тесты

`node --test` без аргументов (92 файла, 1016 passed / 0 fail — подтверждено прогоном
2026-12-20). Один файл: `node --test tests/<имя>.test.js` (`tests/hero-media.test.js` — 12/0). Покрыты только чистые модули
без DOM, тест-фреймворков нет. Таксономия регионов: `tests/region.test.js` (две версии,
`regionForTaxonomy`, поиск) и `tests/geo.test.js` (генератор/форма `data/geo/*`,
`loadGeo`/`resolveRegion` над инъекцией — без сети). Расчётное ядро: `tests/calc-engine.test.js` (включая
перенос регионального отклонения при nReg = 0); региональная модель:
`tests/regional-signals.test.js` (aggregation атрибуции в регионы) и `tests/regions.test.js`;
порог покрытия региональных гипотетик берётся из params (подмена 0.42, читается параметр):
`tests/regional-hypothesis.test.js` (ADR 0065);
признак игнора атрибуции: `tests/ignored-attribution.test.js` (R01.2, ADR 0022); калибровка:
`tests/calibrate.test.js`; ссылки: `tests/linkcheck.test.js` (поддельный fetchImpl, без сети);
чувствительность: `tests/sensitivity.test.js` (чистый sensitivityScore + пин реальной
недели 10-04 = 5.4 через прогон цепочки); ворота независимости и ядро источников:
`tests/independence-gates.test.js`, `tests/core-sources.test.js`,
`tests/acceptance-source-selection.test.js`;
конвертер черновика Jev: `tests/classify.test.js` (ворота 9–10, merge, not_found → null,
сквозной позитив: эмитированный вход проходит engine.validate и маппится в 9 драйверов);
контракт данных: `tests/data.test.js` (пинит точные выходы пересчитанных недель и
региональный охват africa/south-asia — см. подводные камни; `CHAIN_GLOBAL_PIN` —
литеральный пин глобальных чисел 11 старых недель 08-30…11-08: index/delta/q/dataState,
длина пина = 11 (не продлевается); схема источников R55:
`tests/sources-schema.test.js` (включая опциональные `quotes`);
цитаты источника и их дословность (ADR 0041/0042): `tests/quotes.test.js` (форма,
лимиты, корпус, отказ без корпуса) и `tests/live-check.test.js` (сверка живого сайта
на поддельном fetch — без сети);
долг истории источников (ADR 0040): `tests/history-debt.test.js` (enum-ы, паритет
`PARAMS.backfillCriteria` с правилом esc ∪ Д1/Д3/Д5/Д6/Д7, окно от недели первого
покрытия, `validateRejected`/`validateBlindReasons` — warning) и
`tests/backfill-report.test.js` (отчёт на синтетике и на реальных входах; CLI
не пишет файлы);
insufficient-публикация (classifyPublication, nextChainState): `tests/insufficient.test.js`;
through-конвенция: `tests/through.test.js`; список критериев (паритет criteria.js ↔
engine.CRITERIA): `tests/methodology-criteria.test.js`; аудит: `tests/audit.test.js`;
механика недели автозапуска (addRecalcWeek/addLatestWeek, идемпотентность):
`tests/prepare-week.test.js`;
страновой слой: `tests/country-layer.test.js` (валидация оверлея, buildCountryRows,
renderCountryPart), `tests/country-layer-write.test.js` (дисковый шов writeCountryLayer
на временном дереве), `tests/countries-block.test.js` (блок `countries` у недель ≥
гейта, отсутствие — валидно), `tests/country-ui.test.js` (чистый `countryRows`,
ключи `country.*`, плюрализация) и `tests/public-countries.test.js` (countriesDoc,
запись `data/public/countries/<неделя>.json` только для недель с блоком);
публичный слой и дайджест: `tests/public-export.test.js`, `tests/changelog.test.js`,
`tests/public-contract.test.js` (ADR 0062: справочники, driver_breakdown, waterfall,
what_would_change, минимальный JSON-Schema-валидатор на все публичные файлы; сторож —
каждый `data/public/**/*.json` обязан иметь схему и строку в `docs/api.md` — матч
`apiMentionsPath` с не-буквенно-цифровыми границами, вложенный URL-префикс не
засчитывается; пин числа записей расхождений в docs/api.md = импортированный
`MAX_DISCREPANCIES`; nullable-покрытие всех схем мутациями дисковых файлов +
негативный контроль),
`tests/contribution-ui.test.js` (секция «Почему индекс изменился»: чистые швы,
ключи словаря, хост/стили, паритет `data/analysis.js` с генератором),
`tests/digest.test.js` (выпуск, архив, digest.html, sent.json — включая легаси-формат),
`tests/digest-send.test.js` (поддельный fetchImpl, redact, резерв, превью редактору), `tests/seo-pages.test.js`,
`tests/site-pages.test.js` (каждый *.html корня обязан быть в cp-строке deploy.yml);
отсечение точек не-4.0 на тренде, подпись v2 и подписи оси
(selectMethodology, summaryTextV2, axisLabels): `tests/trend.test.js`; состав
разметки страницы (отсутствие скрытой секции #sources
и ссылки навигации — чтение index.html с диска, без DOM): `tests/page-structure.test.js`;
комбинированный снапшот и версии набора: `tests/week-combined.test.js` (renderWeekCombined
на синтетике, taxonomyForWeek/weekPartFiles, v1 = 11 / v2 = 17, рассинхрон → ошибка),
`tests/week-combined-parity.test.js` (паритет week.js ↔ дисковые части для всех 19 недель,
набор частей — `weekPartFiles(taxonomyForWeek(week))`) и `tests/latest-loader.test.js`
(latest.js грузит только week.js; 19 недель, по одному `document.write` на неделю) — пины
обновляются вместе с новой неделей, как и `tests/page-smoke.test.js` (снапшот каждой недели проходит
`validate` и даёт витрину по `taxonomyForWeek(week)`); meta-CSP обеих
страниц пинит `tests/csp.test.js` (разрешение static.cloudflareinsights.com осознанно —
живой js/analytics.js, beacon только после согласия);
панель доверия: `tests/trust.test.js` (чистый `trustFacts` — пять фактов, слепые регионы
по набору недели, битая/отсутствующая `coverageCriteria` → null, `factsLine`,
`showSensitivity` с границей 5, `TRUST_SENSITIVITY_THRESHOLD = 5`; тексты `trust.*`/`share.*`
без темы «инфошум ≠ реальные действия» — R11);
слой precursor: `tests/precursor.test.js` (`precursorOf` на синтетике, запись `meta`/`full`,
условный вывод `renderGlobal`, регрессионный пин 10-18 = `{value: 50, signalingSubgroups: 4}`)
и `tests/precursor-ui.test.js` (`precursorFacts`/`showsNoSignals`, паритет
`PRECURSOR_SUBGROUPS` ↔ `D9_SUBGROUPS`, ключи `precursor.*`/`method.scale.*`, место хоста
между hero и trust, CSS без `--state-*`);
форвардные якоря: `tests/forward-anchors.test.js` (CLUSTERS ↔ `SCALE` + unknown,
схема, `unknown` с rationale, пример файла из журнала проходит валидатор);
поле `intersection`: `tests/intersection.test.js` (покрытие считается, скор — нет,
`collectIntersections`, снапшот не меняется); паритет шкалы §9/§1.2/`js/risk.js`:
`tests/risk-scale-methodology.test.js`.
hero (медиа-фон + живые данные): `tests/hero-media.test.js` (12 проверок: наличие/размеры/
сигнатуры обрезанных файлов `velsvisual-output/*`, `#overview` — видимый `h1`, живые
`.hero-numbers`/`.global-index`/`.region-card`/`.region-cta`, шкала, размытый фон `.hero-bg`
(video + постер), нет технических надписей (`figcaption`/`hero.media.caption` удалены),
атрибуты видео/источника/постера, CSS-блок (маска, blur, стеклянные карточки, шкала,
`prefers-reduced-motion`), `heroMediaAllowed`/`initHeroMedia`, строка
`cp -r velsvisual-output _site/` в deploy.yml, наличие модуля в `js/bundle.js`);
выбор региона — `tests/regions.test.js` (`personalChooseView`, хост пикера в `#regions`).

## Подводные камни

- `deploy.yml` собирает `_site` явным `cp` — новая страница без строки в whitelist не
  публикуется (локально всё работает). Ловит `tests/site-pages.test.js`: каждый `*.html`
  корня обязан быть в cp-строке (исключение зашито — `cassandra-index-prototype.html`).
- `velsvisual-output/` — отдельная строка `cp -r velsvisual-output _site/` в `deploy.yml`
  (после `cp -r blog _site/`), в общую строку `cp -r css js data _site/` не дописывать
  (её пинят регексы `tests/site-pages.test.js`); без этой строки медиа hero локально
  открывается с `file://`, а на проде даёт 404.
- `data/public/*`, `changelog.html`, `digest.html`, `data/public/digest/*` — производные:
  руками не правятся, пересобираются CLI (`public-export.js --write`,
  `digest-export.js --write`; `validation.json` + `validation.html` — `backtest.js --write`,
  `forecast-ledger.json` — `ledger.js --write`), иначе `node --test` ловит расхождение.
  Сюда же относится контракт ADR 0062: `regions.json`, `criteria.json`,
  `methodology.json`, `weeks/<неделя>.json`, `countries/<неделя>.json` (ADR 0067),
  `schema/v2/*.json` (12 схем, включая `countries.schema.json`; каталог `v1` удалён
  при переходе на `PUBLIC_SCHEMA_VERSION = 2`, ADR 0069) — генерируются,
  ручная правка ловится `tests/public-contract.test.js`.
  `data/analysis.js` — тоже генерируемый (зеркало развёртки для сайта, не
  `data/public/*`: сайт публичный слой не грузит); паритет пинит
  `tests/contribution-ui.test.js`. После правки `js/**` — `node build.js`.
- Новый файл в `data/public/**` без схемы в `schemaDocs()` или без строки в `docs/api.md`
  роняет `tests/public-contract.test.js`: сначала схема/документ, потом генератор.
- Устаревшие каталоги схем удаляются чистым швом `staleSchemaDirs(existing,
  currentVersion)` (calc/public-export.js) — `schema/vN` с N < PUBLIC_SCHEMA_VERSION
  чистится перед записью; литерального `rmSync(...'v1')` больше нет. Создание/запись
  схем по-прежнему литеральны (`schema/v2`) — при будущем бампе на v3 mkdir v2
  посчитается stale и удалится до записи, поэтому бамп остаётся ручной операцией
  с правкой литералов.
- `trend.svg` — по `<polyline>`-сегменту на версию methodology (несопоставимые версии
  не соединяются); точка без версии подписана «без версии», не выдуманным номером.
  Причина null-водопада — отдельный шов `waterfallReasonFor`, печатается main(), не
  выдумывается.
- Пин `MAX_DISCREPANCIES` связывает docs/api.md с кодом: число записей расхождений
  в документе обязано равняться импортированной константе; nullable-покрытие схем
  пинит мутационный тест над дисковыми файлами (оба — tests/public-contract.test.js).
- ADR 0062 раскрывает веса, CAP, `k` и пороги в `methodology.json` для машинного
  потребителя. Это **не** отмена ADR 0045: страница «Методология» по-прежнему не
  показывает формулы и веса. Не «чинить» UI вслед за API.
- `driver_breakdown.contribution_pp` — развёртка уже посчитанного индекса
  (Σ = `index`), `waterfall.residual_pp` — инерция/q-сжатие/лимит Д9 и округление,
  а не вклад драйвера. Складывать шаги водопада без остатка нельзя; водопад
  `null` на первой неделе цепочки и через границу версий методологии.
- Развёртка читает `calc/input/<неделя>.json`; у демо-недель 08-02…08-23 входов
  нет, поэтому `driver_breakdown: []`, `waterfall: null`, `what_would_change: null`.
  Это «нет расчёта», а не нулевой вклад.
- `data/digest/sent.json` — реестр пар «неделя+канал», формат v2
  (`channels{неделя:[...]}` + `pending{неделя:{канал:runId}}`); легаси `{weeks:[...]}`
  читается как «оба канала отправлены». Запись резервируется `--reserve` ДО отправки —
  иначе ретрай workflow отправит второй раз.
- Секреты дайджеста — только имена в `.env.example` (значения в секретах GitHub);
  `digest-send.js` редиктит их, в stderr попадает лишь имя переменной.
- Новая неделя: `weekly-calc.yml` пересобирает публичный слой и дайджест до
  `node --test` — устаревший `data/public/*` роняет тесты, а не уезжает в прод молча.
- Кастомный домен `cassindex.ru`: workflow сам кладёт `_site/CNAME` (менять домен —
  править строку `echo cassindex.ru > _site/CNAME` в deploy.yml). CNAME из артефакта
  НЕ привязывает домен автоматически: одноразово домен сохранён вручную (Settings →
  Pages → Custom domain); REST `PATCH /pages` у токена возвращает 404 (нет права
  Administration) — при смене домена делать это вручную в UI.
- Коммит и push — только оркестратор. Исполнитель-агент, закоммитивший сам, — инцидент;
  правки остаются рабочим деревом. Исключение — workflow `.github/workflows/weekly-calc.yml`
  (см. «Публикация»): его коммит/пуш — автоматика по расписанию, не агент.
- `weekly-calc.yml`: зелёный skip — не ошибка (неделя без входа/сидов или уже пересчитанная;
  причина — в логе шага «Ворота пропуска»). GitHub может задерживать cron до ~30 мин;
  ретрай несостоявшегося прогона — `workflow_dispatch` с input `week`. Красный фейл (битая
  ссылка, упавшие тесты, отклонённый push) коммита не оставляет. Ворота проверяют только
  факт наличия входа и семи сидов (`drivers.js` + 6 `region-*.js` — список зашит по v1,
  включает `region-europe`) — качество входа по-прежнему на редакторе (§10.1),
  автоматической сверки нет. **Для v2-недель этот список устарел**: `region-europe`
  в v2 не существует, поэтому гейт тихо пропустит любую новую неделю ≥ 10-18 —
  чинить вместе с первой автопубликацией v2-недели.
- Списки недель (`RECALC_WEEKS` в calc/calc.js и `CI_WEEKS`/`CI_LATEST` в data/latest.js)
  при публикации по расписанию обновляет `calc/prepare-week.js`; вручную добавлять не
  обязательно (идемпотентно — повторный запуск не дублирует дату). Порядок жёсткий:
  сначала `prepare-week --write`, потом `calc.js --write` — `updateLatestRev` хеширует
  только недели из `CI_WEEKS`, иначе `CI_ASSET_REV` не покроет новую `week.js`
  (`tests/asset-rev.test.js`). Пока каталог `data/<неделя>/` уже есть, а `CI_WEEKS`
  ещё нет, `tests/weeklists-agreement.test.js` красный («диск согласован с CI_WEEKS») —
  это норма до `prepare-week`. деплой после автопуша
  запускается явно (`gh workflow run deploy.yml`) — push от `GITHUB_TOKEN` не триггерит
  другие workflow; поэтому у deploy.yml есть триггер `workflow_dispatch`.
- Сеть из среды проверки небезупречна: DNS не резолвит www.bbc.com/www.dw.com (проверять
  извне, curl --resolve); apnews/crisisgroup/iaea — Cloudflare 403 на bot-запросы,
  reuters.com — site-wide 401 даже на главной (D04, проверено 2026-09-25)
  (classify → blocked, не битые); reliefweb — интермитентный 406 (ретраится, финальный
  → blocked). blocked не роняет ворота и check-sources.
- `data/latest.js` грузит через `document.write` — единственный способ без fetch на file://,
  не баг и не удалять. Грузит ТОЛЬКО комбинированные `week.js` (1 на неделю); части
  (global/regions/…/sources) остаются на диске для пайплайна и тестов, week.js —
  производная (calc.js --write пишет его после частей; `node calc/migrate-week-combined.js`
  идемпотентно пересобирает от частей), руками не править. `renderWeekCombined` бросает
  явную ошибку, если часть `regions` не парсится как JSON или не в форме
  `s.regions = {…}` — молчаливой потери переноса `signals` (ADR 0069) больше нет. Новая неделя = вход в
  `calc/input/` + запись через calc.js.
- GitHub Pages отдаёт статику с `Cache-Control: max-age=600`, поэтому загрузчик
  подключает `week.js?v=<CI_ASSET_REV>` — иначе после выката браузер до 10 минут
  показывает старые числа (симптом: регион «Средняя Азия 67 / индекс отражает
  глобальный фон» при уже опубликованных 65 и `background:false`). Ревизию
  пересобирает `updateLatestRev` в `writeWeek` (calc/asset-rev.js), т.е. меняется и
  при пересчёте уже опубликованной недели; `data/latest.js` руками не править —
  паритет «CI_ASSET_REV = хеш всех week.js» пинит `tests/asset-rev.test.js`.
  Сам `latest.js` тоже кэшируется на те же 10 минут — это нижняя граница
  свежести данных, обойти её на Pages нельзя, но обновление стало атомарным:
  после latest.js приходят сразу все недели своей ревизии.
- **Ловушка таска 03**: `writeCountryLayer` сам `updateLatestRev` НЕ вызывает — ревизию
  после него пересчитывает только `writeWeek` (calc.js). Любая отдельная пересборка
  `countries.js`/`week.js` через `writeCountryLayer` вне writeWeek обязана дозвать
  `updateLatestRev(ROOT)` (calc/asset-rev.js), иначе паритет «CI_ASSET_REV = хеш всех
  week.js» падает в `tests/asset-rev.test.js`.
- Страновой слой forward-only (ADR 0067): часть `countries.js` пишется только для недель
  ≥ `PARAMS.countryLayerFrom` (2026-10-25) И при валидном оверлее
  `calc/input/countries/<неделя>.json`; недели раньше — прежнее поведение, бэкфилл
  запрещён. Оверлей бьёт `validateCountryOverlay` (url `sources[]` — только из
  источников недели; ISO2 — union стран регионов версии из `data/regions/reference.json`;
  дедуп id); битый оверлей — строка «оверлей отклонён» и неделя пишется без слоя,
  запись не блокируется. Первая неделя слоя — 2026-10-25 (RU, UA; печать
  «страны: опубликовано M из N»).
- Инвариант «регион ⊇ страна» (ADR 0068): на неделях с валидным оверлеем региональные
  сигналы считаются по расширенной карте (`expandRegionAttribution` → `computeWeek(...,
  {regionCriteria})`) — регион видит все сигналы своих стран. Поэтому пересчёт недели
  слоя меняет не только `countries.js`, но и `regions.js`/`region-*.js`/`week.js`
  (`node calc/calc.js --write <неделя>`), а публичный слой и дайджест пересобираются
  штатным путём. Инвариант — вложенность сигналов, не равенство чисел: регион может
  нести собственные сигналы, не атрибутированные ни одной стране (у `ukraine-moldova`
  это D3.1 — Молдова). Пин — `tests/region-country-consistency.test.js`.
- Правило ADR 0067 п. 8 (≥2 кластера на страну) — **предупреждение, не ворота**:
  `countryAttributionWarnings` в `calc/country-layer.js`, строки печатает `printWeek`
  («предупреждение (страны): …»), снапшот и публикация не меняются. Действует
  симметрично для всех стран; на 2026-10-25 предупреждения у D1.4 (RU, UA), D1.5 (RU),
  D7.2 (RU, UA), D9.3 (UA), на 11-08 — у D1.3 (RU, UA), D3.3 (RU), D5.1 (RU), D9.3 (RU).
  MD не опубликована: её единственная
  возможная атрибуция (D3.1) — один B-источник, второго кластера нет; D1.5 у UA на 11-08
  снят — основание не следовало из источника (ADR 0075).
- Граница прогона 2026-10-25 (историческая, снята коммитом недели `baac71b`): пока неделя
  принадлежала параллельной сессии, её части `global/regions/region-*/trend/drivers/
  sources` не редактировались, а страновой слой писал ТОЛЬКО новую часть `countries.js`
  и пересобирал `week.js` из дисковых частей. Сейчас неделя закоммичена и пересчитывается
  штатным `calc.js --write` (это меняет и регионы — инвариант ADR 0068).
- Публичный файл `data/public/countries/<неделя>.json` — конверт как у
  `weeks/<неделя>.json` + блок `countries` без `name` (имена — справочник) и с
  `sensitivity` недели; пишется `public-export.js --write` для недель ≥ гейта с частью
  `countries.js`; схема `countries.schema.json` в `schemaDocs()` и строка в `docs/api.md`
  обязательны (сторож tests/public-contract.test.js).
- Страницы грузят СОБРАННЫЕ `js/bundle.js`/`js/bundle-privacy.js`, а не ES-модули (CORS на file://).
  После правки `js/**` обязателен `node build.js` — иначе коммиченный бандл молча останется
  старым. bundle руками не править; тесты идут против исходников. `node build.js` пересобирает
  оба бандла и обновляет `?v=` в `index.html` и `privacy.html` (в этой сборке `bundle-privacy.js`
  и `?v=` в `privacy.html` обновились из-за нового ключа в `js/i18n.js` — это ожидаемо).
- Hero (`index.html`, `#overview`): нативная разметка с живыми данными недели (видимый
  `h1#hero-title`, `.subtitle`, `.meta`, `.hero-numbers`: `.global-index` со шкалой
  `.hero-scale` + `.region-card`/`.cta-btn`, `.hero-actions`, `.hero-legal`) поверх фона
  `.hero-bg` (absolute, 100vw, mask-image, `z-index: -1` при `isolation: isolate` на `.hero`);
  фон — размытое видео `[data-role="hero-video"]` (`muted loop playsinline preload="none"`,
  `filter: blur(46px)`, opacity .6) + `img.hero-bg__poster` при `prefers-reduced-motion:
  reduce` (CSS прячет видео и показывает постер; JS `initHeroMedia` ставит паузу/play).
  Видео и постер обрезаны без верхней полосы с шапкой макета (дубль меню) — не возвращать;
  в hero нет `figcaption` и технических надписей «Макет оформления» (удалены 2026-12-20).
  Кнопки региона в hero ведут к пикеру в `#regions` (скролл + клик по её кнопке).
  Баг F1 (постер растягивался по атрибуту height при reduced-motion) решался `height: auto`
  в прежней раскладке; теперь фон позиционируется `inset: -12%; width/height: 124%`.
- Среда проверки (Node 24): если клонировать репозиторий в папку, у которой выше по дереву
  есть `package.json` с `"type": "commonjs"` (например, `C:\Users\1\oc-temp\opencode\...`),
  `node --test` падает с `SyntaxError: Cannot use import statement outside a module` —
  для прогона клонировать в путь без такого родителя (рабочий корень
  `C:\Users\1\Projects\Cassandra Index` чист).
- Прогон source-selection-hardening (2026-10-07, ADR 0019/0020): ворота независимости
  `validateSourceIndependence` в calc/calc.js (≥2 кластеров ИЛИ ≥1 primary|OSINT на
  покрытый критерий, `PARAMS.independenceGateFrom = '2026-10-11'`, forward-only —
  цепочка 08-30…10-04 не пересчитывается); метрика `calc/sensitivity.js sensitivityScore`
  (leave-one-domain/leave-one-cluster, max|ΔI| п.п., опц. поле quality-блока,
  `PARAMS.sensitivityThreshold = 5`); ядро `PARAMS.coreSources` (9 доменов A/B/C/F,
  warning при < coreMinDomains=4, НЕ ворота); red team: 7 вопросов (константа
  REDTEAM_QUESTIONS в calc/audit.js = governance §3.2 пословно), record-тип `redteam`
  в hash-цепочке аудита, advisory. Опубликованные недели до 10-11 ворота не видят.
- Недели 08-02…08-23 в `data/` — непересчитываемая демо-история (methodology "1.0" у них,
  у пересчитанной цепочки "4.0" — разрыв версии реален); calc.js откажется считать неделю
  вне RECALC_WEEKS. На тренде точки не-4.0 не показываются (см. ниже про selectMethodology);
  несопоставимость версий раскрывается в секции истории (`methodologyNote`,
  `history.methodology.note`) при просмотре недели другой версии.
- Таксономия регионов версионируется ОТДЕЛЬНО от methodology (ADR 0028): версия недели —
  поле `s.regions_taxonomy` в global.js, граница `2026-10-18` (`PARAMS.taxonomyV2From` —
  единственный источник, `js/data.js TAXONOMY_V2_FROM` его зеркалит для сайта), forward-only —
  недели ≤ 10-11 навсегда v1, 10-18 — первая v2 (17 частей, 12 `region-*.js`).
  Набор частей week.js зависит от версии (v1 = 11 / v2 = 17);
  `loadWeekParts`/`renderWeekCombined` читают версию из global-части, рассинхрон набора и
  версии → явная ошибка. `WEEK_PART_FILES` заморожен на v1 (обратная совместимость, пин).
- `REGION_IDS` в js/data.js — псевдоним ТЕКУЩЕГО набора (v2, 12), не легаси-шестёрки; движок
  берёт его дефолтом, но расчёт недели обязан ходить через `regionIdsFor(taxonomyForWeek
  (week))` — иначе v1-неделя получит v2-регионы. `check-sources.js` обходит region-файлы
  по версии недели.
- Справочник geo: `data/geo/*.js` НЕ в бандле и НЕ подключены в index.html — инжектятся
  лениво при первом открытии пикера (`js/geo.js`), поэтому при отсутствии сети/файла поиск
  тихо откатывается на встроенный `CITIES` (region.search без каталога). Перегенерация
  требует сети и дампа GeoNames (в .gitignore; при недоступности
  download.geonames.org — `--cities-json` из зеркала opendatasoft) или зеркала;
  RU-имена городов — Wikidata-лейблы (`--ru-labels`), fallback — эвристика
  Левенштейн-транслитерации в `pickRuAlternate`, стран — курируемая `COUNTRY_RU`.
  Атрибуция GeoNames — `footer.geo`
  + `privacy.html` (ссылка CC BY 4.0), пин tests/privacy.test.js (разрешён только `<a>`-анкор).
- Новая неделя требует редакционного сида ДО `--write`: `data/<неделя>/drivers.js`
  (ровно 3 драйвера по контракту) и `region-*.js` (по 2 драйвера на регион; 6 файлов у
  v1-недели, 12 у v2 — образцы `data/2026-12-06/` и `calc/input/drafts/seeds-2026-11-01.mjs`)
  — иначе ворота `validate` отклонят
  запись («drivers: exactly 3 required»). Источники сида —
  verbatim-записи из `input.sources` по id (иначе linkcheck пойдёт проверять лишние URL).
- Генератор при `--write` перезаписывает `region-*.js` целиком (renderRegionFile): числа
  из движка + drivers/confidence, перенесённые из прежнего файла; ручные комментарии
  сидов съедаются (видно в diff 96616da → 5d7d335) — осознанное поведение, не баг.
- Фикстура `tests/data.test.js` пинит точные выходные числа пайплайна для дисковых недель
  цепочки (index/delta/q/through) — после каждого пересчёта её нужно актуализировать;
  это конвенция, не баг. Текущий пин: 09-13 index 43, delta +1, q 1, trend-точки недель
  цепочки несут methodology '4.0' (своя неделя — версию записываемого снапшота).
  Пин регионального охвата там же — только по семи v1-неделям (africa/south-asia),
  10-18 в него не входит; v2-неделя проверяется в `tests/page-smoke.test.js`
  (12 строк витрины), регрессионный якорь 4.0 — 09-20/africa 55.9 (+13.1, signals 1).
  `tests/sensitivity.test.js` пинит sensitivity реальной недели 10-04 = 5.4 (через прогон
  цепочки тем же кодом, что и --write) — тоже обновляется после пересчёта.
  `tests/regional-deviation.test.js` — сторож ADR 0069: разброс индексов 11-01
  ≥ 1.5 п.п. и форма распределения (после пересчёта 71.3…72.9, 1.6 п.п.); тот же файл —
  сторож ADR 0072 (`deltaRegion` отсутствует в `js/`, `data/public/**` `.json/.csv/.svg`
  и `data/analysis.js` — наружу не публикуется) и снятия объёмного сжатия ADR 0069
  (в `calc/` нет `n0`, `m`, `iWith`, `iWithout`, `hypotheticalIndex`; исключений из
  скана нет — `calc/public-contract.js` страж читает наравне с остальными: раскрытие
  параметров в methodologyDoc ADR 0062 обязано быть без n0, есть негативный тест).
- Поле `through` («Данные по») у недель цепочки — дата самой недели (окно W−6…W
  включительно, ADR 0073; встречающееся в старых документах «W−7…W» — ошибочная
  формулировка, окна задним числом не переписываются), не защищённое поле;
  защищено только published.
- `recalc.previous` в `global.js` равен собственному `index` недели во ВСЕЙ цепочке
  (12-06: 61, хотя прошлая неделя 64) — поле валидируется `js/data.js`, на сайте
  не выводится; не чинить как «дефект новой недели».
- Входы цепочки несут R55-источники (24–159 запись на неделю), покрытие 27–46/46;
  слепой критерий — `criteria[id] = null` (формы `covered:false` во входах нет,
  прежняя формулировка этого файла была неверна). Начиная с недели `PARAMS.blindReasonFrom`
  (`2026-10-25`) причина слепоты фиксируется `blindReasons[id]` (ADR 0040);
  у архивных недель поле отсутствует и трактуется как `unknown` — задним числом
  причины не приписываются (forward-only для схемы).
- **База данных не нужна** (ADR 0040): источники прошлых недель хранятся в
  `calc/input/<week>.json` + `data/<week>/sources.js` + git, и по истории
  `calc/input/` они только прибывали. Боль была не в хранилище, а в покрытии:
  слепой критерий той недели не собирали вообще. Не предлагать БД как решение
  «нет истории источников» — лечится `blindReasons`/`rejected[]`/дозабором.
  Долг истории считается по причине `not-collected` и печатается только в
  консоль (`calc/history-debt.js`), в `data/` не публикуется; окно дозабора —
  4 недели **назад от недели первого покрытия** критерия, а не от «сегодня».
- `coverageCriteria` (ADR 0033) — опциональное поле quality-блока снапшота; после
  пересчёта 4.0 его несут все 15 недель цепочки (27–46 покрытых из 46, у 12-06 — 44/46),
  демо-недели
  1.0 — нет; `week.js` переносит поле verbatim при миграции/паритете. Панель доверия показывает «н/д» при
  отсутствии/битой форме (`trustFacts.coverage = null`), не падает.
- Дозабор недели 10-18 (2026-10-18, два прохода; реестр —
  `docs/backfill/2026-10-18-sources.md`): слепых было 19, покрытие 27 → 28/46 первым
  проходом (D1.2 — учения Keen Sword 27, шесть морских зон КНР, Indra-2026, Karakoram
  2026, стрельбы Египта; 5 источников A/B/E). Второй проход → **34/46**: D5.2 (массовая
  кибератака на 100+ госдоменов Азербайджана 13–14.10, ответственность взяла проиранская
  группа, A+B), D6.2 (приказ
  коалиции об эвакуации жителей у нефтяного объекта в Сане, A+B), D7.4 (приостановка
  спутниковой связи и разведданных США для Украины с последующим восстановлением, A+F),
  D9.1 (учения НАТО/NHS по массовым потерям и новый план медэвакуации, A+B), D9.4
  (призыв Японии наращивать нефтяные резервы на фоне ближневосточных рисков, A+F),
  D9.6a (общенациональное отключение интернета в Иране 132+ ч и ужесточение блокировок
  Starlink, A+B). Индекс **63 → 64**, дельта **+7 → +8**, `q` **0.862 → 1.000**
  (9/9 драйверов); сдвинулись региональные
  индексы (russia-belarus 56, ukraine-moldova 58, middle-east 71, north-america 63,
  africa 63 и др.). Остальные 12 критериев — `searched-none` (тот же реестр): D9.5
  (Корея ужесточает льготы по призыву) и D6.1 (народная милиция Беларуси) не прошли
  ворота независимости (один кластер A/B), D9.2 (топливный экспорт РФ) — атрибуции.
- D2 (ядерная сфера) может не иметь сигналов в окне недели — приём проекта: переносить
  D2.1–D2.5 из предыдущей недели (их источники старше окна) при явном раскрытии в
  `driverConfidence`, иначе D2 = 1/5 → `insufficient`; так сделано в 09-27 и 10-04 —
  конвенция, не баг.
- Региональное отклонение (ADR 0069, 4.0): `engine.attributedSignals` считает
  `Δ_region = 100·Σ_d w_d·shrink_d·(s_d^reg − s_d^glob)/Σ_d w_d` по допустимым
  драйверам (Д1, Д3, Д5–Д8 и Д9 только D9.3), `shrink_d = n_cov_region/n_cov_global`,
  знаменатель — 0.765 из `PARAMS.weights`, эпсилон ADR 0065 на обеих ногах,
  clamp ±40; `attributedIndex` даёт `internal = gInternal + e_r·Δ_region` без
  объёмного сжатия, `index` и `delta` — `round1` (одна десятичная, глобал целый).
  `signals` = nReg в блоке региона (`0` у слепого; части `region-*.js` поля не
  несут). Секция регионов сортируется по индексу убыванию (при равенстве — по id),
  личный регион переставляется первой строкой, пометка `signals < 2` — ключ
  i18n `region.signals.low` + CSS-класс `.region-signals-low`. Дробный индекс
  в UI — `formatIndex` (js/sections/regions.js): 73 → «73», 72.4 → «72.4»,
  без навязанного нуля (пин tests/regions.test.js). Прототип в ADR — эскиз; факт 11-01: 71.3…72.9
  (1.6 п.п.), ветка зеркалирования не срабатывала (max |Δглобала| = 13 < 15).
- Региональная атрибуция и слепые регионы: критерий входа может нести `regions: string[]`
  (⊆ whitelist версии недели: 6 id у v1-недели, 12 у v2); регион без единого сигнала в неделе — слепой (nReg = 0,
  background:true), смешанная неделя (часть регионов с сигналами, часть без) допустима.
  `calc.js` звёт `engine.regionalIndex` с prevIndex/prevGlobal из
  опубликованного снапшота прошлой недели; индекс слепого региона
  = I_global + clamp(prevIndex − prevGlobal, ±regionClamp) — сохраняется последнее
  региональное отклонение от глобального фона, а не схлопывание в I_global (иначе все
  регионы одинаковы и локальные аномалии маскируются). Стартовое отклонение первой
  недели цепочки сидируется из демо-недели 08-23 методологии 1.0 (prevRegions против
  prevGlobal) — намеренно: регионы цепочки 4.0 наследуют якоря v1. Следствие формулы: дельта
  слепого региона по построению совпадает с глобальной с точностью до округления (4.0:
  08-30 east-asia −10.4 при глобальном −10) — подача честная через флаг background
  и пометку `region.background`, не баг. Недели цепочки 4.0 смешанные: входы несут
  атрибуцию `regions[]` на части критериев, поэтому у недели есть регионы с сигналами
  (background:false) и слепые (background:true; в v1-неделях слепых 2/3/3/2/2/0/1 из 6 у
  08-30…10-11). Прогон africa-south-asia-sources: africa получила региональные
  источники и покрыта во всех 7 v1-неделях, south-asia — в 08-30/09-06/09-27/10-04
  (в 09-13/09-20/10-11 внутри окна не нашлось ≥2 независимых источников — слепая).
  Всего 24 новых R55-источника, атрибуция `regions[]` на Д1/Д3/Д5/Д7. Состав id версии —
  `regionIdsFor(taxonomy)` / `REGION_TAXONOMIES` в js/data.js (v1/v2), имена — js/region.js.
- С недели 11-08 планка покрытия (ADR 0076) — ни одного слепого региона: на 12-06 12/12
  `background:false`, signals 2…15; реестр атрибуции недели (что добавлено ради сигналов
  и почему регион остался с одним) — `docs/source-proposals/<неделя>-regional-coverage.md`.
- Первая неделя v2 (10-18) — покрыты **все 12 регионов** (прогон
  regional-source-coverage, ADR 0038): 16 новых R55-источников (55 → 71), атрибуция
  `regions[]` на покрытых критериях допускаемых драйверов (Д1, Д3, Д5, Д6, Д7, Д8,
  Д9.3), в D1.4 добавлены события недели (Литва — вторжение дрона, Молдова —
  падение дронов, Судан — удары в Ньяле/Южном Кордофане, линия Дюранда и Белуджистан).
  Глобальный индекс **62 → 63**, дельта **+6 → +7**; q/покрытие/confidence не менялись.
  Дельта региона без истории считается от прошлого глобального фона
  (`regionalIndex` подставляет `prevGlobal`, если `prevIndex` нет — `calc/engine.js`),
  поэтому `delta: null` больше
  не возникает и контракт `js/data.js` не ломается (ADR 0038). До этого решения
  атрибуция новым 7 регионам v2 была невозможна: nReg>0 без prevIndex → null → отказ
  `--write`. `regionalSignals` по-прежнему игнорирует Д2/Д4/Д9-кроме-D9.3 (ADR 0022)
  и печатает список игнорируемых: D2.1/D2.3/D2.5/D4.2–D4.5. Warning «ядро источников
  2 из 4+ доменов» (`PARAMS.coreSources`) остаётся — это про данные недели, не про код.
  Проверка состава: `node calc/calc.js 2026-10-18` печатает «с сигналами: 12».
- Критерий «дельта покрытого региона ≠ глобальной дельте» выполняется не всегда строго:
  при стабильном региональном офсете (индекс региона свой) дельта региона может совпасть
  с глобальной — это свойство региональной модели, не баг (пин в `tests/data.test.js`
  проверяет индекс, а не дельту).
- Дубли id внутри `regions[]` одного критерия validate входа не отклоняет (проверяются
  только тип и whitelist) — известная неблокирующая находка; regionalSignals такую
  запись засчитает дважды.
- `rankedRegions` (js/sections/regions.js) пропускает записи с нечисловым delta
  (typeof !== 'number' / не finite) — нечисловую дельту в данные НЕ вводить, честность
  недостатка данных — через флаг background, а не через костыль формата.
- Тренд (`js/sections/trend.js`) показывает только точки методологии 4.0: `selectMethodology`
  отсекает точки других версий на входе секции (построены по другой методике,
  несопоставимы) — осознанно. Точка тренда несёт `{date, value, methodology}`; неделя
  W берёт версию записываемого снапшота, предыдущие — из их `global.js` на диске
  (регресс-защита: своя неделя не должна брать до-записную версию и выпадать из серии).
  Подпись — `summaryTextV2(lang, points, version = '4.0')` (i18n-ключи
  `trend.summary.v2`/`trend.weeks`; `trend.summary.v2` требует плейсхолдер `{version}`);
  «за N недель» в подписи считает число опубликованных точек v2, а не
  календарный спан окна. Подписи горизонтальной оси — чистый шов
  `axisLabels(lang, points, width?, pad?) -> [{x, text, anchor}]`: дата расчёта
  индекса каждой недели в формате «12 июл» (`axisDate` в js/i18n.js — день +
  сокращённый месяц без точки; ICU отдаёт «июл.»/«сент»), класс
  `.trend-axis-label` (mono 11px, --text-secondary), Y = VIEW_H − PAD.bottom +
  14; все якоря `middle` (формат «ДД мон» до 7 знаков не влезает между
  соседними точками при краевых start/end, поэтому PAD.right поднят до 30);
  общий helper координаты `plotX` с линией (r=20 SVG).
- Записи аудита recalc несут только глобальный diff (`recalcDiff`: global.index/delta,
  dataState, q, nullWeight, confidence, preview) — региональный перенос в diff не
  попадает, смотреть файлы регионов. Перевыпуск 3.0: записи recalc-0034…0041,
  `version_before '2.0'` → `version_after '3.0'`, `recalculation_method
  'aggregateDrivers v3.0'`; flash-записи оставлены version_before=version_after.
  Неделя 10-18 = `recalc-0054` + `flash-0055` (D7.3 = 1, snapshot unchanged).
  Перевыпуск 4.0 (ADR 0069): recalc-0118…0132, `version_before '3.0'` →
  `version_after '4.0'`, `recalculation_method 'aggregateDrivers v4.0'`
  (динамическая строка из `PARAMS.methodology`); региональный слой переписан,
  глобальный diff пуст.
- `calc.js --write` пишет ДВА ворот до диска: сначала ссылки (любой broken → отказ,
  blocked — только предупреждение), затем контракт `validate` из js/data.js; при
  провале любого из них диск не тронут.
- Отступления, сознательно зафиксированные в коде: порог 50 % не применяется к подгруппам
  Д9 (null только при 0 покрытых); единственная изолированная циклическая подгруппа Д9 →
  corr 0.5; лимит 30 % Д9 — закрытая форма относительно прогона без Д9; персистентность
  Structural Break Override (2 недели) — состояние цикла несёт calc.js через ctx.
- Д9 не может иметь уверенность high без прямого подтверждения (§4.3.1) — validate режет.
- D4.6 — стресс рынков (методология 3.0, ADR 0021), драйвер Д4, эскалационный,
  ordinal-шкала 0/0.33/0.67/1 (та же, что в якорях); входит в нормировку Д4 как обычный
  esc-критерий, региональную агрегацию не получает (Д4 игнорируется, см.
  ignoredRegionalAttribution). Паритет движок↔сайт пинит tests/methodology-criteria.test.js.
- Пересохранение `design/cassandra-index.pen` в pen.dev перезаписывает `"version"` →
  ломает `tests/pen.test.js` (жёстко ожидает текущую версию).
- Известный баг (предсуществует с faca399, не чинился): `node article-build.js` падает
  с exit 1 на выпуске 2026-10-25 — лексический ворот FORBIDDEN ловит «шаг к» (зеркало
  Avoid-списка PRD §11.5) во фразе «шаг к снижению напряжения» опубликованной статьи
  `docs/articles/weekly/2026-10-25.md:24`. `blog-build.js` ворот не применяет и статью
  собирает; `data/2026-10-25/article.js` нет и не было. Лечение — редакционный
  перефраз статьи либо решение о точности ворота.
- `js/share.js`: `share.announce` получает язык через `resolveLang()` — всегда 'ru' (сайт одноязычный).
- Тренд: 12 точек на ширину экрана физически не дают hit-target 44px каждая (r=20 SVG).
- Workflow не включает Pages сам: в НОВОМ репозитории нужен одноразовый шаг
  (`gh api repos/<владелец>/<repo>/pages -X POST -f build_type=workflow`), иначе выкат
  молча не публикуется.
- `.autopilot/sync.py` требует `PYTHONUTF8=1` на Windows (cp1252 падает на печати).
- Форма обратной связи (js/sections/feedback.js) шлёт через FormSubmit: адрес
  `Zasik2008@yandex.ru` требует одноразовой активации владельцем ссылкой из первого
  письма FormSubmit — без неё отправки молча не дойдут, форма покажет честную ошибку.
  Все антиспам-ловушки (honeypot/timing/rateLimit/origin) дают боту фейковый «Отправлено»
  и НЕ шлют fetch — «успешная» отправка в логах/сети не доказательство реального письма.
  Инфраструктурный DDoS статики клиентом не закрывается (закрыт только флод самой формы);
  капча с серверным ключом (Turnstile/reCAPTCHA) не сделана — требует аккаунта владельца.
- Отсутствующая возможность — не повод ставить пакет: возвращай BLOCKED с описанием,
  оркестратор решит.
- Футер «Следующая публикация» живёт в модуле js/sections/history.js — при скрытой
  секции «История и источники» модуль и его регистрация в js/render.js не удаляются:
  render() без хоста `[data-section="history"]` обновляет только `[data-role="footer-next"]`.
- В тексте методологии (`method.fpfn.3` в js/i18n.js) осталось упоминание скрытого
  раздела «История и источники» — известная недействительная ссылка, намеренно не правлена
  (словарь в этом прогоне не чистился).
- Патчи ИБ 2026-10-11 (docs/security-review.md, F-01/F-02/F-05/F-06): GitHub Actions
  закреплены по полному SHA — обновлять только осознанно (PR Dependabot сверять с релизом);
  выкат НЕ публикует data/audit.jsonl (rm в deploy.yml); meta-CSP на обеих страницах —
  index несёт `style-src 'unsafe-inline'` из-за временного `<style>` в head, privacy —
  `script-src 'unsafe-inline'` из-за инлайн-скрипта локализации (вынос в бандл снимет);
  состав meta-CSP обеих страниц пинит tests/csp.test.js — разрешения
  `https://static.cloudflareinsights.com` (script-src) и `https://cloudflareinsights.com`
  (connect-src) осознанны, не мёртвое: живой js/analytics.js шлёт beacon только
  после согласия пользователя.
- В рабочем дереве возможна работа параллельной сессии (weekly-calc и т.п.) — коммитит
  только оркестратор текущего прогона и только свои файлы; чужие правки в коммиты не брать.
- Пилот Jev (прогон jev-classify-converter, 2026-10-11, ADR 0018 доп.): Jev — внешний
  MCP, фетч текстов не часть пайплайна (редактор кладёт корпус в
  `calc/input/drafts/texts-<неделя>/`); классификатор не отбирает источники и не решает
  `covered:false` — это редактор (governance §10.1). Критерии пилота (index ±2 и тот же
  state, экономия редактора ≥50 %) зафиксированы до форвард-прогона — docs/jev-classification.md §7.
- `calc/classify.js`: merge не-счётных записей одного критерия берёт value = max —
  трактовка реализации, дизайн (§4/§6.1) её не задавал; пересмотреть по данным
  форвард-прогона. Известные мелкие дефекты: :129 `Array.isArray(it)` вместо
  `Array.isArray(it.review)`, :116–118 else-if глотает вторую ошибку схемы (value вместе
  с events при отклонённых весах) — неблокирующие, чинить отдельным таском.
- CSS-дизайн прогона site-design-revisions (2026-10-17, ADR 0033): `.cta-btn`
  (fallback-CTA в ячейке сетки hero) без `justify-self: start; align-self: center`
  растягивается на всю ячейку (align/justify stretch по умолчанию) в плиту; кнопка —
  по размеру контента. ≤480px: `.region-background` в ranked-строке без
  `flex-basis:100%` + `order:4` (`.region-row-head` получил `flex-wrap`) сжималась
  в узкую колонку из слов и выталкивала chevron. `js/sections/trust.js`: счётчик
  кластера — `` `${label}:\u00A0${count}` `` (NBSP после «Label:»), иначе число
  переносится сиротой на вторую строку в сетке `.trust-clusters`.
- Скриншотная верификация (headless Chrome; грабли прогона site-design-revisions):
  `--headless --screenshot --window-size=360` обрезает текст компонентов артефактно
  (мнимое «переполнение», которого нет в реальном рендере) — надёжен CDP:
  `Emulation.setDeviceMetricsOverride` + `Page.captureScreenshot`. Страница сбрасывает
  `window.scrollY` в 0 (рендер-цикл после согласий) — скролл для скриншота не работает;
  `captureBeyondViewport: true` + `clip` по координатам getBoundingClientRect. Два
  последовательных баннера согласия (регион → аналитика) закрываются кликом по кнопкам
  «Согласен»/«Не разрешать» перед скриншотами. Программный `focus()` не матчит
  `:focus-visible` (и `focus({focusVisible:true})` не работает) — диспетчеризовать
  реальный Tab через `Input.dispatchKeyEvent`.
- Цитаты источников (ADR 0041): поле `quotes` есть только у 09-20 (8 источников) и 09-27
  (6 источников, 7 цитат) — корпус `calc/input/drafts/texts-<неделя>/` в `.gitignore`,
  у остальных недель текстов нет, задним числом не выдумываются. В аккордеоне источника
  цитата показывается только если `url` источника драйвера/региона совпадает с записью
  `snapshot.sources` (у 09-27 — 0 совпадений из 14/27, у 09-20 — 1 и 4), поэтому полный
  список цитат недели живёт в витрине доверия (`quotedSources`). Проверка дословности —
  ворота `writeWeek`: без корпуса неделя с цитатой не пишется (ADR 0042).
- `calc/live-check.js` исполняет скачанный с сайта JS в `vm` — это не песочница: гонять
  только против своего домена; ожидание «19 недель» зашито (`EXPECTED_WEEK_COUNT`).
- Слой `precursor` — forward-only (ADR 0047): на диске он есть только у недель ≥ гейта
  10-25 (10-25 = 39, 11-01 = 48, 11-08 = 50, 11-15 = 54, 11-22 = 25, 11-29 = 46,
  12-06 = 38), у более ранних отсутствует;
  бэкфилл запрещён, ноль и отсутствие поля — разные вещи (сайт прячет блок, а не рисует
  «0 %»). Контракт проверяет `js/data.js`, число подгрупп — `PRECURSOR_SUBGROUPS = 8`
  (паритет с `engine.D9_SUBGROUPS`). Не поднимать methodology ради поля: расчёт не менялся.
- Форвардные якоря (ADR 0049): файлов `calc/input/anchors/forward-*.json` пока нет;
  схема живёт в `calc/forward-anchors.js`, а `calc/calibrate.js` их молча пропускает
  (нет `input.anchor`) — без этого фильтра грид k падал бы. Порядок «файл раньше записи»
  и таблица журнала — редакционная процедура, не ворота; параметры `k`/веса/пороги §9
  не трогаются до 8 строк таблицы.
- Поле `intersection` (ADR 0046, чужой прогон): критерий остаётся покрытым (q и порог
  драйвера его видят), но в скор драйвера/Д8/Д9 не входит; `validate` допускает только
  `boolean` и только на `covered: true`. Снапшот и `PARAMS.methodology` не меняются;
  во входах цепочки флага пока нет.
- Таблица состояния и порогов §9 / §1.2 / `js/risk.js` — три места одного числа:
  паритет пинит `tests/risk-scale-methodology.test.js`; `CLUSTERS` форвардных якорей
  сверяется с `SCALE` тем же тестом — переименование состояния ломает тест, а не журнал.
- `docs/calibration-journal.md` — источник истины по шкале; короткие версии (абзац
  `method.scale.*` на сайте, сноска METHODOLOGY §1.1) обязаны совпадать с ним по смыслу.
  Формулировка «порядковая», без «перцентиля» и «вероятности» (ADR 0048).

## Как здесь работает Autopilot

Сборка ведётся навыком `/autopilot`. Требования, спецификация и таски — в `.autopilot/`.
Прогресс — `.autopilot/dashboard.html`. Правило: требование из `manifest.md`
может снять только пользователь.

Если работа продолжается — скажи «продолжи автопилот»: состояние поднимется
из `.autopilot/state.js`, переспрашивать ничего не нужно.
<!-- autopilot:end -->
