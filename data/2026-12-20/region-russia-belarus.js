window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-12-20"] = window.CI_DATA.snapshots["2026-12-20"] || {};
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
})();
