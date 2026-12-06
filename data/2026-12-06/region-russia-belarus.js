window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-12-06"] = window.CI_DATA.snapshots["2026-12-06"] || {};
  s.regions["russia-belarus"] = {
  "index": 59.2,
  "delta": -5.5,
  "status": "danger",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Россия перестала передавать ООН данные о военных спутниках после сообщений о возможном запуске спутника с ядерной полезной нагрузкой; спустя 60 лет регистрация прекращена.",
        "en": "Russia stopped giving the UN data on its military satellites after reports of a possible nuclear-armed satellite launch; registration ended after 60 years."
      },
      "why": {
        "ru": "Стратегическая прозрачность и ядерный сигнал (D1.5, D2.3).",
        "en": "Strategic transparency and a nuclear signal (D1.5, D2.3)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "ukranews-12-06-1",
          "title": {
            "ru": "Россия перестала передавать ООН данные о своих военных спутниках после сообщений о возможном запуске спутника с ядерной полезной нагрузкой",
            "en": "Russia stops providing UN with information about its military satellites following reports of possible launch of satellite carrying nuclear payload"
          },
          "domain": "ukranews.com",
          "url": "https://ukranews.com/en/news/1192281-russia-has-stopped-providing-the-un-with-information-about-its-military-satellites-following",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "heise-12-06-1",
          "title": {
            "ru": "Спустя 60 лет Россия перестала регистрировать военные спутники в ООН",
            "en": "After 60 years, Russia stops registering military satellites with UN"
          },
          "domain": "heise.de",
          "url": "https://www.heise.de/en/news/After-60-years-Russia-stops-registering-military-satellites-with-UN-11549416.html",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Путин проигнорировал призыв к мирным переговорам и ударил по ключевой электростанции Украины; в Запорожье погибли шесть человек.",
        "en": "Putin ignored the call for peace talks and struck a key Ukrainian power plant; six people died in Zaporizhzhia."
      },
      "why": {
        "ru": "Отказ от переговоров и удары по инфраструктуре (D3.4, D1.4).",
        "en": "Refusal to negotiate and infrastructure strikes (D3.4, D1.4)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "thesun-12-06-1",
          "title": {
            "ru": "Путин проигнорировал срочный призыв Запада к мирным переговорам, а его войска ударили по ключевой электростанции Украины в ходе массированного ракетного обстрела",
            "en": "Putin snubs West’s urgent call for peace talks as despot strikes key Ukrainian electricity station in huge missile blitz"
          },
          "domain": "thesun.co.uk",
          "url": "https://www.thesun.co.uk/news/41272912/putin-snubs-peace-talks-missile-blitz/",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "report-12-06-3",
          "title": {
            "ru": "Шесть человек погибли, дети ранены при российских атаках на Запорожье в Украине",
            "en": "Six killed, children injured in Russian attacks on Ukraine's Zaporizhzhia"
          },
          "domain": "report.az",
          "url": "https://report.az/en/other-countries/six-killed-children-injured-in-russian-attacks-on-ukraine-s-zaporizhzhia",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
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
