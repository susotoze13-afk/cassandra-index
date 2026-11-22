window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-22"] = window.CI_DATA.snapshots["2026-11-22"] || {};
  s.regions["middle-east"] = {
  "index": 68.7,
  "delta": 3.5,
  "status": "very",
  "background": false,
  "confidence": "high",
  "drivers": [
    {
      "observation": {
        "ru": "Бахрейн сообщил об ударе Ирана по промышленному объекту, ИКГС заявила об атаке на два радара Patriot США; Иран провёл одну из самых интенсивных операций в Ормузе и увязал открытие пролива со своими требованиями.",
        "en": "Bahrain said an Iranian attack hit an industrial facility and the IRGC claimed strikes on two US Patriot radars; Iran conducted one of its most intense operations in Hormuz and tied reopening the strait to its demands."
      },
      "why": {
        "ru": "Удары по объектам США и морская блокада (Д1.4, Д1.5, Д4.4).",
        "en": "Strikes on US facilities and a maritime blockade (D1.4, D1.5, D4.4)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "aljazeera-bahrain-iran",
          "title": {
            "ru": "Бахрейн: иранский атака поразила промышленный объект",
            "en": "Bahrain says Iranian attack hits industrial facility"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/video/newsfeed/2026/11/21/bahrain-says-iranian-attack-hits-industrial-facility?traffic_source=rss",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "tass-bahrain-patriot",
          "title": {
            "ru": "ИКГС атаковала два радара Patriot США в Бахрейне",
            "en": "IRGC attacked two US Patriot radars in Bahrain"
          },
          "domain": "tass.com",
          "url": "https://tass.com/world/2222947",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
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
        "ru": "Ядерные переговоры США—Иран в тупике из-за запасов обогащённого урана; иранский депутат говорит, что страна фактически вне ДНЯО, Вэнс не подтверждает близость к оружию.",
        "en": "US–Iran nuclear talks hit a deadlock over enriched uranium stockpiles; an Iranian MP says the country is effectively outside the NPT, and Vance does not confirm proximity to a weapon."
      },
      "why": {
        "ru": "Ядерный трек и риск эскалации (Д2.2, Д3.2).",
        "en": "The nuclear track and escalation risk (D2.2, D3.2)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "hindustantimes-iran-deadlock",
          "title": {
            "ru": "Ядерные переговоры США—Иран упёрлись в тупик",
            "en": "US-Iran nuclear talks hit deadlock over enriched uranium stockpile, military escalation feared"
          },
          "domain": "hindustantimes.com",
          "url": "https://www.hindustantimes.com/world-news/usiran-nuclear-talks-hit-deadlock-over-enriched-uranium-stockpile-military-escalation-feared-101795265100861.html",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "tass-iran-npt",
          "title": {
            "ru": "Иран фактически больше не член ДНЯО после ударов по ядерным объектам",
            "en": "Iran actually no longer NPT member after strikes on its nuclear facilities — MP"
          },
          "domain": "tass.com",
          "url": "https://tass.com/world/2222845",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "guardian-vance-nuclear",
          "title": {
            "ru": "Вэнс не поддержал заявление Трампа о том, что Иран был близок к ядерному оружию",
            "en": "Vance stops short of endorsing Trump’s claim that Iran was close to nuclear weapon"
          },
          "domain": "theguardian.com",
          "url": "https://www.theguardian.com/us-news/2026/nov/21/vance-trump-iran-nuclear-weapon",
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
