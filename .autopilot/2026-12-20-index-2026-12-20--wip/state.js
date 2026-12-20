window.STATE =
{
  "version": 2,
  "slug": "index-2026-12-20",
  "dir": "2026-12-20-index-2026-12-20--wip",
  "title": "Индекс Кассандры за неделю 2026-12-20",
  "mode": "full",
  "depth": "normal",
  "tier": "T2",
  "briefFile": "2026-12-20-brief.md",
  "memoryFile": "AGENTS.md",
  "memoryOwner": "autopilot",
  "skillDir": "C:/Users/1/.agents/skills/autopilot",
  "baseCommit": "b4b03c0",
  "startedAt": "2026-12-20T09:05:48+03:00",
  "updatedAt": "2026-12-20T09:38:07+03:00",
  "finishedAt": null,
  "stages": [
    {
      "id": "preflight",
      "status": "done",
      "startedAt": "2026-12-20T09:05:48+03:00",
      "finishedAt": "2026-12-20T09:06:59+03:00"
    },
    {
      "id": "manifest",
      "status": "done",
      "startedAt": "2026-12-20T09:06:59+03:00",
      "finishedAt": "2026-12-20T09:13:22+03:00"
    },
    {
      "id": "briefing",
      "status": "skipped",
      "startedAt": "2026-12-20T09:11:34+03:00",
      "finishedAt": "2026-12-20T09:11:34+03:00",
      "note": "полный автомат — самобрифинг"
    },
    {
      "id": "spec",
      "status": "done",
      "startedAt": "2026-12-20T09:13:22+03:00",
      "finishedAt": "2026-12-20T09:34:17+03:00"
    },
    {
      "id": "plan",
      "status": "active",
      "startedAt": "2026-12-20T09:34:17+03:00"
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
      "title": "Сбор входа недели 2026-12-20",
      "requirements": [
        "R01",
        "R02",
        "R05",
        "R10i"
      ],
      "blockedBy": [],
      "wave": 1,
      "zone": [
        "calc/input/2026-12-20.json"
      ],
      "review": "да — фундамент",
      "model": "сильная",
      "status": "in-progress",
      "retries": 0,
      "repairs": 0,
      "startedAt": "2026-12-20T09:38:07+03:00"
    },
    {
      "id": "02",
      "title": "Сиды недели и оверлей странового слоя",
      "requirements": [
        "R01",
        "R03",
        "R09i"
      ],
      "blockedBy": [
        "01"
      ],
      "wave": 2,
      "zone": [
        "data/2026-12-20/",
        "calc/input/countries/2026-12-20.json"
      ],
      "review": "нет",
      "model": "обычная",
      "status": "pending",
      "retries": 0,
      "repairs": 0
    },
    {
      "id": "03",
      "title": "Расчёт недели, публичный слой и тесты-пины",
      "requirements": [
        "R01",
        "R04",
        "R06i",
        "R07i",
        "R08i",
        "R09i"
      ],
      "blockedBy": [
        "01",
        "02"
      ],
      "wave": 3,
      "zone": [
        "calc/prepare-week.js",
        "calc/calc.js",
        "calc/live-check.js",
        "data/",
        "data/public/",
        "tests/",
        "js/"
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
    "assumptions": [],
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
    "2026-12-20T09:05:48+03:00",
    "2026-12-20T09:06:59+03:00",
    "2026-12-20T09:10:23+03:00",
    "2026-12-20T09:11:34+03:00",
    "2026-12-20T09:13:22+03:00",
    "2026-12-20T09:34:06+03:00",
    "2026-12-20T09:34:17+03:00",
    "2026-12-20T09:35:58+03:00",
    "2026-12-20T09:35:59+03:00",
    "2026-12-20T09:36:48+03:00",
    "2026-12-20T09:37:20+03:00",
    "2026-12-20T09:38:07+03:00"
  ],
  "rev": 16,
  "waiting": null,
  "waits": [],
  "log": [
    {
      "t": "2026-12-20T09:05:48+03:00",
      "k": "init"
    },
    {
      "t": "2026-12-20T09:06:59+03:00",
      "k": "stage",
      "id": "manifest",
      "act": "start"
    },
    {
      "t": "2026-12-20T09:11:34+03:00",
      "k": "stage",
      "id": "briefing",
      "act": "skip",
      "note": "полный автомат — самобрифинг"
    },
    {
      "t": "2026-12-20T09:13:22+03:00",
      "k": "gate",
      "g": "G1",
      "ok": false,
      "open": 9,
      "total": 9
    },
    {
      "t": "2026-12-20T09:13:22+03:00",
      "k": "stage",
      "id": "spec",
      "act": "start"
    },
    {
      "t": "2026-12-20T09:34:06+03:00",
      "k": "gate",
      "g": "G2",
      "ok": true,
      "found": 6,
      "fixed": 6,
      "deferred": 0
    },
    {
      "t": "2026-12-20T09:34:17+03:00",
      "k": "stage",
      "id": "plan",
      "act": "start"
    },
    {
      "t": "2026-12-20T09:35:58+03:00",
      "k": "tier",
      "v": "T2"
    },
    {
      "t": "2026-12-20T09:35:58+03:00",
      "k": "tickets",
      "n": 3
    },
    {
      "t": "2026-12-20T09:35:59+03:00",
      "k": "gate",
      "g": "G3",
      "ok": false,
      "problems": 1
    },
    {
      "t": "2026-12-20T09:36:48+03:00",
      "k": "tickets",
      "n": 3
    },
    {
      "t": "2026-12-20T09:36:48+03:00",
      "k": "gate",
      "g": "G3",
      "ok": true,
      "problems": 0
    },
    {
      "t": "2026-12-20T09:38:07+03:00",
      "k": "ticket",
      "ids": [
        "01"
      ],
      "act": "start"
    }
  ],
  "reqList": [
    {
      "id": "R01",
      "text": "«Собери сигналы» (из «Собери сигналы и рассчитай индекс Кассандры за неделю с 14.12 по 20.12.2026»)",
      "status": "in-ticket"
    },
    {
      "id": "R02",
      "text": "«рассчитай индекс Кассандры за неделю с 14.12 по 20.12.2026»",
      "status": "in-ticket"
    },
    {
      "id": "R03",
      "text": "«Не должно остаться слепых сигналов» (из «Не должно остаться слепых сигналов и регионов»)",
      "status": "in-ticket"
    },
    {
      "id": "R04",
      "text": "«слепых … регионов» (из «Не должно остаться слепых сигналов и регионов»)",
      "status": "in-ticket"
    },
    {
      "id": "R05",
      "text": "«Все критерии должны быть покрыты по методологии»",
      "status": "in-ticket"
    },
    {
      "id": "R06i",
      "text": "(подразумевается) «рассчитай индекс Кассандры» в этом репозитории",
      "status": "in-ticket"
    },
    {
      "id": "R07i",
      "text": "(подразумевается) «по методологии»",
      "status": "in-ticket"
    },
    {
      "id": "R08i",
      "text": "(подразумевается) «рассчитай индекс» в репозитории с правилами коммитов",
      "status": "in-ticket"
    },
    {
      "id": "R09i",
      "text": "(подразумевается) «индекс Кассандры» как продукт",
      "status": "in-ticket"
    },
    {
      "id": "R10i",
      "text": "«Загрузи навык autopilot и выполни его целиком, как оркестратор» + «режим по умолчанию (full)» + «Действуй по фазам из навыка» + «состояние держи в .autopilot/» + «не спрашивай разрешения на каждом шаге»",
      "status": "in-ticket"
    }
  ],
  "gates": {
    "G1": {
      "ok": false,
      "at": "2026-12-20T09:13:22+03:00",
      "open": 9,
      "total": 9
    },
    "G2": {
      "ok": true,
      "at": "2026-12-20T09:34:06+03:00",
      "found": 6,
      "fixed": 6,
      "deferred": 0
    },
    "G3": {
      "ok": true,
      "at": "2026-12-20T09:36:48+03:00",
      "problems": 0
    }
  },
  "result": null
}
