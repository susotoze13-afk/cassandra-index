window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-22"] = window.CI_DATA.snapshots["2026-11-22"] || {};
  s.regions["south-caucasus"] = {
  "index": 66.3,
  "delta": 1.8,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Взрыв в жилом доме Тбилиси унёс шесть жизней, включая двух несовершеннолетних; следствие рассматривает утечку газа.",
        "en": "A blast in a residential building in Tbilisi killed six people, including two minors; investigators are looking at a gas leak."
      },
      "why": {
        "ru": "Региональный фон: техногенная катастрофа, военной эскалации нет.",
        "en": "Regional backdrop: an industrial accident with no military escalation."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "civil-georgia-tbilisi-blast",
          "title": {
            "ru": "Смертельный взрыв в жилом доме Тбилиси",
            "en": "Deadly Blast in Tbilisi's Residential Building Claims Six Lives"
          },
          "domain": "civil.ge",
          "url": "https://civil.ge/archives/761224",
          "publication_date": "2026-11-19",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "ocmedia-tbilisi-gas",
          "title": {
            "ru": "Число погибших от взрыва газа в Тбилиси выросло до шести",
            "en": "Tbilisi gas explosion death toll rises to six, including two children"
          },
          "domain": "oc-media.org",
          "url": "https://oc-media.org/tbilisi-gas-explosion-death-toll-rises-to-six-including-two-children/",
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
        "ru": "Грузия объявила 22 ноября днём траура; число погибших при взрыве газа выросло до шести, включая двух детей.",
        "en": "Georgia declared 22 November a day of mourning; the gas explosion death toll rose to six, including two children."
      },
      "why": {
        "ru": "Официальная реакция на катастрофу (фон региона).",
        "en": "Official response to the disaster (regional backdrop)."
      },
      "contribution": "low",
      "confidence": "medium",
      "sources": [
        {
          "id": "civil-georgia-mourning",
          "title": {
            "ru": "Грузия объявила 22 ноября днём траура после взрыва в Тбилиси",
            "en": "Georgia Declares November 22 Day of Mourning After Tbilisi Blast Kills Six, Including Two Minors"
          },
          "domain": "civil.ge",
          "url": "https://civil.ge/archives/761520",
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
