window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-29"] = window.CI_DATA.snapshots["2026-11-29"] || {};
  s.regions["east-asia"] = {
  "index": 64.6,
  "delta": -2.1,
  "status": "very",
  "background": false,
  "confidence": "high",
  "drivers": [
    {
      "observation": {
        "ru": "Тайвань выбрал мэров и местное руководство под пристальным взглядом Китая: оппозиция сохранила Тайбэем, Пекин ответил призывом к «воссоединению», которое «не остановить»; накануне фиксировалось вмешательство в кампанию.",
        "en": "Taiwan chose mayors and local leaders under China’s close watch: the opposition kept Taipei, and Beijing responded with a call for \"reunification\" that \"cannot be stopped\"; interference in the campaign was recorded beforehand."
      },
      "why": {
        "ru": "Выборы под давлением и риторика Пекина (D5.1, D5.3).",
        "en": "Elections under pressure and Beijing’s rhetoric (D5.1, D5.3)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "france24-taiwan-elections",
          "title": {
            "ru": "Тайвань выбирает мэров и местное руководство",
            "en": "Taiwan holds elections to choose mayors and other local leaders"
          },
          "domain": "france24.com",
          "url": "https://www.france24.com/en/taiwan-holds-elections-to-choose-mayors-and-other-local-leaders",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "asiaone-taiwan-taipei",
          "title": {
            "ru": "Оппозиция Тайваня сохранила контроль над Тайбэем на местных выборах, за которыми следит Китай",
            "en": "Taiwan's opposition keeps control of Taipei in local elections closely watched by China"
          },
          "domain": "asiaone.com",
          "url": "https://www.asiaone.com/asia/taiwans-opposition-keeps-control-taipei-local-elections-closely-watched-china",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "reuters-taiwan-reunification",
          "title": {
            "ru": "Китай ответил на местные выборы на Тайване новым призывом к «воссоединению»",
            "en": "China responds to Taiwan local elections with new call for 'reunification'"
          },
          "domain": "reuters.com",
          "url": "https://www.reuters.com/world/china/china-says-reunification-cannot-be-stopped-after-taiwan-election-2026-11-29/",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "thediplomat-taiwan-interference",
          "title": {
            "ru": "Накануне местных выборов на Тайване нависает китайское вмешательство",
            "en": "Ahead of Taiwan’s Local Elections, China’s Interference Looms Large"
          },
          "domain": "thediplomat.com",
          "url": "https://thediplomat.com/2026/11/ahead-of-taiwans-local-elections-chinas-interference-looms-large/",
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
        "ru": "Северная Корея приостановила поставки ракет КН-23 и артиллерийских боеприпасов России на фоне трений из-за Сеула; Япония развёртывает гиперзвуковые комплексы Type 25 с прицелом на Дальний Восток.",
        "en": "North Korea paused deliveries of KN-23 missiles and artillery ammunition to Russia amid friction over Seoul; Japan is deploying Type 25 hypersonic systems aimed at Russia’s Far East."
      },
      "why": {
        "ru": "Пауза военной помощи и стратегические развёртывания (D7.4, D1.5).",
        "en": "A pause in military aid and strategic deployments (D7.4, D1.5)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "fakti-nk-pause",
          "title": {
            "ru": "Северная Корея притормозила военную помощь Путину: поставки ракет КН-23 остановлены",
            "en": "North Korea puts the brakes on military aid to Putin: halts KN-23 missile deliveries"
          },
          "domain": "fakti.bg",
          "url": "https://fakti.bg/en/world/1104771-north-korea-puts-the-brakes-on-military-aid-to-putin-halts-kn-23-missile-deliveries",
          "publication_date": "2026-11-26",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "foxnews-nk-pause",
          "title": {
            "ru": "Украинская разведка: Северная Корея приостановила поставки ракет России на фоне трений из-за Южной Кореи",
            "en": "Ukrainian intelligence says North Korea paused missile deliveries to Russia amid friction over South Korea"
          },
          "domain": "foxnews.com",
          "url": "https://www.foxnews.com/world/ukrainian-intelligence-north-korea-paused-missile-deliveries-russia-friction-south-korea",
          "publication_date": "2026-11-26",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "oboronka-nk-pause",
          "title": {
            "ru": "Северная Корея приостановила поставки баллистических ракет и артиллерийских боеприпасов России — ГУР",
            "en": "North Korea suspends deliveries of ballistic missiles and artillery ammunition to Russia – HUR"
          },
          "domain": "oboronka.mezha.ua",
          "url": "https://oboronka.mezha.ua/en/kndr-prizupinila-postachannya-raket-kn-23-rf-317602/",
          "publication_date": "2026-11-26",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "defenceua-japan-fareast",
          "title": {
            "ru": "Япония нацеливается на Дальний Восток России: развёртывание новых гиперзвуковых комплексов Type 25 идёт полным ходом",
            "en": "Japan Targets russia’s Far East: Deployment of New Type 25 NVGP Hypersonic Missile Systems Underway"
          },
          "domain": "en.defence-ua.com",
          "url": "https://en.defence-ua.com/news/japan_targets_russias_far_east_deployment_of_new_type_25_nvgp_hypersonic_missile_systems_underway-20575.html",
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
