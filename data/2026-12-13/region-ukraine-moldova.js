window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-12-13"] = window.CI_DATA.snapshots["2026-12-13"] || {};
  s.regions["ukraine-moldova"] = {
  "index": 56.9,
  "delta": -3.4,
  "status": "danger",
  "background": false,
  "confidence": "high",
  "drivers": [
    {
      "observation": {
        "ru": "Массированный ракетный удар вынудил Украину срочно перебазировать боевую авиацию; внешнее питание Запорожской АЭС восстановлено.",
        "en": "A massive missile strike forced Ukraine to urgently redeploy combat aircraft; external power to the Zaporizhzhia nuclear plant was restored."
      },
      "why": {
        "ru": "Удары по авиации и ядерная безопасность станции (D1.3, D6.4).",
        "en": "Strikes on aviation and the plant’s nuclear safety (D1.3, D6.4)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "voennoedelo-12-06-1",
          "title": {
            "ru": "Массированный ракетный удар России заставил Украину срочно перебазировать боевую авиацию",
            "en": "Massive Russian missile attack forces Ukraine to urgently relocate combat aircraft"
          },
          "domain": "voennoedelo.com",
          "url": "https://voennoedelo.com/en/posts/id23089-ukrainian-air-force-urgently-redeploys-aircraft-amid-russian-missile-strikes",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-13",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "report-12-06-6",
          "title": {
            "ru": "Внешнее питание восстановлено на Запорожской АЭС",
            "en": "External power restored to Zaporizhzhia nuclear plant"
          },
          "domain": "report.az",
          "url": "https://report.az/en/region/external-power-restored-to-zaporizhzhia-nuclear-plant",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-13",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Гросси сообщил о вступлении в силу локального прекращения огня на Запорожской АЭС, пока Европа настаивает на мирных переговорах по Украине.",
        "en": "Grossi reported a local ceasefire taking effect at the Zaporizhzhia plant, as Europe insists on Ukraine peace talks."
      },
      "why": {
        "ru": "Локальное прекращение огня и переговорный трек (D8.1, D8.2).",
        "en": "A local ceasefire and the negotiating track (D8.1, D8.2)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "report-12-06-5",
          "title": {
            "ru": "Локальное прекращение огня вступило в силу на Запорожской АЭС, сообщил Гросси",
            "en": "Local ceasefire takes effect at Zaporizhzhia NPP, says Grossi"
          },
          "domain": "report.az",
          "url": "https://report.az/en/other-countries/local-ceasefire-takes-effect-at-zaporizhzhia-npp-says-grossi",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-13",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "france24-12-06-2",
          "title": {
            "ru": "Европа настаивает на мирных переговорах по Украине, пока Россия разжигает новый скандал",
            "en": "Europe pushes for Ukraine peace talks as Russia fuels new controversy"
          },
          "domain": "france24.com",
          "url": "https://www.france24.com/en/europe-pushes-for-ukraine-peace-talks-as-russia-fuels-new-controversy",
          "publication_date": "2026-12-05",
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
