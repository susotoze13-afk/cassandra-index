window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-12-20"] = window.CI_DATA.snapshots["2026-12-20"] || {};
  s.regions["ukraine-moldova"] = {
  "index": 54.8,
  "delta": -2.1,
  "status": "danger",
  "background": false,
  "confidence": "high",
  "drivers": [
    {
      "observation": {
        "ru": "Киев атаковал Керченский мост 200 дронов и ракетами; Россия нанесла ответные удары.",
        "en": "Kyiv struck the Kerch Bridge with 200 drones and missiles; Russia retaliated."
      },
      "why": {
        "ru": "Активные боевые действия вне основного театра (D1.4, D7.2).",
        "en": "Active hostilities outside the main theatre (D1.4, D7.2)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "dwcom-1220-16",
          "title": {
            "ru": "Iran says 5 tankers struck by explosions in Strait of Hormuz",
            "en": "Iran says 5 tankers struck by explosions in Strait of Hormuz"
          },
          "domain": "dw.com",
          "url": "https://www.dw.com/en/iran-says-5-tankers-struck-by-explosions-in-strait-of-hormuz/a-1015",
          "publication_date": "2026-12-19",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "lemondefr-1220-17",
          "title": {
            "ru": "Israeli forces kill 11 as Hamas accuses Eisenkot of Gaza ceasefire disregard",
            "en": "Israeli forces kill 11 as Hamas accuses Eisenkot of Gaza ceasefire disregard"
          },
          "domain": "lemonde.fr",
          "url": "https://www.lemonde.fr/en/international/article/20261220/israeli-forces-kill-11-as-hamas-accuses-eisenkot-of-gaza-cea_1016_4.html",
          "publication_date": "2026-12-20",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "gulfnewscom-1220-18",
          "title": {
            "ru": "North Korea says it will keep nuclear weapons under any circumstances",
            "en": "North Korea says it will keep nuclear weapons under any circumstances"
          },
          "domain": "straitstimes.com",
          "url": "https://www.straitstimes.com/asia/east-asia/north-korea-says-it-will-keep-nuclear-weapons-under-any-circumstances",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "taipeitimesc-1220-19",
          "title": {
            "ru": "North Korea ballistic missile launches December 2026",
            "en": "North Korea ballistic missile launches December 2026"
          },
          "domain": "aerotime.aero",
          "url": "https://www.aerotime.aero/articles/north-korea-ballistic-missile-launches-december-2026",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "nknewsorg-1220-20",
          "title": {
            "ru": "North Korea fires ballistic missiles into sea for second straight day",
            "en": "North Korea fires ballistic missiles into sea for second straight day"
          },
          "domain": "apnews.com",
          "url": "https://apnews.com/article/korea-south-north-launch-projectile-65dd6b7732aff84d1dcbe4ee7421bd8f",
          "publication_date": "2026-12-10",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Украина сообщила о шестикратном росте перехватов российских ракет Х-101.",
        "en": "Ukraine reported a sixfold rise in interceptions of Russian Kh-101 missiles."
      },
      "why": {
        "ru": "Военная логистика и ПВО (D1.3).",
        "en": "Military logistics and air defence (D1.3)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "taipeitimesc-1220-19",
          "title": {
            "ru": "North Korea ballistic missile launches December 2026",
            "en": "North Korea ballistic missile launches December 2026"
          },
          "domain": "aerotime.aero",
          "url": "https://www.aerotime.aero/articles/north-korea-ballistic-missile-launches-december-2026",
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "nknewsorg-1220-20",
          "title": {
            "ru": "North Korea fires ballistic missiles into sea for second straight day",
            "en": "North Korea fires ballistic missiles into sea for second straight day"
          },
          "domain": "apnews.com",
          "url": "https://apnews.com/article/korea-south-north-launch-projectile-65dd6b7732aff84d1dcbe4ee7421bd8f",
          "publication_date": "2026-12-10",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "koreajoongan-1220-21",
          "title": {
            "ru": "North Korea fires ballistic missile toward East Sea",
            "en": "North Korea fires ballistic missile toward East Sea"
          },
          "domain": "koreajoongangdaily.com",
          "url": "https://koreajoongangdaily.joins.com/2026/12/16/1020.html",
          "publication_date": "2026-12-16",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "aljazeeracom-1220-22",
          "title": {
            "ru": "Pakistan and India summon diplomats over border incident",
            "en": "Pakistan and India summon diplomats over border incident"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/news/2026/12/20/pakistan-and-india-summon-diplomats-over-border-incident",
          "publication_date": "2026-12-20",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "channelnewsa-1220-23",
          "title": {
            "ru": "Hunger monitor says eight areas in South Sudan face risk of famine in April-July 2027",
            "en": "Hunger monitor says eight areas in South Sudan face risk of famine in April-July 2027"
          },
          "domain": "thestar.com.my",
          "url": "https://www.thestar.com.my/news/world/2026/12/10/hunger-monitor-says-eight-areas-in-south-sudan-face-risk-of-famine-in-april-july-2027",
          "publication_date": "2026-12-10",
          "accessed_date": "2026-12-20",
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
