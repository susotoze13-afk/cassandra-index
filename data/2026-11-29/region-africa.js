window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-29"] = window.CI_DATA.snapshots["2026-11-29"] || {};
  s.regions["africa"] = {
  "index": 64.7,
  "delta": -1.6,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Украинский удар по российским судам в Ливии перекинул войну на африканский театр: Алжир осудил «spillover», флотилия РФ развернулась после потопления корабля в Бенгази; Уганда выводит войска из восточной ДР Конго.",
        "en": "Ukraine’s strike on Russian ships in Libya carried the war into the African theatre: Algeria condemned the \"spillover\", Russia’s flotilla turned around after a warship sank in Benghazi; Uganda is withdrawing troops from eastern DR Congo."
      },
      "why": {
        "ru": "Новый фронт и выход третьих сторон (D7.3, D7.4).",
        "en": "A new front and third-party withdrawal (D7.3, D7.4)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "africanews-algeria-spillover",
          "title": {
            "ru": "Алжир осудил «перекидывание» украинской войны на Ливию",
            "en": "Algeria condemns 'spillover' of Ukraine war into Libya"
          },
          "domain": "africanews.com",
          "url": "http://www.africanews.com/2026/11/27/algeria-condemns-spillover-of-ukraine-war-into-libya/",
          "publication_date": "2026-11-27",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "africanews-flotilla",
          "title": {
            "ru": "Российская флотилия, направлявшаяся к Ливии, развернулась после потопления военного корабля в Бенгази",
            "en": "Russian flotilla heading to Libya turns around after warship sunk in Benghazi"
          },
          "domain": "africanews.com",
          "url": "http://www.africanews.com/2026/11/28/russian-flotilla-heading-to-libya-turns-around-after-warship-sunk-in-benghazi/",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "africanews-uganda-withdraw",
          "title": {
            "ru": "Уганда выведет войска из города на востоке ДР Конго на фоне дипломатической перепалки",
            "en": "Uganda to withdraw troops from eastern DR Congo town amid diplomatic spat"
          },
          "domain": "africanews.com",
          "url": "http://www.africanews.com/2026/11/27/uganda-to-withdraw-troops-from-eastern-dr-congo-town-amid-diplomatic-spat/",
          "publication_date": "2026-11-27",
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
        "ru": "Голод усилится в 16 мировых очагах — ООН; риск голода в Байдоа предотвращён, но 5,3 млн сомалийцев остаются в острой небезопасности, миллионы голодают на севере Йемена; Южный Судан снял ЧП в четырёх регионах.",
        "en": "Hunger is expected to worsen across 16 global hotspots, the UN warns; famine risk in Baidoa was averted, but 5.3 million Somalis remain acutely insecure and millions are starving in northern Yemen; South Sudan lifted its state of emergency in four regions."
      },
      "why": {
        "ru": "Гуманитарный кризис и откат чрезвычайных мер (D3.5, D8.4, D6.4).",
        "en": "The humanitarian crisis and the rollback of emergency measures (D3.5, D8.4, D6.4)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "eastleighvoice-famine16",
          "title": {
            "ru": "ООН предупреждает: голод усилится в 16 мировых очагах, риски голода растут",
            "en": "Hunger expected to worsen across 16 global hotspots as UN warns of famine risks"
          },
          "domain": "eastleighvoice.co.ke",
          "url": "https://eastleighvoice.co.ke/world/428949/hunger-expected-to-worsen-across-16-global-hotspots-as-un-warns-of-famine-risks",
          "publication_date": "2026-11-27",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "ftlsomalia-baidoa",
          "title": {
            "ru": "Риск голода в Байдоа удалось предотвратить, но 5,3 млн сомалийцев по-прежнему сталкиваются с острой продовольственной небезопасностью",
            "en": "Famine Risk in Baidoa Averted, but 5.3 Million Somalis Still Face Acute Food Insecurity"
          },
          "domain": "ftlsomalia.com",
          "url": "https://ftlsomalia.com/famine-risk-in-baidoa-averted-but-5-3-million-somalis-still-face-acute-food-insecurity/",
          "publication_date": "2026-11-26",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "almon-yemen-starving",
          "title": {
            "ru": "«Миллионы голодают» на севере Йемена, заявил глава НКО AFP",
            "en": "'Millions starving' in Yemen's north, NGO head tells AFP"
          },
          "domain": "al-monitor.com",
          "url": "https://www.al-monitor.com/originals/2026/11/millions-starving-yemens-north-ngo-head-tells-afp",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "africanews-south-sudan",
          "title": {
            "ru": "Президент Южного Судана отменил чрезвычайное положение в четырёх регионах в преддверии выборов",
            "en": "South Sudan's president lifts state of emergency in four regions ahead of polls"
          },
          "domain": "africanews.com",
          "url": "http://www.africanews.com/2026/11/27/south-sudans-president-lifts-state-of-emergency-in-four-regions-ahead-of-polls/",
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
