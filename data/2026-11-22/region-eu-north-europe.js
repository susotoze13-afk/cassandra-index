window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-22"] = window.CI_DATA.snapshots["2026-11-22"] || {};
  s.regions["eu-north-europe"] = {
  "index": 68,
  "delta": 3.8,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Столкновения по всей Франции в очередную ночь протестов против роста цен, задержаны не менее 144 человек; в Лиссабоне тысячи вышли против стоимости жизни и жилищного кризиса.",
        "en": "Clashes erupted across France in another night of protests against rising prices, with at least 144 detained; thousands in Lisbon protested the cost of living and the housing crisis."
      },
      "why": {
        "ru": "Волна протестов против стоимости жизни (Д6.1, Д6.3 — замеренные нули).",
        "en": "A wave of cost-of-living protests (D6.1, D6.3 — measured zeros)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "aljazeera-france-protest",
          "title": {
            "ru": "Столкновения по всей Франции в очередную ночь протестов",
            "en": "Clashes erupt across France in another night of protest"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/video/newsfeed/2026/11/22/clashes-erupt-across-france-in-another-night-of-protest?traffic_source=rss",
          "publication_date": "2026-11-22",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "tass-france-detained",
          "title": {
            "ru": "Не менее 144 задержаны во Франции во время протестов",
            "en": "At least 144 detained across France during protests against rising prices — ministry"
          },
          "domain": "tass.com",
          "url": "https://tass.com/world/2222941",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "belta-france-protest",
          "title": {
            "ru": "Во Франции в акциях протеста 21 ноября приняли участие более 80 тыс. человек",
            "en": "Во Франции в акциях протеста 21 ноября приняли участие более 80 тыс. человек"
          },
          "domain": "belta.by",
          "url": "https://belta.by/world/view/vo-frantsii-v-aktsijah-protesta-21-nojabrja-prinjali-uchastie-bolee-80-tys-chelovek-812022-2026/",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "n1info-lisbon-protest",
          "title": {
            "ru": "Тысячи протестовали в Лиссабоне из-за роста стоимости жизни",
            "en": "(FOTO) Hiljade ljudi protestovalo u Lisabonu zbog rasta troškova života, niskih plata i stambene krize"
          },
          "domain": "n1info.rs",
          "url": "https://n1info.rs/svet/hiljade-ljudi-protestovalo-u-lisabonu-zbog-rasta-troskova/",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Российские ракеты попали на территорию Польши, Трамп назвал это ошибкой; НАТО обещает защитить каждый дюйм польской территории.",
        "en": "Russian missiles hit Polish territory, Trump called it a mistake, and NATO pledged to defend every inch of Polish territory."
      },
      "why": {
        "ru": "Удар по территории союзника и реакция НАТО (Д7.2, Д7.3).",
        "en": "A strike on allied territory and the NATO response (D7.2, D7.3)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "washingtonpost-poland-missiles",
          "title": {
            "ru": "Польша: российские ракеты попали на её территорию, Трамп назвал это ошибкой",
            "en": "Poland says Russian missiles hit its territory; Trump calls it a mistake"
          },
          "domain": "washingtonpost.com",
          "url": "https://www.washingtonpost.com/world/2026/11/21/poland-says-russian-missiles-hit-its-territory-trump-calls-it-mistake/",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "hindustantimes-nato-rutte",
          "title": {
            "ru": "НАТО защитит каждый дюйм польской территории — Рютте",
            "en": "NATO will defend every inch of Polish territory, Rutte says"
          },
          "domain": "hindustantimes.com",
          "url": "https://www.hindustantimes.com/world-news/us-news/nato-will-defend-every-inch-of-polish-territory-rutte-says-101795288086921.html",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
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
