window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-22"] = window.CI_DATA.snapshots["2026-11-22"] || {};
  s.regions["south-asia"] = {
  "index": 65.9,
  "delta": 1.8,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Иран провёл одну из самых интенсивных операций в Ормузском проливе и не откроет его до выполнения требований — маршрут критичен для энергопоставок Южной Азии.",
        "en": "Iran conducted one of its most intense operations in the Strait of Hormuz and will not reopen it until its demands are met — the route is critical for South Asian energy supplies."
      },
      "why": {
        "ru": "Разрыв цепочек поставок и морские риски (Д4.4, Д9.3).",
        "en": "Supply-chain rupture and maritime risk (D4.4, D9.3)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "tass-hormuz-operations",
          "title": {
            "ru": "Иран провёл одну из самых интенсивных операций в Ормузском проливе",
            "en": "Iran conducts one of its most intense operations in Strait of Hormuz — IRIB"
          },
          "domain": "tass.com",
          "url": "https://tass.com/world/2222889",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "tass-hormuz-reopen",
          "title": {
            "ru": "Открытие Ормуза не обсуждается, пока требования Ирана не выполнены",
            "en": "Reopening Strait of Hormuz off table until Iran’s demands are met — foreign minister"
          },
          "domain": "tass.com",
          "url": "https://tass.com/world/2222921",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Африканские переговорщики на COP31 требуют конкретных мер по климатической справедливости; саммит близок к финальной сделке, но буксует по ископаемому топливу.",
        "en": "African negotiators at COP31 demand concrete measures on climate justice; the summit is close to a final deal but stalled on fossil fuels."
      },
      "why": {
        "ru": "Климатическая повестка и финансирование (Д9.4, Д9.6a).",
        "en": "The climate agenda and finance (D9.4, D9.6a)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "africanews-cop31-africa",
          "title": {
            "ru": "Африканские переговорщики на COP31 требуют конкретных мер по климатической справедливости",
            "en": "African negotiators at COP31 demand concrete measures on climate justice"
          },
          "domain": "africanews.com",
          "url": "http://www.africanews.com/2026/11/20/african-negotiators-at-cop31-demand-concrete-measures-on-climate-justice/",
          "publication_date": "2026-11-20",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "al-monitor-cop31-deal",
          "title": {
            "ru": "Переговоры COP31 близки к финальной сделке",
            "en": "COP31 climate talks close to final deal, says summit president"
          },
          "domain": "al-monitor.com",
          "url": "https://www.al-monitor.com/originals/2026/11/cop31-climate-talks-close-final-deal-says-summit-president",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "guardian-cop31-risk",
          "title": {
            "ru": "Переговоры по климату зашли в тупик: страны обсуждают конфронтацию с Саудовской Аравией",
            "en": "Climate talks stall as countries mull showdown with Saudi Arabia over fossil fuel phaseout"
          },
          "domain": "theguardian.com",
          "url": "https://www.theguardian.com/environment/2026/nov/21/climate-talks-stall-countries-mull-showdown-saudi-arabia-over-fossil-fuels",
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
