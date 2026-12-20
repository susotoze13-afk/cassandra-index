# Спецификация: медиа-блок hero на сайте Cassandra Index

## Задача

Пользователь просит обновить сайт Cassandra Index и добавить в него два готовых медиа-файла — видео `velsvisual-output\variant-A-final-motion.mp4` и изображение `velsvisual-output\variant-A-final.png` (новый облик hero: тёмный фон, световые волны, две стеклянные карточки, корректный русский текст). Сейчас на сайте нет ни `<video>`, ни `<img>` (кроме favicon), а hero — плоская тёмная вёрстка с живыми данными.

## Решение

В hero главной страницы (`<section id="overview" class="hero">`) после блока живых карточек `.hero-numbers` и перед `.hero-actions` добавляется адаптивный медиа-блок `<figure class="hero-media" data-role="hero-media">`:

- **видео** `velsvisual-output/variant-A-final-motion.mp4` — 16:9, декоративное, без звука и без элементов управления: `muted`, `loop`, `playsinline`, `preload="none"`, `poster="velsvisual-output/variant-A-final.png"`, `aria-hidden="true"`, `tabindex="-1"`; автозапуск включает JS-модуль (`play()`), поэтому без JS и до запуска виден постер;
- **постер/резерв** `velsvisual-output/variant-A-final.png` — используется как `poster` видео и как отдельный `<img class="hero-media__poster">` (скрыт при работающем видео, показывается при `prefers-reduced-motion: reduce`);
- **подпись** `<figcaption data-i18n="hero.media.caption">` — «Макет оформления · числа иллюстративные»: зашитые в макет числа 65/74 не выдаются за живые данные, которые остаются в карточках выше;
- **доступность**: при `prefers-reduced-motion: reduce` видео скрыто CSS (`display: none`) и не запускается/останавливается JS, показывается статичный постер; фокус и скринридеры видео не перехватывает (`pointer-events: none`, `aria-hidden`, `tabindex="-1"`).

**Папка называется `velsvisual-output/` — дословно как в брифе.** Файлы копируются в проект в `velsvisual-output/` под исходными именами, ссылки на сайте — `velsvisual-output/variant-A-final-motion.mp4` и `velsvisual-output/variant-A-final.png`.

**Что значит «обнови сайт»:** изменения внесены в файлы сайта в репозитории (разметка, стили, JS, деплой-whitelist, тесты) и готовы к выкату; пуш в `master` и выкат на GitHub Pages — внешнее действие, выполняется только после явного согласия пользователя (правило 4 навыка Autopilot и правило AGENTS.md «пуш в master = автодеплой»).

Существующая вёрстка hero (заголовок, подзаголовок, даты, `.hero-numbers`, карточка региона/CTA, `.hero-actions`, `.hero-legal`, пикер, `a11y-live`), живые данные и интерактив **не меняются**. CSP не меняется: `default-src 'self'` покрывает `media-src`, `img-src 'self'` — постер. Папка `velsvisual-output/` добавляется в деплой-сборку отдельной строкой `cp -r velsvisual-output _site/` в `.github/workflows/deploy.yml`.

## Требования и приёмка

| ID | Что сделано | Приёмка |
|----|-------------|---------|
| R01 | Сайт Cassandra Index обновлён: в hero главной добавлен медиа-блок | Блок внутри `#overview`; порядок `#overview` → `#precursor` → `.trust-section` сохранён; `node --test` зелёный |
| R02 | Добавлен `velsvisual-output/variant-A-final-motion.mp4` | Файл существует в проекте, непустой, сигнатура `ftyp`; подключён как `<source type="video/mp4">` |
| R03 | Добавлен `velsvisual-output/variant-A-final.png` | Файл существует в проекте, непустой, PNG-сигнатура; используется как `poster` и `.hero-media__poster` |
| R04i | Источник — `C:\Users\1\oc-temp\opencode\ui-research-cassandra\velsvisual-output\`; имена и имя папки сохранены | Размеры скопированных файлов совпадают с исходниками (3 165 292 и 1 685 352 байт) |
| R05i | Блок `.hero-media` в hero главной, адаптивный | Внутри `#overview` после `.hero-numbers` и до `.hero-actions`; ширина 100%, `aspect-ratio: 16 / 9`, без горизонтального скролла на 320px |
| R06i | Корректное воспроизведение в браузере | `muted`, `loop`, `playsinline`, `preload="none"`, без `controls`; JS `initHeroMedia` вызывает `play()` (с `.catch`); без JS виден постер |
| R07i | Доступность и `prefers-reduced-motion` | CSS при `reduce` скрывает видео и показывает постер; JS `heroMediaAllowed(true) === false`, видео ставится на паузу; `aria-hidden="true"`, `tabindex="-1"`, `pointer-events: none`; звука нет |
| R08i | Сайт остаётся рабочим | `node --test` зелёный; после правок `js/**` выполнен `node build.js`; `tests/hero-media.test.js` покрывает файлы, разметку, CSS, JS-функцию, i18n, `deploy.yml`; существующие пины не изменены |
| R09i | Медиа попадает в деплой-сборку | В `.github/workflows/deploy.yml` в шаге «Stage site files» есть `cp -r velsvisual-output _site/` после `cp -r blog _site/`; строка `cp -r css js data _site/` не изменена; пуш/выкат не выполнялись |
| R10i | Мета-инструкции Autopilot | Навык `autopilot` загружен через инструмент `skill`; оркестратор прошёл фазы preflight → manifest → briefing → spec → plan → build → review → final; состояние в `.autopilot/2026-12-20-hero-media--wip/`; вопросы — только как ASSUMPTION в отчёте |

## Проработка и добавления

- **R02.1** — видео декоративное, без звука и управления: `muted`, `loop`, `playsinline`, `preload="none"`, без `controls`, `aria-hidden="true"`, `tabindex="-1"`, `pointer-events: none`.
- **R06.1** — автозапуск через JS-модуль (`play()` с `.catch`), без JS остаётся постер.
- **R07.1** — `prefers-reduced-motion: reduce`: CSS скрывает видео и показывает постер, JS не запускает/ставит на паузу, слушает смену медиа-запроса.
- **R08.1** — инженерные проверки: новый `tests/hero-media.test.js`, `node build.js`, неизменность CSP (`tests/csp.test.js` не трогаем).
- **R09.1** — деплой-whitelist: `cp -r velsvisual-output _site/` отдельной строкой, `cp -r css js data _site/` не менять.
- **R10.1** — процесс Autopilot: навык загружен через `skill`, роль оркестратора, состояние в `.autopilot/`, коммиты — оркестратор.
- **A01 → R01** — подпись `figcaption[data-i18n="hero.media.caption"]` под медиа-блоком, чтобы иллюстративные числа макета не принимались за живые данные.

## Решения по реализации

- **Разметка статическая в `index.html`** (прогрессивное улучшение): без JS виден постер (`<video poster>`), видео не запускается; автозапуск добавляет JS. `aria-hidden="true"` и `tabindex="-1"` на видео, `alt=""` у fallback-картинки — блок декоративный, подпись несёт смысл.
- **Новый модуль `js/sections/hero-media.js`** (импортируется из `js/sections/hero.js` одной строкой): чистый шов `heroMediaAllowed(reducedMotion)` → boolean; идемпотентная `initHeroMedia(root)` ищет `[data-role="hero-video"]`, проверяет `matchMedia('(prefers-reduced-motion: reduce)')`, запускает `play()` (с `.catch(() => {})`) или ставит `pause()`, подписывается на изменение медиа-запроса один раз (`root.dataset.heroMediaBound`). На верхнем уровне нет `document`/`window`, нет `innerHTML` (конвенция проекта).
- **CSS** — отдельный блок `/* ---------- Hero media ---------- */` в `css/styles.css` (вне precursor-скоупа), только токены `--border`, `--surface`, `--text-secondary`; `aspect-ratio: 16 / 9`, `border-radius: 12px`, `border: 1px solid var(--border)`, `background: var(--surface)`, `object-fit: cover`, `pointer-events: none` у видео/постера. `@media (prefers-reduced-motion: reduce)` скрывает `.hero-media__video` и показывает `.hero-media__poster`.
- **i18n**: ключ `hero.media.caption` в `DICTS.ru` (только RU, без запрещённой лексики); в HTML — дефолтный русский текст + `data-i18n`.
- **Деплой**: `cp -r velsvisual-output _site/` отдельной строкой после `cp -r blog _site/`; строку `cp -r css js data _site/` не трогать (регексы `tests/site-pages.test.js`). CSP не трогать (`tests/csp.test.js` пинит строку целиком).
- **Сборка/проверка**: после правок `js/**` — `node build.js` (сам включит новый модуль в `js/bundle.js` и обновит `?v=` в `index.html`); затем `node --test` из корня без аргументов.

## Границы и швы

См. `interfaces.md`.

## Вне рамок

| Что | Почему не сейчас |
|-----|------------------|
| Пуш в `master` и выкат на GitHub Pages | Внешнее действие — отдельный вопрос пользователю (правило 4 навыка); готовим «готово к релизу» |
| Замена текущей вёрстки hero на статичный макет/видео | Макет содержит зашитые числа и не заменяет живые данные, выбор региона и i18n; по брифу — «добавь», а не «замени» |
| Пережатие/оптимизация MP4 и PNG, WebP/AVIF, адаптивные `srcset` | Бриф просит добавить конкретные файлы; исходники 3,17 МБ и 1,69 МБ приемлемы, `preload="none"` и постер снижают стартовую нагрузку |
| Звук, элементы управления, субтитры у видео | Видео декоративное, исходник без звука; управление не требуется |
| Добавление `*.mp4 binary` в `.gitattributes` | Не требуется: git определяет бинарь по содержимому; PNG уже покрыт |

## Открытые места

Нет плейсхолдеров: все пользовательские факты (файлы, тексты подписи) определены в этой сборке.
