window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-22"] = window.CI_DATA.snapshots["2026-11-22"] || {};
  s.regions["russia-belarus"] = {
  "index": 66.9,
  "delta": 3.1,
  "status": "very",
  "background": false,
  "confidence": "high",
  "drivers": [
    {
      "observation": {
        "ru": "Россия полностью восстановила движение поездов через Крымский мост после украинских ударов; Киев продолжает давить на российскую логистику ударами по мосту.",
        "en": "Russia fully restored rail traffic across the Crimean Bridge after Ukrainian strikes, while Kyiv keeps straining Russian logistics with further bridge attacks."
      },
      "why": {
        "ru": "Удары по логистике и её восстановление (Д1.3, Д7.2).",
        "en": "Strikes on logistics and its restoration (D1.3, D7.2)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "tass-crimea-bridge",
          "title": {
            "ru": "Россия полностью восстановила движение поездов через Крымский мост",
            "en": "Russia fully restores train traffic across Crimean Bridge after Ukrainian strikes"
          },
          "domain": "tass.com",
          "url": "https://tass.com/society/2222879",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "japantimes-crimea-logistics",
          "title": {
            "ru": "Украина затрудняет российскую логистику ударами по Крымскому мосту",
            "en": "Ukraine strains Russian logistics with Crimean bridge strikes"
          },
          "domain": "japantimes.co.jp",
          "url": "https://www.japantimes.co.jp/news/2026/11/22/world/ukraine-russia-logistics-crimean-bridge-strikes/",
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
        "ru": "После санкций ЕС ушёл в отставку CEO Wildberries; российские силы тем временем ударили по энергообъекту и сухогрузу, который использовала украинская армия.",
        "en": "Russia’s Wildberries CEO stepped down days after EU sanctions, while Russian forces struck an energy site and a dry cargo ship used by the Ukrainian military."
      },
      "why": {
        "ru": "Санкционное давление на бизнес и удары по инфраструктуре (Д3.3, Д4.1, Д1.3).",
        "en": "Sanctions pressure on business and strikes on infrastructure (D3.3, D4.1, D1.3)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "straitstimes-wildberries",
          "title": {
            "ru": "CEO Wildberries ушёл в отставку через несколько дней после санкций ЕС",
            "en": "Russia's Wildberries CEO steps down days after EU sanctions, media report"
          },
          "domain": "straitstimes.com",
          "url": "https://www.straitstimes.com/world/europe/russias-wildberries-ceo-steps-down-days-after-eu-sanctions-media-report",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "tass-kyiv-energy",
          "title": {
            "ru": "Российские войска ударили по энергообъекту",
            "en": "Russian forces strike energy site, dry cargo ship used by Ukrainian military"
          },
          "domain": "tass.com",
          "url": "https://tass.com/defense/2222907",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
})();
