window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-22"] = window.CI_DATA.snapshots["2026-11-22"] || {};
  s.regions["central-asia"] = {
  "index": 65.6,
  "delta": 1.7,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Нефтяные цены зажаты между грядущим избытком и потрясениями на Ближнем Востоке; американские нефтяники ускоряют бурение на падающих ценах.",
        "en": "Oil prices are caught between a looming glut and Middle East turmoil, while US drillers pick up the pace as prices fall."
      },
      "why": {
        "ru": "Экспортная выручка и бюджетные риски региона (Д4.6, Д4.4).",
        "en": "Export revenue and the region’s budget risks (D4.6, D4.4)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "oilprice-oil-glut",
          "title": {
            "ru": "Цены на нефть между грядущим избытком и потрясениями на Ближнем Востоке",
            "en": "Oil Prices Caught Between a Looming Glut and Middle East Turmoil"
          },
          "domain": "oilprice.com",
          "url": "https://oilprice.com/Energy/Energy-General/Oil-Prices-Caught-Between-a-Looming-Glut-and-Middle-East-Turmoil.html",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "oilprice-drillers",
          "title": {
            "ru": "Американские нефтяники ускоряются, когда цены падают",
            "en": "U.S. Oil Drillers Pick Up the Pace Just as Oil Prices Fall"
          },
          "domain": "oilprice.com",
          "url": "https://oilprice.com/Energy/Energy-General/US-Oil-Drillers-Pick-Up-the-Pace-Just-as-Oil-Prices-Fall.html",
          "publication_date": "2026-11-20",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "На саммите в Шэньчжэне Путин, Трамп и Си заложили основу реформы ООН; Си призвал защитить энергобезопасность.",
        "en": "At the Shenzhen summit, Putin, Trump and Xi laid the basis for UN reform; Xi called for protecting energy security."
      },
      "why": {
        "ru": "Переговорная рамка и энергомаршруты Центральной Азии (Д3.4, Д9.4).",
        "en": "The negotiating frame and Central Asian energy routes (D3.4, D9.4)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "tass-apec-un-reforms",
          "title": {
            "ru": "Путин, Трамп и Си заложили основу реформ ООН в Шэньчжэне",
            "en": "Putin, Trump and Xi laid basis for UN reforms in Shenzhen — expert"
          },
          "domain": "tass.com",
          "url": "https://tass.com/world/2222979",
          "publication_date": "2026-11-22",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "scmp-apec-energy",
          "title": {
            "ru": "Си призвал Трампа и Путина избежать конфликта и защитить энергобезопасность",
            "en": "Xi calls on Trump and Putin to avoid conflict, protect energy security in 3-way talks"
          },
          "domain": "scmp.com",
          "url": "https://www.scmp.com/news/china/diplomacy/article/3375055/xi-trump-and-putin-meet-landmark-trilateral-talks-apec",
          "publication_date": "2026-11-19",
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
