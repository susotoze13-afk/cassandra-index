window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-12-13"] = window.CI_DATA.snapshots["2026-12-13"] || {};
  s.regions["baltic"] = {
  "index": 56.4,
  "delta": -3.9,
  "status": "danger",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Литва приостановила дополнительное развёртывание войск на границе с Калининградом после предупреждения Москвы.",
        "en": "Lithuania suspended additional troop deployment on the Kaliningrad border after Moscow’s warning."
      },
      "why": {
        "ru": "Демонстрация силы и ответное развёртывание на фланге (D1.6, D7.4).",
        "en": "A show of force and counter-deployment on the flank (D1.6, D7.4)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "thedefensepost-12-06-1",
          "title": {
            "ru": "Литва приостановила дополнительное развёртывание войск на границе с Калининградом",
            "en": "Lithuania Suspends Extra Troop Deployment on Kaliningrad Border"
          },
          "domain": "thedefensepost.com",
          "url": "https://thedefensepost.com/2026/12/06/lithuania-suspends-extra-troop-deployment-on-kaliningrad-border/",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-13",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "voennoedelo-12-06-2",
          "title": {
            "ru": "Литва приостановила развёртывание войск у Калининграда после предупреждения России",
            "en": "Lithuania Suspends Troop Deployment Near Kaliningrad Following Russia’s Warning"
          },
          "domain": "voennoedelo.com",
          "url": "https://voennoedelo.com/en/posts/id23051-lithuania-halts-troop-deployment-along-kaliningrad-border-after-moscow-s-warning",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-13",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "kyivpost-12-06-1",
          "title": {
            "ru": "Литва остановила дополнительное развёртывание войск на границе с Калининградом",
            "en": "Lithuania Halts Extra Troop Deployment at Kaliningrad Border"
          },
          "domain": "kyivpost.com",
          "url": "https://www.kyivpost.com/post/92065",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-13",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Будущий военный глава НАТО предупредил о риске распространения войны в Европе; удар по Украине заставил Польшу закрыть воздушное пространство и поднять истребители.",
        "en": "NATO’s incoming military chief warned of the risk of war spreading in Europe; the strike on Ukraine made Poland close its airspace and scramble jets."
      },
      "why": {
        "ru": "Оценка расширения театра и реакция НАТО (D3.2, D1.2).",
        "en": "Assessment of theatre expansion and NATO’s reaction (D3.2, D1.2)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "report-12-06-10",
          "title": {
            "ru": "Будущий военный глава НАТО предупредил о риске распространения войны в Европе",
            "en": "Incoming NATO military chief warns of risk of war spreading in Europe"
          },
          "domain": "report.az",
          "url": "https://report.az/en/other-countries/incoming-nato-military-chief-warns-of-risk-of-war-spreading-in-europe",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-13",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "wionews-12-06-1",
          "title": {
            "ru": "Воздушное пространство закрыто, истребители подняты: удар российских дронов и ракет по Украине заставил Польшу и НАТО действовать",
            "en": "Airspace closed, jets scrambled: Russia's drone, missile strike on Ukraine prompts Poland, NATO to take action - What's happening"
          },
          "domain": "wionews.com",
          "url": "https://www.wionews.com/world/airspace-closed-jets-scrambled-russia-s-drone-missile-strike-on-ukraine-prompts-poland-nato-to-take-action-what-s-happening-1759038305001",
          "publication_date": "2026-12-01",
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
