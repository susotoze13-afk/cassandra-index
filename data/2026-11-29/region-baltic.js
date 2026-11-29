window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-29"] = window.CI_DATA.snapshots["2026-11-29"] || {};
  s.regions["baltic"] = {
  "index": 65.1,
  "delta": -1.8,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "В Германии опасаются распространения украинского конфликта на Балтику; политологи обсуждают вероятность морской блокады Калининградской области.",
        "en": "Germany fears the Ukrainian conflict spreading to the Baltics; analysts discuss the probability of a naval blockade of the Kaliningrad region."
      },
      "why": {
        "ru": "Страхи расширения театра на восточный фланг (D7.3, D7.2).",
        "en": "Fears of the theatre expanding to the eastern flank (D7.3, D7.2)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "belta-germany-baltics",
          "title": {
            "ru": "В Германии опасаются распространения украинского конфликта на Балтику — СМИ",
            "en": "В Германии опасаются распространения украинского конфликта на Балтику - СМИ"
          },
          "domain": "belta.by",
          "url": "https://belta.by/world/view/v-germanii-opasajutsja-rasprostranenija-ukrainskogo-konflikta-na-baltiku-smi-813113-2026/",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "iz-kaliningrad",
          "title": {
            "ru": "Политолог оценил вероятность морской блокады Калининградской области",
            "en": "The political scientist estimated the probability of a naval blockade of the Kaliningrad region"
          },
          "domain": "iz.ru",
          "url": "https://iz.ru/en/node/2207889",
          "publication_date": "2026-11-25",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Британия готовит к войне 100 тысяч бывших военнослужащих, учения НАТО запланированы на 2027 год; ВМС США продвигают программу ядерной ракеты, запускаемой с подлодок.",
        "en": "Britain prepares 100,000 former soldiers for war with NATO exercises planned for 2027; the US Navy pushes ahead with a submarine-launched nuclear missile programme."
      },
      "why": {
        "ru": "Подготовка восточного фланга и стратегические системы (D1.2, D1.5).",
        "en": "Eastern-flank preparation and strategic systems (D1.2, D1.5)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "defence24-britain",
          "title": {
            "ru": "Британия готовит к войне 100 тысяч бывших военнослужащих; учения НАТО запланированы на 2027 год",
            "en": "Britain prepares 100,000 former soldiers for war. NATO exercise planned for 2027"
          },
          "domain": "defence24.com",
          "url": "https://defence24.com/armed-forces/britain-prepares-100000-former-soldiers-for-war-nato-exercise-planned-for-2027",
          "publication_date": "2026-11-26",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "scmp-slbm",
          "title": {
            "ru": "ВМС США продвигают программу ядерной крылатой ракеты, запускаемой с подводных лодок",
            "en": "US Navy pushes ahead with submarine-launched nuclear cruise missile programme"
          },
          "domain": "scmp.com",
          "url": "https://www.scmp.com/news/china/military/article/3376032/us-navy-pushes-ahead-submarine-launched-nuclear-cruise-missile-programme",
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
