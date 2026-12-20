window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-12-20"] = window.CI_DATA.snapshots["2026-12-20"] || {};
  s.regions["middle-east"] = {
  "index": 53.9,
  "delta": -2.2,
  "status": "danger",
  "background": false,
  "confidence": "high",
  "drivers": [
    {
      "observation": {
        "ru": "Танкеры горят в Ормузском проливе после подрыва на минах.",
        "en": "Tankers burn in the Strait of Hormuz after hitting mines."
      },
      "why": {
        "ru": "Блокада и торговый шантаж (D4.4, D9.3, D7.2).",
        "en": "Blockade and trade blackmail (D4.4, D9.3, D7.2)."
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
        "ru": "Израиль наносит удары по Газе; ХАМАС обвиняет новое правительство в нарушении перемирия.",
        "en": "Israel strikes Gaza; Hamas accuses the new government of violating the ceasefire."
      },
      "why": {
        "ru": "Продолжающиеся боевые действия (D1.4).",
        "en": "Ongoing hostilities (D1.4)."
      },
      "contribution": "high",
      "confidence": "high",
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
