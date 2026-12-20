# F1 — Постер hero при prefers-reduced-motion: не растягивать по атрибуту height

**Требования:** R03, R05i, R07i
**Зависит от:** —
**Зона:** `css/styles.css` · `tests/hero-media.test.js`
**Волна:** 2
**Ревью:** да — ремонт ветки
**Модель:** сильная

## Что должно заработать

При `prefers-reduced-motion: reduce` видео скрыто, показывается постер `.hero-media__poster`. Сейчас у `<img class="hero-media__poster" width="2560" height="1440">` в CSS нет `height: auto`, поэтому HTML-атрибут `height="1440"` задаёт изображению высоту 1440px: при ширине 1080px блок `.hero-media` вырастает до ~1483px, постер обрезается/искажается (замер Playwright: `fig h=1483` вместо 649). Нужно вернуть пропорцию 16:9: добавить `height: auto` правилам `.hero-media__poster` и `.hero-media__video` и закрепить это тестом.

## Из брифа, дословно

> «добавь velsvisual-output\variant-A-final.png»

## Разделы спецификации

«Решение», «Требования и приёмка» R03, R05i, R07i, «Решения по реализации» (CSS-блок `Hero media`).

## Критерии приёмки

- [ ] В `css/styles.css` в блоке `/* ---------- Hero media ---------- */` у `.hero-media__poster` есть `height: auto` (и у `.hero-media__video` — `height: auto`), пропорция 16:9 сохраняется при `display: block` в `@media (prefers-reduced-motion: reduce)`; файл LF/UTF-8, без битой кириллицы.
- [ ] В `tests/hero-media.test.js` добавлена проверка CSS: правило `.hero-media__poster` содержит `height: auto` (и/или проверка, что блок `.hero-media` в reduced-motion не растягивается по `height`-атрибуту); новый тест падает до фикса (REDPROOF).
- [ ] Проверка в Playwright/браузере: при `reduced_motion="reduce"`, viewport 1280×1000 — `.hero-media__video` display none, `.hero-media__poster` display block, высота `figure.hero-media` ≈ 649px (как в обычном режиме, 1080×9/16 + подпись), горизонтального скролла нет; при 360px — без горизонтального скролла.
- [ ] `node --test` из корня — все тесты зелёные (0 fail); `node build.js` не требуется (JS/HTML не меняются). Коммит не делать.
