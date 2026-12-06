window.STATE =
{
  "version": 2,
  "slug": "index-2026-12-06",
  "dir": "2026-12-06-index-2026-12-06--wip",
  "title": "Сбор и расчёт Индекса Кассандры за 30.11-06.12 (неделя 2026-12-06)",
  "mode": "full",
  "depth": "normal",
  "tier": "T1",
  "briefFile": "2026-12-06-brief.md",
  "memoryFile": "AGENTS.md",
  "memoryOwner": "autopilot",
  "skillDir": "C:/Users/1/.agents/skills/autopilot",
  "baseCommit": null,
  "startedAt": "2026-12-06T08:44:45+03:00",
  "updatedAt": "2026-12-06T10:10:02+03:00",
  "finishedAt": null,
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
      "status": "active",
      "startedAt": "2026-12-06T10:06:03+03:00"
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
    "total": 9,
    "done": 0,
    "inTicket": 9,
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
      "status": "pending",
      "retries": 0,
      "repairs": 0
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
      "status": "pending",
      "retries": 0,
      "repairs": 0
    }
  ],
  "tests": null,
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
  "concerns": [],
  "blind": null,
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
    "2026-12-06T10:10:02+03:00"
  ],
  "rev": 15,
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
    }
  ],
  "reqList": [
    {
      "id": "R01",
      "text": "«Запусти сбор»",
      "status": "in-ticket"
    },
    {
      "id": "R02",
      "text": "«и расчет Индекса Кассандры»",
      "status": "in-ticket"
    },
    {
      "id": "R03",
      "text": "«за период с 30.11.2027 по 06.12.2027»",
      "status": "in-ticket"
    },
    {
      "id": "R04i",
      "text": "(подразумевается) к расчёту нужны редакционные сиды недели",
      "status": "in-ticket"
    },
    {
      "id": "R05i",
      "text": "(подразумевается) списки недель обновлены до расчёта",
      "status": "in-ticket"
    },
    {
      "id": "R06i",
      "text": "(подразумевается) все производные пересобраны",
      "status": "in-ticket"
    },
    {
      "id": "R07i",
      "text": "(подразумевается) пины и тесты зелёные",
      "status": "in-ticket"
    },
    {
      "id": "R08i",
      "text": "(подразумевается) результат закоммичен",
      "status": "in-ticket"
    },
    {
      "id": "R09i",
      "text": "(подразумевается) региональный и страновой слои недели посчитаны",
      "status": "in-ticket"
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
    }
  },
  "result": null
}
