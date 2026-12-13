window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-12-13"] = window.CI_DATA.snapshots["2026-12-13"] || {};
  s.regions["east-asia"] = {
  "index": 57.1,
  "delta": -4.2,
  "status": "danger",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Первая атомная подводная лодка Северной Кореи с баллистическими ракетами близка к развёртыванию; Япония обсуждает собственные атомные подлодки.",
        "en": "North Korea’s first ballistic-missile nuclear submarine nears deployment; Japan is debating its own nuclear submarines."
      },
      "why": {
        "ru": "Стратегические системы региона (D2.3, D1.5).",
        "en": "The region’s strategic systems (D2.3, D1.5)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "yahoo-12-06-1",
          "title": {
            "ru": "Первая атомная подводная лодка Северной Кореи близка к развёртыванию",
            "en": "North Korea’s first nuclear submarine nears deployment"
          },
          "domain": "yahoo.com",
          "url": "https://www.yahoo.com/news/world/articles/north-korea-first-nuclear-submarine-112359683.html",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-13",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "armyrecognition-12-06-1",
          "title": {
            "ru": "Северная Корея завершает первую стратегическую атомную подлодку водоизмещением 8700 тонн с ракетами",
            "en": "North Korea nears completion of its first 8700-ton nuclear-powered strategic missile submarine."
          },
          "domain": "armyrecognition.com",
          "url": "https://www.armyrecognition.com/news/navy-news/2026/north-korea-nears-completion-of-its-first-8700-ton-nuclear-powered-strategic-missile-submarine",
          "publication_date": "2026-12-03",
          "accessed_date": "2026-12-13",
          "source_type": "OSINT",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Высокопоставленный дипломат в Тайбэе заявил, что отношения Германии с Тайванем решает не Китай.",
        "en": "A senior diplomat in Taipei said Germany’s ties with Taiwan are not for China to decide."
      },
      "why": {
        "ru": "Дипломатическое давление и суверенитет (D3.1).",
        "en": "Diplomatic pressure and sovereignty (D3.1)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "straitstimes-12-06-1",
          "title": {
            "ru": "Отношения Германии с Тайванем не решает Китай, заявил высокопоставленный дипломат в Тайбэе",
            "en": "Germany’s ties with Taiwan are not up to China, top diplomat in Taipei says"
          },
          "domain": "straitstimes.com",
          "url": "https://www.straitstimes.com/asia/east-asia/germanys-ties-with-taiwan-are-not-up-to-china-top-diplomat-in-taipei-says",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-13",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "taipeitimes-12-06-1",
          "title": {
            "ru": "Дипломат: отношения Тайваня и Германии решает не Китай",
            "en": "Taiwan and Germany ties not up to China: diplomat"
          },
          "domain": "taipeitimes.com",
          "url": "https://www.taipeitimes.com/News/taiwan/archives/2026/12/05/2003868919",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-13",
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
