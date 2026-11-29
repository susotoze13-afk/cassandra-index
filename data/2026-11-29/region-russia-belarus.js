window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-29"] = window.CI_DATA.snapshots["2026-11-29"] || {};
  s.regions["russia-belarus"] = {
  "index": 64.7,
  "delta": -2.2,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Россия ввела в строй атомную подлодку «Пермь» — первый штатный носитель «Цирконов»; западная разведка предупреждает о возможном запуске спутника с ядерным оружием к декабрю, а российский дипломат заявил, что мир «всё ближе к ядерной войне».",
        "en": "Russia commissioned the nuclear submarine Perm, the first standard carrier of Zircon missiles; Western intelligence warns of a possible nuclear-armed satellite launch by December, and a Russian diplomat said the world is \"closer to nuclear war\"."
      },
      "why": {
        "ru": "Стратегические системы и ядерная риторика (D1.5, D2.1, D2.3).",
        "en": "Strategic systems and nuclear rhetoric (D1.5, D2.1, D2.3)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "ua-perm",
          "title": {
            "ru": "Путин ввёл в строй атомную подводную лодку «Пермь» — оружие глобального масштаба и значения",
            "en": "Last night, Putin deployed a weapon of global scale and significance—the nuclear-powered submarine Perm"
          },
          "domain": "ua.news",
          "url": "https://ua.news/en/world/vnochi-putin-zapustiv-zbroiu-globalnogo-rivnia-ta-znachennia-atomnii-pidvodnii-kreiser-perm",
          "publication_date": "2026-11-27",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "militarnyi-perm",
          "title": {
            "ru": "Россия получила атомную подлодку «Пермь» — первый штатный носитель ракет «Циркон»",
            "en": "Russia Receives Nuclear Submarine Perm, First Standard Carrier of Zircon Missiles"
          },
          "domain": "militarnyi.com",
          "url": "https://militarnyi.com/en/news/russia-receives-nuclear-submarine-perm-first-standard-carrier-of-zircon-missiles/",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "hromadske-satellite",
          "title": {
            "ru": "Россия может запустить спутник с ядерным оружием к декабрю — предупреждение западной разведки, передаёт немецкая пресса",
            "en": "Russia could launch nuclear-armed satellite by December, Western intelligence warns - German media"
          },
          "domain": "hromadske.ua",
          "url": "https://hromadske.ua/en/war/274835-russia-could-launch-nuclear-armed-satellite-by-december-western-intelligence-warns-german-media",
          "publication_date": "2026-11-23",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "danas-nuclear-war",
          "title": {
            "ru": "Российский дипломат: мы всё ближе к ядерной войне, НАТО готовится",
            "en": "Ruski diplomata: Sve smo bliži nuklearnom ratu, NATO se priprema"
          },
          "domain": "danas.rs",
          "url": "https://www.danas.rs/svet/ruski-diplomata-sve-smo-blizi-nuklearnom-ratu-nato-se-priprema/",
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
        "ru": "ЕС представил 22-й пакет санкций: 60 банков отключаются от SWIFT, вводится запрет на танкеры со страховкой РФ; Захарова потребовала назвать цену каждого пакета для европейцев.",
        "en": "The EU proposed its 22nd sanctions package: 60 banks off SWIFT and a ban on Russia-insured tankers; Zakharova demanded the cost of each package be spelled out."
      },
      "why": {
        "ru": "Санкционное давление и ответная риторика (D4.1, D9.2).",
        "en": "Sanctions pressure and the rhetorical response (D4.1, D9.2)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "reuters-eu22",
          "title": {
            "ru": "Еврокомиссия предложила запрет на российских спортсменов и бывших бойцов в новом пакете санкций против России",
            "en": "EU Commission proposes ban on Russian athletes, ex-fighters in new Russia sanctions package"
          },
          "domain": "reuters.com",
          "url": "https://www.reuters.com/business/finance/eu-commission-proposes-22nd-sanctions-package-russia-2026-11-23/",
          "publication_date": "2026-11-23",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "greekcitytimes-eu22",
          "title": {
            "ru": "ЕС представил 22-й пакет санкций: ещё 60 банков отключаются от SWIFT, российские команды отстраняются от европейского спорта",
            "en": "EU Unveils 22nd Russia Sanctions Package: 60 More Banks Cut From SWIFT, Russian Teams Barred From European Sport"
          },
          "domain": "greekcitytimes.com",
          "url": "https://greekcitytimes.com/2026/11/24/eu-22nd-russia-sanctions-package-swift-banks-shadow-fleet-sports-ban/",
          "publication_date": "2026-11-23",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "iz-zakharova",
          "title": {
            "ru": "Захарова призвала ЕС назвать стоимость каждого пакета санкций для европейцев",
            "en": "Zakharova called on the EU to specify the cost of each package of sanctions for Europeans"
          },
          "domain": "iz.ru",
          "url": "https://iz.ru/en/node/2207924",
          "publication_date": "2026-11-25",
          "accessed_date": "2026-11-29",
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
