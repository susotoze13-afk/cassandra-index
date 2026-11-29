window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-29"] = window.CI_DATA.snapshots["2026-11-29"] || {};
  s.regions["north-america"] = {
  "index": 65.2,
  "delta": -0.6,
  "status": "very",
  "background": false,
  "confidence": "high",
  "drivers": [
    {
      "observation": {
        "ru": "United Fidelity Bank изъят регуляторами — крупнейшее банкротство в США с 2024 года; нефтяной скачок превратил прогнозируемый дефицит Альберты в профицит 8,5 млрд долларов.",
        "en": "United Fidelity Bank was seized by regulators — the biggest US bank failure since 2024; the oil surge flipped Alberta’s projected deficit into an $8.5B surplus."
      },
      "why": {
        "ru": "Банковский стресс и сырьевая рента (D4.6, D9.2).",
        "en": "Banking stress and commodity rent (D4.6, D9.2)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "scmp-united-fidelity",
          "title": {
            "ru": "United Fidelity Bank изъят регуляторами — крупнейшее банкротство в США с 2024 года",
            "en": "United Fidelity Bank seized in biggest US bank failure since 2024"
          },
          "domain": "scmp.com",
          "url": "https://www.scmp.com/news/world/united-states-canada/article/3376157/united-fidelity-bank-seized-biggest-us-bank-failure-2024",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "npr-united-fidelity",
          "title": {
            "ru": "Федеральные регуляторы закрыли United Fidelity — крупнейшее банковское закрытие в США с 2024 года",
            "en": "Federal regulators close United Fidelity in biggest U.S. bank closure since 2024"
          },
          "domain": "npr.org",
          "url": "https://www.npr.org/2026/11/28/nx-s1-6056410/united-fidelity-bank-failure-first-citizens",
          "publication_date": "2026-11-29",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "cbc-alberta-oil",
          "title": {
            "ru": "Скачок цен на нефть превратит прогнозируемый дефицит Альберты в 9,4 млрд долларов в профицит 8,5 млрд",
            "en": "Oil price surge expected to flip Alberta's projected $9.4B deficit into $8.5B surplus"
          },
          "domain": "cbc.ca",
          "url": "https://www.cbc.ca/news/canada/edmonton/q2-fiscal-update-alberta-9.7437528",
          "publication_date": "2026-11-26",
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
        "ru": "Армия США объявила первую батарею гиперзвуковых Dark Eagle боеготовой к глобальному развёртыванию; американские порты ежедневно отражают тысячи кибератак, военные отбивали дроны над британской авиабазой.",
        "en": "The US Army declared the first Dark Eagle hypersonic battery ready for global deployment; US ports repel thousands of cyberattack attempts daily, and the military repelled drones over a UK airbase."
      },
      "why": {
        "ru": "Стратегические системы и киберфронт (D1.5, D5.2, D7.2).",
        "en": "Strategic systems and the cyber front (D1.5, D5.2, D7.2)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "sofx-dark-eagle",
          "title": {
            "ru": "Армия США объявила первую батарею гиперзвуковых Dark Eagle боеготовой",
            "en": "Army Declares First Dark Eagle Hypersonic Battery Ready for Combat"
          },
          "domain": "sofx.com",
          "url": "https://www.sofx.com/army-declares-first-dark-eagle-hypersonic-battery-ready-for-combat/",
          "publication_date": "2026-11-26",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "armyrecognition-dark-eagle",
          "title": {
            "ru": "Армия США объявила первую батарею гиперзвуковых ракет Dark Eagle готовой к глобальному развёртыванию",
            "en": "US Army Declares First Dark Eagle Hypersonic Missile Battery Ready for Global Deployment."
          },
          "domain": "armyrecognition.com",
          "url": "https://www.armyrecognition.com/news/army-news/2026/us-army-declares-first-dark-eagle-hypersonic-missile-battery-ready-for-global-deployment",
          "publication_date": "2026-11-27",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "ednews-us-ports",
          "title": {
            "ru": "Американские порты ежедневно отражают тысячи попыток кибератак на фоне роста угроз от ИИ",
            "en": "US ports face thousands of cyberattack attempts daily as AI threat grows"
          },
          "domain": "ednews.net",
          "url": "https://ednews.net/en/us-ports-face-thousands-of-cyberattack-attempts-daily-as-ai/",
          "publication_date": "2026-11-23",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "almon-uk-airbase",
          "title": {
            "ru": "Военные США в этом месяце отбивали дроны над британской авиабазой — FT",
            "en": "US military repelled drones at UK airbase this month, FT reports"
          },
          "domain": "al-monitor.com",
          "url": "https://www.al-monitor.com/originals/2026/11/us-military-repelled-drones-uk-airbase-month-ft-reports",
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
