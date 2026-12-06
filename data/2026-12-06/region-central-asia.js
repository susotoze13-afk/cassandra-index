window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-12-06"] = window.CI_DATA.snapshots["2026-12-06"] || {};
  s.regions["central-asia"] = {
  "index": 60.5,
  "delta": -4.6,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Узбекистан предложил разработать соглашение о правовой помощи по коммерческим вопросам между странами ОТГ; Казахстан призвал ускорить формирование портфеля проектов Тюркского инвестиционного фонда.",
        "en": "Uzbekistan proposed drafting a commercial legal-assistance agreement among OTS states; Kazakhstan urged speeding up the Turkic Investment Fund’s project pipeline."
      },
      "why": {
        "ru": "Региональная интеграция и институты (D6.1, D3.4).",
        "en": "Regional integration and institutions (D6.1, D3.4)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "report-12-06-22",
          "title": {
            "ru": "Узбекистан предложил разработать соглашение о правовой помощи по коммерческим вопросам между странами-членами ОТГ",
            "en": "Uzbekistan proposes drafting agreement on legal assistance in commercial matters among OTS member countries"
          },
          "domain": "report.az",
          "url": "https://report.az/en/business/uzbekistan-proposes-drafting-agreement-on-legal-assistance-in-commercial-matters-among-ots-member-countries",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "report-12-06-38",
          "title": {
            "ru": "Казахстан призвал ускорить формирование портфеля проектов Тюркского инвестиционного фонда",
            "en": "Kazakhstan calls for accelerating formation of project pipeline for Turkic Investment Fund"
          },
          "domain": "report.az",
          "url": "https://report.az/en/finance/kazakhstan-calls-for-accelerating-formation-of-project-pipeline-for-turkic-investment-fund",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Центробанк Казахстана сохранил базовую ставку; нефть Azeri Light подешевела ниже 106 долларов за баррель на фоне решений мировых центробанков.",
        "en": "Kazakhstan’s central bank held its base rate; Azeri Light crude fell below $106 a barrel ahead of global central-bank decisions."
      },
      "why": {
        "ru": "Экономический фон региона (D9.2, D4.6).",
        "en": "The region’s economic backdrop (D9.2, D4.6)."
      },
      "contribution": "low",
      "confidence": "medium",
      "sources": [
        {
          "id": "kz-12-06-1",
          "title": {
            "ru": "Центробанк Казахстана сохранил базовую ставку без изменений",
            "en": "Kazakhstan’s central bank holds base rate steady"
          },
          "domain": "kz.kursiv.media",
          "url": "https://kz.kursiv.media/en/2026-12-04/engk-nknk-kazakhstans-central-bank-holds-base-rate-steady/",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "report-12-06-17",
          "title": {
            "ru": "Нефть Azeri Light подешевела ниже 106 долларов за баррель",
            "en": "Azeri Light crude falls below $106 per barrel"
          },
          "domain": "report.az",
          "url": "https://report.az/en/energy/azeri-light-crude-falls-below-106-per-barrel",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "kucoin-12-06-1",
          "title": {
            "ru": "Мировые центробанки объявят о решениях на следующей неделе; в центре внимания — данные ФРС по потребительским ценам",
            "en": "Global central banks to announce policy decisions next week, with focus on the Fed's CPI data"
          },
          "domain": "kucoin.com",
          "url": "https://www.kucoin.com/news/flash/global-central-banks-to-announce-policy-decisions-next-week-focusing-on-fed-s-cpi-data",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
})();
