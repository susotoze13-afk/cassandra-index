window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-22"] = window.CI_DATA.snapshots["2026-11-22"] || {};
  s.regions["baltic"] = {
  "index": 66.9,
  "delta": 2.5,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Финские военные видят вероятную причастность Украины к атаке на российское судно в Балтийском море.",
        "en": "Finnish military sees likely Ukrainian involvement in the attack on a Russian ship in the Baltic Sea."
      },
      "why": {
        "ru": "Атака вне украинского театра в Балтийском море (Д7.2, Д7.3).",
        "en": "An attack outside the Ukrainian theatre in the Baltic Sea (D7.2, D7.3)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "tass-baltic-ship",
          "title": {
            "ru": "Финские военные видят вероятную причастность Украины к атаке на российское судно в Балтийском море",
            "en": "Finnish military sees likely Ukrainian involvement in attack on Russian ship in Baltic Sea"
          },
          "domain": "tass.com",
          "url": "https://tass.com/world/2222939",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Союзники поддержали Польшу после нарушения воздушного пространства Россией; глава НАТО пообещал защищать каждый дюйм территории альянса — сигнал и для воздушного пространства Балтии.",
        "en": "Allies stood with Poland after Russia’s airspace breach, and NATO’s chief pledged to defend every inch of allied territory — a signal for Baltic airspace as well."
      },
      "why": {
        "ru": "Гарантии НАТО восточному флангу (Д7.1, Д7.3).",
        "en": "NATO guarantees for the eastern flank (D7.1, D7.3)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "aa-nato-allies-poland",
          "title": {
            "ru": "Союзники поддерживают Польшу после нарушения воздушного пространства Россией",
            "en": "Allies stand with Poland after airspace breach by Russia: NATO chief"
          },
          "domain": "aa.com.tr",
          "url": "https://www.aa.com.tr/en/world/allies-stand-with-poland-after-airspace-breach-by-russia-nato-chief/4133047",
          "publication_date": "2026-11-21",
          "accessed_date": "2026-11-22",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "straitstimes-nato-poland",
          "title": {
            "ru": "Глава НАТО пообещал защищать Польшу после ракетного прорыва",
            "en": "NATO chief pledges to defend Poland after Russian missile incursion"
          },
          "domain": "straitstimes.com",
          "url": "https://www.straitstimes.com/world/europe/nato-will-defend-every-inch-of-polish-territory-rutte-says",
          "publication_date": "2026-11-21",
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
