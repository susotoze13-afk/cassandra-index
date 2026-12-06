window.STATE =
{
  "version": 2,
  "slug": "index-2026-12-06",
  "dir": "2026-12-06-index-2026-12-06",
  "title": "Сбор и расчёт Индекса Кассандры за 30.11-06.12 (неделя 2026-12-06)",
  "mode": "full",
  "depth": "normal",
  "tier": "T1",
  "briefFile": "2026-12-06-brief.md",
  "memoryFile": "AGENTS.md",
  "memoryOwner": "autopilot",
  "skillDir": "C:/Users/1/.agents/skills/autopilot",
  "baseCommit": "5f8d0ee",
  "startedAt": "2026-12-06T08:44:45+03:00",
  "updatedAt": "2026-12-06T11:15:45+03:00",
  "finishedAt": "2026-12-06T11:15:45+03:00",
  "stages": [
    {
      "id": "preflight",
      "status": "done",
      "startedAt": "2026-12-06T08:44:45+03:00",
      "finishedAt": "2026-12-06T08:47:39+03:00"
    },
    {
      "id": "manifest",
      "status": "done",
      "startedAt": "2026-12-06T08:47:39+03:00",
      "finishedAt": "2026-12-06T08:52:19+03:00"
    },
    {
      "id": "briefing",
      "status": "skipped",
      "startedAt": "2026-12-06T08:52:19+03:00",
      "finishedAt": "2026-12-06T08:52:21+03:00",
      "note": "полный автомат — самобрифинг"
    },
    {
      "id": "spec",
      "status": "done",
      "startedAt": "2026-12-06T08:53:37+03:00",
      "finishedAt": "2026-12-06T10:06:03+03:00"
    },
    {
      "id": "plan",
      "status": "done",
      "startedAt": "2026-12-06T10:06:03+03:00",
      "finishedAt": "2026-12-06T10:10:56+03:00"
    },
    {
      "id": "build",
      "status": "done",
      "startedAt": "2026-12-06T10:10:56+03:00",
      "finishedAt": "2026-12-06T10:52:18+03:00"
    },
    {
      "id": "review",
      "status": "done",
      "startedAt": "2026-12-06T10:52:18+03:00",
      "finishedAt": "2026-12-06T11:09:33+03:00"
    },
    {
      "id": "final",
      "status": "done",
      "startedAt": "2026-12-06T11:09:33+03:00",
      "finishedAt": "2026-12-06T11:15:45+03:00"
    }
  ],
  "requirements": {
    "total": 9,
    "done": 9,
    "inTicket": 0,
    "inSpec": 0,
    "placeholder": 0,
    "deferred": 0,
    "dropped": 0
  },
  "tickets": [
    {
      "id": "01",
      "title": "Сбор входа недели 2026-12-06 и оверлея стран",
      "requirements": [
        "R03",
        "R01",
        "R01.1",
        "R01.2",
        "R01.3",
        "R09i",
        "R09i.1",
        "R09i.2"
      ],
      "blockedBy": [],
      "wave": 1,
      "zone": [
        "calc/input/2026-12-06.json",
        "calc/input/countries/2026-12-06.json",
        "docs/source-proposals/2026-12-06-regional-coverage.md",
        "calc/input/drafts/"
      ],
      "review": "да — фундамент",
      "model": "сильная",
      "status": "done",
      "startedAt": "2026-12-06T10:43:18+03:00",
      "finishedAt": "2026-12-06T10:43:18+03:00",
      "retries": 0,
      "repairs": 1,
      "repairFindings": [
        "title.ru английский у всех 110 источников"
      ],
      "tests": {
        "passed": 982,
        "failed": 0
      },
      "commit": "d7ecb4b"
    },
    {
      "id": "02",
      "title": "Расчёт недели, производные, пины и зелёный `node --test`",
      "requirements": [
        "R04i",
        "R05i",
        "R02",
        "R02.1",
        "R06i",
        "R07i",
        "R07i.1",
        "R09i.3",
        "R08i"
      ],
      "blockedBy": [
        "01"
      ],
      "wave": 2,
      "zone": [
        "data/2026-12-06/",
        "calc/calc.js",
        "RECALC_WEEKS",
        "data/latest.js",
        "calc/live-check.js",
        "data/public/",
        "data/analysis.js",
        "data/digest/",
        "blog/",
        "sitemap.xml",
        "llms.txt",
        "js/bundle.js",
        "js/bundle-privacy.js",
        "tests/live-check.test.js",
        "tests/ledger.test.js",
        "changelog.html",
        "digest.html"
      ],
      "review": "нет",
      "model": "обычная",
      "status": "done",
      "startedAt": "2026-12-06T10:52:14+03:00",
      "finishedAt": "2026-12-06T10:52:14+03:00",
      "retries": 0,
      "repairs": 0,
      "tests": {
        "passed": 983,
        "failed": 0
      },
      "commit": "3c178c9"
    },
    {
      "id": "F1",
      "title": "Ремонт ветки: тематические источники и basis стран",
      "requirements": [
        "R01",
        "R01.1",
        "R09i",
        "R09i.2",
        "R02"
      ],
      "blockedBy": [],
      "wave": 3,
      "zone": [
        "calc/input/2026-12-06.json",
        "calc/input/countries/2026-12-06.json",
        "calc/input/drafts/*2026-12-06*",
        "data/2026-12-06/",
        "data/public/",
        "data/analysis.js",
        "data/latest.js",
        "data/audit.jsonl",
        "digest.html",
        "validation.html",
        "changelog.html",
        "blog/",
        "sitemap.xml",
        "llms.txt",
        "tests/ledger.test.js",
        "tests/live-check.test.js"
      ],
      "review": "да — ремонт ветки",
      "model": "сильная",
      "status": "done",
      "retries": 0,
      "repairs": 0,
      "startedAt": "2026-12-06T10:58:38+03:00",
      "finishedAt": "2026-12-06T11:09:22+03:00",
      "tests": {
        "passed": 983,
        "failed": 0
      },
      "commit": "d32dd8a"
    }
  ],
  "tests": {
    "passed": 983,
    "failed": 0
  },
  "debt": {
    "placeholders": [],
    "assumptions": [
      "R03: в брифе указан год 2027, но сегодня 2026-12-06 и данных за 2027 нет; окно 30.11-06.12 точно совпадает с календарём недели (W-6..W, ADR 0073) -> веду неделю 2026-12-06 (год интерпретирован как опечатка, слова пользователя сохранены дословно в брифе)",
      "R01: сбор — открытые фиды без сторонних аккаунтов и без денег (Bing News RSS + прямые фиды), выход — calc/input/2026-12-06.json",
      "R02: дайджест-отправка и форвардный якорь ADR 0049 — вне рамок брифа",
      "R09: оверлей стран presence-gated — если валидного оверлея нет, неделя пишется без странового слоя (ADR 0067)"
    ],
    "emptyEnv": []
  },
  "additions": [],
  "coverage": {
    "found": 5,
    "fixed": 0,
    "deferred": 0,
    "items": [
      "EXTRA: списки недель/CI_ASSET_REV — привязано к R05i (implicit, правило репо), в брифе не названо",
      "EXTRA: пересборка производных (public/validation/ledger/digest/blog/bundle) — привязано к R06i (implicit), не менять и не вырезать",
      "EXTRA: пины и node --test зелёный — привязано к R07i/R07i.1 (implicit)",
      "EXTRA: коммит + пуш через ask action — привязано к R08i/R08i.1 (implicit, правило репо)",
      "EXTRA: реестр source-proposals ADR 0076 — привязано к R09i.1 (implicit, правило проекта)"
    ]
  },
  "concerns": [
    "calc/input/countries/2026-12-06.json: basis = первые три заголовка источников критерия, приписанная страна может не иметь своего источника в basis (D9.5: UZ из 4-го заголовка) — ADR 0075 требует основание каждой страны",
    "calc/input/2026-12-06.json D6.2: статья про Su-25 «Storm Shadow» матчится по /storm/ и даёт KR/KP/RU критерию «Эвакуация населения» — военный материал не должен попадать по совпадению слова",
    "linkcheck недели 2026-12-06: 0 broken, 31 blocked (403) — запись не блокировалась, но часть ссылок не перепроверяема из среды",
    "ядро источников недели 2026-12-06: 1 из 4+ доменов (PARAMS.coreSources) — warning, на числа не влияет",
    "driverConfidence Д9 во входе 2026-12-06 говорит «8 из 8», хотя D9.6b слепой (searched-none) — текстовое расхождение входа таска 01, ворота не затронуты"
  ],
  "blind": {
    "checked": 1,
    "matched": 0,
    "mismatches": [
      "R03: заказано 30.11.2027–06.12.2027; посчитана неделя 2026-12-06 (окно 30.11–06.12.2026) — год 2027 трактован как опечатка (ASSUMPTION R03), буквальная дата 2027 не считается"
    ]
  },
  "beats": [
    "2026-12-06T08:44:45+03:00",
    "2026-12-06T08:47:39+03:00",
    "2026-12-06T08:50:27+03:00",
    "2026-12-06T08:50:29+03:00",
    "2026-12-06T08:52:19+03:00",
    "2026-12-06T08:52:21+03:00",
    "2026-12-06T08:52:22+03:00",
    "2026-12-06T08:53:37+03:00",
    "2026-12-06T10:05:35+03:00",
    "2026-12-06T10:05:50+03:00",
    "2026-12-06T10:06:03+03:00",
    "2026-12-06T10:08:36+03:00",
    "2026-12-06T10:09:59+03:00",
    "2026-12-06T10:10:02+03:00",
    "2026-12-06T10:10:42+03:00",
    "2026-12-06T10:10:56+03:00",
    "2026-12-06T10:33:49+03:00",
    "2026-12-06T10:40:45+03:00",
    "2026-12-06T10:43:18+03:00",
    "2026-12-06T10:43:24+03:00",
    "2026-12-06T10:51:47+03:00",
    "2026-12-06T10:51:50+03:00",
    "2026-12-06T10:52:11+03:00",
    "2026-12-06T10:52:14+03:00",
    "2026-12-06T10:52:18+03:00",
    "2026-12-06T10:58:21+03:00",
    "2026-12-06T10:58:35+03:00",
    "2026-12-06T10:58:38+03:00",
    "2026-12-06T11:09:22+03:00",
    "2026-12-06T11:09:33+03:00",
    "2026-12-06T11:12:10+03:00",
    "2026-12-06T11:15:43+03:00",
    "2026-12-06T11:15:45+03:00"
  ],
  "rev": 35,
  "waiting": null,
  "waits": [],
  "log": [
    {
      "t": "2026-12-06T08:44:45+03:00",
      "k": "init"
    },
    {
      "t": "2026-12-06T08:47:39+03:00",
      "k": "stage",
      "id": "manifest",
      "act": "start"
    },
    {
      "t": "2026-12-06T08:50:29+03:00",
      "k": "add",
      "key": "debt.assumptions",
      "n": 1
    },
    {
      "t": "2026-12-06T08:52:19+03:00",
      "k": "stage",
      "id": "briefing",
      "act": "start"
    },
    {
      "t": "2026-12-06T08:52:21+03:00",
      "k": "stage",
      "id": "briefing",
      "act": "skip",
      "note": "полный автомат — самобрифинг"
    },
    {
      "t": "2026-12-06T08:52:22+03:00",
      "k": "add",
      "key": "debt.assumptions",
      "n": 3
    },
    {
      "t": "2026-12-06T08:53:37+03:00",
      "k": "gate",
      "g": "G1",
      "ok": false,
      "open": 9,
      "total": 9
    },
    {
      "t": "2026-12-06T08:53:37+03:00",
      "k": "stage",
      "id": "spec",
      "act": "start"
    },
    {
      "t": "2026-12-06T10:05:35+03:00",
      "k": "gate",
      "g": "G2",
      "ok": true,
      "found": 0,
      "fixed": 0,
      "deferred": 0
    },
    {
      "t": "2026-12-06T10:05:50+03:00",
      "k": "gate",
      "g": "G2",
      "ok": false,
      "found": 5,
      "fixed": 0,
      "deferred": 0
    },
    {
      "t": "2026-12-06T10:06:03+03:00",
      "k": "stage",
      "id": "plan",
      "act": "start"
    },
    {
      "t": "2026-12-06T10:08:36+03:00",
      "k": "tier",
      "v": "T1"
    },
    {
      "t": "2026-12-06T10:09:59+03:00",
      "k": "tickets",
      "n": 2
    },
    {
      "t": "2026-12-06T10:10:02+03:00",
      "k": "gate",
      "g": "G3",
      "ok": true,
      "problems": 0
    },
    {
      "t": "2026-12-06T10:10:56+03:00",
      "k": "stage",
      "id": "build",
      "act": "start"
    },
    {
      "t": "2026-12-06T10:33:49+03:00",
      "k": "ticket",
      "ids": [
        "01"
      ],
      "act": "review"
    },
    {
      "t": "2026-12-06T10:40:45+03:00",
      "k": "ticket",
      "ids": [
        "01"
      ],
      "act": "repair",
      "note": "title.ru английский у всех 110 источников"
    },
    {
      "t": "2026-12-06T10:43:18+03:00",
      "k": "ticket",
      "ids": [
        "01"
      ],
      "act": "done",
      "tests": {
        "passed": 982,
        "failed": 0
      }
    },
    {
      "t": "2026-12-06T10:43:24+03:00",
      "k": "add",
      "key": "concerns",
      "n": 2
    },
    {
      "t": "2026-12-06T10:51:47+03:00",
      "k": "ticket",
      "ids": [
        "02"
      ],
      "act": "done",
      "tests": {
        "passed": 983,
        "failed": 0
      }
    },
    {
      "t": "2026-12-06T10:51:50+03:00",
      "k": "add",
      "key": "concerns",
      "n": 3
    },
    {
      "t": "2026-12-06T10:52:11+03:00",
      "k": "ticket",
      "ids": [
        "02"
      ],
      "act": "reset"
    },
    {
      "t": "2026-12-06T10:52:14+03:00",
      "k": "ticket",
      "ids": [
        "02"
      ],
      "act": "done",
      "tests": {
        "passed": 983,
        "failed": 0
      }
    },
    {
      "t": "2026-12-06T10:52:18+03:00",
      "k": "stage",
      "id": "review",
      "act": "start"
    },
    {
      "t": "2026-12-06T10:58:21+03:00",
      "k": "add",
      "key": "report",
      "n": 4
    },
    {
      "t": "2026-12-06T10:58:35+03:00",
      "k": "tickets",
      "n": 3
    },
    {
      "t": "2026-12-06T10:58:38+03:00",
      "k": "ticket",
      "ids": [
        "F1"
      ],
      "act": "start"
    },
    {
      "t": "2026-12-06T11:09:22+03:00",
      "k": "ticket",
      "ids": [
        "F1"
      ],
      "act": "done",
      "tests": {
        "passed": 983,
        "failed": 0
      }
    },
    {
      "t": "2026-12-06T11:09:33+03:00",
      "k": "stage",
      "id": "final",
      "act": "start"
    },
    {
      "t": "2026-12-06T11:12:10+03:00",
      "k": "gate",
      "g": "G4",
      "ok": false,
      "checked": 1,
      "matched": 0
    },
    {
      "t": "2026-12-06T11:15:43+03:00",
      "k": "tests",
      "passed": 983,
      "failed": 0
    },
    {
      "t": "2026-12-06T11:15:45+03:00",
      "k": "finish",
      "result": "Неделя 2026-12-06 (окно 30.11–06.12) собрана и посчитана: index 61, Δ−3, 44/46, 12/12 регионов, страны 31/152; производные пересобраны, тесты 983/0"
    }
  ],
  "reqList": [
    {
      "id": "R01",
      "text": "«Запусти сбор»",
      "status": "done"
    },
    {
      "id": "R02",
      "text": "«и расчет Индекса Кассандры»",
      "status": "done"
    },
    {
      "id": "R03",
      "text": "«за период с 30.11.2027 по 06.12.2027»",
      "status": "done"
    },
    {
      "id": "R04i",
      "text": "(подразумевается) к расчёту нужны редакционные сиды недели",
      "status": "done"
    },
    {
      "id": "R05i",
      "text": "(подразумевается) списки недель обновлены до расчёта",
      "status": "done"
    },
    {
      "id": "R06i",
      "text": "(подразумевается) все производные пересобраны",
      "status": "done"
    },
    {
      "id": "R07i",
      "text": "(подразумевается) пины и тесты зелёные",
      "status": "done"
    },
    {
      "id": "R08i",
      "text": "(подразумевается) результат закоммичен",
      "status": "done"
    },
    {
      "id": "R09i",
      "text": "(подразумевается) региональный и страновой слои недели посчитаны",
      "status": "done"
    }
  ],
  "gates": {
    "G1": {
      "ok": false,
      "at": "2026-12-06T08:53:37+03:00",
      "open": 9,
      "total": 9
    },
    "G2": {
      "ok": false,
      "at": "2026-12-06T10:05:50+03:00",
      "found": 5,
      "fixed": 0,
      "deferred": 0
    },
    "G3": {
      "ok": true,
      "at": "2026-12-06T10:10:02+03:00",
      "problems": 0
    },
    "G4": {
      "ok": false,
      "at": "2026-12-06T11:12:10+03:00",
      "checked": 1,
      "matched": 0
    }
  },
  "result": "Неделя 2026-12-06 (окно 30.11–06.12) собрана и посчитана: index 61, Δ−3, 44/46, 12/12 регионов, страны 31/152; производные пересобраны, тесты 983/0",
  "report": [
    "calc/input/2026-12-06.json: driverConfidence Д9 утверждает «Покрыто 8 из 8», хотя D9.6b слепой (searched-none) — текст захардкожен в build-input скрипте, в снапшот уходит только level",
    "Ядро источников недели 2026-12-06: 1 из 4+ доменов (нет reuters/apnews/aa/dw/ISW/crisisgroup/bloomberg) — warning, сравнимость недели с соседними снижена",
    "Покрытие 45/46 (D9.6b searched-none) против ориентира «не хуже последних 46/46» — слепой критерий честно помечен",
    "Предсуществует с 11-22: aljazeera.com (6 источников) помечен A-mainstream/state_affiliated=false, тогда как AGENTS.md канонизирует B-state-media/true — вне этой ветки"
  ]
}
