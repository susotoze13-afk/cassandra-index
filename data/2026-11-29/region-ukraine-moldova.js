window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-29"] = window.CI_DATA.snapshots["2026-11-29"] || {};
  s.regions["ukraine-moldova"] = {
  "index": 66.2,
  "delta": -0.8,
  "status": "very",
  "background": false,
  "confidence": "high",
  "drivers": [
    {
      "observation": {
        "ru": "«Нептуны» ударили по аэродрому с Су-34, дроны — по Новошахтинскому НПЗ и нефтехабу в Самаре; в ответ российские удары по энергетике и ж/д Украины убили как минимум девять мирных, Украина ограничила освещение последствий.",
        "en": "Neptune missiles hit an airfield housing Su-34s, drones struck the Novoshakhtinsk refinery and a Samara oil hub; in response, Russian strikes on Ukraine’s energy and rail infrastructure killed at least nine civilians, and Kyiv restricted reporting on the impact."
      },
      "why": {
        "ru": "Удары по инфраструктуре с обеих сторон и контроль информации (D1.4, D1.3, D9.6a).",
        "en": "Infrastructure strikes on both sides and information control (D1.4, D1.3, D9.6a)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "nv-neptune-airfield",
          "title": {
            "ru": "Украинские ракеты «Нептун» ударили по российскому аэродрому с истребителями-бомбардировщиками Су-34 — Генштаб",
            "en": "Ukrainian Neptune missiles strike Russian airfield housing Su-34 bombers — General Staff"
          },
          "domain": "english.nv.ua",
          "url": "https://english.nv.ua/russian-war/ukraine-strikes-marinovka-airfield-and-transneft-station-general-staff-says-50662819.html",
          "publication_date": "2026-11-26",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "kyivpost-refinery",
          "title": {
            "ru": "Дроны ударили по Новошахтинскому НПЗ и нефтяному хабу в Самаре",
            "en": "Drones Strike Russia’s Novoshakhtinsk Refinery and Samara Oil Hub"
          },
          "domain": "kyivpost.com",
          "url": "https://www.kyivpost.com/post/91472",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "euronews-ukraine-strikes",
          "title": {
            "ru": "Российские удары дронов по энергетике, железной дороге и гражданской инфраструктуре Украины привели к гибели людей",
            "en": "Russian drone strikes hit Ukraine's energy, rail and civilian infrastructure, causing deaths"
          },
          "domain": "euronews.com",
          "url": "https://www.euronews.com/2026/11/27/russian-drone-strikes-hit-ukraines-energy-rail-and-civilian-infrastructure-causing-deaths",
          "publication_date": "2026-11-27",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "nrk-ukraine-nine",
          "title": {
            "ru": "Как минимум девять мирных жителей погибли при ударах дронов по Украине",
            "en": "Minst ni sivile drept i droneangrep i Ukraina"
          },
          "domain": "nrk.no",
          "url": "https://www.nrk.no/nyheter/minst-ni-sivile-drept-i-droneangrep-i-ukraina-1.18090209",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "france24-ukraine-media",
          "title": {
            "ru": "Украина ограничивает освещение последствий российских ударов",
            "en": "Ukraine restricts reporting on impact of Russian strikes"
          },
          "domain": "france24.com",
          "url": "https://www.france24.com/en/ukraine-restricts-reporting-on-impact-of-russian-strikes",
          "publication_date": "2026-11-28",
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
        "ru": "Зеленский отверг сделку Трампа, которая «заставляет Украину платить за войну»; Уиткофф проведёт брифинг по Украине для комитета сената США, Кабмин предусмотрел лагеря для военнопленных после военного положения.",
        "en": "Zelensky rejected Trump’s deal that \"makes Ukraine pay for war\"; Witkoff will brief the US Senate committee on Ukraine, and the cabinet provided for prisoner-of-war camps after martial law."
      },
      "why": {
        "ru": "Переговорный трек и кадровые меры (D3.4, D9.5).",
        "en": "The negotiating track and personnel measures (D3.4, D9.5)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "aljazeera-zelensky-deal",
          "title": {
            "ru": "Зеленский отверг сделку Трампа, которая «заставляет Украину платить за войну»",
            "en": "Zelenskyy rejects Trump’s deal that ‘makes Ukraine pay for war’"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/video/newsfeed/2026/11/29/zelenskyy-rejects-trumps-deal-that-makes-ukraine-pay-for",
          "publication_date": "2026-11-29",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "belta-witkoff",
          "title": {
            "ru": "Уиткофф проведёт брифинг по Украине для комитета сената США",
            "en": "Уиткофф проведет брифинг по Украине для комитета сената США"
          },
          "domain": "belta.by",
          "url": "https://belta.by/world/view/uitkoff-provedet-brifing-po-ukraine-dlja-komiteta-senata-ssha-813100-2026/",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "mezha-pow-camps",
          "title": {
            "ru": "Кабмин предусмотрел: лагеря для военнопленных станут исправительными учреждениями после военного положения",
            "en": "Cabinet of Ministers provides: prisoner-of-war camps to serve as penal institutions after martial law"
          },
          "domain": "mezha.net",
          "url": "https://mezha.net/eng/news/mezha-d212361b83617aadc2d1d9cf_cabinet_of_ministers/",
          "publication_date": "2026-11-27",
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
