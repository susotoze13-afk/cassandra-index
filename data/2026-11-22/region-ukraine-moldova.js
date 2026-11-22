window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-22"] = window.CI_DATA.snapshots["2026-11-22"] || {};
  s.regions["ukraine-moldova"] = {
  "index": 67,
  "delta": 3.9,
  "status": "very",
  "background": false,
  "confidence": "high",
  "drivers": [
    {
      "observation": {
        "ru": "Российские удары по Киеву повредили посольства Австрии и Нидерландов, спасатели разбирали завалы после смертельного удара; во Львове камера зафиксировала мощный взрыв, станции метро Киева стали ночлежками.",
        "en": "Russian strikes on Kyiv damaged the Austrian and Dutch embassies and rescuers searched the wreckage after a deadly hit; a dashcam captured a massive explosion in Lviv, and Kyiv metro stations became overnight shelters."
      },
      "why": {
        "ru": "Удары по городам и дипмиссиям, укрытия (Д1.4, Д7.2, Д6.2).",
        "en": "Strikes on cities and diplomatic missions, shelters (D1.4, D7.2, D6.2)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "africanews-embassies-kyiv",
          "title": {
            "ru": "Российские удары повредили посольства Австрии и Нидерландов в Киеве",
            "en": "Ukraine: Russian strikes damage Austrian and Dutch embassies in Kyiv"
          },
          "domain": "africanews.com",
          "url": "http://www.africanews.com/2026/11/20/ukraine-russian-strikes-damage-austrian-and-dutch-embassies-in-kyiv/",
          "publication_date": "2026-11-19",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "africanews-kyiv-rescue",
          "title": {
            "ru": "Спасатели ищут в завалах после смертельного российского удара по Киеву",
            "en": "Ukraine: Rescue teams search wreckage after deadly Russian strike on Kyiv"
          },
          "domain": "africanews.com",
          "url": "http://www.africanews.com/2026/11/20/ukraine-rescue-teams-search-wreckage-after-deadly-russian-strike-on-kyiv/",
          "publication_date": "2026-11-20",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "africanews-lviv-explosion",
          "title": {
            "ru": "Дашкам зафиксировала мощный взрыв на улице Львова",
            "en": "Ukraine: Dashcam captures massive explosion on Lviv street"
          },
          "domain": "africanews.com",
          "url": "http://www.africanews.com/2026/11/22/ukraine-dashcam-captures-massive-explosion-on-lviv-street/",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "africanews-kyiv-shelters",
          "title": {
            "ru": "Станции киевского метро стали ночлежками",
            "en": "Ukraine: Kyiv metro stations become overnight shelters amid air raids"
          },
          "domain": "africanews.com",
          "url": "http://www.africanews.com/2026/11/20/ukraine-kyiv-metro-stations-become-overnight-shelters-amid-air-raids/",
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
        "ru": "Зеленский допустил новый раунд мирных переговоров на полях G-20; Трамп говорит о хороших переговорах с Путиным по Украине, но не даёт гарантий безопасности.",
        "en": "Zelensky suggested a new round of peace talks could take place during the G-20 summit; Trump cites good talks with Putin on Ukraine but holds back on security guarantees."
      },
      "why": {
        "ru": "Переговорный трек и условия сторон (Д3.4, Д7.4).",
        "en": "The negotiating track and each side’s terms (D3.4, D7.4)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "washingtonpost-zelensky-g20",
          "title": {
            "ru": "Зеленский: новый раунд мирных переговоров может пройти на G-20",
            "en": "Zelensky suggests new round of peace talks could happen during G-20 summit"
          },
          "domain": "washingtonpost.com",
          "url": "https://www.washingtonpost.com/world/2026/11/21/zelensky-suggests-new-round-peace-talks-could-happen-during-g-20-summit/",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "al-monitor-trump-putin",
          "title": {
            "ru": "Трамп: хорошие переговоры с Путиным по Украине",
            "en": "Trump cites good talks with Putin on Ukraine, holds back on security guarantees"
          },
          "domain": "al-monitor.com",
          "url": "https://www.al-monitor.com/originals/2026/11/trump-cites-good-talks-putin-ukraine-holds-back-security-guarantees",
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
