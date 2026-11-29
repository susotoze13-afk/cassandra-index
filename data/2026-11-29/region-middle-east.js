window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-29"] = window.CI_DATA.snapshots["2026-11-29"] || {};
  s.regions["middle-east"] = {
  "index": 65.2,
  "delta": -3.5,
  "status": "very",
  "background": false,
  "confidence": "high",
  "drivers": [
    {
      "observation": {
        "ru": "Морская блокада Ирана: США вывели из строя очередное судно, Тегеран пригрозил «всеми инструментами» и торгуется открытием Ормуза за снятие блокады; в проливе горит танкер, боевые действия продолжаются в Йемене.",
        "en": "The naval blockade of Iran: the US disabled another ship, Tehran threatened to use \"all tools\" and is bargaining Hormuz for lifting the blockade; a tanker is on fire in the strait, and fighting continues in Yemen."
      },
      "why": {
        "ru": "Блокада, удары и торговый шантаж (D1.4, D4.4, D3.2, D9.3).",
        "en": "Blockade, strikes and trade blackmail (D1.4, D4.4, D3.2, D9.3)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "ap-blockade-ship",
          "title": {
            "ru": "Военные США сообщили о выводе из строя ещё одного судна, пытавшегося прорвать морскую блокаду иранских портов",
            "en": "US military says it disabled another ship that tried to breach naval blockade on Iranian ports"
          },
          "domain": "apnews.com",
          "url": "https://apnews.com/article/iran-naval-blockade-us-military-disabled-ship-800620518a351282f098faa9381b3375",
          "publication_date": "2026-11-27",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "yahoo-iran-alltools",
          "title": {
            "ru": "Иран пригрозил применить «все инструменты» против морской блокады США и отверг инспекции ООН повреждённых ядерных объектов",
            "en": "Iran Threatens to Use 'All Tools' Against US Naval Blockade, Rejects UN Nuclear Inspection of Damaged Sites: 'There is no Protocol'"
          },
          "domain": "yahoo.com",
          "url": "https://www.yahoo.com/news/politics/articles/iran-threatens-tools-against-us-190005149.html",
          "publication_date": "2026-11-26",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "marineinsight-hormuz-offer",
          "title": {
            "ru": "Иран предложил открыть Ормузский пролив за два дня в обмен на снятие морской блокады США",
            "en": "Iran Offers To Reopen Strait Of Hormuz In 2 Days If US Lifts Naval Blockade"
          },
          "domain": "marineinsight.com",
          "url": "https://www.marineinsight.com/iran-reopen-strait-of-hormuz-us-lifts-naval-blockade/",
          "publication_date": "2026-11-24",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "aljazeera-iran-live",
          "title": {
            "ru": "Иран, онлайн: Тегеран заявляет об ударе американского дрона по судну, в Ормузе горит танкер, боевые действия в Йемене продолжаются",
            "en": "Iran war live: Iran says US drone struck boat as fighting rages in Yemen"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/news/liveblog/2026/11/29/iran-war-live-tanker-on-fire-in-hormuz-as-fighting-in-yemen-continues",
          "publication_date": "2026-11-29",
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
        "ru": "Обмен заложников между Израилем и ХАМАС назначен на понедельник — «начало нового пути»; восемь стран призвали Палестинскую автономию провести выборы, израильский удар убил двух медиков MSF в Газе.",
        "en": "The Israel–Hamas hostage swap is set for Monday — \"the beginning of a new path\"; eight countries urged the Palestinian Authority to hold elections, and an Israeli strike killed two MSF medics in Gaza."
      },
      "why": {
        "ru": "Гуманитарные договорённости на фоне продолжающихся ударов (D3.5, D3.4, D1.4).",
        "en": "Humanitarian arrangements amid ongoing strikes (D3.5, D3.4, D1.4)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "wion-hostage-swap",
          "title": {
            "ru": "«Начало нового пути»: обмен заложников на пленных между Израилем и ХАМАС состоится в понедельник",
            "en": "‘Beginning of a new path’: Hostage-prisoner swap between Israel, Hamas to take place Monday – All details inside"
          },
          "domain": "wionews.com",
          "url": "https://www.wionews.com/world/-beginning-of-a-new-path-hostage-prisoner-swap-between-israel-hamas-to-take-place-monday-all-details-inside-1760292971752",
          "publication_date": "2026-11-27",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "almon-pa-elections",
          "title": {
            "ru": "Восемь стран призвали Палестинскую автономию провести выборы до начала 2027 года",
            "en": "Eight countries urge Palestinian Authority to hold elections by early 2027"
          },
          "domain": "al-monitor.com",
          "url": "https://www.al-monitor.com/originals/2026/11/eight-countries-urge-palestinian-authority-hold-elections-early-2027",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "france24-msf-gaza",
          "title": {
            "ru": "Израильский удар по Газе убил двух медиков «Врачей без границ»",
            "en": "Israeli strike on Gaza kills two medics from Doctors Without Borders"
          },
          "domain": "france24.com",
          "url": "https://www.france24.com/en/middle-east/20261128-israeli-strike-on-gaza-kills-two-medics-from-doctors-without-borders",
          "publication_date": "2026-11-28",
          "accessed_date": "2026-11-29",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "almon-msf-gaza",
          "title": {
            "ru": "MSF осудила израильский удар дрона, убивший двух сотрудников у клиники в Газе",
            "en": "MSF charity condemns Israeli drone strike that killed two staff outside Gaza clinic"
          },
          "domain": "al-monitor.com",
          "url": "https://www.al-monitor.com/originals/2026/11/msf-charity-condemns-israeli-drone-strike-killed-two-staff-outside-gaza-clinic",
          "publication_date": "2026-11-28",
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
