window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-29"] = window.CI_DATA.snapshots["2026-11-29"] || {};
  s.regions["balkans"] = {
  "index": 64.8,
  "delta": -0.8,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "День независимости Албании омрачили жёсткие протесты: 47 пострадавших в Тиране, полицейский подожжён; оппозиция требует отставки правительства на фоне коррупционных скандалов.",
        "en": "Albania’s Independence Day was rocked by violent protests: 47 injured in Tirana, a police officer set on fire; the opposition demands the government’s resignation amid corruption scandals."
      },
      "why": {
        "ru": "Политическая нестабильность без военных мер (D1.4, D6.1 — измеренные оценки).",
        "en": "Political instability without military measures (D1.4, D6.1 — measured values)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "politico-albania",
          "title": {
            "ru": "День независимости Албании омрачён жёсткими протестами из-за коррупции",
            "en": "Albania’s Independence Day rocked by violent protests over corruption"
          },
          "domain": "politico.eu",
          "url": "https://www.politico.eu/article/albania-independence-day-rocked-by-violent-protests-over-corruption/",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "danas-albania-protests",
          "title": {
            "ru": "На антиправительственных протестах в Тиране пострадали 47 человек",
            "en": "Na antivladinim protestima u Tirani povređeno 47 osoba"
          },
          "domain": "danas.rs",
          "url": "https://www.danas.rs/svet/na-antivladinim-protestima-u-tirani-povredjeno-47-osoba/",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "aljazeera-albania-officer",
          "title": {
            "ru": "Полицейский подожжён во время протестов в Албании",
            "en": "Police officer set on fire during Albania protests"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/video/newsfeed/2026/11/29/police-officer-set-on-fire-during-albania-protests",
          "publication_date": "2026-11-29",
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
        "ru": "Новый спикер Сербии назначил президентские выборы на декабрь, Вучич намекает на бойкот; выяснилось, что агенты следили за наблюдателями ОБСЕ ещё в 2023 году, а медиамагнат — ключевой союзник уходящей администрации — арестован.",
        "en": "Serbia’s new speaker set December presidential elections as Vucic signals a boycott; it emerged that agents tailed OSCE observers back in 2023, and a media magnate — a key ally of the outgoing administration — was arrested."
      },
      "why": {
        "ru": "Избирательный цикл и давление на наблюдателей (D8.3 — измеренный ноль).",
        "en": "The election cycle and pressure on observers (D8.3 — measured zero)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "balkaninsight-serbia-election",
          "title": {
            "ru": "Новый спикер Сербии назначил президентские выборы на декабрь, Вучич намекает на бойкот",
            "en": "Serbia's New Speaker Sets December Presidential Election, Vucic Signals Boycott"
          },
          "domain": "balkaninsight.com",
          "url": "https://balkaninsight.com/2026/11/26/serbias-new-speaker-sets-december-presidential-election-vucic-signals-boycott/bi/",
          "publication_date": "2026-11-26",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "balkaninsight-serbia-osce",
          "title": {
            "ru": "Сербские агенты следили за иностранными наблюдателями на выборах 2023 года и обыскивали их номера",
            "en": "Serbian Agents Tailed Foreign Election Observers in 2023, Searched Rooms"
          },
          "domain": "balkaninsight.com",
          "url": "https://balkaninsight.com/2026/11/27/serbian-agents-tailed-foreign-election-observers-in-2023-searched-rooms/bi/",
          "publication_date": "2026-11-27",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "balkaninsight-media-owner",
          "title": {
            "ru": "Сербский медиамагнат, ключевой союзник уходящей администрации, арестован",
            "en": "Serbian Media Owner, Key Ally of Outgoing Administration, Arrested"
          },
          "domain": "balkaninsight.com",
          "url": "https://balkaninsight.com/2026/11/25/serbian-media-owner-key-ally-of-outgoing-administration-arrested/bi/",
          "publication_date": "2026-11-25",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "n1-karic",
          "title": {
            "ru": "Карич подтвердил N1: буду баллотироваться в президенты Сербии",
            "en": "Karić za N1 potvrdio: Kandidovaću se za predsednika Srbije"
          },
          "domain": "n1info.rs",
          "url": "https://n1info.rs/vesti/karic-izlazi-na-predsednicke-izbore/",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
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
