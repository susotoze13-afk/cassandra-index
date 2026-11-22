window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-22"] = window.CI_DATA.snapshots["2026-11-22"] || {};
  s.regions["africa"] = {
  "index": 66.3,
  "delta": 1,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Около 700 тыс. человек перемещены конфликтом на юге Эфиопии; ВПП планирует помочь 91 млн человек в 2027 году на фоне углубляющегося голода.",
        "en": "Around 700,000 people have been displaced by conflict in southern Ethiopia, and the WFP plans to assist 91 million people in 2027 as hunger deepens."
      },
      "why": {
        "ru": "Эвакуация и гуманитарный кризис (Д6.2, Д8.1).",
        "en": "Displacement and a humanitarian crisis (D6.2, D8.1)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "africanews-ethiopia-displaced",
          "title": {
            "ru": "Около 700 тыс. перемещены конфликтом на юге Эфиопии",
            "en": "Around 700,000 displaced by volatile conflict in southern Ethiopia"
          },
          "domain": "africanews.com",
          "url": "http://www.africanews.com/2026/11/21/around-700000-displaced-by-volatile-conflict-in-southern-ethiopia/",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "un-wfp-hunger",
          "title": {
            "ru": "ВПП планирует помочь 91 млн человек в 2027 году, пока голод углубляется",
            "en": "WFP plans to assist 91 million in 2027 as hunger crisis deepens"
          },
          "domain": "news.un.org",
          "url": "https://news.un.org/feed/view/en/story/2026/11/1168846",
          "publication_date": "2026-11-20",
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
        "ru": "На Канарских островах построили полевой госпиталь из-за потока мигрантов; ООН и Сенегал призывают к региональным действиям против торговцев людьми.",
        "en": "A field hospital was erected on a Canary island amid a migrant influx, and the UN and Senegal urged regional action against migrant traffickers."
      },
      "why": {
        "ru": "Миграционное давление и реакция (Д6.2, Д8.1).",
        "en": "Migration pressure and the response (D6.2, D8.1)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "africanews-canary-migrants",
          "title": {
            "ru": "На Канарских островах построили полевой госпиталь на фоне потока мигрантов",
            "en": "Canary island erects field hospital amid migrant influx"
          },
          "domain": "africanews.com",
          "url": "http://www.africanews.com/2026/11/19/canary-island-erects-field-hospital-amid-migrant-influx/",
          "publication_date": "2026-11-19",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "africanews-senegal-traffickers",
          "title": {
            "ru": "ООН и Сенегал призывают к региональным действиям против торговцев мигрантами",
            "en": "UN, Senegal urge regional action to stop migrant traffickers"
          },
          "domain": "africanews.com",
          "url": "http://www.africanews.com/2026/11/20/un-senegal-urge-regional-action-to-stop-migrant-traffickers/",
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
