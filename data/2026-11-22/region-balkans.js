window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-22"] = window.CI_DATA.snapshots["2026-11-22"] || {};
  s.regions["balkans"] = {
  "index": 65.6,
  "delta": 1.8,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Сотни тысяч протестовали против реформ чешского правительства в сфере общественных медиа; в Албании протесты бросили вызов двухпартийной системе перед выборами.",
        "en": "Hundreds of thousands protested Czech government reforms to public media, while protests in Albania challenged the traditional party duopoly ahead of elections."
      },
      "why": {
        "ru": "Массовая мобилизация общества без военных мер (Д6.1, Д6.3 — замеренные нули).",
        "en": "Mass social mobilisation without military measures (D6.1, D6.3 — measured zeros)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "balkan-czech-protest",
          "title": {
            "ru": "Сотни тысяч протестовали против реформ чешского правительства",
            "en": "Hundreds of Thousands Protest Czech Government Reforms to Public Media"
          },
          "domain": "balkaninsight.com",
          "url": "https://balkaninsight.com/2026/11/16/hundreds-of-thousands-protest-czech-government-reforms-to-public-media/rd/",
          "publication_date": "2026-11-16",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "balkan-albania-protest",
          "title": {
            "ru": "Протесты в Албании бросают вызов двухпартийной системе",
            "en": "Albania Protests Challenge Traditional Party Duopoly Ahead of Elections"
          },
          "domain": "balkaninsight.com",
          "url": "https://balkaninsight.com/2026/11/17/albania-protests-challenge-traditional-party-duopoly-ahead-of-elections/bi/",
          "publication_date": "2026-11-17",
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
        "ru": "Сербия официально закрыла дело о «насильственном перевороте» против студентов-протестующих.",
        "en": "Serbia formally dropped the ‘violent overthrow’ case against student protesters."
      },
      "why": {
        "ru": "Снижение репрессивного давления на протест (Д6.3, Д8.4).",
        "en": "Reduced repressive pressure on protest (D6.3, D8.4)."
      },
      "contribution": "low",
      "confidence": "medium",
      "sources": [
        {
          "id": "balkan-serbia-case",
          "title": {
            "ru": "Сербия официально закрыла дело о «насильственном перевороте» против студентов",
            "en": "Serbia Formally Drops &#8216;Violent Overthrow' Case Against Student Protesters"
          },
          "domain": "balkaninsight.com",
          "url": "https://balkaninsight.com/2026/11/20/serbia-formally-drops-violent-overthrow-case-against-student-protesters/bi/",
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
