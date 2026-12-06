window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-12-06"] = window.CI_DATA.snapshots["2026-12-06"] || {};
  s.regions["south-asia"] = {
  "index": 61.3,
  "delta": -3.1,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "При нападении на шахтёрский лагерь в Белуджистане погибли не менее пяти человек, десятки захвачены в заложники; Пакистан заявил, что все террористы убиты после гибели восьми заложников.",
        "en": "At least five were killed and dozens taken hostage in an attack on a mining camp in Balochistan; Pakistan said all terrorists were killed after eight hostages died."
      },
      "why": {
        "ru": "Вооружённое насилие и захват заложников (D3.5).",
        "en": "Armed violence and hostage-taking (D3.5)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "france24-12-06-3",
          "title": {
            "ru": "Не менее пяти человек погибли при нападении на шахту в Пакистане, десятки остаются в заложниках",
            "en": "At least five killed in Pakistan mine attack, dozens still held hostage"
          },
          "domain": "france24.com",
          "url": "https://www.france24.com/en/at-least-five-killed-in-pakistan-mine-attack-dozens-still-held-hostage",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "npr-12-06-1",
          "title": {
            "ru": "Пакистанский чиновник: 5 погибших при нападении на лагерь шахты в Белуджистане, многие захвачены в заложники",
            "en": "Pakistani official says 5 killed in Balochistan mine camp attack and many held hostage"
          },
          "domain": "npr.org",
          "url": "https://www.npr.org/2026/12/05/g-s1-157664/pakistani-official-says-5-killed-in-balochistan-mine-camp-attack-and-many-held-hostage",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "scmp-12-06-5",
          "title": {
            "ru": "Пакистан заявил, что все террористы убиты, после гибели 8 заложников при нападении на шахтёрский лагерь",
            "en": "Pakistan says all terrorists killed after 8 hostages die in mining camp attack"
          },
          "domain": "scmp.com",
          "url": "https://www.scmp.com/news/asia/south-asia/article/3376991/pakistan-says-all-terrorists-killed-after-8-hostages-die-mining-camp-attack",
          "publication_date": "2026-12-05",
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
        "ru": "Индийские правила в сфере ИТ открывают дорогу алгоритмической цензуре; GTRI предостерегает от поспешной торговой сделки с США, где пошлина в 17 % может ударить по экспортёрам.",
        "en": "India’s IT rules open the way to algorithmic censorship; GTRI warns against rushing a US trade deal where a 17% tariff could hurt exporters."
      },
      "why": {
        "ru": "Информационный контроль и торговый риск (D5.4, D3.3).",
        "en": "Information control and trade risk (D5.4, D3.3)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "thediplomat-12-06-2",
          "title": {
            "ru": "Как индийские правила в сфере ИТ открывают дорогу алгоритмической цензуре",
            "en": "How India’s IT Rules Enable Algorithmic Censorship"
          },
          "domain": "thediplomat.com",
          "url": "https://thediplomat.com/2026/12/how-indias-it-rules-enable-algorithmic-censorship/",
          "publication_date": "2026-12-03",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "cnbctv18-12-06-1",
          "title": {
            "ru": "GTRI предостерегает от поспешной торговой сделки с США: пошлина в 17 % может поставить индийских экспортёров в невыгодное положение",
            "en": "GTRI warns against rushing into US trade deal, says 17% tariff could leave Indian exporters at disadvantage"
          },
          "domain": "cnbctv18.com",
          "url": "https://www.cnbctv18.com/business/gtri-warns-against-rushing-into-us-trade-deal-says-17-pc-tariff-could-leave-indian-exporters-at-disadvantage-20047418.htm",
          "publication_date": "2026-12-03",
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
