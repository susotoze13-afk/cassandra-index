window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-29"] = window.CI_DATA.snapshots["2026-11-29"] || {};
  s.regions["eu-north-europe"] = {
  "index": 67.6,
  "delta": -0.4,
  "status": "very",
  "background": false,
  "confidence": "high",
  "drivers": [
    {
      "observation": {
        "ru": "Британское министерство труда и пенсий подтвердило остановку выплат из-за хакерской атаки; Швейцария подтвердила первые кибератаки ИИ-агентов на критическую инфраструктуру.",
        "en": "Britain’s work and pensions department confirmed payments were halted by a cyberattack; Switzerland confirmed the first AI-agent cyberattacks on critical infrastructure."
      },
      "why": {
        "ru": "Кибероперации против государственных сервисов (D5.2).",
        "en": "Cyber operations against government services (D5.2)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "danas-dwp-hack",
          "title": {
            "ru": "Британское министерство труда и пенсий подтвердило: выплаты были остановлены из-за хакерской атаки",
            "en": "Britansko Ministarstvo za rad i penzije potvrdilo da su isplate bile stopirane zbog hakerskog napada"
          },
          "domain": "danas.rs",
          "url": "https://www.danas.rs/svet/britansko-ministarstvo-za-rad-i-penzije-potvrdilo-da-su-isplate-bile-stopirane-zbog-hakerskog-napada/",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "etnow-dwp",
          "title": {
            "ru": "Очередная кибератака в Британии? Пенсионное ведомство отключило часть онлайн-сервисов",
            "en": "Another cyberattack in Britain? Why pensions department took some of its online services offline - Here's the reason"
          },
          "domain": "etnownews.com",
          "url": "https://www.etnownews.com/news/another-cyberattack-in-britain-why-pensions-department-took-some-of-its-online-services-offline-heres-the-reason-behind-disruption-article-156579192",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "cyberpress-swiss-ai",
          "title": {
            "ru": "Швейцария подтвердила первые кибератаки ИИ-агентов, скомпрометировавшие деловые сети и критическую инфраструктуру",
            "en": "Switzerland Confirms First AI Agent Cyberattacks Compromising Business and Critical Infrastructure Networks"
          },
          "domain": "cyberpress.org",
          "url": "https://cyberpress.org/switzerland-confirms-first-ai-agent-cyberattacks/",
          "publication_date": "2026-11-25",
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
        "ru": "Франция создала запас редкоземельных элементов, газовые хранилища Германии упали до 54,5 %, S&P может понизить рейтинг Франции; протесты во Франции продолжаются, но число участников сокращается.",
        "en": "France built a rare-earth stockpile, Germany’s gas storage fell to 54.5%, and S&P may downgrade France; French protests continue but participation is shrinking."
      },
      "why": {
        "ru": "Стратегические запасы и финансовый стресс (D9.4, D4.6, D8.4).",
        "en": "Strategic stockpiles and financial stress (D9.4, D4.6, D8.4)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "uza-france-rare-earth",
          "title": {
            "ru": "Франция создала запас редкоземельных элементов",
            "en": "Fransiya nodir yer unsurlari zaxirasini yaratadi"
          },
          "domain": "uza.uz",
          "url": "https://uza.uz/oz/posts/fransiya-nodir-yer-unsurlari-zaxirasini-yaratadi_946357",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "belta-germany-gas",
          "title": {
            "ru": "В Германии уровень заполнения газовых хранилищ упал до 54,5 %",
            "en": "В Германии уровень заполнения газовых хранилищ упал до 54,5%"
          },
          "domain": "belta.by",
          "url": "https://belta.by/world/view/v-germanii-uroven-zapolnenija-gazovyh-hranilisch-upal-do-545-protsenta-813118-2026/",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "france24-sp-france",
          "title": {
            "ru": "Рейтинговое агентство S&P может понизить кредитный рейтинг Франции",
            "en": "Credit rating agency S&P may downgrade France's credit rating"
          },
          "domain": "france24.com",
          "url": "https://www.france24.com/en/credit-rating-agency-s-p-may-downgrade-france-s-credit-rating",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "danas-france-protests",
          "title": {
            "ru": "Число участников сегодняшних протестов во Франции сократилось, утверждает полиция",
            "en": "Smanjen broj učesnika na današnjim protestima u Francuskoj, tvrdi policija"
          },
          "domain": "danas.rs",
          "url": "https://www.danas.rs/svet/smanjen-broj-ucesnika-na-danasnjim-protestima-u-francuskoj-tvrdi-policija/",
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
