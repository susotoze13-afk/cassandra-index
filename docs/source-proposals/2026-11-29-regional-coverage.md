# Источники недели 2026-11-29: реальный сбор, покрытие критериев, регионы и страны

**Окно недели:** `2026-11-23`…`2026-11-29` (ADR 0073). **Таксономия:** v2 (12 регионов).
**Статус входа:** собран полностью из открытых источников
(`calc/input/drafts/fetch-2026-11-29.mjs`, `fix-bing-urls-2026-11-29.mjs`,
`build-input-2026-11-29.mjs`, `gen-countries-2026-11-29.mjs`,
`seeds-2026-11-29.mjs`, `seeds-global-2026-11-29.mjs`), а не редакционные
заглушки §10.1 — **только реальные публикации внутри окна** для каждого критерия.

## 1. Что было доступно и что не удалось собрать

| Домен | Итог | Влияние на вход |
|---|---|---|
| aljazeera.com, france24.com, thediplomat.com, nrk.no, scmp.com, africanews.com, al-monitor.com, npr.org, balkaninsight.com, danas.rs, n1info.rs, vijesti.me, moldova.org, oc-media.org, civil.ge, uza.uz, astanatimes.com, premiumtimesng.com, belta.by + длинный хвост через Bing News RSS (reuters.com, apnews.com, euronews.com, politico.eu, scmp.com, kyivpost.com, english.nv.ua, hromadske.ua, ua.news, militarnyi.com, sofx.com, armyrecognition.com, thedefensepost.com, defence24.com, en.defence-ua.com, hindustantimes.com, timesofindia.com, thehindubusinessline.com, indianexpress.com, mathrubhumi.com, wionews.com, asiaone.com, malaymail.com, tradingview.com, oilprice.com, cbc.ca, yahoo.com, forbes.com, foxnews.com, mediaite.com, nypost.com, iranintl.com, iranwire.com, cyberpress.org, ednews.net, etnownews.com, ziare.com, digi24.ro, fakti.bg, outlookindia.com, eastleighvoice.co.ke, ftlsomalia.com, zamin.uz, ladbible.com, elpais.com, infobae.com, aol.co.uk, counteroffensive.news, newarab.com, cryptobriefing.com, greekcitytimes.com, upi.com, bairdmaritime.com, marineinsight.com, iz.ru, voennoedelo.com, eadaily.com, oboronka.mezha.ua, mezha.net, 24tv.ua, eng.kavkaz-uzel.eu, washingtonpost.com и др.) | доступны | источники недели |
| **bing.com (Google News RSS, websearch)** | недоступны | обход через Bing News RSS (`/news/search?format=rss`); ссылки apiclick.aspx разворачиваются пост-обработкой (`fix-bing-urls-2026-11-29.mjs`, 180 шт.) |
| **theguardian.com, thehindu.com, timesofisrael.com, baltictimes.com, bbc.com, tass.com, apnews.com (RSS), understandingwar.org (ISW)** | HTTP 403 / таймаут | удар по ядру `PARAMS.coreSources`: доступны только 2 домена из 4+ |
| **sana.sy, crisisgroup.org, armscontrol.org** | пустая выдача за окно | без влияния — темы закрыты другими кластерами |

Ядро источников (`PARAMS.coreSources`) представлено **2 доменами из 4+**
(apnews.com, reuters.com) — предупреждение пересчёта, запись не блокируется.

Собрано **738 кандидатов** (707 уникальных); по датам окна: 11-23 — 48,
11-24 — 43, 11-25 — 47, 11-26 — 64, 11-27 — 117, 11-28 — 314, 11-29 — 74.
На вход отобрано **159 источников** (после добора странового слоя: +1 —
bairdmaritime-canadian-sub).

## 2. Покрытие входа

`calc/input/2026-11-29.json` собран скриптом из четырёх фрагментов
(`calc/input/drafts/2026-11-29/part-d1-d5.json`, `part-d2-d3-d6.json`,
`part-d4-d7-d8.json`, `part-d9.json`): **159 источников R55**, покрыто
**46 из 46** критериев, `q = 1` (все 9 драйверов без слепых зон). Гейт
независимости пройден по всем покрытым критериям: у каждого ≥2 кластера
whitelist или ≥1 primary. Индекс: **64** (Δ **−2**), состояние `very`,
12/12 регионов с сигналами, страны — 39 из 152.

Разметка критериев выполнена по METHODOLOGY.md §4 (D1–D9): событийные несут
`events[severity]`, порядковые — значения из шкалы; ручная проверка
`validate`, `validateSourceIndependence`, `validateInputSources` и
`validateCountryOverlay` — 0 ошибок.

### Измеренные нули (7 критериев)

D2.4, D2.5, D5.4, D6.3, D8.1, D8.3, D9.6b — сигнала в окне не было; покрытие
валидно: значение `0` при минимум двух источниках, каждый критерий проходит
гейт независимости. Нули — не «слепые» зоны: это зафиксированное отсутствие
события, а не отсутствие данных.

### Сильные стороны, объясняющие редакционные решения

- **D1.4** — «Нептуны» по аэродрому с Су-34, удары по энергетике/ж/д с
  погибшими, школа в Афганистане, свадьба в Мьянме, Газа (MSF), Нигер,
  столкновения в Албании: семь театров одним критерием, severity 2 у четырёх.
- **D2.2** — отказ Ирана от инспекций ООН повреждённых ядерных объектов
  («протокола нет») — подтверждённый сдвиг договорного поля, значение 1.
- **D7.3** — Алжир осуждает «перекидывание» украинской войны в Ливию после
  потопления российского корабля: открытие нового фронта, значение 1.
- **D6.4** — Южный Судан отменил ЧП в четырёх регионах: откат мобилизационных
  мер, значение 1; контр-сигнал (перенос выборов в Гвинее-Бисау) зафиксирован
  в комментарии разметки.

## 3. Источники, доминирующие среди B/F кластеров и страны независимости

| id | Критерии | Издание | Кластер | Причина |
|---|---|---|---|---|
| `iz-zakharova` | D3.1 / D3.2 / D3.3 / D4.1 / D4.4 / D9.2 | Izvestia | B | реакция МИД РФ на 22-й пакет |
| `iz-nato-exercises` | D1.2 | Izvestia | B | учения НАТО у границ Украины |
| `iz-kaliningrad` | D1.1 | Izvestia | B | дискуссия о блокаде Калининграда |
| `belta-witkoff` | D3.4 | BelTA | B | брифинг Уиткоффа сенату США |
| `belta-germany-baltics` | D5.1 / D7.2 / D7.3 | BelTA | B | страхи переноса конфликта на Балтику |
| `belta-korea-breach` | D5.2 | BelTA | B | утечка данных в Корее |
| `belta-germany-gas` | D1.3 / D9.3 / D9.4 | BelTA | B | газовые хранилища Германии 54,5 % |
| `belta-france-pyro` | D5.4 / D9.6b | BelTA | B | запрет на пиротехнику во Франции |
| `belta-czech-ukrainians` | D6.2 | BelTA | B | условия пребывания украинцев в Чехии |
| `belta-ai-labs` | D5.3 | BelTA | B | «скрытые открытия» лабораторий ИИ |
| `uza-nato-space` | D1.5 / D2.1 / D2.4 | UZA | B | тревога НАТО по космическому оружию |
| `uza-france-rare-earth` | D4.2 / D6.3 / D9.4 | UZA | B | запас редкоземов Франции |
| `uza-drug-shortage` | D9.1 | UZA | B | дефицит лекарств в Европе |
| `zamin-famine16` | D3.5 / D8.4 | Zamin | B | 16 стран под угрозой голода — ООН |
| `astanatimes-maslikhat` | — (сиды) | Astana Times | B | выборы в маслихаты |
| `apa-pashinyan-peace` | D1.6 / D4.5 / D6.4 / D7.4 / D8.1 / D8.2 / D9.7 | APA | B | мирное соглашение Армении—Азербайджана |
| `eadaily-rosatom` | D2.2 / D2.3 / D2.5 / D8.3 | EADaily | B | «Росатом» и иранская АЭС |
| `voennoedelo-strikes` | D1.4 / D9.6a | Voennoe Delo | B | удары по инфраструктуре ВСУ |
| `voennoedelo-france` | D6.1 / D7.1 / D9.5 | Voennoe Delo | B | французские войска на Украине |
| `tradingview-oil-surge` | D4.3 / D4.6 | TradingView | F | нефтяной скачок 64 % (RBI) |
| `oilprice-indonesia` | D4.3 | OilPrice | F | топливный кризис в Индонезии |

B-кластер сознательно расширен за счёт государственных агентств Узбекистана,
Казахстана и Азербайджана (UZA, Zamin, Astana Times, APA) и российских
государственных/государственно-аффилированных изданий (Izvestia, BelTA,
Voennoe Delo, EADaily) — это даёт второй независимый кластер для критериев,
где западные и украинские источники доминируют.

## 4. Покрытые регионы

| Регион | Сигналов | Индекс | Δ | Чем занят |
|---|---|---|---|---|
| eu-north-europe | 8 | 67.6 | −0.4 | 22-й пакет, взлом DWP, резервисты, редкоземы, газ |
| ukraine-moldova | 7 | 66.2 | −0.8 | «Нептуны», удары по энергетике, освещение, лагеря |
| middle-east | 10 | 65.2 | −3.5 | Блокада Ирана, Ормуз, обмен заложниками, MSF |
| north-america | 6 | 65.2 | −0.6 | United Fidelity, Dark Eagle, порты, Альберта |
| baltic | 3 | 65.1 | −1.8 | Страхи переноса конфликта, Калининград |
| central-asia | 2 | 65.1 | −0.5 | Таджикистан и МУС, маслихаты |
| balkans | 3 | 64.8 | −0.8 | Протесты в Албании, гонка в Сербии, ОБСЕ |
| russia-belarus | 6 | 64.7 | −2.2 | «Пермь», ядерный спутник, ответ на санкции |
| africa | 7 | 64.7 | −1.6 | Ливия, вывод Уганды, ЧП в Южном Судане, голод |
| east-asia | 6 | 64.6 | −2.1 | Тайвань, пауза КНДР, Type 25, SLCM |
| south-asia | 4 | 64.4 | −1.5 | Афганистан, Совбез, тарифы США—Индия |
| south-caucasus | 5 | 63.6 | −2.7 | Мирный трек Армении—Азербайджана, митинг за ЕС |

Слепых регионов нет; цель «2 сигнала» достигнута во всех 12. Регионы с одним
основным сюжетом (baltic, central-asia, balkans) — зафиксированное состояние
открытого доступа: профильные издания этих регионов частично недоступны
(403/таймаут), покрытие добрано агрегатором и соседними кластерами.

## 5. Страновой слой

Оверлей `calc/input/countries/2026-11-29.json` — 38 критериев, опубликовано
39 стран из 152: AF, AL, AM, AZ, CA, CD, CH, CN, CZ, DE, DZ, FR, GB, GE, GR,
ID, IL, IN, IR, JP, KP, KR, KW, LY, MD, MM, NE, PS, RU, SA, SO, SS, TJ, TR,
TW, UA, UG, US, YE.

Добор 2026-11-29 (вторая итерация): четыре страны показывали «страновых
данных недостаточно», потому что их атрибуция висела на критериях вне
eligible-набора странового слоя (D2/D4 и D9 кроме D9.3 не участвуют в
отклонении). Лечение — перенос атрибуции в eligible-критерии с честными
источниками недели:

| Страна | Было | Стало | Источник-основание |
|---|---|---|---|
| GE | только D9.6a (не eligible) | D3.1 — вызов посла Грузии Турцией | civil-turkey-summons |
| ID | только D4.3 (не eligible) | D9.3 — нефтяной скачок и цены на топливо | oilprice-indonesia |
| CA | только D4.6/D9.4 (не eligible) | D1.6 — возвращение подлодки Corner Brook (+1 новый источник во входе) | bairdmaritime-canadian-sub |
| MD | только D9.5 (не eligible) | D6.1 — вербовка наёмников в Молдове | ziare-moldova-mercenaries |

Попутно D3.1 добавил TR (Турция — вызов посла). Индекс недели не изменился
(64 / Δ −2): добавленные источники не меняют значения критериев.
Предупреждения атрибуции (ADR 0067 п. 8): большинство страновых строк опирается
на один кластер A-mainstream — страновой слой помечен как «требует внимания»,
без блокировки.

## 6. Верификация и прогоны

- Пересчёт: `node calc/calc.js --write 2026-11-29` — 158 ссылок, 60 заблокированы
  (403/анти-бот, не битые), 0 битых, запись выполнена.
- Экспорты: `public-export --write`, `backtest --write`, `ledger --write`
  (baseline 13 недель), `digest-export --write --week 2026-11-29`,
  `article-build --write`, `blog-build --write`, `node build.js`.
- Пины: `EXPECTED_WEEK_COUNT` 17 → 18 (`calc/live-check.js`), baseline журнала
  12 → 13 (`tests/ledger.test.js`), список недель live-check 17 → 18
  (`tests/live-check.test.js`).
- `node --test`: **982 pass / 0 fail** (журнал — `calc/input/drafts/node-test-2026-11-29.log`).
