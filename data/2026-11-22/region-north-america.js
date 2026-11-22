window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-22"] = window.CI_DATA.snapshots["2026-11-22"] || {};
  s.regions["north-america"] = {
  "index": 65.8,
  "delta": 1.9,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Акции Nvidia рухнули на 14 % за неделю, рекордное IPO Anthropic совпало с худшей неделей Уолл-стрит с 2020 года, Nvidia вышла из тройки самых дорогих компаний.",
        "en": "Nvidia shares plunged 14 % on the week, Anthropic’s record IPO collided with Wall Street’s worst week since 2020, and Nvidia dropped out of the top three most valuable companies."
      },
      "why": {
        "ru": "Стресс рынков и ИИ-пузырь (Д4.6).",
        "en": "Market stress and the AI bubble (D4.6)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "cnbc-nvidia-plunge",
          "title": {
            "ru": "Nvidia: акции рухнули на 14 % за неделю",
            "en": "Nvidia stock plunges 14%, wraps up longest weekly losing streak since 2008 financial crisis"
          },
          "domain": "cnbc.com",
          "url": "https://www.cnbc.com/2026/11/20/nvidias-7-week-losing-streak-is-longest-since-2008-financial-crisis.html",
          "publication_date": "2026-11-20",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "cnbc-anthropic-ipo",
          "title": {
            "ru": "Рекордное IPO Anthropic совпало с худшей неделей Уолл-стрит с 2020 года",
            "en": "Anthropic’s record IPO collides with tech’s worst week on Wall Street since 2020"
          },
          "domain": "cnbc.com",
          "url": "https://www.cnbc.com/2026/11/21/anthropic-ipo-tech-selloff.html",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "tass-nvidia-drop",
          "title": {
            "ru": "Nvidia вышла из тройки самых дорогих компаний мира",
            "en": "Nvidia drops out of world’s top three most valuable companies"
          },
          "domain": "tass.com",
          "url": "https://tass.com/economy/2222895",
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
        "ru": "База данных ФБР по борьбе с преступностью (NCIC) подверглась предполагаемому взлому; национальный кибердиректор США уволен после волны технологических сбоев.",
        "en": "The FBI’s national crime database (NCIC) suffered a suspected breach, and the US national cyber director was ousted after a wave of tech outages."
      },
      "why": {
        "ru": "Кибероперации против госинфраструктуры (Д5.2).",
        "en": "Cyber operations against government infrastructure (D5.2)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "aljazeera-fbi-ncic",
          "title": {
            "ru": "Национальная база данных ФБР пострадала от предполагаемого взлома",
            "en": "FBI national crime database suffers suspected breach: Reports"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/news/2026/11/21/fbi-national-crime-database-suffers-suspected-breach-reports?traffic_source=rss",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "africanews-cyber-director",
          "title": {
            "ru": "Национальный кибердиректор США уволен после волны сбоев",
            "en": "US national cyber director ousted following wave of tech outages"
          },
          "domain": "africanews.com",
          "url": "http://www.africanews.com/2026/11/20/us-national-cyber-director-ousted-following-wave-of-tech-outages/",
          "publication_date": "2026-11-20",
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
