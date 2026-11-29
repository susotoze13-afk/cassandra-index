window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-29"] = window.CI_DATA.snapshots["2026-11-29"] || {};
  s.regions["central-asia"] = {
  "index": 65.1,
  "delta": -0.5,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Таджикистан выходит из Международного уголовного суда; обзор The Diplomat фиксирует, как Центральная Азия урегулировала самые опасные границы.",
        "en": "Tajikistan is leaving the International Criminal Court; a Diplomat review records how Central Asia fixed its most dangerous borders."
      },
      "why": {
        "ru": "Юридические меры и границы региона (D3.3, D8.2).",
        "en": "Legal measures and the region’s borders (D3.3, D8.2)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "thediplomat-tajikistan-icc",
          "title": {
            "ru": "Таджикистан выходит из Международного уголовного суда",
            "en": "Tajikistan Is Leaving the ICC"
          },
          "domain": "thediplomat.com",
          "url": "https://thediplomat.com/2026/11/tajikistan-is-leaving-the-icc/",
          "publication_date": "2026-11-23",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "thediplomat-central-asia-borders",
          "title": {
            "ru": "Как Центральная Азия урегулировала свои самые опасные границы",
            "en": "How Central Asia Fixed Its Most Dangerous Borders"
          },
          "domain": "thediplomat.com",
          "url": "https://thediplomat.com/2026/11/how-central-asia-fixed-its-most-dangerous-borders/",
          "publication_date": "2026-11-23",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "В Казахстане прошли выборы в маслихаты; страна обсуждает, кто определяет повестку Центральной Азии, на фоне нефтяного скачка, бьющего по импортёрам региона.",
        "en": "Kazakhstan held maslikhat elections; the country debates who gets to define Central Asia, against an oil surge hitting the region’s importers."
      },
      "why": {
        "ru": "Политический цикл и сырьевой фон (D4.6, D9.4).",
        "en": "The political cycle and the commodity backdrop (D4.6, D9.4)."
      },
      "contribution": "low",
      "confidence": "medium",
      "sources": [
        {
          "id": "astanatimes-maslikhat",
          "title": {
            "ru": "В Казахстане открылись избирательные участки на выборах в маслихаты",
            "en": "Kazakhstan Opens Polling Stations for Maslikhat Elections"
          },
          "domain": "astanatimes.com",
          "url": "https://astanatimes.com/2026/11/kazakhstan-opens-polling-stations-for-maslikhat-elections/",
          "publication_date": "2026-11-29",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "tradingview-oil-surge",
          "title": {
            "ru": "Конфликт в Западной Азии вызвал скачок цен на нефть на 64 % против 29 % во время украинской войны — исследование РБИ",
            "en": "West Asia conflict triggered 64% crude oil price surge, compared with 29% during Ukraine war: RBI study"
          },
          "domain": "tradingview.com",
          "url": "https://www.tradingview.com/news/moneycontrol:3bdc28f62094b:0-west-asia-conflict-triggered-64-crude-oil-price-surge-compared-with-29-during-ukraine-war-rbi-study/",
          "publication_date": "2026-11-24",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
})();
