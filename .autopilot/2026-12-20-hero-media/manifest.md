# Манифест требований

Источник: `2026-12-20-brief.md`. Строку из этого списка может снять **только пользователь**.

| ID | Из брифа (дословно) | Статус | Основание | Где |
|----|---------------------|--------|-----------|-----|
| R01 | «обнови сайт -Индекс кассандры» | done | ASSUMPTION — принято за пользователя: обновляется главная страница сайта Cassandra Index (`index.html`, секция hero `#overview`); изменения в репозитории готовы к выкату, пуш — отдельным вопросом (правило 4) | spec §2 → T01 → 9d152a3 |
| R02 | «добавь velsvisual-output\variant-A-final-motion.mp4» | done | ASSUMPTION — файл копируется в проект в `velsvisual-output/variant-A-final-motion.mp4` (имя папки дословно как в брифе) и подключается в hero как декоративное видео (`muted loop playsinline preload="none"`, без звука и управления) | spec §2 → T01 → 9d152a3 |
| R03 | «добавь … velsvisual-output\variant-A-final.png» | done | ASSUMPTION — файл копируется в проект в `velsvisual-output/variant-A-final.png` и используется как `poster` видео и fallback-изображение (в т.ч. при `prefers-reduced-motion`) | spec §2 → T01 → 9d152a3 |
| R04i | *(подразумевается)* источник файлов — `velsvisual-output\` | done | ASSUMPTION — в проекте папки нет; исходники найдены в `C:\Users\1\oc-temp\opencode\ui-research-cassandra\velsvisual-output\` и копируются в проект в `velsvisual-output/` под исходными именами | spec §2 → T01 → 9d152a3 |
| R05i | *(подразумевается)* «обнови сайт» = медиа реально на главной | done | ASSUMPTION — новый адаптивный блок `.hero-media` внутри hero главной страницы: видео 16:9 + постер, видимый на desktop и mobile | spec §2 → T01 → 9d152a3 |
| R06i | *(подразумевается)* видео корректно играет в браузере | done | ASSUMPTION — `<video muted loop playsinline poster="velsvisual-output/variant-A-final.png" preload="none">` + `<source type="video/mp4">`; автозапуск включает JS-модуль (без JS — виден постер) | spec §2 → T01 → 9d152a3 |
| R07i | *(подразумевается)* доступность и `prefers-reduced-motion` | done | ASSUMPTION — при `prefers-reduced-motion: reduce` видео не запускается/останавливается и показывается постер; видео декоративное (`aria-hidden="true"`, `tabindex="-1"`), без звука и без перехвата фокуса | spec §2 → T01 → 9d152a3 |
| R08i | *(подразумевается)* сайт остаётся рабочим | done | ASSUMPTION — `node --test` зелёный; после правок `js/**` — `node build.js`; новые тесты на медиа-блок, файлы, атрибуты и `deploy.yml` | spec §2 → T01 → 9d152a3 |
| R09i | *(подразумевается)* медиа попадает в деплой-сборку | done | ASSUMPTION — папка `velsvisual-output/` добавляется в `cp`-строку шага «Stage site files» в `.github/workflows/deploy.yml`; пуш и выкат не выполняются без явного согласия пользователя | spec §2 → T01 → 9d152a3 |
| R10i | «Загрузи навык `autopilot`…», «режим по умолчанию (`full`)», «Действуй по фазам…», «состояние держи в `.autopilot/`», «не спрашивай разрешения на каждом шаге» | done | мета-инструкции брифа: навык загружен через `skill`, режим full, фазы по регламентам, состояние в `.autopilot/`; выкат — отдельным вопросом (правило 4) | spec §2 → T01 → 9d152a3 |

## Product-Engineering routing

- Stack: `pure-static` (чистый HTML/CSS/JS, ноль зависимостей; Node только для тестов и сборки бандлов)
- Work: `feature` · tier `T1` (предварительно) · UI yes · users no · payments no · production yes (публичный статический сайт; пуш/деплой — отдельным вопросом) · risk medium
- Phase 3: `ui-design` (framework-agnostic screen method — лёгкая критика экрана hero) — применён: `references/method.md` + `references/screens.md`; jobs map: «Какой сейчас уровень риска и что он значит для меня?» → hero; primary action остаётся CTA «Узнать риск для моего региона»; медиа-блок декоративный, не конкурирует с CTA, без новых цветов-акцентов
- Phase 4: `test-harness` (контракт проверок для медиа-блока)
- Phase 6: `code-review` (корректность; medium/T1–T2)
- Phase 8: `release-gate` не применяется (выката/промоута нет — стоп на «готово к релизу»)
- Reason: медиа-обновление hero на чистой статике; риск medium из-за публичной выкладки только после явного согласия.
- Override: none
- Override reason: —
