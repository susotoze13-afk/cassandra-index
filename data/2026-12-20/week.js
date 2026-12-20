window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-12-20"] = window.CI_DATA.snapshots["2026-12-20"] || {};
  s.global = {
  "index": 53,
  "delta": -3
};
  s.published = "2026-12-20";
  s.through = "2026-12-20";
  s.methodology = "4.0";
  s.regions_taxonomy = "2.0";
  s.dataState = "published";
  s.q = 1;
  s.nullWeight = 0;
  s.coverage = {
  "coveredDrivers": 9,
  "totalDrivers": 9
};
  s.confidence = "full";
  s.sensitivity = 0;
  s.precursor = {
  "value": 36,
  "signalingSubgroups": 8
};
  s.coverageCriteria = {
  "covered": 46,
  "total": 46,
  "uncovered": []
};
  s.recalc = {
  "at": "2026-12-20T13:31:28.980Z",
  "reason": "Еженедельный пересчёт",
  "previous": 56,
  "methodologyBefore": "4.0",
  "methodologyAfter": "4.0",
  "approvedBy": "Editor-in-Chief"
};
  s.regions = {
  "russia-belarus": {
    "index": 55.1,
    "delta": -2.3,
    "status": "danger",
    "background": false,
    "signals": 7
  },
  "ukraine-moldova": {
    "index": 54.8,
    "delta": -2.1,
    "status": "danger",
    "background": false,
    "signals": 11
  },
  "baltic": {
    "index": 53.9,
    "delta": -2.5,
    "status": "danger",
    "background": false,
    "signals": 7
  },
  "balkans": {
    "index": 53.7,
    "delta": -2.5,
    "status": "danger",
    "background": false,
    "signals": 4
  },
  "eu-north-europe": {
    "index": 54.1,
    "delta": -2.9,
    "status": "danger",
    "background": false,
    "signals": 8
  },
  "south-caucasus": {
    "index": 52.5,
    "delta": -2.5,
    "status": "danger",
    "background": false,
    "signals": 4
  },
  "central-asia": {
    "index": 52.5,
    "delta": -2.5,
    "status": "danger",
    "background": false,
    "signals": 2
  },
  "east-asia": {
    "index": 56,
    "delta": -1.1,
    "status": "danger",
    "background": false,
    "signals": 15
  },
  "middle-east": {
    "index": 53.9,
    "delta": -2.2,
    "status": "danger",
    "background": false,
    "signals": 17
  },
  "north-america": {
    "index": 57.1,
    "delta": 1.2,
    "status": "danger",
    "background": false,
    "signals": 17
  },
  "south-asia": {
    "index": 53,
    "delta": -2,
    "status": "danger",
    "background": false,
    "signals": 6
  },
  "africa": {
    "index": 54.2,
    "delta": -2.5,
    "status": "danger",
    "background": false,
    "signals": 4
  }
};
  s.regions["russia-belarus"] = {
  "index": 55.1,
  "delta": -2.3,
  "status": "danger",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Россия загрузила ядерную МБР в шахту; продолжаются удары по энергосети Украины.",
        "en": "Russia loaded a nuclear ICBM into a silo; strikes on Ukraine’s power grid continue."
      },
      "why": {
        "ru": "Стратегические системы и активные боевые действия (D1.5, D1.4).",
        "en": "Strategic systems and active hostilities (D1.5, D1.4)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "timesofisrae-1220-10",
          "title": {
            "ru": "At least 200 ship attacks in Hormuz since start of war",
            "en": "At least 200 ship attacks in Hormuz since start of war"
          },
          "domain": "timesofisrael.com",
          "url": "https://www.timesofisrael.com/at-least-200-ship-attacks-in-hormuz-since-start-of-war/",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "aljazeeracom-1220-11",
          "title": {
            "ru": "Fifth round of US-backed talks begin in Venezuela but no elections in sight",
            "en": "Fifth round of US-backed talks begin in Venezuela but no elections in sight"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/news/2026/12/10/fifth-round-of-us-backed-talks-begin-in-venezuela-but-no-elections-in-sight",
          "publication_date": "2026-12-10",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "aljazeeracom-1220-12",
          "title": {
            "ru": "North Korea fires possible ballistic missile into the sea",
            "en": "North Korea fires possible ballistic missile into the sea"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/news/2026/12/09/north-korea-fires-possible-ballistic-missile-into-the-sea",
          "publication_date": "2026-12-09",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "aacomtr-1220-13",
          "title": {
            "ru": "Iran says 4 oil tankers struck mines near Strait of Hormuz",
            "en": "Iran says 4 oil tankers struck mines near Strait of Hormuz"
          },
          "domain": "aa.com.tr",
          "url": "https://www.aa.com.tr/en/world/iran-says-4-oil-tankers-struck-mines-near-strait-of-hormuz/1012",
          "publication_date": "2026-12-17",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "aacomtr-1220-14",
          "title": {
            "ru": "Iran says 2 oil tankers catch fire after hitting naval mines in Strait of Hormuz",
            "en": "Iran says 2 oil tankers catch fire after hitting naval mines in Strait of Hormuz"
          },
          "domain": "aa.com.tr",
          "url": "https://www.aa.com.tr/en/world/iran-says-2-oil-tankers-catch-fire-after-hitting-naval-mines/1013",
          "publication_date": "2026-12-18",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Путин заявил Г-20 о готовности к миру, но европейские лидеры отвергли позицию.",
        "en": "Putin told the G-20 Russia is open to peace, but European leaders rejected the stance."
      },
      "why": {
        "ru": "Дипломатическая риторика и переговоры (D3.4, D5.1).",
        "en": "Diplomatic rhetoric and talks (D3.4, D5.1)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "aacomtr-1220-13",
          "title": {
            "ru": "Iran says 4 oil tankers struck mines near Strait of Hormuz",
            "en": "Iran says 4 oil tankers struck mines near Strait of Hormuz"
          },
          "domain": "aa.com.tr",
          "url": "https://www.aa.com.tr/en/world/iran-says-4-oil-tankers-struck-mines-near-strait-of-hormuz/1012",
          "publication_date": "2026-12-17",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "aacomtr-1220-14",
          "title": {
            "ru": "Iran says 2 oil tankers catch fire after hitting naval mines in Strait of Hormuz",
            "en": "Iran says 2 oil tankers catch fire after hitting naval mines in Strait of Hormuz"
          },
          "domain": "aa.com.tr",
          "url": "https://www.aa.com.tr/en/world/iran-says-2-oil-tankers-catch-fire-after-hitting-naval-mines/1013",
          "publication_date": "2026-12-18",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "france24com-1220-15",
          "title": {
            "ru": "UK accuses Russia of cyberattack on energy sector",
            "en": "UK accuses Russia of cyberattack on energy sector"
          },
          "domain": "france24.com",
          "url": "https://www.france24.com/en/live-news/20261214-uk-accuses-russia-of-cyberattack-on-energy-sector",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "dwcom-1220-16",
          "title": {
            "ru": "Iran says 5 tankers struck by explosions in Strait of Hormuz",
            "en": "Iran says 5 tankers struck by explosions in Strait of Hormuz"
          },
          "domain": "dw.com",
          "url": "https://www.dw.com/en/iran-says-5-tankers-struck-by-explosions-in-strait-of-hormuz/a-1015",
          "publication_date": "2026-12-19",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "lemondefr-1220-17",
          "title": {
            "ru": "Israeli forces kill 11 as Hamas accuses Eisenkot of Gaza ceasefire disregard",
            "en": "Israeli forces kill 11 as Hamas accuses Eisenkot of Gaza ceasefire disregard"
          },
          "domain": "lemonde.fr",
          "url": "https://www.lemonde.fr/en/international/article/20261220/israeli-forces-kill-11-as-hamas-accuses-eisenkot-of-gaza-cea_1016_4.html",
          "publication_date": "2026-12-20",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["ukraine-moldova"] = {
  "index": 54.8,
  "delta": -2.1,
  "status": "danger",
  "background": false,
  "confidence": "high",
  "drivers": [
    {
      "observation": {
        "ru": "Киев атаковал Керченский мост 200 дронов и ракетами; Россия нанесла ответные удары.",
        "en": "Kyiv struck the Kerch Bridge with 200 drones and missiles; Russia retaliated."
      },
      "why": {
        "ru": "Активные боевые действия вне основного театра (D1.4, D7.2).",
        "en": "Active hostilities outside the main theatre (D1.4, D7.2)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "dwcom-1220-16",
          "title": {
            "ru": "Iran says 5 tankers struck by explosions in Strait of Hormuz",
            "en": "Iran says 5 tankers struck by explosions in Strait of Hormuz"
          },
          "domain": "dw.com",
          "url": "https://www.dw.com/en/iran-says-5-tankers-struck-by-explosions-in-strait-of-hormuz/a-1015",
          "publication_date": "2026-12-19",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "lemondefr-1220-17",
          "title": {
            "ru": "Israeli forces kill 11 as Hamas accuses Eisenkot of Gaza ceasefire disregard",
            "en": "Israeli forces kill 11 as Hamas accuses Eisenkot of Gaza ceasefire disregard"
          },
          "domain": "lemonde.fr",
          "url": "https://www.lemonde.fr/en/international/article/20261220/israeli-forces-kill-11-as-hamas-accuses-eisenkot-of-gaza-cea_1016_4.html",
          "publication_date": "2026-12-20",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "gulfnewscom-1220-18",
          "title": {
            "ru": "North Korea says it will keep nuclear weapons under any circumstances",
            "en": "North Korea says it will keep nuclear weapons under any circumstances"
          },
          "domain": "straitstimes.com",
          "url": "https://www.straitstimes.com/asia/east-asia/north-korea-says-it-will-keep-nuclear-weapons-under-any-circumstances",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "taipeitimesc-1220-19",
          "title": {
            "ru": "North Korea ballistic missile launches December 2026",
            "en": "North Korea ballistic missile launches December 2026"
          },
          "domain": "aerotime.aero",
          "url": "https://www.aerotime.aero/articles/north-korea-ballistic-missile-launches-december-2026",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "nknewsorg-1220-20",
          "title": {
            "ru": "North Korea fires ballistic missiles into sea for second straight day",
            "en": "North Korea fires ballistic missiles into sea for second straight day"
          },
          "domain": "apnews.com",
          "url": "https://apnews.com/article/korea-south-north-launch-projectile-65dd6b7732aff84d1dcbe4ee7421bd8f",
          "publication_date": "2026-12-10",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Украина сообщила о шестикратном росте перехватов российских ракет Х-101.",
        "en": "Ukraine reported a sixfold rise in interceptions of Russian Kh-101 missiles."
      },
      "why": {
        "ru": "Военная логистика и ПВО (D1.3).",
        "en": "Military logistics and air defence (D1.3)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "taipeitimesc-1220-19",
          "title": {
            "ru": "North Korea ballistic missile launches December 2026",
            "en": "North Korea ballistic missile launches December 2026"
          },
          "domain": "aerotime.aero",
          "url": "https://www.aerotime.aero/articles/north-korea-ballistic-missile-launches-december-2026",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "nknewsorg-1220-20",
          "title": {
            "ru": "North Korea fires ballistic missiles into sea for second straight day",
            "en": "North Korea fires ballistic missiles into sea for second straight day"
          },
          "domain": "apnews.com",
          "url": "https://apnews.com/article/korea-south-north-launch-projectile-65dd6b7732aff84d1dcbe4ee7421bd8f",
          "publication_date": "2026-12-10",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "koreajoongan-1220-21",
          "title": {
            "ru": "North Korea fires ballistic missile toward East Sea",
            "en": "North Korea fires ballistic missile toward East Sea"
          },
          "domain": "koreajoongangdaily.com",
          "url": "https://koreajoongangdaily.joins.com/2026/12/16/1020.html",
          "publication_date": "2026-12-16",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "aljazeeracom-1220-22",
          "title": {
            "ru": "Pakistan and India summon diplomats over border incident",
            "en": "Pakistan and India summon diplomats over border incident"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/news/2026/12/20/pakistan-and-india-summon-diplomats-over-border-incident",
          "publication_date": "2026-12-20",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "channelnewsa-1220-23",
          "title": {
            "ru": "Hunger monitor says eight areas in South Sudan face risk of famine in April-July 2027",
            "en": "Hunger monitor says eight areas in South Sudan face risk of famine in April-July 2027"
          },
          "domain": "thestar.com.my",
          "url": "https://www.thestar.com.my/news/world/2026/12/10/hunger-monitor-says-eight-areas-in-south-sudan-face-risk-of-famine-in-april-july-2027",
          "publication_date": "2026-12-10",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["baltic"] = {
  "index": 53.9,
  "delta": -2.5,
  "status": "danger",
  "background": false,
  "confidence": "high",
  "drivers": [
    {
      "observation": {
        "ru": "Великобритания официально обвинила ФСБ России в кибератаке на энергетический сектор.",
        "en": "The UK formally blamed Russia's FSB for a cyberattack on the energy sector."
      },
      "why": {
        "ru": "Кибероперации против критической инфраструктуры (D5.2).",
        "en": "Cyber operations against critical infrastructure (D5.2)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "aljazeeracom-1220-22",
          "title": {
            "ru": "Pakistan and India summon diplomats over border incident",
            "en": "Pakistan and India summon diplomats over border incident"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/news/2026/12/20/pakistan-and-india-summon-diplomats-over-border-incident",
          "publication_date": "2026-12-20",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "channelnewsa-1220-23",
          "title": {
            "ru": "Hunger monitor says eight areas in South Sudan face risk of famine in April-July 2027",
            "en": "Hunger monitor says eight areas in South Sudan face risk of famine in April-July 2027"
          },
          "domain": "thestar.com.my",
          "url": "https://www.thestar.com.my/news/world/2026/12/10/hunger-monitor-says-eight-areas-in-south-sudan-face-risk-of-famine-in-april-july-2027",
          "publication_date": "2026-12-10",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "globalpostco-1220-24",
          "title": {
            "ru": "Drone hell and a bridgehead beyond Narva: how Western experts lost Estonia to Russia",
            "en": "Drone hell and a bridgehead beyond Narva: how Western experts lost Estonia to Russia"
          },
          "domain": "eadaily.com",
          "url": "https://www.eadaily.com/en/news/2026/12/11/drone-hell-and-a-bridgehead-beyond-narva-how-western-experts-lost-estonia-to-russia",
          "publication_date": "2026-12-11",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "bostonglobec-1220-25",
          "title": {
            "ru": "Eisenkot Knesset Israel Netanyahu Gaza Iran Hamas",
            "en": "Eisenkot Knesset Israel Netanyahu Gaza Iran Hamas"
          },
          "domain": "apnews.com",
          "url": "https://apnews.com/article/eisenkot-knesset-israel-netanyahu-gaza-iran-hamas-98f50807e9e2bd59c347516d4854ce88",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "cnbccom-1220-26",
          "title": {
            "ru": "UK says Russia almost certainly behind energy cyberattack",
            "en": "UK says Russia almost certainly behind energy cyberattack"
          },
          "domain": "cnbc.com",
          "url": "https://www.cnbc.com/2026/12/14/uk-cyberattack-russia-energy.html",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Варшава и НАТО реагируют на угрозы расширения театра.",
        "en": "Warsaw and NATO react to threats of theatre expansion."
      },
      "why": {
        "ru": "Оценка риска распространения конфликта (D3.2, D1.2).",
        "en": "Risk assessment of conflict spread (D3.2, D1.2)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "bostonglobec-1220-25",
          "title": {
            "ru": "Eisenkot Knesset Israel Netanyahu Gaza Iran Hamas",
            "en": "Eisenkot Knesset Israel Netanyahu Gaza Iran Hamas"
          },
          "domain": "apnews.com",
          "url": "https://apnews.com/article/eisenkot-knesset-israel-netanyahu-gaza-iran-hamas-98f50807e9e2bd59c347516d4854ce88",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "cnbccom-1220-26",
          "title": {
            "ru": "UK says Russia almost certainly behind energy cyberattack",
            "en": "UK says Russia almost certainly behind energy cyberattack"
          },
          "domain": "cnbc.com",
          "url": "https://www.cnbc.com/2026/12/14/uk-cyberattack-russia-energy.html",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "euronewscom-1220-27",
          "title": {
            "ru": "UK blames Russia's FSB for first known state cyberattack on its energy sector",
            "en": "UK blames Russia's FSB for first known state cyberattack on its energy sector"
          },
          "domain": "euronews.com",
          "url": "https://www.euronews.com/2026/12/14/uk-blames-russia-s-fsb-for-first-known-state-cyberattack-on",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "foxnewscom-1220-28",
          "title": {
            "ru": "Russia loads nuclear-capable ICBM into silo as Kremlin warns Kaliningrad troops deployed",
            "en": "Russia loads nuclear-capable ICBM into silo as Kremlin warns Kaliningrad troops deployed"
          },
          "domain": "foxnews.com",
          "url": "https://www.foxnews.com/world/russia-loads-nuclear-capable-icbm-into-silo-as-kremlin-warns",
          "publication_date": "2026-12-17",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "aljazeeracom-1220-29",
          "title": {
            "ru": "12/12 clip: Trump Zelenskyy Ukraine war peace deal",
            "en": "12/12 clip: Trump Zelenskyy Ukraine war peace deal"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/video/newsfeed/2026/12/12/12-12-clip-trump-zelenskyy-ukraine-war-peace-deal?traffic_source=rss",
          "publication_date": "2026-12-12",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["balkans"] = {
  "index": 53.7,
  "delta": -2.5,
  "status": "danger",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Напряжение в Косово и дипломатические протесты ООН.",
        "en": "Tensions in Kosovo and UN diplomatic protests."
      },
      "why": {
        "ru": "Дипломатический конфликт (D3.1).",
        "en": "Diplomatic conflict (D3.1)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "foxnewscom-1220-28",
          "title": {
            "ru": "Russia loads nuclear-capable ICBM into silo as Kremlin warns Kaliningrad troops deployed",
            "en": "Russia loads nuclear-capable ICBM into silo as Kremlin warns Kaliningrad troops deployed"
          },
          "domain": "foxnews.com",
          "url": "https://www.foxnews.com/world/russia-loads-nuclear-capable-icbm-into-silo-as-kremlin-warns",
          "publication_date": "2026-12-17",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "aljazeeracom-1220-29",
          "title": {
            "ru": "12/12 clip: Trump Zelenskyy Ukraine war peace deal",
            "en": "12/12 clip: Trump Zelenskyy Ukraine war peace deal"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/video/newsfeed/2026/12/12/12-12-clip-trump-zelenskyy-ukraine-war-peace-deal?traffic_source=rss",
          "publication_date": "2026-12-12",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "militarnyico-1220-30",
          "title": {
            "ru": "Russia Has Nuclear Satellite Ready for Launch by End of 2026",
            "en": "Russia Has Nuclear Satellite Ready for Launch by End of 2026"
          },
          "domain": "militarnyi.com",
          "url": "https://mil.in.ua/en/news/russia-has-nuclear-satellite-ready-for-launch-by-end-of-2026/",
          "publication_date": "2026-12-17",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "asiatimescom-1220-31",
          "title": {
            "ru": "Sentinel ICBM cost surge tests deterrence in tripolar nuclear era",
            "en": "Sentinel ICBM cost surge tests deterrence in tripolar nuclear era"
          },
          "domain": "asiatimes.com",
          "url": "https://asiatimes.com/2026/12/sentinel-icbm-cost-surge-tests-deterrence-in-tripolar-nuclea/",
          "publication_date": "2026-12-18",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "latintimesco-1220-32",
          "title": {
            "ru": "North Korea's first nuclear-powered submarine resembles Soviet Delta-class design but carries just 10 missiles",
            "en": "North Korea's first nuclear-powered submarine resembles Soviet Delta-class design but carries just 10 missiles"
          },
          "domain": "en.defence-ua.com",
          "url": "https://en.defence-ua.com/news/north_koreas_first_nuclear_powered_submarine_resembles_soviet_delta_class_design_but_carries_just_10_missiles-20683.html",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Европа настаивает на мирных переговорах по Украине.",
        "en": "Europe insists on Ukraine peace talks."
      },
      "why": {
        "ru": "Переговорный трек (D8.2).",
        "en": "Negotiating track (D8.2)."
      },
      "contribution": "low",
      "confidence": "medium",
      "sources": [
        {
          "id": "asiatimescom-1220-31",
          "title": {
            "ru": "Sentinel ICBM cost surge tests deterrence in tripolar nuclear era",
            "en": "Sentinel ICBM cost surge tests deterrence in tripolar nuclear era"
          },
          "domain": "asiatimes.com",
          "url": "https://asiatimes.com/2026/12/sentinel-icbm-cost-surge-tests-deterrence-in-tripolar-nuclea/",
          "publication_date": "2026-12-18",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "latintimesco-1220-32",
          "title": {
            "ru": "North Korea's first nuclear-powered submarine resembles Soviet Delta-class design but carries just 10 missiles",
            "en": "North Korea's first nuclear-powered submarine resembles Soviet Delta-class design but carries just 10 missiles"
          },
          "domain": "en.defence-ua.com",
          "url": "https://en.defence-ua.com/news/north_koreas_first_nuclear_powered_submarine_resembles_soviet_delta_class_design_but_carries_just_10_missiles-20683.html",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "bloombergcom-1220-33",
          "title": {
            "ru": "Russia Agrees to Another Holiday Ceasefire on Catholic Christmas",
            "en": "Russia Agrees to Another Holiday Ceasefire on Catholic Christmas"
          },
          "domain": "bloomberg.com",
          "url": "https://www.bloomberg.com/news/articles/2026-12-14/russia-agrees-to-another-holiday-ceasefire-on-catholic-chris",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "vaticannewsv-1220-34",
          "title": {
            "ru": "Zaporizhzhia external power supply restored",
            "en": "Zaporizhzhia external power supply restored"
          },
          "domain": "world-nuclear-news.org",
          "url": "https://www.world-nuclear-news.org/articles/zaporizhzhias-external-power-supply-restored",
          "publication_date": "2026-12-11",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "ohchrorg-1220-35",
          "title": {
            "ru": "Independent International Commission of Inquiry on Ukraine — 15 December 2026",
            "en": "Independent International Commission of Inquiry on Ukraine — 15 December 2026"
          },
          "domain": "ohchr.org",
          "url": "https://www.ohchr.org/en/news/20261215/independent-international-commission-of-inquiry-on-ukraine-1",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "OSINT",
          "cluster_id": "E-field-osint",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["eu-north-europe"] = {
  "index": 54.1,
  "delta": -2.9,
  "status": "danger",
  "background": false,
  "confidence": "high",
  "drivers": [
    {
      "observation": {
        "ru": "Британия ввела санкции против подразделения ФСБ за кибератаку на энергетику.",
        "en": "Britain sanctioned an FSB unit for the energy-sector cyberattack."
      },
      "why": {
        "ru": "Санкции и кибероперации (D3.3, D5.2).",
        "en": "Sanctions and cyber operations (D3.3, D5.2)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "vaticannewsv-1220-34",
          "title": {
            "ru": "Zaporizhzhia external power supply restored",
            "en": "Zaporizhzhia external power supply restored"
          },
          "domain": "world-nuclear-news.org",
          "url": "https://www.world-nuclear-news.org/articles/zaporizhzhias-external-power-supply-restored",
          "publication_date": "2026-12-11",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "ohchrorg-1220-35",
          "title": {
            "ru": "Independent International Commission of Inquiry on Ukraine — 15 December 2026",
            "en": "Independent International Commission of Inquiry on Ukraine — 15 December 2026"
          },
          "domain": "ohchr.org",
          "url": "https://www.ohchr.org/en/news/20261215/independent-international-commission-of-inquiry-on-ukraine-1",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "OSINT",
          "cluster_id": "E-field-osint",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "newsunorg-1220-36",
          "title": {
            "ru": "Security Council LIVE: From Golan to Gaza, Middle East remains on edge",
            "en": "Security Council LIVE: From Golan to Gaza, Middle East remains on edge"
          },
          "domain": "news.un.org",
          "url": "https://news.un.org/en/story/2026/12/1035",
          "publication_date": "2026-12-18",
          "accessed_date": "2026-12-20",
          "source_type": "OSINT",
          "cluster_id": "E-field-osint",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "crisisgroupo-1220-37",
          "title": {
            "ru": "Conflict With Iran | Global Conflict Tracker",
            "en": "Conflict With Iran | Global Conflict Tracker"
          },
          "domain": "crisisgroup.org",
          "url": "https://www.crisisgroup.org/global-conflict-tracker",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "financeyahoo-1220-38",
          "title": {
            "ru": "Iran's oil trade faces a fresh wave of US sanctions",
            "en": "Iran's oil trade faces a fresh wave of US sanctions"
          },
          "domain": "oilprice.com",
          "url": "https://oilprice.com/Energy/Crude-Oil/Irans-Oil-Trade-Faces-a-Fresh-Wave-of-US-Sanctions.html",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Рынки реагируют на эскалацию в Ормузе.",
        "en": "Markets react to escalation in Hormuz."
      },
      "why": {
        "ru": "Финансовый стресс (D4.6).",
        "en": "Financial stress (D4.6)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "crisisgroupo-1220-37",
          "title": {
            "ru": "Conflict With Iran | Global Conflict Tracker",
            "en": "Conflict With Iran | Global Conflict Tracker"
          },
          "domain": "crisisgroup.org",
          "url": "https://www.crisisgroup.org/global-conflict-tracker",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "financeyahoo-1220-38",
          "title": {
            "ru": "Iran's oil trade faces a fresh wave of US sanctions",
            "en": "Iran's oil trade faces a fresh wave of US sanctions"
          },
          "domain": "oilprice.com",
          "url": "https://oilprice.com/Energy/Crude-Oil/Irans-Oil-Trade-Faces-a-Fresh-Wave-of-US-Sanctions.html",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "armscontrolo-1220-39",
          "title": {
            "ru": "UN story 1168984",
            "en": "UN story 1168984"
          },
          "domain": "news.un.org",
          "url": "https://news.un.org/feed/view/en/story/2026/12/1168984",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "brookingsedu-1220-40",
          "title": {
            "ru": "Initial Thoughts on the North Korean Missile Test",
            "en": "Initial Thoughts on the North Korean Missile Test"
          },
          "domain": "brookings.edu",
          "url": "https://www.brookings.edu/articles/initial-thoughts-on-the-north-korean-missile-test/",
          "publication_date": "2026-12-16",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "pbsorg-1220-41",
          "title": {
            "ru": "China stages military drills around Taiwan to warn external forces",
            "en": "China stages military drills around Taiwan to warn external forces"
          },
          "domain": "pbs.org",
          "url": "https://www.pbs.org/newshour/world/china-stages-military-drills-around-taiwan-to-warn-external",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["south-caucasus"] = {
  "index": 52.5,
  "delta": -2.5,
  "status": "danger",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Армения и Азербайджан заявляют о новой главе мирного процесса.",
        "en": "Armenia and Azerbaijan announce a new chapter in the peace process."
      },
      "why": {
        "ru": "Переговоры и мониторинг (D3.4, D8.3).",
        "en": "Talks and monitoring (D3.4, D8.3)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "brookingsedu-1220-40",
          "title": {
            "ru": "Initial Thoughts on the North Korean Missile Test",
            "en": "Initial Thoughts on the North Korean Missile Test"
          },
          "domain": "brookings.edu",
          "url": "https://www.brookings.edu/articles/initial-thoughts-on-the-north-korean-missile-test/",
          "publication_date": "2026-12-16",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "pbsorg-1220-41",
          "title": {
            "ru": "China stages military drills around Taiwan to warn external forces",
            "en": "China stages military drills around Taiwan to warn external forces"
          },
          "domain": "pbs.org",
          "url": "https://www.pbs.org/newshour/world/china-stages-military-drills-around-taiwan-to-warn-external",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "wsjcom-1220-42",
          "title": {
            "ru": "China Concludes Military Exercises Encircling Taiwan",
            "en": "China Concludes Military Exercises Encircling Taiwan"
          },
          "domain": "wsj.com",
          "url": "https://www.wsj.com/world/asia/china-concludes-military-exercises-encircling-taiwan-1041",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "understandin-1220-1",
          "title": {
            "ru": "Russian Offensive Campaign Assessment, December 18, 2026",
            "en": "Russian Offensive Campaign Assessment, December 18, 2026"
          },
          "domain": "understandingwar.org",
          "url": "https://www.understandingwar.org/backgrounder/russian-offensive-campaign-assessment-december-18-2026",
          "publication_date": "2026-12-18",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "understandin-1220-2",
          "title": {
            "ru": "Russian Offensive Campaign Assessment, December 15, 2026",
            "en": "Russian Offensive Campaign Assessment, December 15, 2026"
          },
          "domain": "understandingwar.org",
          "url": "https://www.understandingwar.org/backgrounder/russian-offensive-campaign-assessment-december-15-2026",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Грузия: продление мандата миссии ЕС.",
        "en": "Georgia: EU mission mandate extended."
      },
      "why": {
        "ru": "Международное наблюдение (D8.3).",
        "en": "International monitoring (D8.3)."
      },
      "contribution": "low",
      "confidence": "medium",
      "sources": [
        {
          "id": "understandin-1220-1",
          "title": {
            "ru": "Russian Offensive Campaign Assessment, December 18, 2026",
            "en": "Russian Offensive Campaign Assessment, December 18, 2026"
          },
          "domain": "understandingwar.org",
          "url": "https://www.understandingwar.org/backgrounder/russian-offensive-campaign-assessment-december-18-2026",
          "publication_date": "2026-12-18",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "understandin-1220-2",
          "title": {
            "ru": "Russian Offensive Campaign Assessment, December 15, 2026",
            "en": "Russian Offensive Campaign Assessment, December 15, 2026"
          },
          "domain": "understandingwar.org",
          "url": "https://www.understandingwar.org/backgrounder/russian-offensive-campaign-assessment-december-15-2026",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "criticalthre-1220-3",
          "title": {
            "ru": "Russian Offensive Campaign Assessment, December 19, 2026",
            "en": "Russian Offensive Campaign Assessment, December 19, 2026"
          },
          "domain": "criticalthreats.org",
          "url": "https://www.criticalthreats.org/analysis/russian-offensive-campaign-assessment-december-19-2026",
          "publication_date": "2026-12-19",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "theguardianc-1220-4",
          "title": {
            "ru": "UK accuses Russia of launching major cyber-attack on energy sector",
            "en": "UK accuses Russia of launching major cyber-attack on energy sector"
          },
          "domain": "theguardian.com",
          "url": "https://www.theguardian.com/world/20261214/uk-accuses-russia-of-launching-major-cyber-attack-on-energy",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "reuterscom-1220-5",
          "title": {
            "ru": "Zelenskiy says he is ready to step aside if Russia stops war",
            "en": "Zelenskiy says he is ready to step aside if Russia stops war"
          },
          "domain": "reuters.com",
          "url": "https://www.reuters.com/world/zelenskiy-says-he-is-ready-to-step-aside-if-russia-stops-war-20261215/",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["central-asia"] = {
  "index": 52.5,
  "delta": -2.5,
  "status": "danger",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Казахстан и Узбекистан обсуждают региональные инвестиционные институты.",
        "en": "Kazakhstan and Uzbekistan discuss regional investment institutions."
      },
      "why": {
        "ru": "Региональная интеграция (D6.1, D3.4).",
        "en": "Regional integration (D6.1, D3.4)."
      },
      "contribution": "low",
      "confidence": "medium",
      "sources": [
        {
          "id": "theguardianc-1220-4",
          "title": {
            "ru": "UK accuses Russia of launching major cyber-attack on energy sector",
            "en": "UK accuses Russia of launching major cyber-attack on energy sector"
          },
          "domain": "theguardian.com",
          "url": "https://www.theguardian.com/world/20261214/uk-accuses-russia-of-launching-major-cyber-attack-on-energy",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "reuterscom-1220-5",
          "title": {
            "ru": "Zelenskiy says he is ready to step aside if Russia stops war",
            "en": "Zelenskiy says he is ready to step aside if Russia stops war"
          },
          "domain": "reuters.com",
          "url": "https://www.reuters.com/world/zelenskiy-says-he-is-ready-to-step-aside-if-russia-stops-war-20261215/",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "reuterscom-1220-6",
          "title": {
            "ru": "Iran hits at least eight oil tankers in a day, sources say",
            "en": "Iran hits at least eight oil tankers in a day, sources say"
          },
          "domain": "reuters.com",
          "url": "https://www.reuters.com/world/iran-hits-at-least-eight-oil-tankers-in-a-day-sources-say-20261217/",
          "publication_date": "2026-12-17",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "nytimescom-1220-7",
          "title": {
            "ru": "Top Trump Advisers Split on Russia's Intentions for Ukraine",
            "en": "Top Trump Advisers Split on Russia's Intentions for Ukraine"
          },
          "domain": "nytimes.com",
          "url": "https://www.nytimes.com/2026/12/15/world/top-trump-advisers-split-on-russia-s-intentions-for-ukraine.html",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "cnncom-1220-8",
          "title": {
            "ru": "Global conflicts 2026 year-ender: Iran, Ukraine, Sudan, Strait of Hormuz, Indian seafarers",
            "en": "Global conflicts 2026 year-ender: Iran, Ukraine, Sudan, Strait of Hormuz, Indian seafarers"
          },
          "domain": "indianexpress.com",
          "url": "https://indianexpress.com/article/world/global-conflicts-2026-year-ender-iran-ukraine-sudan-strait-of-hormuz-indian-seafarers-11000052/",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Нефть Azeri Light подешевела на фоне рисков Ормуза.",
        "en": "Azeri Light crude fell amid Hormuz risks."
      },
      "why": {
        "ru": "Сырьевые рынки (D4.6).",
        "en": "Commodity markets (D4.6)."
      },
      "contribution": "low",
      "confidence": "medium",
      "sources": [
        {
          "id": "nytimescom-1220-7",
          "title": {
            "ru": "Top Trump Advisers Split on Russia's Intentions for Ukraine",
            "en": "Top Trump Advisers Split on Russia's Intentions for Ukraine"
          },
          "domain": "nytimes.com",
          "url": "https://www.nytimes.com/2026/12/15/world/top-trump-advisers-split-on-russia-s-intentions-for-ukraine.html",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "cnncom-1220-8",
          "title": {
            "ru": "Global conflicts 2026 year-ender: Iran, Ukraine, Sudan, Strait of Hormuz, Indian seafarers",
            "en": "Global conflicts 2026 year-ender: Iran, Ukraine, Sudan, Strait of Hormuz, Indian seafarers"
          },
          "domain": "indianexpress.com",
          "url": "https://indianexpress.com/article/world/global-conflicts-2026-year-ender-iran-ukraine-sudan-strait-of-hormuz-indian-seafarers-11000052/",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "washingtonpo-1220-9",
          "title": {
            "ru": "US-Iran war 2026: Trump strategy, blockade, 2027 outlook",
            "en": "US-Iran war 2026: Trump strategy, blockade, 2027 outlook"
          },
          "domain": "hindustantimes.com",
          "url": "https://www.hindustantimes.com/ht-explainers/us-iran-war-2026-trump-strategy-blockade-2027-outlook-101796644255402.html",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "timesofisrae-1220-10",
          "title": {
            "ru": "At least 200 ship attacks in Hormuz since start of war",
            "en": "At least 200 ship attacks in Hormuz since start of war"
          },
          "domain": "timesofisrael.com",
          "url": "https://www.timesofisrael.com/at-least-200-ship-attacks-in-hormuz-since-start-of-war/",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "aljazeeracom-1220-11",
          "title": {
            "ru": "Fifth round of US-backed talks begin in Venezuela but no elections in sight",
            "en": "Fifth round of US-backed talks begin in Venezuela but no elections in sight"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/news/2026/12/10/fifth-round-of-us-backed-talks-begin-in-venezuela-but-no-elections-in-sight",
          "publication_date": "2026-12-10",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["east-asia"] = {
  "index": 56,
  "delta": -1.1,
  "status": "danger",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "КНДР провела новые пуски баллистических ракет в сторону Японского моря.",
        "en": "North Korea conducted new ballistic missile launches toward the Sea of Japan."
      },
      "why": {
        "ru": "Стратегические системы (D2.3, D1.5).",
        "en": "Strategic systems (D2.3, D1.5)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "timesofisrae-1220-10",
          "title": {
            "ru": "At least 200 ship attacks in Hormuz since start of war",
            "en": "At least 200 ship attacks in Hormuz since start of war"
          },
          "domain": "timesofisrael.com",
          "url": "https://www.timesofisrael.com/at-least-200-ship-attacks-in-hormuz-since-start-of-war/",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "aljazeeracom-1220-11",
          "title": {
            "ru": "Fifth round of US-backed talks begin in Venezuela but no elections in sight",
            "en": "Fifth round of US-backed talks begin in Venezuela but no elections in sight"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/news/2026/12/10/fifth-round-of-us-backed-talks-begin-in-venezuela-but-no-elections-in-sight",
          "publication_date": "2026-12-10",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "aljazeeracom-1220-12",
          "title": {
            "ru": "North Korea fires possible ballistic missile into the sea",
            "en": "North Korea fires possible ballistic missile into the sea"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/news/2026/12/09/north-korea-fires-possible-ballistic-missile-into-the-sea",
          "publication_date": "2026-12-09",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "aacomtr-1220-13",
          "title": {
            "ru": "Iran says 4 oil tankers struck mines near Strait of Hormuz",
            "en": "Iran says 4 oil tankers struck mines near Strait of Hormuz"
          },
          "domain": "aa.com.tr",
          "url": "https://www.aa.com.tr/en/world/iran-says-4-oil-tankers-struck-mines-near-strait-of-hormuz/1012",
          "publication_date": "2026-12-17",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "aacomtr-1220-14",
          "title": {
            "ru": "Iran says 2 oil tankers catch fire after hitting naval mines in Strait of Hormuz",
            "en": "Iran says 2 oil tankers catch fire after hitting naval mines in Strait of Hormuz"
          },
          "domain": "aa.com.tr",
          "url": "https://www.aa.com.tr/en/world/iran-says-2-oil-tankers-catch-fire-after-hitting-naval-mines/1013",
          "publication_date": "2026-12-18",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Китай завершил учения вокруг Тайваня; Тайвань получил новые истребители США.",
        "en": "China concluded drills around Taiwan; Taiwan received new US fighter jets."
      },
      "why": {
        "ru": "Учения и военная логистика (D1.2, D1.3).",
        "en": "Exercises and military logistics (D1.2, D1.3)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "aacomtr-1220-13",
          "title": {
            "ru": "Iran says 4 oil tankers struck mines near Strait of Hormuz",
            "en": "Iran says 4 oil tankers struck mines near Strait of Hormuz"
          },
          "domain": "aa.com.tr",
          "url": "https://www.aa.com.tr/en/world/iran-says-4-oil-tankers-struck-mines-near-strait-of-hormuz/1012",
          "publication_date": "2026-12-17",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "aacomtr-1220-14",
          "title": {
            "ru": "Iran says 2 oil tankers catch fire after hitting naval mines in Strait of Hormuz",
            "en": "Iran says 2 oil tankers catch fire after hitting naval mines in Strait of Hormuz"
          },
          "domain": "aa.com.tr",
          "url": "https://www.aa.com.tr/en/world/iran-says-2-oil-tankers-catch-fire-after-hitting-naval-mines/1013",
          "publication_date": "2026-12-18",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "france24com-1220-15",
          "title": {
            "ru": "UK accuses Russia of cyberattack on energy sector",
            "en": "UK accuses Russia of cyberattack on energy sector"
          },
          "domain": "france24.com",
          "url": "https://www.france24.com/en/live-news/20261214-uk-accuses-russia-of-cyberattack-on-energy-sector",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "dwcom-1220-16",
          "title": {
            "ru": "Iran says 5 tankers struck by explosions in Strait of Hormuz",
            "en": "Iran says 5 tankers struck by explosions in Strait of Hormuz"
          },
          "domain": "dw.com",
          "url": "https://www.dw.com/en/iran-says-5-tankers-struck-by-explosions-in-strait-of-hormuz/a-1015",
          "publication_date": "2026-12-19",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "lemondefr-1220-17",
          "title": {
            "ru": "Israeli forces kill 11 as Hamas accuses Eisenkot of Gaza ceasefire disregard",
            "en": "Israeli forces kill 11 as Hamas accuses Eisenkot of Gaza ceasefire disregard"
          },
          "domain": "lemonde.fr",
          "url": "https://www.lemonde.fr/en/international/article/20261220/israeli-forces-kill-11-as-hamas-accuses-eisenkot-of-gaza-cea_1016_4.html",
          "publication_date": "2026-12-20",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["middle-east"] = {
  "index": 53.9,
  "delta": -2.2,
  "status": "danger",
  "background": false,
  "confidence": "high",
  "drivers": [
    {
      "observation": {
        "ru": "Танкеры горят в Ормузском проливе после подрыва на минах.",
        "en": "Tankers burn in the Strait of Hormuz after hitting mines."
      },
      "why": {
        "ru": "Блокада и торговый шантаж (D4.4, D9.3, D7.2).",
        "en": "Blockade and trade blackmail (D4.4, D9.3, D7.2)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "dwcom-1220-16",
          "title": {
            "ru": "Iran says 5 tankers struck by explosions in Strait of Hormuz",
            "en": "Iran says 5 tankers struck by explosions in Strait of Hormuz"
          },
          "domain": "dw.com",
          "url": "https://www.dw.com/en/iran-says-5-tankers-struck-by-explosions-in-strait-of-hormuz/a-1015",
          "publication_date": "2026-12-19",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "lemondefr-1220-17",
          "title": {
            "ru": "Israeli forces kill 11 as Hamas accuses Eisenkot of Gaza ceasefire disregard",
            "en": "Israeli forces kill 11 as Hamas accuses Eisenkot of Gaza ceasefire disregard"
          },
          "domain": "lemonde.fr",
          "url": "https://www.lemonde.fr/en/international/article/20261220/israeli-forces-kill-11-as-hamas-accuses-eisenkot-of-gaza-cea_1016_4.html",
          "publication_date": "2026-12-20",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "gulfnewscom-1220-18",
          "title": {
            "ru": "North Korea says it will keep nuclear weapons under any circumstances",
            "en": "North Korea says it will keep nuclear weapons under any circumstances"
          },
          "domain": "straitstimes.com",
          "url": "https://www.straitstimes.com/asia/east-asia/north-korea-says-it-will-keep-nuclear-weapons-under-any-circumstances",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "taipeitimesc-1220-19",
          "title": {
            "ru": "North Korea ballistic missile launches December 2026",
            "en": "North Korea ballistic missile launches December 2026"
          },
          "domain": "aerotime.aero",
          "url": "https://www.aerotime.aero/articles/north-korea-ballistic-missile-launches-december-2026",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "nknewsorg-1220-20",
          "title": {
            "ru": "North Korea fires ballistic missiles into sea for second straight day",
            "en": "North Korea fires ballistic missiles into sea for second straight day"
          },
          "domain": "apnews.com",
          "url": "https://apnews.com/article/korea-south-north-launch-projectile-65dd6b7732aff84d1dcbe4ee7421bd8f",
          "publication_date": "2026-12-10",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Израиль наносит удары по Газе; ХАМАС обвиняет новое правительство в нарушении перемирия.",
        "en": "Israel strikes Gaza; Hamas accuses the new government of violating the ceasefire."
      },
      "why": {
        "ru": "Продолжающиеся боевые действия (D1.4).",
        "en": "Ongoing hostilities (D1.4)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "taipeitimesc-1220-19",
          "title": {
            "ru": "North Korea ballistic missile launches December 2026",
            "en": "North Korea ballistic missile launches December 2026"
          },
          "domain": "aerotime.aero",
          "url": "https://www.aerotime.aero/articles/north-korea-ballistic-missile-launches-december-2026",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "nknewsorg-1220-20",
          "title": {
            "ru": "North Korea fires ballistic missiles into sea for second straight day",
            "en": "North Korea fires ballistic missiles into sea for second straight day"
          },
          "domain": "apnews.com",
          "url": "https://apnews.com/article/korea-south-north-launch-projectile-65dd6b7732aff84d1dcbe4ee7421bd8f",
          "publication_date": "2026-12-10",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "koreajoongan-1220-21",
          "title": {
            "ru": "North Korea fires ballistic missile toward East Sea",
            "en": "North Korea fires ballistic missile toward East Sea"
          },
          "domain": "koreajoongangdaily.com",
          "url": "https://koreajoongangdaily.joins.com/2026/12/16/1020.html",
          "publication_date": "2026-12-16",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "aljazeeracom-1220-22",
          "title": {
            "ru": "Pakistan and India summon diplomats over border incident",
            "en": "Pakistan and India summon diplomats over border incident"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/news/2026/12/20/pakistan-and-india-summon-diplomats-over-border-incident",
          "publication_date": "2026-12-20",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "channelnewsa-1220-23",
          "title": {
            "ru": "Hunger monitor says eight areas in South Sudan face risk of famine in April-July 2027",
            "en": "Hunger monitor says eight areas in South Sudan face risk of famine in April-July 2027"
          },
          "domain": "thestar.com.my",
          "url": "https://www.thestar.com.my/news/world/2026/12/10/hunger-monitor-says-eight-areas-in-south-sudan-face-risk-of-famine-in-april-july-2027",
          "publication_date": "2026-12-10",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["north-america"] = {
  "index": 57.1,
  "delta": 1.2,
  "status": "danger",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "США просят 1,5 трлн долларов на наращивание арсенала.",
        "en": "The US requests $1.5 trillion to expand the arsenal."
      },
      "why": {
        "ru": "Военные расходы (D4.2).",
        "en": "Military spending (D4.2)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "aljazeeracom-1220-22",
          "title": {
            "ru": "Pakistan and India summon diplomats over border incident",
            "en": "Pakistan and India summon diplomats over border incident"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/news/2026/12/20/pakistan-and-india-summon-diplomats-over-border-incident",
          "publication_date": "2026-12-20",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "channelnewsa-1220-23",
          "title": {
            "ru": "Hunger monitor says eight areas in South Sudan face risk of famine in April-July 2027",
            "en": "Hunger monitor says eight areas in South Sudan face risk of famine in April-July 2027"
          },
          "domain": "thestar.com.my",
          "url": "https://www.thestar.com.my/news/world/2026/12/10/hunger-monitor-says-eight-areas-in-south-sudan-face-risk-of-famine-in-april-july-2027",
          "publication_date": "2026-12-10",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "globalpostco-1220-24",
          "title": {
            "ru": "Drone hell and a bridgehead beyond Narva: how Western experts lost Estonia to Russia",
            "en": "Drone hell and a bridgehead beyond Narva: how Western experts lost Estonia to Russia"
          },
          "domain": "eadaily.com",
          "url": "https://www.eadaily.com/en/news/2026/12/11/drone-hell-and-a-bridgehead-beyond-narva-how-western-experts-lost-estonia-to-russia",
          "publication_date": "2026-12-11",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "bostonglobec-1220-25",
          "title": {
            "ru": "Eisenkot Knesset Israel Netanyahu Gaza Iran Hamas",
            "en": "Eisenkot Knesset Israel Netanyahu Gaza Iran Hamas"
          },
          "domain": "apnews.com",
          "url": "https://apnews.com/article/eisenkot-knesset-israel-netanyahu-gaza-iran-hamas-98f50807e9e2bd59c347516d4854ce88",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "cnbccom-1220-26",
          "title": {
            "ru": "UK says Russia almost certainly behind energy cyberattack",
            "en": "UK says Russia almost certainly behind energy cyberattack"
          },
          "domain": "cnbc.com",
          "url": "https://www.cnbc.com/2026/12/14/uk-cyberattack-russia-energy.html",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Вашингтон заявляет, что операции не позволят Ирану получить ядерное оружие.",
        "en": "Washington says operations will keep Iran from getting nuclear weapons."
      },
      "why": {
        "ru": "Ядерная риторика (D5.1, D2.1).",
        "en": "Nuclear rhetoric (D5.1, D2.1)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "bostonglobec-1220-25",
          "title": {
            "ru": "Eisenkot Knesset Israel Netanyahu Gaza Iran Hamas",
            "en": "Eisenkot Knesset Israel Netanyahu Gaza Iran Hamas"
          },
          "domain": "apnews.com",
          "url": "https://apnews.com/article/eisenkot-knesset-israel-netanyahu-gaza-iran-hamas-98f50807e9e2bd59c347516d4854ce88",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "cnbccom-1220-26",
          "title": {
            "ru": "UK says Russia almost certainly behind energy cyberattack",
            "en": "UK says Russia almost certainly behind energy cyberattack"
          },
          "domain": "cnbc.com",
          "url": "https://www.cnbc.com/2026/12/14/uk-cyberattack-russia-energy.html",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "euronewscom-1220-27",
          "title": {
            "ru": "UK blames Russia's FSB for first known state cyberattack on its energy sector",
            "en": "UK blames Russia's FSB for first known state cyberattack on its energy sector"
          },
          "domain": "euronews.com",
          "url": "https://www.euronews.com/2026/12/14/uk-blames-russia-s-fsb-for-first-known-state-cyberattack-on",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "foxnewscom-1220-28",
          "title": {
            "ru": "Russia loads nuclear-capable ICBM into silo as Kremlin warns Kaliningrad troops deployed",
            "en": "Russia loads nuclear-capable ICBM into silo as Kremlin warns Kaliningrad troops deployed"
          },
          "domain": "foxnews.com",
          "url": "https://www.foxnews.com/world/russia-loads-nuclear-capable-icbm-into-silo-as-kremlin-warns",
          "publication_date": "2026-12-17",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "aljazeeracom-1220-29",
          "title": {
            "ru": "12/12 clip: Trump Zelenskyy Ukraine war peace deal",
            "en": "12/12 clip: Trump Zelenskyy Ukraine war peace deal"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/video/newsfeed/2026/12/12/12-12-clip-trump-zelenskyy-ukraine-war-peace-deal?traffic_source=rss",
          "publication_date": "2026-12-12",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["south-asia"] = {
  "index": 53,
  "delta": -2,
  "status": "danger",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Индия нанесла удары по Пакистану после инцидента в Кашмире.",
        "en": "India struck Pakistan after a Kashmir incident."
      },
      "why": {
        "ru": "Атаки за пределами основного театра (D7.2).",
        "en": "Attacks beyond the main theatre (D7.2)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "foxnewscom-1220-28",
          "title": {
            "ru": "Russia loads nuclear-capable ICBM into silo as Kremlin warns Kaliningrad troops deployed",
            "en": "Russia loads nuclear-capable ICBM into silo as Kremlin warns Kaliningrad troops deployed"
          },
          "domain": "foxnews.com",
          "url": "https://www.foxnews.com/world/russia-loads-nuclear-capable-icbm-into-silo-as-kremlin-warns",
          "publication_date": "2026-12-17",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "aljazeeracom-1220-29",
          "title": {
            "ru": "12/12 clip: Trump Zelenskyy Ukraine war peace deal",
            "en": "12/12 clip: Trump Zelenskyy Ukraine war peace deal"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/video/newsfeed/2026/12/12/12-12-clip-trump-zelenskyy-ukraine-war-peace-deal?traffic_source=rss",
          "publication_date": "2026-12-12",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "militarnyico-1220-30",
          "title": {
            "ru": "Russia Has Nuclear Satellite Ready for Launch by End of 2026",
            "en": "Russia Has Nuclear Satellite Ready for Launch by End of 2026"
          },
          "domain": "militarnyi.com",
          "url": "https://mil.in.ua/en/news/russia-has-nuclear-satellite-ready-for-launch-by-end-of-2026/",
          "publication_date": "2026-12-17",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "asiatimescom-1220-31",
          "title": {
            "ru": "Sentinel ICBM cost surge tests deterrence in tripolar nuclear era",
            "en": "Sentinel ICBM cost surge tests deterrence in tripolar nuclear era"
          },
          "domain": "asiatimes.com",
          "url": "https://asiatimes.com/2026/12/sentinel-icbm-cost-surge-tests-deterrence-in-tripolar-nuclea/",
          "publication_date": "2026-12-18",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "latintimesco-1220-32",
          "title": {
            "ru": "North Korea's first nuclear-powered submarine resembles Soviet Delta-class design but carries just 10 missiles",
            "en": "North Korea's first nuclear-powered submarine resembles Soviet Delta-class design but carries just 10 missiles"
          },
          "domain": "en.defence-ua.com",
          "url": "https://en.defence-ua.com/news/north_koreas_first_nuclear_powered_submarine_resembles_soviet_delta_class_design_but_carries_just_10_missiles-20683.html",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Пакистан и Индия вызвали дипломатов из-за пограничного инцидента.",
        "en": "Pakistan and India summoned diplomats over a border incident."
      },
      "why": {
        "ru": "Дипломатический кризис (D3.1).",
        "en": "Diplomatic crisis (D3.1)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "asiatimescom-1220-31",
          "title": {
            "ru": "Sentinel ICBM cost surge tests deterrence in tripolar nuclear era",
            "en": "Sentinel ICBM cost surge tests deterrence in tripolar nuclear era"
          },
          "domain": "asiatimes.com",
          "url": "https://asiatimes.com/2026/12/sentinel-icbm-cost-surge-tests-deterrence-in-tripolar-nuclea/",
          "publication_date": "2026-12-18",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "latintimesco-1220-32",
          "title": {
            "ru": "North Korea's first nuclear-powered submarine resembles Soviet Delta-class design but carries just 10 missiles",
            "en": "North Korea's first nuclear-powered submarine resembles Soviet Delta-class design but carries just 10 missiles"
          },
          "domain": "en.defence-ua.com",
          "url": "https://en.defence-ua.com/news/north_koreas_first_nuclear_powered_submarine_resembles_soviet_delta_class_design_but_carries_just_10_missiles-20683.html",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "bloombergcom-1220-33",
          "title": {
            "ru": "Russia Agrees to Another Holiday Ceasefire on Catholic Christmas",
            "en": "Russia Agrees to Another Holiday Ceasefire on Catholic Christmas"
          },
          "domain": "bloomberg.com",
          "url": "https://www.bloomberg.com/news/articles/2026-12-14/russia-agrees-to-another-holiday-ceasefire-on-catholic-chris",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "vaticannewsv-1220-34",
          "title": {
            "ru": "Zaporizhzhia external power supply restored",
            "en": "Zaporizhzhia external power supply restored"
          },
          "domain": "world-nuclear-news.org",
          "url": "https://www.world-nuclear-news.org/articles/zaporizhzhias-external-power-supply-restored",
          "publication_date": "2026-12-11",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "ohchrorg-1220-35",
          "title": {
            "ru": "Independent International Commission of Inquiry on Ukraine — 15 December 2026",
            "en": "Independent International Commission of Inquiry on Ukraine — 15 December 2026"
          },
          "domain": "ohchr.org",
          "url": "https://www.ohchr.org/en/news/20261215/independent-international-commission-of-inquiry-on-ukraine-1",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "OSINT",
          "cluster_id": "E-field-osint",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["africa"] = {
  "index": 54.2,
  "delta": -2.5,
  "status": "danger",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Дроновые удары в Судане повредили объекты ООН.",
        "en": "Drone strikes in Sudan damaged UN sites."
      },
      "why": {
        "ru": "Удары по гражданским объектам и гуманитарные риски (D1.4, D8.3).",
        "en": "Strikes on civilian objects and humanitarian risks (D1.4, D8.3)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "vaticannewsv-1220-34",
          "title": {
            "ru": "Zaporizhzhia external power supply restored",
            "en": "Zaporizhzhia external power supply restored"
          },
          "domain": "world-nuclear-news.org",
          "url": "https://www.world-nuclear-news.org/articles/zaporizhzhias-external-power-supply-restored",
          "publication_date": "2026-12-11",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "ohchrorg-1220-35",
          "title": {
            "ru": "Independent International Commission of Inquiry on Ukraine — 15 December 2026",
            "en": "Independent International Commission of Inquiry on Ukraine — 15 December 2026"
          },
          "domain": "ohchr.org",
          "url": "https://www.ohchr.org/en/news/20261215/independent-international-commission-of-inquiry-on-ukraine-1",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "OSINT",
          "cluster_id": "E-field-osint",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "newsunorg-1220-36",
          "title": {
            "ru": "Security Council LIVE: From Golan to Gaza, Middle East remains on edge",
            "en": "Security Council LIVE: From Golan to Gaza, Middle East remains on edge"
          },
          "domain": "news.un.org",
          "url": "https://news.un.org/en/story/2026/12/1035",
          "publication_date": "2026-12-18",
          "accessed_date": "2026-12-20",
          "source_type": "OSINT",
          "cluster_id": "E-field-osint",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "crisisgroupo-1220-37",
          "title": {
            "ru": "Conflict With Iran | Global Conflict Tracker",
            "en": "Conflict With Iran | Global Conflict Tracker"
          },
          "domain": "crisisgroup.org",
          "url": "https://www.crisisgroup.org/global-conflict-tracker",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "financeyahoo-1220-38",
          "title": {
            "ru": "Iran's oil trade faces a fresh wave of US sanctions",
            "en": "Iran's oil trade faces a fresh wave of US sanctions"
          },
          "domain": "oilprice.com",
          "url": "https://oilprice.com/Energy/Crude-Oil/Irans-Oil-Trade-Faces-a-Fresh-Wave-of-US-Sanctions.html",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Южный Судан направляет войска в ДР Конго.",
        "en": "South Sudan sends troops to DR Congo."
      },
      "why": {
        "ru": "Вовлечение третьих сторон (D7.1).",
        "en": "Entry of third parties (D7.1)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "crisisgroupo-1220-37",
          "title": {
            "ru": "Conflict With Iran | Global Conflict Tracker",
            "en": "Conflict With Iran | Global Conflict Tracker"
          },
          "domain": "crisisgroup.org",
          "url": "https://www.crisisgroup.org/global-conflict-tracker",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "financeyahoo-1220-38",
          "title": {
            "ru": "Iran's oil trade faces a fresh wave of US sanctions",
            "en": "Iran's oil trade faces a fresh wave of US sanctions"
          },
          "domain": "oilprice.com",
          "url": "https://oilprice.com/Energy/Crude-Oil/Irans-Oil-Trade-Faces-a-Fresh-Wave-of-US-Sanctions.html",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "armscontrolo-1220-39",
          "title": {
            "ru": "UN story 1168984",
            "en": "UN story 1168984"
          },
          "domain": "news.un.org",
          "url": "https://news.un.org/feed/view/en/story/2026/12/1168984",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "brookingsedu-1220-40",
          "title": {
            "ru": "Initial Thoughts on the North Korean Missile Test",
            "en": "Initial Thoughts on the North Korean Missile Test"
          },
          "domain": "brookings.edu",
          "url": "https://www.brookings.edu/articles/initial-thoughts-on-the-north-korean-missile-test/",
          "publication_date": "2026-12-16",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "pbsorg-1220-41",
          "title": {
            "ru": "China stages military drills around Taiwan to warn external forces",
            "en": "China stages military drills around Taiwan to warn external forces"
          },
          "domain": "pbs.org",
          "url": "https://www.pbs.org/newshour/world/china-stages-military-drills-around-taiwan-to-warn-external",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.trend = [
  {
    "date": "2026-09-27",
    "value": 47,
    "methodology": "4.0"
  },
  {
    "date": "2026-10-04",
    "value": 46,
    "methodology": "4.0"
  },
  {
    "date": "2026-10-11",
    "value": 56,
    "methodology": "4.0"
  },
  {
    "date": "2026-10-18",
    "value": 64,
    "methodology": "4.0"
  },
  {
    "date": "2026-10-25",
    "value": 68,
    "methodology": "4.0"
  },
  {
    "date": "2026-11-01",
    "value": 72,
    "methodology": "4.0"
  },
  {
    "date": "2026-11-08",
    "value": 69,
    "methodology": "4.0"
  },
  {
    "date": "2026-11-15",
    "value": 64,
    "methodology": "4.0"
  },
  {
    "date": "2026-11-22",
    "value": 66,
    "methodology": "4.0"
  },
  {
    "date": "2026-11-29",
    "value": 64,
    "methodology": "4.0"
  },
  {
    "date": "2026-12-06",
    "value": 61,
    "methodology": "4.0"
  },
  {
    "date": "2026-12-13",
    "value": 56,
    "methodology": "4.0"
  }
];
  s.drivers = [
  {
    "label": {
      "ru": "Россия-Украина: удары по энергетике и обмен пленными",
      "en": "Russia-Ukraine: energy strikes and prisoner exchange"
    },
    "observation": {
      "ru": "Россия продолжает массированные удары по энергетической инфраструктуре Украины; при этом произошёл крупнейший обмен пленными за 24 часа.",
      "en": "Russia continues large-scale strikes on Ukrainian energy infrastructure; the largest prisoner exchange in 24 hours also took place."
    },
    "why": {
      "ru": "Активные боевые действия и гуманитарные договорённости (D1.4, D3.5).",
      "en": "Active hostilities and humanitarian arrangements (D1.4, D3.5)."
    },
    "contribution": "high",
    "confidence": "high",
    "sources": [
      {
        "id": "understandin-1220-1",
        "title": {
          "ru": "Russian Offensive Campaign Assessment, December 18, 2026",
          "en": "Russian Offensive Campaign Assessment, December 18, 2026"
        },
        "domain": "understandingwar.org",
        "url": "https://www.understandingwar.org/backgrounder/russian-offensive-campaign-assessment-december-18-2026",
        "publication_date": "2026-12-18",
        "accessed_date": "2026-12-20",
        "source_type": "secondary",
        "cluster_id": "C-registries",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "understandin-1220-2",
        "title": {
          "ru": "Russian Offensive Campaign Assessment, December 15, 2026",
          "en": "Russian Offensive Campaign Assessment, December 15, 2026"
        },
        "domain": "understandingwar.org",
        "url": "https://www.understandingwar.org/backgrounder/russian-offensive-campaign-assessment-december-15-2026",
        "publication_date": "2026-12-15",
        "accessed_date": "2026-12-20",
        "source_type": "secondary",
        "cluster_id": "C-registries",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "criticalthre-1220-3",
        "title": {
          "ru": "Russian Offensive Campaign Assessment, December 19, 2026",
          "en": "Russian Offensive Campaign Assessment, December 19, 2026"
        },
        "domain": "criticalthreats.org",
        "url": "https://www.criticalthreats.org/analysis/russian-offensive-campaign-assessment-december-19-2026",
        "publication_date": "2026-12-19",
        "accessed_date": "2026-12-20",
        "source_type": "secondary",
        "cluster_id": "C-registries",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "theguardianc-1220-4",
        "title": {
          "ru": "UK accuses Russia of launching major cyber-attack on energy sector",
          "en": "UK accuses Russia of launching major cyber-attack on energy sector"
        },
        "domain": "theguardian.com",
        "url": "https://www.theguardian.com/world/20261214/uk-accuses-russia-of-launching-major-cyber-attack-on-energy",
        "publication_date": "2026-12-14",
        "accessed_date": "2026-12-20",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "reuterscom-1220-5",
        "title": {
          "ru": "Zelenskiy says he is ready to step aside if Russia stops war",
          "en": "Zelenskiy says he is ready to step aside if Russia stops war"
        },
        "domain": "reuters.com",
        "url": "https://www.reuters.com/world/zelenskiy-says-he-is-ready-to-step-aside-if-russia-stops-war-20261215/",
        "publication_date": "2026-12-15",
        "accessed_date": "2026-12-20",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      }
    ]
  },
  {
    "label": {
      "ru": "Иран и Ормуз: танкеры, мины и региональная эскалация",
      "en": "Iran and Hormuz: tankers, mines and regional escalation"
    },
    "observation": {
      "ru": "В Ормузском проливе загорелись несколько нефтяных танкеров после подрыва на минах; Иран пригрозил «сетевым» ответом странам, помогающим морской блокаде.",
      "en": "Several oil tankers caught fire in the Strait of Hormuz after hitting mines; Iran threatened a \"networked\" response to countries assisting the naval blockade."
    },
    "why": {
      "ru": "Блокада и торговый шантаж в ключевой нефтяной точке (D4.4, D9.3, D7.2).",
      "en": "Blockade and trade blackmail at a key oil chokepoint (D4.4, D9.3, D7.2)."
    },
    "contribution": "high",
    "confidence": "high",
    "sources": [
      {
        "id": "theguardianc-1220-4",
        "title": {
          "ru": "UK accuses Russia of launching major cyber-attack on energy sector",
          "en": "UK accuses Russia of launching major cyber-attack on energy sector"
        },
        "domain": "theguardian.com",
        "url": "https://www.theguardian.com/world/20261214/uk-accuses-russia-of-launching-major-cyber-attack-on-energy",
        "publication_date": "2026-12-14",
        "accessed_date": "2026-12-20",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "reuterscom-1220-5",
        "title": {
          "ru": "Zelenskiy says he is ready to step aside if Russia stops war",
          "en": "Zelenskiy says he is ready to step aside if Russia stops war"
        },
        "domain": "reuters.com",
        "url": "https://www.reuters.com/world/zelenskiy-says-he-is-ready-to-step-aside-if-russia-stops-war-20261215/",
        "publication_date": "2026-12-15",
        "accessed_date": "2026-12-20",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "reuterscom-1220-6",
        "title": {
          "ru": "Iran hits at least eight oil tankers in a day, sources say",
          "en": "Iran hits at least eight oil tankers in a day, sources say"
        },
        "domain": "reuters.com",
        "url": "https://www.reuters.com/world/iran-hits-at-least-eight-oil-tankers-in-a-day-sources-say-20261217/",
        "publication_date": "2026-12-17",
        "accessed_date": "2026-12-20",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "nytimescom-1220-7",
        "title": {
          "ru": "Top Trump Advisers Split on Russia's Intentions for Ukraine",
          "en": "Top Trump Advisers Split on Russia's Intentions for Ukraine"
        },
        "domain": "nytimes.com",
        "url": "https://www.nytimes.com/2026/12/15/world/top-trump-advisers-split-on-russia-s-intentions-for-ukraine.html",
        "publication_date": "2026-12-15",
        "accessed_date": "2026-12-20",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "cnncom-1220-8",
        "title": {
          "ru": "Global conflicts 2026 year-ender: Iran, Ukraine, Sudan, Strait of Hormuz, Indian seafarers",
          "en": "Global conflicts 2026 year-ender: Iran, Ukraine, Sudan, Strait of Hormuz, Indian seafarers"
        },
        "domain": "indianexpress.com",
        "url": "https://indianexpress.com/article/world/global-conflicts-2026-year-ender-iran-ukraine-sudan-strait-of-hormuz-indian-seafarers-11000052/",
        "publication_date": "2026-12-13",
        "accessed_date": "2026-12-20",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      }
    ]
  },
  {
    "label": {
      "ru": "КНДР, Китай и стратегические системы",
      "en": "North Korea, China and strategic systems"
    },
    "observation": {
      "ru": "КНДР провела новые пуски баллистических ракет; Китай завершил учения вокруг Тайваня; Россия загрузила ядерную МБР в шахту.",
      "en": "North Korea conducted new ballistic missile launches; China concluded drills around Taiwan; Russia loaded a nuclear ICBM into a silo."
    },
    "why": {
      "ru": "Стратегические системы и ядерные сигналы (D1.5, D2.3).",
      "en": "Strategic systems and nuclear signals (D1.5, D2.3)."
    },
    "contribution": "medium",
    "confidence": "medium",
    "sources": [
      {
        "id": "nytimescom-1220-7",
        "title": {
          "ru": "Top Trump Advisers Split on Russia's Intentions for Ukraine",
          "en": "Top Trump Advisers Split on Russia's Intentions for Ukraine"
        },
        "domain": "nytimes.com",
        "url": "https://www.nytimes.com/2026/12/15/world/top-trump-advisers-split-on-russia-s-intentions-for-ukraine.html",
        "publication_date": "2026-12-15",
        "accessed_date": "2026-12-20",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "cnncom-1220-8",
        "title": {
          "ru": "Global conflicts 2026 year-ender: Iran, Ukraine, Sudan, Strait of Hormuz, Indian seafarers",
          "en": "Global conflicts 2026 year-ender: Iran, Ukraine, Sudan, Strait of Hormuz, Indian seafarers"
        },
        "domain": "indianexpress.com",
        "url": "https://indianexpress.com/article/world/global-conflicts-2026-year-ender-iran-ukraine-sudan-strait-of-hormuz-indian-seafarers-11000052/",
        "publication_date": "2026-12-13",
        "accessed_date": "2026-12-20",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "washingtonpo-1220-9",
        "title": {
          "ru": "US-Iran war 2026: Trump strategy, blockade, 2027 outlook",
          "en": "US-Iran war 2026: Trump strategy, blockade, 2027 outlook"
        },
        "domain": "hindustantimes.com",
        "url": "https://www.hindustantimes.com/ht-explainers/us-iran-war-2026-trump-strategy-blockade-2027-outlook-101796644255402.html",
        "publication_date": "2026-12-13",
        "accessed_date": "2026-12-20",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "timesofisrae-1220-10",
        "title": {
          "ru": "At least 200 ship attacks in Hormuz since start of war",
          "en": "At least 200 ship attacks in Hormuz since start of war"
        },
        "domain": "timesofisrael.com",
        "url": "https://www.timesofisrael.com/at-least-200-ship-attacks-in-hormuz-since-start-of-war/",
        "publication_date": "2026-12-14",
        "accessed_date": "2026-12-20",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "aljazeeracom-1220-11",
        "title": {
          "ru": "Fifth round of US-backed talks begin in Venezuela but no elections in sight",
          "en": "Fifth round of US-backed talks begin in Venezuela but no elections in sight"
        },
        "domain": "aljazeera.com",
        "url": "https://www.aljazeera.com/news/2026/12/10/fifth-round-of-us-backed-talks-begin-in-venezuela-but-no-elections-in-sight",
        "publication_date": "2026-12-10",
        "accessed_date": "2026-12-20",
        "source_type": "secondary",
        "cluster_id": "B-state-media",
        "state_affiliated": true,
        "origin": "collected-in-week"
      }
    ]
  }
];
  s.sources = [
  {
    "id": "understandin-1220-1",
    "title": {
      "ru": "Russian Offensive Campaign Assessment, December 18, 2026",
      "en": "Russian Offensive Campaign Assessment, December 18, 2026"
    },
    "domain": "understandingwar.org",
    "url": "https://www.understandingwar.org/backgrounder/russian-offensive-campaign-assessment-december-18-2026",
    "publication_date": "2026-12-18",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "understandin-1220-2",
    "title": {
      "ru": "Russian Offensive Campaign Assessment, December 15, 2026",
      "en": "Russian Offensive Campaign Assessment, December 15, 2026"
    },
    "domain": "understandingwar.org",
    "url": "https://www.understandingwar.org/backgrounder/russian-offensive-campaign-assessment-december-15-2026",
    "publication_date": "2026-12-15",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "criticalthre-1220-3",
    "title": {
      "ru": "Russian Offensive Campaign Assessment, December 19, 2026",
      "en": "Russian Offensive Campaign Assessment, December 19, 2026"
    },
    "domain": "criticalthreats.org",
    "url": "https://www.criticalthreats.org/analysis/russian-offensive-campaign-assessment-december-19-2026",
    "publication_date": "2026-12-19",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "theguardianc-1220-4",
    "title": {
      "ru": "UK accuses Russia of launching major cyber-attack on energy sector",
      "en": "UK accuses Russia of launching major cyber-attack on energy sector"
    },
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/world/20261214/uk-accuses-russia-of-launching-major-cyber-attack-on-energy",
    "publication_date": "2026-12-14",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "reuterscom-1220-5",
    "title": {
      "ru": "Zelenskiy says he is ready to step aside if Russia stops war",
      "en": "Zelenskiy says he is ready to step aside if Russia stops war"
    },
    "domain": "reuters.com",
    "url": "https://www.reuters.com/world/zelenskiy-says-he-is-ready-to-step-aside-if-russia-stops-war-20261215/",
    "publication_date": "2026-12-15",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "reuterscom-1220-6",
    "title": {
      "ru": "Iran hits at least eight oil tankers in a day, sources say",
      "en": "Iran hits at least eight oil tankers in a day, sources say"
    },
    "domain": "reuters.com",
    "url": "https://www.reuters.com/world/iran-hits-at-least-eight-oil-tankers-in-a-day-sources-say-20261217/",
    "publication_date": "2026-12-17",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "nytimescom-1220-7",
    "title": {
      "ru": "Top Trump Advisers Split on Russia's Intentions for Ukraine",
      "en": "Top Trump Advisers Split on Russia's Intentions for Ukraine"
    },
    "domain": "nytimes.com",
    "url": "https://www.nytimes.com/2026/12/15/world/top-trump-advisers-split-on-russia-s-intentions-for-ukraine.html",
    "publication_date": "2026-12-15",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "cnncom-1220-8",
    "title": {
      "ru": "Global conflicts 2026 year-ender: Iran, Ukraine, Sudan, Strait of Hormuz, Indian seafarers",
      "en": "Global conflicts 2026 year-ender: Iran, Ukraine, Sudan, Strait of Hormuz, Indian seafarers"
    },
    "domain": "indianexpress.com",
    "url": "https://indianexpress.com/article/world/global-conflicts-2026-year-ender-iran-ukraine-sudan-strait-of-hormuz-indian-seafarers-11000052/",
    "publication_date": "2026-12-13",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "washingtonpo-1220-9",
    "title": {
      "ru": "US-Iran war 2026: Trump strategy, blockade, 2027 outlook",
      "en": "US-Iran war 2026: Trump strategy, blockade, 2027 outlook"
    },
    "domain": "hindustantimes.com",
    "url": "https://www.hindustantimes.com/ht-explainers/us-iran-war-2026-trump-strategy-blockade-2027-outlook-101796644255402.html",
    "publication_date": "2026-12-13",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "timesofisrae-1220-10",
    "title": {
      "ru": "At least 200 ship attacks in Hormuz since start of war",
      "en": "At least 200 ship attacks in Hormuz since start of war"
    },
    "domain": "timesofisrael.com",
    "url": "https://www.timesofisrael.com/at-least-200-ship-attacks-in-hormuz-since-start-of-war/",
    "publication_date": "2026-12-14",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeeracom-1220-11",
    "title": {
      "ru": "Fifth round of US-backed talks begin in Venezuela but no elections in sight",
      "en": "Fifth round of US-backed talks begin in Venezuela but no elections in sight"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/12/10/fifth-round-of-us-backed-talks-begin-in-venezuela-but-no-elections-in-sight",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeeracom-1220-12",
    "title": {
      "ru": "North Korea fires possible ballistic missile into the sea",
      "en": "North Korea fires possible ballistic missile into the sea"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/12/09/north-korea-fires-possible-ballistic-missile-into-the-sea",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "aacomtr-1220-13",
    "title": {
      "ru": "Iran says 4 oil tankers struck mines near Strait of Hormuz",
      "en": "Iran says 4 oil tankers struck mines near Strait of Hormuz"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/world/iran-says-4-oil-tankers-struck-mines-near-strait-of-hormuz/1012",
    "publication_date": "2026-12-17",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "aacomtr-1220-14",
    "title": {
      "ru": "Iran says 2 oil tankers catch fire after hitting naval mines in Strait of Hormuz",
      "en": "Iran says 2 oil tankers catch fire after hitting naval mines in Strait of Hormuz"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/world/iran-says-2-oil-tankers-catch-fire-after-hitting-naval-mines/1013",
    "publication_date": "2026-12-18",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "france24com-1220-15",
    "title": {
      "ru": "UK accuses Russia of cyberattack on energy sector",
      "en": "UK accuses Russia of cyberattack on energy sector"
    },
    "domain": "france24.com",
    "url": "https://www.france24.com/en/live-news/20261214-uk-accuses-russia-of-cyberattack-on-energy-sector",
    "publication_date": "2026-12-14",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "dwcom-1220-16",
    "title": {
      "ru": "Iran says 5 tankers struck by explosions in Strait of Hormuz",
      "en": "Iran says 5 tankers struck by explosions in Strait of Hormuz"
    },
    "domain": "dw.com",
    "url": "https://www.dw.com/en/iran-says-5-tankers-struck-by-explosions-in-strait-of-hormuz/a-1015",
    "publication_date": "2026-12-19",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "lemondefr-1220-17",
    "title": {
      "ru": "Israeli forces kill 11 as Hamas accuses Eisenkot of Gaza ceasefire disregard",
      "en": "Israeli forces kill 11 as Hamas accuses Eisenkot of Gaza ceasefire disregard"
    },
    "domain": "lemonde.fr",
    "url": "https://www.lemonde.fr/en/international/article/20261220/israeli-forces-kill-11-as-hamas-accuses-eisenkot-of-gaza-cea_1016_4.html",
    "publication_date": "2026-12-20",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "gulfnewscom-1220-18",
    "title": {
      "ru": "North Korea says it will keep nuclear weapons under any circumstances",
      "en": "North Korea says it will keep nuclear weapons under any circumstances"
    },
    "domain": "straitstimes.com",
    "url": "https://www.straitstimes.com/asia/east-asia/north-korea-says-it-will-keep-nuclear-weapons-under-any-circumstances",
    "publication_date": "2026-12-13",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "taipeitimesc-1220-19",
    "title": {
      "ru": "North Korea ballistic missile launches December 2026",
      "en": "North Korea ballistic missile launches December 2026"
    },
    "domain": "aerotime.aero",
    "url": "https://www.aerotime.aero/articles/north-korea-ballistic-missile-launches-december-2026",
    "publication_date": "2026-12-13",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "nknewsorg-1220-20",
    "title": {
      "ru": "North Korea fires ballistic missiles into sea for second straight day",
      "en": "North Korea fires ballistic missiles into sea for second straight day"
    },
    "domain": "apnews.com",
    "url": "https://apnews.com/article/korea-south-north-launch-projectile-65dd6b7732aff84d1dcbe4ee7421bd8f",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "koreajoongan-1220-21",
    "title": {
      "ru": "North Korea fires ballistic missile toward East Sea",
      "en": "North Korea fires ballistic missile toward East Sea"
    },
    "domain": "koreajoongangdaily.com",
    "url": "https://koreajoongangdaily.joins.com/2026/12/16/1020.html",
    "publication_date": "2026-12-16",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeeracom-1220-22",
    "title": {
      "ru": "Pakistan and India summon diplomats over border incident",
      "en": "Pakistan and India summon diplomats over border incident"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/12/20/pakistan-and-india-summon-diplomats-over-border-incident",
    "publication_date": "2026-12-20",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "channelnewsa-1220-23",
    "title": {
      "ru": "Hunger monitor says eight areas in South Sudan face risk of famine in April-July 2027",
      "en": "Hunger monitor says eight areas in South Sudan face risk of famine in April-July 2027"
    },
    "domain": "thestar.com.my",
    "url": "https://www.thestar.com.my/news/world/2026/12/10/hunger-monitor-says-eight-areas-in-south-sudan-face-risk-of-famine-in-april-july-2027",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "globalpostco-1220-24",
    "title": {
      "ru": "Drone hell and a bridgehead beyond Narva: how Western experts lost Estonia to Russia",
      "en": "Drone hell and a bridgehead beyond Narva: how Western experts lost Estonia to Russia"
    },
    "domain": "eadaily.com",
    "url": "https://www.eadaily.com/en/news/2026/12/11/drone-hell-and-a-bridgehead-beyond-narva-how-western-experts-lost-estonia-to-russia",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "bostonglobec-1220-25",
    "title": {
      "ru": "Eisenkot Knesset Israel Netanyahu Gaza Iran Hamas",
      "en": "Eisenkot Knesset Israel Netanyahu Gaza Iran Hamas"
    },
    "domain": "apnews.com",
    "url": "https://apnews.com/article/eisenkot-knesset-israel-netanyahu-gaza-iran-hamas-98f50807e9e2bd59c347516d4854ce88",
    "publication_date": "2026-12-13",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "cnbccom-1220-26",
    "title": {
      "ru": "UK says Russia almost certainly behind energy cyberattack",
      "en": "UK says Russia almost certainly behind energy cyberattack"
    },
    "domain": "cnbc.com",
    "url": "https://www.cnbc.com/2026/12/14/uk-cyberattack-russia-energy.html",
    "publication_date": "2026-12-14",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "euronewscom-1220-27",
    "title": {
      "ru": "UK blames Russia's FSB for first known state cyberattack on its energy sector",
      "en": "UK blames Russia's FSB for first known state cyberattack on its energy sector"
    },
    "domain": "euronews.com",
    "url": "https://www.euronews.com/2026/12/14/uk-blames-russia-s-fsb-for-first-known-state-cyberattack-on",
    "publication_date": "2026-12-14",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "foxnewscom-1220-28",
    "title": {
      "ru": "Russia loads nuclear-capable ICBM into silo as Kremlin warns Kaliningrad troops deployed",
      "en": "Russia loads nuclear-capable ICBM into silo as Kremlin warns Kaliningrad troops deployed"
    },
    "domain": "foxnews.com",
    "url": "https://www.foxnews.com/world/russia-loads-nuclear-capable-icbm-into-silo-as-kremlin-warns",
    "publication_date": "2026-12-17",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeeracom-1220-29",
    "title": {
      "ru": "12/12 clip: Trump Zelenskyy Ukraine war peace deal",
      "en": "12/12 clip: Trump Zelenskyy Ukraine war peace deal"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/video/newsfeed/2026/12/12/12-12-clip-trump-zelenskyy-ukraine-war-peace-deal?traffic_source=rss",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "militarnyico-1220-30",
    "title": {
      "ru": "Russia Has Nuclear Satellite Ready for Launch by End of 2026",
      "en": "Russia Has Nuclear Satellite Ready for Launch by End of 2026"
    },
    "domain": "militarnyi.com",
    "url": "https://mil.in.ua/en/news/russia-has-nuclear-satellite-ready-for-launch-by-end-of-2026/",
    "publication_date": "2026-12-17",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "asiatimescom-1220-31",
    "title": {
      "ru": "Sentinel ICBM cost surge tests deterrence in tripolar nuclear era",
      "en": "Sentinel ICBM cost surge tests deterrence in tripolar nuclear era"
    },
    "domain": "asiatimes.com",
    "url": "https://asiatimes.com/2026/12/sentinel-icbm-cost-surge-tests-deterrence-in-tripolar-nuclea/",
    "publication_date": "2026-12-18",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "latintimesco-1220-32",
    "title": {
      "ru": "North Korea's first nuclear-powered submarine resembles Soviet Delta-class design but carries just 10 missiles",
      "en": "North Korea's first nuclear-powered submarine resembles Soviet Delta-class design but carries just 10 missiles"
    },
    "domain": "en.defence-ua.com",
    "url": "https://en.defence-ua.com/news/north_koreas_first_nuclear_powered_submarine_resembles_soviet_delta_class_design_but_carries_just_10_missiles-20683.html",
    "publication_date": "2026-12-13",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "bloombergcom-1220-33",
    "title": {
      "ru": "Russia Agrees to Another Holiday Ceasefire on Catholic Christmas",
      "en": "Russia Agrees to Another Holiday Ceasefire on Catholic Christmas"
    },
    "domain": "bloomberg.com",
    "url": "https://www.bloomberg.com/news/articles/2026-12-14/russia-agrees-to-another-holiday-ceasefire-on-catholic-chris",
    "publication_date": "2026-12-14",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "vaticannewsv-1220-34",
    "title": {
      "ru": "Zaporizhzhia external power supply restored",
      "en": "Zaporizhzhia external power supply restored"
    },
    "domain": "world-nuclear-news.org",
    "url": "https://www.world-nuclear-news.org/articles/zaporizhzhias-external-power-supply-restored",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "ohchrorg-1220-35",
    "title": {
      "ru": "Independent International Commission of Inquiry on Ukraine — 15 December 2026",
      "en": "Independent International Commission of Inquiry on Ukraine — 15 December 2026"
    },
    "domain": "ohchr.org",
    "url": "https://www.ohchr.org/en/news/20261215/independent-international-commission-of-inquiry-on-ukraine-1",
    "publication_date": "2026-12-15",
    "accessed_date": "2026-12-20",
    "source_type": "OSINT",
    "cluster_id": "E-field-osint",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newsunorg-1220-36",
    "title": {
      "ru": "Security Council LIVE: From Golan to Gaza, Middle East remains on edge",
      "en": "Security Council LIVE: From Golan to Gaza, Middle East remains on edge"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/en/story/2026/12/1035",
    "publication_date": "2026-12-18",
    "accessed_date": "2026-12-20",
    "source_type": "OSINT",
    "cluster_id": "E-field-osint",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "crisisgroupo-1220-37",
    "title": {
      "ru": "Conflict With Iran | Global Conflict Tracker",
      "en": "Conflict With Iran | Global Conflict Tracker"
    },
    "domain": "crisisgroup.org",
    "url": "https://www.crisisgroup.org/global-conflict-tracker",
    "publication_date": "2026-12-14",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "financeyahoo-1220-38",
    "title": {
      "ru": "Iran's oil trade faces a fresh wave of US sanctions",
      "en": "Iran's oil trade faces a fresh wave of US sanctions"
    },
    "domain": "oilprice.com",
    "url": "https://oilprice.com/Energy/Crude-Oil/Irans-Oil-Trade-Faces-a-Fresh-Wave-of-US-Sanctions.html",
    "publication_date": "2026-12-13",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "armscontrolo-1220-39",
    "title": {
      "ru": "UN story 1168984",
      "en": "UN story 1168984"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/12/1168984",
    "publication_date": "2026-12-13",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "brookingsedu-1220-40",
    "title": {
      "ru": "Initial Thoughts on the North Korean Missile Test",
      "en": "Initial Thoughts on the North Korean Missile Test"
    },
    "domain": "brookings.edu",
    "url": "https://www.brookings.edu/articles/initial-thoughts-on-the-north-korean-missile-test/",
    "publication_date": "2026-12-16",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "pbsorg-1220-41",
    "title": {
      "ru": "China stages military drills around Taiwan to warn external forces",
      "en": "China stages military drills around Taiwan to warn external forces"
    },
    "domain": "pbs.org",
    "url": "https://www.pbs.org/newshour/world/china-stages-military-drills-around-taiwan-to-warn-external",
    "publication_date": "2026-12-15",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wsjcom-1220-42",
    "title": {
      "ru": "China Concludes Military Exercises Encircling Taiwan",
      "en": "China Concludes Military Exercises Encircling Taiwan"
    },
    "domain": "wsj.com",
    "url": "https://www.wsj.com/world/asia/china-concludes-military-exercises-encircling-taiwan-1041",
    "publication_date": "2026-12-15",
    "accessed_date": "2026-12-20",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  }
];
  s.countries = {
  "total": 152,
  "published": 12,
  "rows": {
    "CN": {
      "index": 54.5,
      "delta": -1.4,
      "background": false,
      "region": "east-asia",
      "signals": 5,
      "name": {
        "ru": "Китай",
        "en": "China"
      }
    },
    "IL": {
      "index": 54.5,
      "delta": -2.3,
      "background": false,
      "region": "middle-east",
      "signals": 5,
      "name": {
        "ru": "Израиль",
        "en": "Israel"
      }
    },
    "IN": {
      "index": 53.4,
      "delta": -2.1,
      "background": false,
      "region": "south-asia",
      "signals": 1,
      "name": {
        "ru": "Индия",
        "en": "India"
      }
    },
    "IR": {
      "index": 54.5,
      "delta": -1.6,
      "background": false,
      "region": "middle-east",
      "signals": 5,
      "name": {
        "ru": "Иран",
        "en": "Iran"
      }
    },
    "KP": {
      "index": 53.4,
      "delta": -2.2,
      "background": false,
      "region": "east-asia",
      "signals": 1,
      "name": {
        "ru": "КНДР",
        "en": "North Korea"
      }
    },
    "KR": {
      "index": 53.4,
      "delta": -3.7,
      "background": false,
      "region": "east-asia",
      "signals": 1,
      "name": {
        "ru": "Республика Корея",
        "en": "South Korea"
      }
    },
    "PK": {
      "index": 53.4,
      "delta": -1.6,
      "background": false,
      "region": "south-asia",
      "signals": 1,
      "name": {
        "ru": "Пакистан",
        "en": "Pakistan"
      }
    },
    "RU": {
      "index": 54.5,
      "delta": -2.9,
      "background": false,
      "region": "russia-belarus",
      "signals": 5,
      "name": {
        "ru": "Россия",
        "en": "Russia"
      }
    },
    "SA": {
      "index": 53.4,
      "delta": -2.1,
      "background": false,
      "region": "middle-east",
      "signals": 1,
      "name": {
        "ru": "Саудовская Аравия",
        "en": "Saudi Arabia"
      }
    },
    "TR": {
      "index": 53.4,
      "delta": -2.7,
      "background": false,
      "region": "middle-east",
      "signals": 1,
      "name": {
        "ru": "Турция",
        "en": "Turkey"
      }
    },
    "UA": {
      "index": 54.5,
      "delta": -2.5,
      "background": false,
      "region": "ukraine-moldova",
      "signals": 5,
      "name": {
        "ru": "Украина",
        "en": "Ukraine"
      }
    },
    "US": {
      "index": 54.5,
      "delta": -1.2,
      "background": false,
      "region": "north-america",
      "signals": 5,
      "name": {
        "ru": "США",
        "en": "United States"
      }
    }
  }
};
  s.regions["russia-belarus"].signals = 7;
  s.regions["ukraine-moldova"].signals = 11;
  s.regions["baltic"].signals = 7;
  s.regions["balkans"].signals = 4;
  s.regions["eu-north-europe"].signals = 8;
  s.regions["south-caucasus"].signals = 4;
  s.regions["central-asia"].signals = 2;
  s.regions["east-asia"].signals = 15;
  s.regions["middle-east"].signals = 17;
  s.regions["north-america"].signals = 17;
  s.regions["south-asia"].signals = 6;
  s.regions["africa"].signals = 4;
})();
