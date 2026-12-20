# 01 — Медиа-блок hero: видео, постер, стили, JS-политика, деплой и тесты

**Требования:** R01, R02, R03, R04i, R05i, R06i, R07i, R08i, R09i, R10i
**Зависит от:** —
**Зона:** `velsvisual-output/` · `index.html` · `css/styles.css` · `js/sections/hero-media.js` · `js/sections/hero.js` · `js/i18n.js` · `js/bundle.js` · `.github/workflows/deploy.yml` · `tests/hero-media.test.js`
**Волна:** 1
**Ревью:** нет
**Модель:** обычная

## Что должно заработать

На главной странице сайта Cassandra Index в hero (секция `#overview`) появляется адаптивный медиа-блок `figure.hero-media` с видео нового макета A (`velsvisual-output/variant-A-final-motion.mp4`) и постером (`velsvisual-output/variant-A-final.png`). Видео запускается автоматически (muted, loop, playsinline, без звука и управления), показывает постер до запуска и без JS; при `prefers-reduced-motion: reduce` видео скрыто и остановлено, показан статичный постер. Под медиа — подпись через i18n. Существующие живые данные и интерактив hero не меняются. Папка `velsvisual-output/` попадает в деплой-сборку. Новый `tests/hero-media.test.js` и весь `node --test` зелёные, `node build.js` выполнен.

## Из брифа, дословно

> «обнови сайт -Индекс кассандры - добавь velsvisual-output\variant-A-final-motion.mp4 и velsvisual-output\variant-A-final.png»

## Разделы спецификации

«Решение», «Требования и приёмка» (R01–R10i), «Проработка и добавления» (R02.1, R06.1, R07.1, R08.1, R09.1, R10.1, A01 → R01), «Решения по реализации», «Границы и швы» (`interfaces.md`).

## Исходные данные (факты разведки, `notes.md`)

- Исходники: `C:\Users\1\oc-temp\opencode\ui-research-cassandra\velsvisual-output\variant-A-final-motion.mp4` (3 165 292 байт) и `...\variant-A-final.png` (1 685 352 байт). В проекте папки `velsvisual-output/` нет, `media/` не создавать — имя папки в проекте `velsvisual-output/` (как в брифе).
- CSP `index.html:14` не менять (`tests/csp.test.js:22-28` пинит строку целиком); `default-src 'self'` покрывает видео, `img-src 'self'` — постер.
- `index.html`: вставить блок после `</div>` блока `.hero-numbers` (закрывается на строке 107) и до `<div class="hero-actions">` (строка 111). Существующие id/`data-role` hero не трогать. Файл сохранять в LF (в рабочем дереве сейчас CRLF — проверить `git diff --stat`, чтобы не было переписывания всего файла).
- `css/styles.css`: блок правил добавить рядом с hero-правилами (после `.cta-btn`/`.region-picker`, до `@media (max-width: 680px)` на строке 290), НЕ внутри precursor-скоупа (`.precursor-section {` на 2486). Файл — LF, UTF-8, без битой кириллицы (`tests/seo-pages.test.js:216-224`).
- `js/sections/hero.js`: экспорты `formatDelta, deltaArrow, isBackgroundRegion, displayedPlace, refineRegionFromCoords` не ломать (`tests/hero.test.js`). Импорт нового модуля — одной строкой `import { initHeroMedia } from './hero-media.js';`. Вызов `initHeroMedia(root);` в `render(appState)` (идемпотентно, `render` вызывается многократно).
- `js/sections/hero-media.js`: только `export function ...` (один декларатор), однострочные импорты, без `export default`; на верхнем уровне нет `document`/`window`; без `innerHTML`.
- `js/i18n.js`: ключи в `DICTS.ru` рядом с `hero.*` (строки 21–30); `tests/lexicon.test.js` сканирует весь словарь на запрещённую лексику; `hero.title`/`hero.legal.disclaimer`/`disclaimer.full` не менять.
- `build.js`: после правок `js/**` запустить `node build.js` — он включит новый модуль в `js/bundle.js` и обновит `?v=` в `index.html`; руками бандлы и `?v=` не править.
- `.github/workflows/deploy.yml`: в шаге «Stage site files» (строки 32–45) после `cp -r blog _site/` добавить отдельную строку `cp -r velsvisual-output _site/`; строку `cp -r css js data _site/` не менять (`tests/site-pages.test.js:74,159`).
- Команда проверки: `node --test` из корня без аргументов; один файл — `node --test tests/<имя>.test.js`.
- Новый модуль `css`: цвета только токенами `--border`, `--surface`, `--text-secondary`; стили видео/постера `pointer-events: none`; `aspect-ratio: 16 / 9`; `border-radius: 12px`.

## Product-Engineering skills

- Apply `ui-design` § Build and judge screens (framework-agnostic part): медиа-блок использует только токены, декоративен, не конкурирует с CTA «Узнать риск для моего региона», адаптивен до 320px, не перехватывает фокус.
- `test-harness`: контракт проверок — `tests/hero-media.test.js` в стиле `node:test` + `node:assert/strict`, без DOM-фреймворков; DOM-логику проверять через чистую функцию и/или поддельный `document` с восстановлением в `finally`.

## Критерии приёмки

- [ ] В проекте есть `velsvisual-output/variant-A-final-motion.mp4` и `velsvisual-output/variant-A-final.png`; размеры совпадают с исходниками (3 165 292 и 1 685 352 байт); mp4 начинается с `ftyp`-сигнатуры, png — с PNG-сигнатуры.
- [ ] В `index.html` внутри `#overview` после `.hero-numbers` и до `.hero-actions` есть `figure.hero-media[data-role="hero-media"]` с `<video ... data-role="hero-video" muted loop playsinline preload="none" poster="velsvisual-output/variant-A-final.png" aria-hidden="true" tabindex="-1">` без `controls`, с `<source src="velsvisual-output/variant-A-final-motion.mp4" type="video/mp4">`, `<img class="hero-media__poster" src="velsvisual-output/variant-A-final.png" alt="" ...>`, `figcaption[data-i18n="hero.media.caption"]`; CSP-строка не изменена; существующие id/`data-role` hero на месте.
- [ ] В `css/styles.css` есть блок `/* ---------- Hero media ---------- */` с `.hero-media`, `.hero-media__video`, `.hero-media__poster`, `.hero-media__caption` (`aspect-ratio: 16 / 9`, `max-width: 100%`, токены, `pointer-events: none`) и `@media (prefers-reduced-motion: reduce)` скрывает `.hero-media__video` и показывает `.hero-media__poster`.
- [ ] `js/sections/hero-media.js` экспортирует `heroMediaAllowed(reducedMotion)` (true → false, иначе true) и `initHeroMedia(root)`; `hero.js` импортирует и вызывает `initHeroMedia`; в новом модуле нет `innerHTML` и обращений к `document`/`window` на верхнем уровне.
- [ ] В `js/i18n.js` в `DICTS.ru` есть `hero.media.caption` = «Макет оформления · числа иллюстративные»; `node --test tests/lexicon.test.js` и `tests/i18n.test.js` зелёные.
- [ ] В `.github/workflows/deploy.yml` в шаге «Stage site files» есть отдельная строка `cp -r velsvisual-output _site/`; строка `cp -r css js data _site/` не изменена.
- [ ] `node build.js` выполнен: `js/bundle.js` содержит `initHeroMedia`/`heroMediaAllowed`, `?v=` в `index.html` обновлён; `node --test tests/hero-media.test.js`, `tests/bundle-stamp.test.js`, `tests/site-pages.test.js`, `tests/csp.test.js`, `tests/precursor-ui.test.js` зелёные.
- [ ] `node --test` из корня — все тесты зелёные (0 fail); `git status` показывает только файлы зоны таска (и чужие файлы не тронуты); коммит не делается.
