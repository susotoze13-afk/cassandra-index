window.STATE =
{
  "version": 2,
  "slug": "hero-media",
  "dir": "2026-12-20-hero-media--wip",
  "title": "Видео и макет hero на сайте Cassandra Index",
  "mode": "full",
  "depth": "normal",
  "tier": "T1",
  "briefFile": "2026-12-20-brief.md",
  "memoryFile": "AGENTS.md",
  "memoryOwner": "autopilot",
  "skillDir": "C:/Users/1/.agents/skills/autopilot",
  "baseCommit": null,
  "startedAt": "2026-12-20T20:20:49+03:00",
  "updatedAt": "2026-12-20T21:47:08+03:00",
  "finishedAt": null,
  "stages": [
    {
      "id": "preflight",
      "status": "done",
      "startedAt": "2026-12-20T20:20:49+03:00",
      "finishedAt": "2026-12-20T20:21:05+03:00"
    },
    {
      "id": "manifest",
      "status": "done",
      "startedAt": "2026-12-20T20:21:05+03:00",
      "finishedAt": "2026-12-20T20:21:31+03:00"
    },
    {
      "id": "briefing",
      "status": "skipped",
      "startedAt": "2026-12-20T20:21:31+03:00",
      "finishedAt": "2026-12-20T20:21:36+03:00",
      "note": "полный автомат — самобрифинг"
    },
    {
      "id": "spec",
      "status": "done",
      "startedAt": "2026-12-20T20:22:17+03:00",
      "finishedAt": "2026-12-20T21:46:48+03:00"
    },
    {
      "id": "plan",
      "status": "active",
      "startedAt": "2026-12-20T21:46:48+03:00"
    },
    {
      "id": "build",
      "status": "pending"
    },
    {
      "id": "review",
      "status": "pending"
    },
    {
      "id": "final",
      "status": "pending"
    }
  ],
  "requirements": {
    "total": 10,
    "done": 0,
    "inTicket": 10,
    "inSpec": 0,
    "placeholder": 0,
    "deferred": 0,
    "dropped": 0
  },
  "tickets": [
    {
      "id": "01",
      "title": "Медиа-блок hero: видео, постер, стили, JS-политика, деплой и тесты",
      "requirements": [
        "R01",
        "R02",
        "R03",
        "R04i",
        "R05i",
        "R06i",
        "R07i",
        "R08i",
        "R09i",
        "R10i"
      ],
      "blockedBy": [],
      "wave": 1,
      "zone": [
        "velsvisual-output/",
        "index.html",
        "css/styles.css",
        "js/sections/hero-media.js",
        "js/sections/hero.js",
        "js/i18n.js",
        "js/bundle.js",
        ".github/workflows/deploy.yml",
        "tests/hero-media.test.js"
      ],
      "review": "нет",
      "model": "обычная",
      "status": "pending",
      "retries": 0,
      "repairs": 0
    }
  ],
  "tests": null,
  "debt": {
    "placeholders": [],
    "assumptions": [
      "источник медиа — C:\\Users\\1\\oc-temp\\opencode\\ui-research-cassandra\\velsvisual-output, копируется в media/ под исходными именами",
      "медиа встраивается в hero главной как блок .hero-media; существующий интерактивный hero сохраняется",
      "видео декоративное: autoplay muted loop playsinline без звука и управления, постер media/variant-A-final.png, автозапуск через JS",
      "prefers-reduced-motion: видео не запускается, показан постер",
      "media/ добавляется в cp-строку deploy.yml; пуш и выкат не выполняются без явного согласия",
      "тексты и числа в медиа зашиты (65/74 на 20.12.2026) — иллюстративный макет, не замена живым данным"
    ],
    "emptyEnv": []
  },
  "additions": [],
  "coverage": {
    "found": 6,
    "fixed": 6,
    "deferred": 0,
    "items": []
  },
  "concerns": [],
  "blind": null,
  "beats": [
    "2026-12-20T20:20:49+03:00",
    "2026-12-20T20:21:05+03:00",
    "2026-12-20T20:21:30+03:00",
    "2026-12-20T20:21:31+03:00",
    "2026-12-20T20:21:36+03:00",
    "2026-12-20T20:22:16+03:00",
    "2026-12-20T20:22:17+03:00",
    "2026-12-20T21:46:46+03:00",
    "2026-12-20T21:46:48+03:00",
    "2026-12-20T21:47:06+03:00",
    "2026-12-20T21:47:08+03:00"
  ],
  "rev": 14,
  "waiting": null,
  "waits": [],
  "log": [
    {
      "t": "2026-12-20T20:20:49+03:00",
      "k": "init"
    },
    {
      "t": "2026-12-20T20:21:05+03:00",
      "k": "stage",
      "id": "manifest",
      "act": "start"
    },
    {
      "t": "2026-12-20T20:21:31+03:00",
      "k": "stage",
      "id": "briefing",
      "act": "start"
    },
    {
      "t": "2026-12-20T20:21:36+03:00",
      "k": "stage",
      "id": "briefing",
      "act": "skip",
      "note": "полный автомат — самобрифинг"
    },
    {
      "t": "2026-12-20T20:22:16+03:00",
      "k": "add",
      "key": "debt.assumptions",
      "n": 6
    },
    {
      "t": "2026-12-20T20:22:17+03:00",
      "k": "gate",
      "g": "G1",
      "ok": false,
      "open": 10,
      "total": 10
    },
    {
      "t": "2026-12-20T20:22:17+03:00",
      "k": "stage",
      "id": "spec",
      "act": "start"
    },
    {
      "t": "2026-12-20T21:46:46+03:00",
      "k": "gate",
      "g": "G2",
      "ok": true,
      "found": 6,
      "fixed": 6,
      "deferred": 0
    },
    {
      "t": "2026-12-20T21:46:48+03:00",
      "k": "stage",
      "id": "plan",
      "act": "start"
    },
    {
      "t": "2026-12-20T21:47:06+03:00",
      "k": "tier",
      "v": "T1"
    },
    {
      "t": "2026-12-20T21:47:08+03:00",
      "k": "tickets",
      "n": 1
    },
    {
      "t": "2026-12-20T21:47:08+03:00",
      "k": "gate",
      "g": "G3",
      "ok": true,
      "problems": 0
    }
  ],
  "reqList": [
    {
      "id": "R01",
      "text": "«обнови сайт -Индекс кассандры»",
      "status": "in-ticket"
    },
    {
      "id": "R02",
      "text": "«добавь velsvisual-output\\variant-A-final-motion.mp4»",
      "status": "in-ticket"
    },
    {
      "id": "R03",
      "text": "«добавь … velsvisual-output\\variant-A-final.png»",
      "status": "in-ticket"
    },
    {
      "id": "R04i",
      "text": "(подразумевается) источник файлов — velsvisual-output\\",
      "status": "in-ticket"
    },
    {
      "id": "R05i",
      "text": "(подразумевается) «обнови сайт» = медиа реально на главной",
      "status": "in-ticket"
    },
    {
      "id": "R06i",
      "text": "(подразумевается) видео корректно играет в браузере",
      "status": "in-ticket"
    },
    {
      "id": "R07i",
      "text": "(подразумевается) доступность и prefers-reduced-motion",
      "status": "in-ticket"
    },
    {
      "id": "R08i",
      "text": "(подразумевается) сайт остаётся рабочим",
      "status": "in-ticket"
    },
    {
      "id": "R09i",
      "text": "(подразумевается) медиа попадает в деплой-сборку",
      "status": "in-ticket"
    },
    {
      "id": "R10i",
      "text": "«Загрузи навык autopilot…», «режим по умолчанию (full)», «Действуй по фазам…», «состояние держи в .autopilot/», «не спрашивай разрешения на каждом шаге»",
      "status": "in-ticket"
    }
  ],
  "gates": {
    "G1": {
      "ok": false,
      "at": "2026-12-20T20:22:17+03:00",
      "open": 10,
      "total": 10
    },
    "G2": {
      "ok": true,
      "at": "2026-12-20T21:46:46+03:00",
      "found": 6,
      "fixed": 6,
      "deferred": 0
    },
    "G3": {
      "ok": true,
      "at": "2026-12-20T21:47:08+03:00",
      "problems": 0
    }
  },
  "result": null,
  "peRouting": {
    "items": [
      "Stack: `pure-static` (чистый HTML/CSS/JS, ноль зависимостей; Node только для тестов и сборки бандлов)",
      "Work: `feature` · tier `T1` (предварительно) · UI yes · users no · payments no · production yes (публичный статический сайт; пуш/деплой — отдельным вопросом) · risk medium",
      "Phase 3: `ui-design` (framework-agnostic screen method — лёгкая критика экрана hero) — применён: `references/method.md` + `references/screens.md`; jobs map: «Какой сейчас уровень риска и что он значит для меня?» → hero; primary action остаётся CTA «Узнать риск для моего региона»; медиа-блок декоративный, не конкурирует с CTA, без новых цветов-акцентов",
      "Phase 4: `test-harness` (контракт проверок для медиа-блока)",
      "Phase 6: `code-review` (корректность; medium/T1–T2)",
      "Phase 8: `release-gate` не применяется (выката/промоута нет — стоп на «готово к релизу»)",
      "Reason: медиа-обновление hero на чистой статике; риск medium из-за публичной выкладки только после явного согласия.",
      "Override: none",
      "Override reason: —"
    ],
    "stack": "pure-static` (чистый HTML/CSS/JS, ноль зависимостей; Node только для тестов и сборки бандлов)",
    "work": "feature` · tier `T1` (предварительно) · UI yes · users no · payments no · production yes (публичный статический сайт; пуш/деплой — отдельным вопросом) · risk medium",
    "phase_3": "ui-design` (framework-agnostic screen method — лёгкая критика экрана hero) — применён: `references/method.md` + `references/screens.md`; jobs map: «Какой сейчас уровень риска и что он значит для меня?» → hero; primary action остаётся CTA «Узнать риск для моего региона»; медиа-блок декоративный, не конкурирует с CTA, без новых цветов-акцентов",
    "phase_4": "test-harness` (контракт проверок для медиа-блока)",
    "phase_6": "code-review` (корректность; medium/T1–T2)",
    "phase_8": "release-gate` не применяется (выката/промоута нет — стоп на «готово к релизу»)",
    "reason": "медиа-обновление hero на чистой статике; риск medium из-за публичной выкладки только после явного согласия.",
    "override": "none",
    "override_reason": "—"
  }
}
