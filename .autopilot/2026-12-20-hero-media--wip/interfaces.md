# Интерфейсы

## Границы, решённые в спецификации

- **Медиа-файлы.** Владелец — папка `velsvisual-output/` в корне репозитория (имя дословно как в брифе). `velsvisual-output/variant-A-final-motion.mp4` и `velsvisual-output/variant-A-final.png` — побайтовые копии исходников из `C:\Users\1\oc-temp\opencode\ui-research-cassandra\velsvisual-output\`; имена и содержимое не меняются. Другие модули читают их только по этим относительным URL.
- **Разметка hero.** Владелец — `index.html`, секция `#overview`. Новый блок `<figure class="hero-media" data-role="hero-media">` вставляется после `</div>` блока `.hero-numbers` и до `<div class="hero-actions">`. Внутри: `<video class="hero-media__video" data-role="hero-video" muted loop playsinline preload="none" poster="velsvisual-output/variant-A-final.png" aria-hidden="true" tabindex="-1">` с `<source src="velsvisual-output/variant-A-final-motion.mp4" type="video/mp4">`; `<img class="hero-media__poster" src="velsvisual-output/variant-A-final.png" alt="" width="2560" height="1440" loading="lazy" decoding="async">`; `<figcaption class="hero-media__caption" data-i18n="hero.media.caption">Макет оформления · числа иллюстративные</figcaption>`. Существующие id/`data-role` hero не меняются; `id="overview"` остаётся раньше `data-section="precursor"` и `.trust-section`.
- **Стили.** Владелец — `css/styles.css`, блок `/* ---------- Hero media ---------- */` рядом с правилами hero (после `.cta-btn`/`.region-picker`, до `@media (max-width: 680px)`; не внутри precursor-скоупа). Классы: `.hero-media`, `.hero-media__video`, `.hero-media__poster`, `.hero-media__caption`. Только токены `--border`, `--surface`, `--text-secondary`; `aspect-ratio: 16 / 9`, `border-radius: 12px`, `border: 1px solid var(--border)`, `background: var(--surface)`, `object-fit: cover`, `pointer-events: none` у видео/постера. `@media (prefers-reduced-motion: reduce)`: `.hero-media__video { display: none; }`, `.hero-media__poster { display: block; }`.
- **JS-модуль.** Владелец — `js/sections/hero-media.js`. Экспортирует: `heroMediaAllowed(reducedMotion)` → boolean (`false` при `reducedMotion === true`, иначе `true`); `initHeroMedia(root)` → `void` — идемпотентна по `root.dataset.heroMediaBound`, находит `[data-role="hero-video"]`, подписывается на `window.matchMedia('(prefers-reduced-motion: reduce)')` (с guard `typeof document/window === 'undefined'`), при `heroMediaAllowed(...)` вызывает `video.play()` с `.catch(() => {})`, иначе `video.pause()`. На верхнем уровне нет обращений к `document`/`window`, нет `innerHTML`, только однострочные `import`, один декларатор в `export`. `js/sections/hero.js` импортирует `initHeroMedia` и вызывает её в `render(appState)` (повторные вызовы безопасны).
- **i18n.** Владелец — `js/i18n.js`: ключ `hero.media.caption` в `DICTS.ru` рядом с `hero.*`; значение «Макет оформления · числа иллюстративные». Другие значения не меняются.
- **Деплой.** Владелец — `.github/workflows/deploy.yml`, шаг «Stage site files»: отдельная строка `cp -r velsvisual-output _site/` после `cp -r blog _site/`; строку `cp -r css js data _site/` не менять; CSP в `index.html` не менять.
- **Тесты.** Владелец — новый `tests/hero-media.test.js` (стиль `node:test` + `node:assert/strict`). Пинит: наличие/непустоту/сигнатуры файлов `velsvisual-output/*`; разметку `.hero-media` внутри `#overview` (порядок после `.hero-numbers`, до `.hero-actions`), атрибуты видео/источника/постера/подписи; CSS-правила и `prefers-reduced-motion`; `heroMediaAllowed`; отсутствие `innerHTML` в `hero-media.js`; ключ `hero.media.caption`; наличие `cp -r velsvisual-output _site/` в `deploy.yml` и сохранность `cp -r css js data _site/`. Существующие тесты (`csp`, `site-pages`, `precursor-ui`, `bundle-stamp`, `lexicon`) не ослаблять.
- **Граница коммита.** Исполнители не коммитят; файлы остаются в рабочем дереве, оркестратор коммитит только свои пути.
- **Граница сети/сборки.** Никаких npm-зависимостей; `node build.js` — единственный писатель `js/bundle*.js` и `?v=` в HTML; `node --test` — единственная команда проверки.

## Правила проекта (для исполнителей)

- **Стек:** Node ≥ 18, чистый ESM (кроме CommonJS `build.js`), ноль зависимостей — ничего не устанавливать.
- **Одна команда проверки:** `node --test` из корня репозитория (без аргументов). Один файл: `node --test tests/<имя>.test.js`.
- **Сборка фронта:** после любой правки `js/**` обязателен `node build.js` (бандлы и `?v=` коммитятся, руками не править).
- **DOM:** только `document.createElement` + `textContent`, без `innerHTML` в новом коде; строки — только через `js/i18n.js`; цвета — только CSS-токены.
- **CSP:** строку CSP в `index.html:14` не менять (`tests/csp.test.js` пинит её целиком); `default-src 'self'` уже разрешает `media/`, `img-src 'self'` — постер.
- **deploy.yml:** `cp -r css js data _site/` не менять (регексы `tests/site-pages.test.js:74,159`); `velsvisual-output/` — отдельной строкой.
- **Нельзя трогать:** `cassandra-index-prototype.html`, `PRD_Casandra_Index.md`, `METHODOLOGY.md`, `data/public/**` и прочие производные, `js/bundle*.js` руками, чужие файлы `.autopilot/`. `index.html` и `css/styles.css` — LF, UTF-8, без битой кириллицы.
- **Секреты:** не читать и не записывать.

## Договорились (из `carried.md`, дословно)

- Окно недели — 7 календарных дней W−6…W (ADR 0073); слова брифа с годом 2027 трактованы как опечатка (неделя 2026-12-06).
- Собранная история не бэкфиллится (ADR 0077), слепых регионов не оставляем (ADR 0076), `Δ_region` наружу не публикуется (ADR 0072).
- Дайджест-отправка (`digest-send.js`), форвардный якорь ADR 0049 и статья недели в эту сборку не входили.
- Пуш в `master` = автодеплой: не выполнен, ждёт явного согласия пользователя.

## Что построили готовые таски

### T01 — медиа-блок hero (готов)

- **Файлы медиа:** `velsvisual-output/variant-A-final-motion.mp4` (3 165 292 байт) и `velsvisual-output/variant-A-final.png` (1 685 352 байт) — побайтовые копии исходников.
- **JS-контракт (`js/sections/hero-media.js`):** `heroMediaAllowed(reducedMotion)` → boolean (`false` при `reducedMotion === true`); `initHeroMedia(root)` → `void`, идемпотентна по `root.dataset.heroMediaBound`, слушает `matchMedia('(prefers-reduced-motion: reduce)')`, вызывает `video.play()` с `.catch(() => {})` или `video.pause()`. Импортируется и вызывается в `js/sections/hero.js`.
- **DOM-контракт:** `figure.hero-media[data-role="hero-media"]` внутри `#overview` после `.hero-numbers` и до `.hero-actions`; `video.hero-media__video[data-role="hero-video"]` (`muted`, `loop`, `playsinline`, `preload="none"`, `poster="velsvisual-output/variant-A-final.png"`, `aria-hidden="true"`, `tabindex="-1"`, без `controls`) + `source[src="velsvisual-output/variant-A-final-motion.mp4"][type="video/mp4"]`; `img.hero-media__poster[src="velsvisual-output/variant-A-final.png"]`; `figcaption.hero-media__caption[data-i18n="hero.media.caption"]`.
- **CSS-контракт:** блок `/* ---------- Hero media ---------- */` в `css/styles.css`; классы `.hero-media`, `.hero-media__video`, `.hero-media__poster`, `.hero-media__caption`; `aspect-ratio: 16 / 9`, токены `--border`/`--surface`/`--text-secondary`, `pointer-events: none`; `@media (prefers-reduced-motion: reduce)` скрывает видео и показывает постер.
- **i18n:** ключ `hero.media.caption` = «Макет оформления · числа иллюстративные».
- **Деплой:** в `.github/workflows/deploy.yml` добавлена строка `cp -r velsvisual-output _site/`; строка `cp -r css js data _site/` не изменена.
- **Побочный вывод `node build.js`:** `js/bundle.js` включает новый модуль; `js/bundle-privacy.js` и `?v=` в `privacy.html` обновлены автоматически (в `bundle-privacy` входит `js/i18n.js` с новым ключом). Это ожидаемо.
- **Тесты:** `tests/hero-media.test.js` — 14 проверок; полный `node --test` — 1016/0.
- **F1 (ремонт ветки):** `.hero-media__poster` и `.hero-media__video` получили `height: auto` — при `prefers-reduced-motion: reduce` постер сохраняет 16:9 (высота `figure.hero-media` ≈ 649px при ширине 1080px) и не растягивается по HTML-атрибуту `height="1440"`; тест пинит `height: auto` у обоих селекторов.
- **Уборка:** throwaway-прототип `prototype-hero.html` (создан ранее, не входил в репозиторий) убран из корня проекта в `C:\Users\1\oc-temp\opencode\ui-research-cassandra\prototype-hero.html`, чтобы не ломать `site-pages`/`blog`/`indices-audit` тесты.

